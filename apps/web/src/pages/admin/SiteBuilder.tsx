import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowUp, Eye, EyeOff, ExternalLink, ImagePlus, Trash2 } from "lucide-react";
import { SECTION_LABEL, SiteView, type SiteContent, type SiteData } from "../../components/SiteView";
import { Button, Card, Field, Input, Notice, Spinner, Textarea, useAsync } from "../../components/ui";
import { api, errMsg } from "../../lib/api";
import { orgPath, useAdmin } from "./ctx";

interface Img { id: string; kind: "banner" | "gallery"; src: string }
interface State {
  site: { slug: string; status: "draft" | "published"; publishedAt: string | null; draft: SiteContent; hasChanges: boolean } | null;
  suggestion: SiteContent; suggestedSlug: string | null; siteBaseDomain: string | null; images: Img[]; data: SiteData;
}

/** Reduz a foto no navegador (largura máx. 1000 px) até caber no limite do servidor. */
async function shrink(file: File, maxSide: number): Promise<{ mime: "image/jpeg"; data: string }> {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
  const cv = document.createElement("canvas");
  cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
  cv.getContext("2d")!.drawImage(bmp, 0, 0, cv.width, cv.height);
  for (const q of [0.82, 0.68, 0.55, 0.42, 0.3]) {
    const d = cv.toDataURL("image/jpeg", q).split(",")[1]!;
    if (d.length <= 170000) return { mime: "image/jpeg", data: d };
  }
  throw new Error("Imagem pesada demais; escolha outra.");
}
const slugify = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 50);

