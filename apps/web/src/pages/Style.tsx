import { useEffect, useRef, useState } from "react";
import { BackLogo } from "../components/BackLogo";
import { Link, useParams } from "react-router-dom";
import { Button, Card, Logo, Notice, Spinner, useAsync } from "../components/ui";
import { api } from "../lib/api";
import { useAuth } from "../lib/auth";
import { colorHex } from "../lib/colors";

interface Look {
  faceShape: string;
  haircuts: { name: string; why: string; service: string | null }[];
  beard: string;
  outfit: { title: string; pieces: string[]; colors: string[] };
  tips: string[];
  avoid: string[];
}

const OCC: [string, string][] = [["dia_a_dia", "Dia a dia"], ["trabalho", "Trabalho"], ["festa", "Festa"], ["casamento", "Casamento"], ["encontro", "Encontro"], ["esporte", "Esporte"], ["formatura", "Formatura"], ["entrevista", "Entrevista"]];
const VIBE: [string, string][] = [["classico", "Clássico"], ["moderno", "Moderno"], ["ousado", "Ousado"], ["minimalista", "Minimalista"]];

/** Reduz para ≤768 px e recodifica em JPEG: tira EXIF/localização e deixa o envio leve. Devolve base64 puro. */
async function shrink(file: Blob): Promise<string> {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 768 / Math.max(bmp.width, bmp.height));
  const cv = document.createElement("canvas");
  cv.width = Math.round(bmp.width * k);
  cv.height = Math.round(bmp.height * k);
  cv.getContext("2d")!.drawImage(bmp, 0, 0, cv.width, cv.height);
  bmp.close();
  const url = cv.toDataURL("image/jpeg", 0.85);
  return url.slice(url.indexOf(",") + 1);
}

function Chips({ items, value, onChange, label }: { items: [string, string][]; value: string; onChange: (v: string) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {items.map(([k, t]) => (
        <button key={k} type="button" onClick={() => onChange(k)} aria-pressed={value === k} className={`pill min-h-11 ${value === k ? "pill-on" : ""}`}>{t}</button>
      ))}
    </div>
  );
}

