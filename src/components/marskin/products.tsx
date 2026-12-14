export type ProductId = "gel" | "serum" | "creme" | "manteiga";

export const products = [
  {
    id: "gel" as const,
    name: "Gel de limpeza de moringa",
    short: "moringa",
    ingredient: "Moringa",
    origin: "Das sementes da moringa tira-se um óleo leve, usado há muito no cuidado da pele.",
    use: "Massajar no rosto húmido e enxaguar.",
    texture: "Gel fresco e transparente.",
    color: "#8AA862",
  },
  {
    id: "serum" as const,
    name: "Sérum de múcua",
    short: "múcua",
    ingredient: "Múcua",
    origin: "A múcua é o fruto do imbondeiro. Tem uma polpa clara e muitas sementes.",
    use: "Três gotas no rosto limpo, antes do protetor solar.",
    texture: "Líquido fino, de absorção rápida.",
    color: "#D6B276",
  },
  {
    id: "creme" as const,
    name: "Creme de noite de mafura",
    short: "mafura",
    ingredient: "Mafura",
    origin: "A mafura é uma árvore africana. As sementes dão um óleo rico.",
    use: "Aplicar no rosto e no pescoço antes de dormir.",
    texture: "Creme denso e macio.",
    color: "#C4644A",
  },
  {
    id: "manteiga" as const,
    name: "Manteiga corporal de karité",
    short: "karité",
    ingredient: "Karité",
    origin: "A manteiga vem das nozes do karité, uma árvore da savana africana.",
    use: "Aquecer nas mãos e espalhar na pele ainda húmida.",
    texture: "Manteiga sólida que derrete ao toque.",
    color: "#E3C68B",
  },
];

export function Vessel({ id }: { id: ProductId }) {
  return (
    <img className="msk-vessel" src={`/images/marskin-${id}.webp`} alt="" width={560} height={700} />
  );
}
