import { loja } from "./store";
type Photo = { src: string; alt: string; width: number; height: number };
const library: Record<string, [number, number, string]> = {
  "pneus-reais": [1000, 1000, "Pneu em pé diante de pilhas de pneus"],
  focus: [
    1600,
    1200,
    "Alinhador preso à roda traseira de um Ford Focus prateado",
  ],
  hero: [1942, 809, "Frente e roda de um esportivo cinza sob luz dourada"],
  rim: [1942, 809, "Roda de raios prateados em carro cinza ao anoitecer"],
  tread: [1942, 809, "Detalhe dos sulcos de um pneu com gotas de água"],
  alinhamento: [
    1536,
    1024,
    "Equipamento de alinhamento fixado à roda de um automóvel",
  ],
  "troca-de-oleo": [1536, 1024, "Óleo sendo colocado no motor de um carro"],
  9: [1080, 721, "SUV branco em estrada de terra entre plantas baixas"],
  10: [1280, 720, "Conversível branco visto de frente e de lado"],
  11: [640, 480, "Carro elétrico cinza ligado a um carregador"],
  13: [1080, 752, "Dois furgões brancos sob céu azul"],
  14: [628, 742, "Detalhe dos raios de uma roda sob luz alaranjada"],
  23: [888, 592, "Pneu e roda de acabamento escuro em carro cinza"],
  24: [1280, 960, "Veículo cinza junto a uma estação de recarga"],
};
export function Media({
  name,
  above = false,
  className,
}: {
  name: string | number;
  above?: boolean;
  className?: string;
}) {
  const [width, height, alt] = library[name];
  return (
    <img
      src={"/" + name + ".webp"}
      alt={alt}
      width={width}
      height={height}
      loading={above ? "eager" : "lazy"}
      fetchPriority={above ? "high" : "auto"}
      className={className}
    />
  );
}
export function RealImage({ slot }: { slot: keyof typeof loja.fotos }) {
  const f = loja.fotos[slot] as Photo | null;
  if (
    !f?.src?.startsWith("/imagens-reais/") ||
    !f.alt?.trim() ||
    !f.width ||
    !f.height
  )
    return null;
  return (
    <img
      className="real"
      src={f.src}
      width={f.width}
      height={f.height}
      alt={f.alt}
      loading="lazy"
    />
  );
}