export function SiteBuilder() {
  const { orgId } = useAdmin();
  const [st, setSt] = useState<State | null>(null);
  const [draft, setDraft] = useState<SiteContent | null>(null);
  const [slug, setSlug] = useState("");
  const [tab, setTab] = useState<"edit" | "preview">("edit");
  const [msg, setMsg] = useState<string | null>(null);
  const { busy, error, setError, run } = useAsync();
  const base = orgPath(orgId, "/site");
  const fileBanner = useRef<HTMLInputElement>(null);
  const fileGallery = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    try { const r = await api<State>(base, { auth: true }); setSt(r); setDraft(r.site?.draft ?? null); setSlug((s) => s || r.suggestedSlug || ""); }
    catch (e) { setError(errMsg(e)); }
  }, [base, setError]);
  useEffect(() => { void load(); }, [load]);

  const dirty = useMemo(() => !!st?.site && JSON.stringify(draft) !== JSON.stringify(st.site.draft), [draft, st]);
  if (!st) return error ? <Notice kind="error">{error}</Notice> : <Spinner />;

  // ---------- Assistente: criar ----------
  if (!st.site || !draft) {
    return (
      <div className="space-y-4">
        <div><h1 className="text-2xl font-bold">Site da barbearia</h1><p className="text-sm text-mute">Seu site profissional, pronto em um minuto, usando os dados que você já cadastrou.</p></div>
        {error && <Notice kind="error">{error}</Notice>}
        <Card className="space-y-3">
          <h2 className="font-semibold">Já temos estes dados</h2>
          <ul className="list-disc space-y-1 pl-5 text-sm text-mute">
            <li>{st.data.organizationName}{st.data.branding.logo ? " (com logotipo)" : ""}</li>
            <li>{st.data.services.length} serviços com preço · {st.data.team.length} profissionais</li>
            <li>{st.data.units[0]?.address ?? "Endereço ainda não cadastrado"} · {st.data.units[0]?.phone ?? "telefone não cadastrado"}</li>
          </ul>
          <Field label="Endereço do site" hint={`${st.siteBaseDomain ? `https://${slug || "seu-nome"}.${st.siteBaseDomain}` : `${location.origin}/s/${slug || "seu-nome"}`} — só letras minúsculas, números e hífen.`}>
            <Input value={slug} onChange={(e) => setSlug(slugify(e.target.value))} placeholder="minha-barbearia" />
          </Field>
          <Button disabled={busy || slug.length < 3} onClick={async () => { if (await run(() => api(base, { method: "POST", auth: true, body: { slug } }))) await load(); }}>Criar site</Button>
        </Card>
      </div>
    );
  }

  const site = st.site;
  const set = (patch: Partial<SiteContent>) => { setMsg(null); setDraft({ ...draft, ...patch }); };
  const imgs = st.images;
  const banner = imgs.find((i) => i.id === draft.bannerImageId) ?? imgs.find((i) => i.kind === "banner");
  const gallery = imgs.filter((i) => i.kind === "gallery");
  const url = st.siteBaseDomain ? `https://${site.slug}.${st.siteBaseDomain}` : `${location.origin}/s/${site.slug}`;
  const saveDraft = async () => { if (await run(() => api(`${base}/draft`, { method: "PUT", auth: true, body: draft }))) { setMsg("Rascunho salvo."); await load(); return true; } return false; };
  const move = (i: number, d: -1 | 1) => { const a = [...draft.sections]; const j = i + d; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j]!, a[i]!]; set({ sections: a }); };
  const upload = async (kind: "banner" | "gallery", f: File | undefined) => {
    if (!f) return;
    try { const im = await shrink(f, kind === "banner" ? 1400 : 900); if (await run(() => api(`${base}/images`, { method: "POST", auth: true, body: { kind, ...im } }))) await load(); }
    catch (e) { setError(errMsg(e)); }
  };
  const previewData = st.data;
  const previewContent = { ...draft, bannerImageId: banner?.id ?? null };

  const editor = (
    <div className="space-y-4">
      <Card className="space-y-3">
        <h2 className="font-semibold">Textos</h2>
        <Field label="Título principal"><Input maxLength={80} value={draft.headline} onChange={(e) => set({ headline: e.target.value })} /></Field>
        <Field label="Subtítulo"><Input maxLength={160} value={draft.subheadline ?? ""} onChange={(e) => set({ subheadline: e.target.value || null })} /></Field>
        <Field label="Sobre a barbearia" hint="Aparece na seção “Sobre nós” (ative abaixo)."><Textarea rows={4} maxLength={600} value={draft.about ?? ""} onChange={(e) => set({ about: e.target.value || null })} /></Field>
        <Field label="Texto do botão de agendar"><Input maxLength={30} value={draft.ctaLabel} onChange={(e) => set({ ctaLabel: e.target.value })} /></Field>
      </Card>
      <Card className="space-y-3">
        <h2 className="font-semibold">Informações comerciais</h2>
        <Field label="WhatsApp (com DDI)" hint="Ex.: 5571999990000"><Input inputMode="numeric" value={draft.whatsapp ?? ""} onChange={(e) => set({ whatsapp: e.target.value.replace(/\D/g, "") || null })} /></Field>
        <Field label="Endereço"><Input maxLength={200} value={draft.address ?? ""} onChange={(e) => set({ address: e.target.value || null })} /></Field>
        <Field label="Observação de horário" hint="Os horários vêm da agenda dos profissionais; use para avisos (ex.: feriados)."><Input maxLength={200} value={draft.hoursNote ?? ""} onChange={(e) => set({ hoursNote: e.target.value || null })} /></Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Instagram (usuário)"><Input autoCapitalize="none" maxLength={30} value={draft.instagram ?? ""} onChange={(e) => set({ instagram: e.target.value.replace(/^@/, "") || null })} /></Field>
          <Field label="Facebook (página)"><Input autoCapitalize="none" maxLength={50} value={draft.facebook ?? ""} onChange={(e) => set({ facebook: e.target.value || null })} /></Field>
        </div>
        <Field label="Descrição para o Google e redes sociais" hint="Até 160 caracteres."><Input maxLength={160} value={draft.seoDescription ?? ""} onChange={(e) => set({ seoDescription: e.target.value || null })} /></Field>
      </Card>
      <Card className="space-y-3">
        <h2 className="font-semibold">Fotos</h2>
        <div className="flex flex-wrap items-center gap-3">
          {banner ? <img src={banner.src} alt="Banner atual" className="h-20 w-36 rounded-xl object-cover" /> : <div className="grid h-20 w-36 place-items-center rounded-xl bg-white/10 text-xs text-mute">Sem banner</div>}
          <input ref={fileBanner} type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(e) => { void upload("banner", e.target.files?.[0]); e.target.value = ""; }} />
          <Button variant="ghost" disabled={busy} onClick={() => fileBanner.current?.click()}><ImagePlus size={15} className="mr-1 inline" />{banner ? "Trocar banner" : "Enviar banner"}</Button>
          {banner && <Button variant="ghost" disabled={busy} onClick={async () => { if (await run(() => api(`${base}/images/${banner.id}`, { method: "DELETE", auth: true }))) await load(); }}><Trash2 size={15} className="mr-1 inline" />Remover</Button>}
        </div>
        <div className="text-sm font-medium">Galeria ({gallery.length}/8)</div>
        <div className="grid grid-cols-4 gap-2">{gallery.map((g) => (
          <div key={g.id} className="relative"><img src={g.src} alt="" className="aspect-square w-full rounded-xl object-cover" />
            <button type="button" aria-label="Remover foto" className="absolute right-1 top-1 grid size-8 place-items-center rounded-full bg-black/70 text-white" onClick={async () => { if (await run(() => api(`${base}/images/${g.id}`, { method: "DELETE", auth: true }))) await load(); }}><Trash2 size={14} /></button></div>))}</div>
        <input ref={fileGallery} type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(e) => { void upload("gallery", e.target.files?.[0]); e.target.value = ""; }} />
        <Button variant="ghost" disabled={busy || gallery.length >= 8} onClick={() => fileGallery.current?.click()}><ImagePlus size={15} className="mr-1 inline" />Adicionar foto</Button>
        <p className="text-xs text-mute">As fotos são reduzidas automaticamente e só PNG, JPEG ou WebP são aceitos.</p>
      </Card>
      <Card className="space-y-1">
        <h2 className="font-semibold">Seções (ordem e visibilidade)</h2>
        {draft.sections.map((s, i) => (
          <div key={s.key} className="flex items-center gap-2 py-1">
            <span className={`mr-auto ${s.visible ? "" : "text-mute line-through"}`}>{SECTION_LABEL[s.key]}</span>
            <button type="button" className="chip" aria-label={`Subir ${SECTION_LABEL[s.key]}`} disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp size={14} /></button>
            <button type="button" className="chip" aria-label={`Descer ${SECTION_LABEL[s.key]}`} disabled={i === draft.sections.length - 1} onClick={() => move(i, 1)}><ArrowDown size={14} /></button>
            <button type="button" className="chip" aria-pressed={s.visible} onClick={() => set({ sections: draft.sections.map((x) => (x.key === s.key ? { ...x, visible: !x.visible } : x)) })}>{s.visible ? <><Eye size={14} />Visível</> : <><EyeOff size={14} />Oculta</>}</button>
          </div>))}
        <p className="text-xs text-mute">O layout (cores) do site acompanha o escolhido em Aparência.</p>
      </Card>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="mr-auto"><h1 className="text-2xl font-bold">Site da barbearia</h1>
          <p className="text-sm text-mute">{site.status === "published" ? <>Publicado em <a className="underline" href={url} target="_blank" rel="noreferrer">{url.replace(/^https?:\/\//, "")}</a></> : "Rascunho: ainda não está no ar."}{site.status === "published" && (dirty || site.hasChanges) ? " · há alterações não publicadas" : ""}</p></div>
      </div>
      {error && <Notice kind="error">{error}</Notice>}
      {msg && <Notice kind="ok">{msg}</Notice>}
      <div className="flex flex-wrap gap-2">
        <Button variant="ghost" disabled={busy || !dirty} onClick={saveDraft}>Salvar rascunho</Button>
        <Button disabled={busy} onClick={async () => { if (dirty && !(await saveDraft())) return; if (await run(() => api(`${base}/publish`, { method: "POST", auth: true }))) { setMsg("Site publicado!"); await load(); } }}>{site.status === "published" ? "Publicar alterações" : "Publicar"}</Button>
        {site.status === "published" && <Button variant="ghost" disabled={busy} onClick={async () => { if (confirm("Tirar o site do ar? O endereço deixa de funcionar até você publicar de novo.") && await run(() => api(`${base}/unpublish`, { method: "POST", auth: true }))) { setMsg("Site despublicado."); await load(); } }}>Despublicar</Button>}
        {site.status === "published" && <a className="chip" href={url} target="_blank" rel="noreferrer"><ExternalLink size={14} />Abrir site</a>}
      </div>
      <div className="flex gap-2 lg:hidden" role="tablist">
        <button role="tab" aria-selected={tab === "edit"} className={`chip ${tab === "edit" ? "!border-amber" : ""}`} onClick={() => setTab("edit")}>Editar</button>
        <button role="tab" aria-selected={tab === "preview"} className={`chip ${tab === "preview" ? "!border-amber" : ""}`} onClick={() => setTab("preview")}>Prévia</button>
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
        <div className={tab === "preview" ? "hidden lg:block" : ""}>{editor}</div>
        <div className={`${tab === "edit" ? "hidden lg:block" : ""} lg:sticky lg:top-4 lg:self-start`}>
          <div className="text-xs text-mute">Prévia em tempo real (o botão Agendar abre o fluxo real)</div>
          <div className="relative mt-1 max-h-[78vh] overflow-y-auto rounded-2xl border border-white/15">
            <SiteView preview content={previewContent} data={previewData} bannerSrc={banner?.src ?? null} gallery={gallery.map((g) => g.src)} bookingHref={`/b/${st.data.units[0]?.slug ?? ""}`} />
          </div>
        </div>
      </div>
    </div>
  );
}
