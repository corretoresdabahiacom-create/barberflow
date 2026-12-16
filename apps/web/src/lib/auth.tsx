import {
  GoogleAuthProvider, createUserWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword,
  signInWithPopup, signOut as fbSignOut, updateProfile, type User,
} from "firebase/auth";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { firebaseConfigured } from "../config/app";
import { ApiError, api, onSessionLost } from "./api";
import { getFirebaseAuth } from "./firebase";

export interface Membership {
  id: string; organizationId: string; organizationName: string; unitId: string | null; unitName: string | null;
  unitSlug: string | null; role: "owner" | "unit_admin" | "manager" | "barber"; permissions: string[];
}
/** Equipe de uma barbearia (dono, gerente, barbeiro…), inclusive com a conta suspensa: vai para o painel. Quem não tem vínculo é cliente. */
export const isStaff = (me: { memberships: unknown[]; suspendedOrganizations?: unknown[] } | null | undefined): boolean => !!me && (me.memberships.length > 0 || (me.suspendedOrganizations?.length ?? 0) > 0);
/** Primeira tela de cada perfil ao abrir o app: equipe → Início do painel; cliente → "Meus horários". */
export const homePath = (me: Parameters<typeof isStaff>[0]): string => (isStaff(me) ? "/app/inicio" : "/c");

export interface Me {
  user: { id: string; email: string | null; emailVerified: boolean; name: string | null; termsVersion?: string | null; termsAcceptedAt?: string | null };
  memberships: Membership[];
  suspendedOrganizations?: { id: string; name: string; reason: "overdue" | "manual" | null; planName: string; priceCents: number; validUntil: string | null; billing: import("../components/PayBox").BillingInfo }[];
  customerLinks: number;
}
/** Usuário da sessão (vem do servidor; o app não guarda token nenhum). */
export interface SessionUser { email: string | null; displayName: string | null; emailVerified: boolean }

