import { pages } from "../data";
import Site from "../site";
const base = process.env.SITE_URL;
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(pages).map((p) => ({ slug: p ? p.split("/") : [] }));
}
type Props = { params: Promise<{ slug?: string[] }> };
export async function generateMetadata({ params }: Props) {
  const id = (await params).slug?.join("/") || "",
    [name, description] = pages[id],
    title = name + " | Espantalho Pneus Djalma Batista";
  const url = base && base + "/" + (id ? id + "/" : "");
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    robots: {
      index:
        !!base &&
        !id.startsWith("pneus/") &&
        !["privacidade", "termos", "orcamento"].includes(id),
      follow: !!base,
    },
    openGraph: {
      title,
      description,
      locale: "pt_BR",
      type: "website",
      url,
      images: base ? [base + "/hero.webp"] : [],
    },
  };
}
export default async function Page({ params }: Props) {
  const id = (await params).slug?.join("/") || "";
  const business = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: "Espantalho Pneus Djalma Batista",
    url: base,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. Djalma Batista, 369, Parque Dez de Novembro",
      addressLocality: "Manaus",
      addressRegion: "AM",
      postalCode: "69050-010",
      addressCountry: "BR",
    },
    sameAs: ["https://www.instagram.com/espantalhopneusdjalma/"],
    areaServed: "Manaus",
  };
  return (
    <>
      {!id && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }}
        />
      )}
      <Site id={id} />
    </>
  );
}