export function StyleAdvisor() {
  const { slug = "" } = useParams();
  const auth = useAuth();
  const { busy, error, setError, run } = useAsync();
  const [avail, setAvail] = useState<boolean | null>(null);
  const [consent, setConsent] = useState(false);
  const [adult, setAdult] = useState(false);
  const [occasion, setOccasion] = useState("dia_a_dia");
  const [vibe, setVibe] = useState("moderno");
  const [photo, setPhoto] = useState<string | null>(null);
  const [look, setLook] = useState<Look | null>(null);
  const [cam, setCam] = useState(false);
  const [aiName, setAiName] = useState("");
  const video = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const loggedIn = !!auth.user;

  useEffect(() => {
    if (!loggedIn) return;
    api<{ available: boolean }>(`/me/units/${slug}/style`, { auth: true }).then((r) => setAvail(r.available)).catch(() => setAvail(false));
  }, [slug, loggedIn]);
  useEffect(() => () => stopCam(), []);

  function stopCam() {
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    setCam(false);
  }
  async function startCam() {
    setError(null);
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 1024 } }, audio: false });
      setCam(true);
      requestAnimationFrame(() => { if (video.current) { video.current.srcObject = stream.current; void video.current.play(); } });
    } catch {
      setError("Não consegui abrir a câmera. Permita o acesso ou escolha uma foto da galeria.");
    }
  }
  async function snap() {
    const v = video.current;
    if (!v) return;
    const cv = document.createElement("canvas");
    cv.width = v.videoWidth; cv.height = v.videoHeight;
    cv.getContext("2d")!.drawImage(v, 0, 0);
    const blob = await new Promise<Blob | null>((r) => cv.toBlob(r, "image/jpeg", 0.9));
    stopCam();
    if (blob) await run(async () => setPhoto(await shrink(blob)));
  }
  async function pick(f?: File) {
    if (!f) return;
    await run(async () => setPhoto(await shrink(f)));
  }
  async function go() {
    if (!photo) return;
    const r = await run(() => api<{ look: Look; ai?: { provider: string } }>(`/me/units/${slug}/style`, { method: "POST", auth: true, body: { photo, occasion, vibe, consent: true, adult: true } }));
    if (r) { setLook(r.look); setAiName(r.ai?.provider ?? ""); setPhoto(null); window.scrollTo({ top: 0, behavior: "smooth" }); }
  }
  async function share() {
    if (!look) return;
    const text = `Meu visual (${OCC.find(([k]) => k === occasion)?.[1]}): ${look.haircuts[0]?.name}. ${look.outfit.title}.`;
    try { if (navigator.share) await navigator.share({ title: "Meu visual", text }); else await navigator.clipboard.writeText(text); } catch { /* cancelado */ }
  }

  return (
    <div className="sky min-h-screen px-4 pb-16 pt-6">
      <div className="mx-auto max-w-xl space-y-4">
        <BackLogo fallback={`/b/${slug}`} />
        <h1 className="text-2xl font-bold">Monte seu visual</h1>
        <p className="text-sm text-mute">Tire uma selfie e receba sugestões de corte, barba e roupa para a ocasião.</p>
        {error && <Notice kind="error">{error}</Notice>}

        {!loggedIn && (
          <Card className="space-y-3">
            <p className="text-sm">Entre na sua conta (com e-mail confirmado) para usar este recurso.</p>
            <Link to={`/entrar?next=${encodeURIComponent(`/b/${slug}/estilo`)}`}><Button>Entrar</Button></Link>
          </Card>
        )}
        {loggedIn && avail === null && <Spinner />}
        {loggedIn && avail === false && <Notice kind="warn">Esta barbearia ainda não ativou o Monte seu visual.</Notice>}

        {loggedIn && avail && !look && (
          <>
            <Card className="space-y-3">
              <h2 className="font-semibold">1. Sua foto</h2>
              {cam ? (
                <div className="space-y-2">
                  <video ref={video} playsInline muted className="w-full rounded-2xl bg-black" />
                  <div className="flex gap-2"><Button onClick={snap}>Tirar foto</Button><Button variant="ghost" onClick={stopCam}>Cancelar</Button></div>
                </div>
              ) : photo ? (
                <div className="space-y-2">
                  <img src={`data:image/jpeg;base64,${photo}`} alt="Prévia da sua foto" className="mx-auto max-h-72 rounded-2xl" />
                  <Button variant="ghost" onClick={() => setPhoto(null)}>Trocar foto</Button>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  <Button onClick={startCam} disabled={busy}>Abrir câmera</Button>
                  <label className="pill min-h-11 cursor-pointer">
                    Escolher da galeria
                    <input type="file" accept="image/*" capture="user" className="sr-only" onChange={(e) => void pick(e.target.files?.[0])} />
                  </label>
                </div>
              )}
              <p className="text-xs text-mute">Rosto de frente, boa luz, sem boné ou óculos escuros.</p>
            </Card>

            <Card className="space-y-3">
              <h2 className="font-semibold">2. Ocasião</h2>
              <Chips items={OCC} value={occasion} onChange={setOccasion} label="Ocasião" />
              <h2 className="pt-2 font-semibold">3. Estilo</h2>
              <Chips items={VIBE} value={vibe} onChange={setVibe} label="Estilo" />
            </Card>

            <Card className="space-y-2">
              <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} className="mt-1" /> Tenho 18 anos ou mais.</label>
              <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1" /> Autorizo enviar minha foto a um serviço de IA, só para gerar estas sugestões. A foto não é guardada por esta barbearia; o provedor de IA pode processá-la conforme os termos dele.</label>
              <Button disabled={busy || !photo || !consent || !adult} onClick={go}>{busy ? "Analisando…" : "Montar meu visual"}</Button>
              <p className="text-xs text-mute">Veja a <Link to="/privacidade" className="underline">Política de Privacidade</Link>.</p>
            </Card>
          </>
        )}

        {look && (
          <div className="space-y-3">
            <Card className="space-y-1">
              <div className="text-xs uppercase tracking-wide text-mute">Rosto</div>
              <div className="text-lg font-semibold">{look.faceShape || "—"}</div>
            </Card>
            <Card className="space-y-3">
              <h2 className="font-semibold">Cortes para você</h2>
              {look.haircuts.map((h) => (
                <div key={h.name} className="rounded-2xl bg-black/20 p-3">
                  <div className="font-medium">{h.name}</div>
                  <p className="text-sm text-mute">{h.why}</p>
                  {h.service && <Link to={`/b/${slug}`} className="mt-1 inline-block text-sm text-amber underline">Agendar “{h.service}”</Link>}
                </div>
              ))}
              {look.beard && <p className="text-sm"><b>Barba:</b> {look.beard}</p>}
            </Card>
            <Card className="space-y-2">
              <h2 className="font-semibold">{look.outfit.title || "Roupa"}</h2>
              <ul className="list-inside list-disc text-sm">{look.outfit.pieces.map((p) => <li key={p}>{p}</li>)}</ul>
              <div className="flex flex-wrap gap-3 pt-1">
                {look.outfit.colors.map((c) => (
                  <span key={c} className="flex items-center gap-1 text-xs"><span aria-hidden className="size-5 rounded-full border border-white/30" style={{ background: colorHex(c) }} />{c}</span>
                ))}
              </div>
            </Card>
            {(look.tips.length > 0 || look.avoid.length > 0) && (
              <Card className="space-y-2 text-sm">
                {look.tips.length > 0 && <div><b>Dicas</b><ul className="list-inside list-disc">{look.tips.map((t) => <li key={t}>{t}</li>)}</ul></div>}
                {look.avoid.length > 0 && <div><b>Evite</b><ul className="list-inside list-disc">{look.avoid.map((t) => <li key={t}>{t}</li>)}</ul></div>}
              </Card>
            )}
            <div className="flex flex-wrap gap-2">
              <Button onClick={share}>Compartilhar</Button>
              <Button variant="ghost" onClick={() => setLook(null)}>Refazer</Button>
            </div>
            <p className="text-xs text-mute">Sugestão gerada por IA{aiName ? ` (${aiName})` : ""}; sua foto não foi guardada. É uma inspiração: converse com seu barbeiro.</p>
          </div>
        )}
      </div>
    </div>
  );
}