interface Ctx {
  ready: boolean;
  configured: boolean;
  user: SessionUser | null;
  me: Me | null;
  meError: string | null;
  /** Login feito, falta o código do aplicativo autenticador (2FA). */
  mfaPending: boolean;
  refreshMe: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signInGoogle: () => Promise<void>;
  verifyMfa: (code: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  resendVerification: () => Promise<void>;
  reloadUser: () => Promise<void>;
  signOut: () => Promise<void>;
  /** Confirma a identidade de novo (senha ou Google) e devolve um ID token recente, para ações sensíveis. */
  reauthenticate: (password?: string) => Promise<string>;
  /** Depois de excluir a conta no servidor: apaga também o login no Firebase (melhor esforço). */
  deleteLogin: () => Promise<void>;
}

const AuthCtx = createContext<Ctx | null>(null);
export const useAuth = (): Ctx => {
  const c = useContext(AuthCtx);
  if (!c) throw new Error("AuthProvider ausente");
  return c;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const auth = getFirebaseAuth();
  const [ready, setReady] = useState(false);
  const [me, setMe] = useState<Me | null>(null);
  const [meError, setMeError] = useState<string | null>(null);
  const [mfaPending, setMfaPending] = useState(false);
  const [authed, setAuthed] = useState(false);

  const refreshMe = useCallback(async () => {
    try {
      setMe(await api<Me>("/me", { auth: true }));
      setMeError(null);
      setAuthed(true);
      setMfaPending(false);
    } catch (e) {
      setMe(null);
      if (e instanceof ApiError && e.status === 401) {
        setAuthed(false);
        setMfaPending(e.code === "mfa_required");
        setMeError(null);
      } else {
        setMeError(e instanceof Error ? e.message : "Falha ao carregar sua conta.");
      }
    }
  }, []);

  // Ao abrir o app: a sessão (cookie) é conferida no servidor.
  useEffect(() => { void refreshMe().finally(() => setReady(true)); }, [refreshMe]);
  useEffect(() => onSessionLost(() => { setAuthed(false); setMe(null); }), []);

  /** Troca o login do Firebase por uma sessão em cookie no servidor. */
  const establish = useCallback(async (fbUser: User) => {
    const token = await fbUser.getIdToken(true);
    const r = await api<{ mfaRequired: boolean }>("/auth/session", { method: "POST", headers: { Authorization: `Bearer ${token}` } });
    if (r.mfaRequired) { setMfaPending(true); setAuthed(false); setMe(null); return; }
    setAuthed(true);
    await refreshMe();
  }, [refreshMe]);

  const value = useMemo<Ctx>(() => {
    const need = () => {
      if (!auth) throw new Error("Login indisponível: configuração do Firebase pendente.");
      return auth;
    };
    const user: SessionUser | null = authed && me ? { email: me.user.email, displayName: me.user.name, emailVerified: me.user.emailVerified } : authed ? { email: null, displayName: null, emailVerified: false } : null;
    return {
      ready, configured: firebaseConfigured, user, me, meError, mfaPending, refreshMe,
      signIn: async (email, password) => { const c = await signInWithEmailAndPassword(need(), email, password); await establish(c.user); },
      signUp: async (name, email, password) => {
        const cred = await createUserWithEmailAndPassword(need(), email, password);
        await updateProfile(cred.user, { displayName: name });
        await sendEmailVerification(cred.user);
        await establish(cred.user);
      },
      signInGoogle: async () => { const c = await signInWithPopup(need(), new GoogleAuthProvider()); await establish(c.user); },
      verifyMfa: async (code) => { await api("/auth/mfa", { method: "POST", body: { code } }); await refreshMe(); },
      // Sempre a mesma resposta, exista ou não a conta (não revela quem tem cadastro).
      resetPassword: async (email) => {
        try { await sendPasswordResetEmail(need(), email); } catch (e) {
          const code = (e as { code?: string })?.code ?? "";
          if (code === "auth/network-request-failed" || code === "auth/too-many-requests") throw e;
        }
      },
      resendVerification: async () => {
        if (!auth?.currentUser) throw new Error("Para reenviar o link, saia e entre de novo; depois toque em reenviar.");
        await sendEmailVerification(auth.currentUser);
      },
      reloadUser: async () => {
        if (auth?.currentUser) { await auth.currentUser.reload(); await establish(auth.currentUser); }
        else await refreshMe();
      },
      signOut: async () => {
        await api("/auth/session", { method: "DELETE" }).catch(() => undefined);
        if (auth) await fbSignOut(auth).catch(() => undefined);
        setAuthed(false); setMe(null); setMfaPending(false);
      },
      reauthenticate: async (password) => {
        const a = need();
        const email = me?.user.email ?? "";
        const cred = password ? await signInWithEmailAndPassword(a, email, password) : await signInWithPopup(a, new GoogleAuthProvider());
        return cred.user.getIdToken(true);
      },
      deleteLogin: async () => { await auth?.currentUser?.delete().catch(() => undefined); if (auth) await fbSignOut(auth).catch(() => undefined); setAuthed(false); setMe(null); },
    };
  }, [auth, ready, me, meError, mfaPending, authed, refreshMe, establish]);

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

/** Mensagem única para falha de acesso: não revela se o e-mail existe nem qual dado está errado. */
export const GENERIC_LOGIN_ERROR = "Não foi possível realizar o acesso. Verifique suas informações ou use a recuperação de senha.";

export function authErrorMessage(e: unknown): string {
  if (e instanceof ApiError) return e.message;
  const code = (e as { code?: string })?.code ?? "";
  const generic = new Set(["auth/invalid-credential", "auth/wrong-password", "auth/user-not-found", "auth/invalid-email", "auth/user-disabled", "auth/invalid-login-credentials"]);
  if (generic.has(code)) return GENERIC_LOGIN_ERROR;
  const map: Record<string, string> = {
    // no cadastro, também sem confirmar se o e-mail já existe
    "auth/email-already-in-use": "Não foi possível criar a conta com esses dados. Se você já tem cadastro, entre ou use Esqueci a senha.",
    "auth/weak-password": "Senha fraca. Use pelo menos 8 caracteres, misturando letras e números.",
    "auth/password-does-not-meet-requirements": "Senha fraca. Use pelo menos 8 caracteres, misturando letras e números.",
    "auth/too-many-requests": "Muitas tentativas. Por segurança, o acesso foi pausado por alguns minutos.",
    "auth/popup-closed-by-user": "Login cancelado.",
    "auth/cancelled-popup-request": "Login cancelado.",
    "auth/network-request-failed": "Sem conexão. Verifique sua internet.",
    "auth/requires-recent-login": "Por segurança, confirme sua senha de novo.",
    "auth/unauthorized-domain": "Este endereço não está autorizado no Firebase. Adicione-o em Authentication → Configurações → Domínios autorizados.",
    "auth/operation-not-allowed": "Este método de login está desativado. Ative E-mail/senha e Google em Firebase → Authentication → Sign-in method.",
    "auth/configuration-not-found": "O Firebase Authentication ainda não foi iniciado. Abra Authentication no console do Firebase e clique em Vamos começar.",
    "auth/invalid-api-key": "Chave da API do Firebase inválida. Confira VITE_FIREBASE_API_KEY.",
    "auth/api-key-not-valid.-please-pass-a-valid-api-key.": "Chave da API do Firebase inválida. Confira VITE_FIREBASE_API_KEY.",
    "auth/popup-blocked": "O navegador bloqueou a janela do Google. Libere pop-ups para este site e tente de novo.",
    "auth/captcha-check-failed": "A verificação de segurança falhou. Recarregue a página e tente de novo.",
    "auth/internal-error": "Erro interno do Firebase. Recarregue a página e tente de novo.",
  };
  return map[code] ?? (code ? GENERIC_LOGIN_ERROR : e instanceof Error ? e.message : GENERIC_LOGIN_ERROR);
}
