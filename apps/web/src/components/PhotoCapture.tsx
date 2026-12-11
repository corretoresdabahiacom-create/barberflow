import { useEffect, useRef, useState } from "react";
import { Button } from "./ui";

/** Reduz para ≤768 px e recodifica em JPEG: tira EXIF/localização e deixa o envio leve. Devolve base64 puro. */
export async function shrinkPhoto(file: Blob): Promise<string> {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 768 / Math.max(bmp.width, bmp.height));
  const cv = document.createElement("canvas");
  cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
  cv.getContext("2d")!.drawImage(bmp, 0, 0, cv.width, cv.height);
  bmp.close();
  const url = cv.toDataURL("image/jpeg", 0.85);
  return url.slice(url.indexOf(",") + 1);
}

/** Câmera (frontal/traseira) ou galeria. A foto fica só na memória do aparelho: não vai para a galeria, não é baixada e não é guardada.
 *  A câmera usa o fluxo ao vivo (getUserMedia), que não grava arquivo; a prévia bloqueia "salvar imagem" e arrastar. */
export function PhotoCapture({ photo, onPhoto, onError, facing = "environment" }: { photo: string | null; onPhoto: (b64: string | null) => void; onError: (m: string) => void; facing?: "user" | "environment" }) {
  const [cam, setCam] = useState(false);
  const [side, setSide] = useState(facing);
  const video = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const stop = () => { stream.current?.getTracks().forEach((t) => t.stop()); stream.current = null; setCam(false); };
  useEffect(() => stop, []);
  async function start(s = side) {
    stop();
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ video: { facingMode: s, width: { ideal: 1024 } }, audio: false });
      setSide(s); setCam(true);
      requestAnimationFrame(() => { if (video.current) { video.current.srcObject = stream.current; void video.current.play(); } });
    } catch { onError("Não consegui abrir a câmera. Permita o acesso ou escolha uma foto da galeria."); }
  }
  async function snap() {
    const v = video.current; if (!v) return;
    const cv = document.createElement("canvas"); cv.width = v.videoWidth; cv.height = v.videoHeight;
    cv.getContext("2d")!.drawImage(v, 0, 0);
    const blob = await new Promise<Blob | null>((r) => cv.toBlob(r, "image/jpeg", 0.9));
    stop();
    if (blob) { try { onPhoto(await shrinkPhoto(blob)); } catch { onError("Não consegui ler a foto."); } }
  }
  async function pick(f?: File) { if (!f) return; try { onPhoto(await shrinkPhoto(f)); } catch { onError("Não consegui ler a foto. Use JPG, PNG ou WebP."); } }
  if (cam) return (
    <div className="space-y-2">
      <video ref={video} playsInline muted className="max-h-96 w-full rounded-2xl bg-black" />
      <div className="flex flex-wrap gap-2"><Button onClick={snap}>Tirar foto</Button><Button variant="ghost" onClick={() => void start(side === "user" ? "environment" : "user")}>Virar câmera</Button><Button variant="ghost" onClick={stop}>Cancelar</Button></div>
    </div>
  );
  if (photo) return (
    <div className="space-y-2">
      <img src={`data:image/jpeg;base64,${photo}`} alt="Prévia da foto do cliente" draggable={false} onContextMenu={(e) => e.preventDefault()}
        style={{ WebkitTouchCallout: "none", userSelect: "none", pointerEvents: "none" }} className="mx-auto max-h-72 rounded-2xl" />
      <Button variant="ghost" onClick={() => onPhoto(null)}>Descartar e trocar foto</Button>
    </div>
  );
  return (
    <div className="flex flex-wrap gap-2">
      <Button onClick={() => void start()}>Abrir câmera</Button>
      <label className="pill min-h-11 cursor-pointer">Escolher da galeria<input type="file" accept="image/*" className="sr-only" onChange={(e) => void pick(e.target.files?.[0])} /></label>
    </div>
  );
}
