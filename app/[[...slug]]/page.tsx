import { pages } from "../data";
import Site from "../site";
import { contacts, loja } from "../store";
import { maps } from "../data";
const base = process.env.SITE_URL || "https://espantalho-prototipo1.vercel.app";
const preview = base + "/compartilhar.webp";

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
        !!process.env.SITE_URL &&
        !/^(pneus\/.+|termos|privacidade|orcamento)/.test(id),
      follow: !!process.env.SITE_URL,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [preview],
    },
    openGraph: {
      title,
      description,
      locale: "pt_BR",
      type: "website",
      url,
      images: [
        {
          url: preview,
          width: 1200,
          height: 630,
          type: "image/webp",
          alt: "Espantalho Pneus Djalma Batista — roda dianteira de um carro esportivo",
        },
      ],
    },
  };
}
export default async function Page({ params }: Props) {
  const id = (await params).slug?.join("/") || "";
  const business = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: "Espantalho Pneus Djalma Batista",
    url: base + "/",
    telephone: loja.telefone || "+" + contacts[0],
    hasMap: maps,
    image: preview,
    logo: base + "/logo.webp",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Atendimento via WhatsApp",
      url: "https://wa.me/" + contacts[0],
      telephone: "+" + contacts[0],
    },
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
        <link
          rel="preload"
          as="image"
          href="/compartilhar.webp"
          media="(max-width: 700px)"
          fetchPriority="high"
        />
      )}
      {!id && (
        <link
          rel="preload"
          as="image"
          href="/hero.webp"
          media="(min-width: 701px)"
          fetchPriority="high"
        />
      )}
      {!id && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(business).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <Site id={id} />
    </>
  );
}
