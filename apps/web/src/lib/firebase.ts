import { initializeApp, type FirebaseApp } from "firebase/app";
import { browserPopupRedirectResolver, inMemoryPersistence, initializeAuth, type Auth } from "firebase/auth";
import { firebaseConfig, firebaseConfigured } from "../config/app";

let app: FirebaseApp | null = null;
let auth: Auth | null = null;

/**
 * O Firebase só é usado no momento do login (senha/Google). A sessão do app é um cookie HttpOnly criado pelo servidor,
 * então nada de token fica guardado no navegador: persistência só em memória (some ao fechar/recarregar a página).
 */
export function getFirebaseAuth(): Auth | null {
  if (!firebaseConfigured) return null;
  if (!app) {
    app = initializeApp({ apiKey: firebaseConfig.apiKey, authDomain: firebaseConfig.authDomain, projectId: firebaseConfig.projectId, appId: firebaseConfig.appId });
    auth = initializeAuth(app, { persistence: inMemoryPersistence, popupRedirectResolver: browserPopupRedirectResolver });
  }
  return auth;
}
