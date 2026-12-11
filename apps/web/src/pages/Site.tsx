import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Spinner } from "../components/ui";
import { SiteView, type SiteContent, type SiteData } from "../components/SiteView";
import { api } from "../lib/api";
import { applyAppearance } from "../lib/theme";

type Payload = SiteData & { content: SiteContent; bannerUrl: string | null; gallery: string[]; bookingSlug: string | null };

/** Site público da barbearia (/s/:slug). */
export default function Site() {
  const { slug = "" } = useParams();
  const [d, setD] = useState<Payload | null>(null);
  const [missing, setMissing] = useState(false);
  useEffect(() => { api<Payload>(`/public/sites/${slug}`).then(setD).catch(() => setMissing(true)); }, [slug]);
  useEffect(() => {
    if (!d) return;
    applyAppearance({ theme: d.branding.theme, custom: d.branding.custom });
    document.title = `${d.content.headline} | ${d.organizationName}`;
    return () => applyAppearance(null);
  }, [d]);
  if (missing) return <main className="mx-auto max-w-md p-8 text-center"><h1 className="text-2xl font-extrabold">Site não encontrado</h1><p className="mt-2 text-mute">Este endereço não está publicado.</p></main>;
  if (!d) return <Spinner />;
  return <SiteView content={d.content} data={d} bannerSrc={d.bannerUrl} gallery={d.gallery} bookingHref={d.bookingSlug ? `/b/${d.bookingSlug}` : "/"} />;
}
