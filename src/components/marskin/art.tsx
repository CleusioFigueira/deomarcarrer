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

export function Vessel({ id, color }: { id: ProductId; color: string }) {
  const cream = "#F5EEDF";
  const label = (y: number) => (
    <g textAnchor="middle" fill="#000">
      <text x="100" y={y} fontFamily="Italiana, serif" fontSize="19" letterSpacing="1">
        MARSKIN
      </text>
      <text x="100" y={y + 16} fontFamily="Work Sans, sans-serif" fontSize="10">
        {products.find((p) => p.id === id)?.short}
      </text>
    </g>
  );
  return (
    <svg className="msk-vessel" viewBox="0 0 200 260" aria-hidden="true">
      {id === "gel" && (
        <>
          <rect x="78" y="18" width="44" height="14" rx="4" fill={color} />
          <rect x="92" y="32" width="16" height="26" fill={color} />
          <rect x="52" y="58" width="96" height="184" rx="20" fill={cream} />
          {label(146)}
          <rect x="52" y="190" width="96" height="10" fill={color} />
        </>
      )}
      {id === "serum" && (
        <>
          <rect x="88" y="14" width="24" height="46" rx="12" fill={color} />
          <rect x="74" y="56" width="52" height="30" rx="3" fill={cream} />
          <path d="M80 86h40c24 8 30 20 30 40v102a14 14 0 0 1-14 14H64a14 14 0 0 1-14-14V126c0-20 6-32 30-40Z" fill={color} />
          <rect x="60" y="138" width="80" height="62" fill={cream} />
          {label(167)}
        </>
      )}
      {id === "creme" && (
        <>
          <rect x="34" y="92" width="132" height="42" rx="8" fill={color} />
          <path d="M30 140h140v64a34 34 0 0 1-34 34H64a34 34 0 0 1-34-34Z" fill={cream} />
          {label(183)}
        </>
      )}
      {id === "manteiga" && (
        <>
          <rect x="42" y="52" width="116" height="34" rx="6" fill={cream} />
          <rect x="34" y="92" width="132" height="146" rx="16" fill={color} />
          <rect x="34" y="128" width="132" height="70" fill={cream} />
          {label(161)}
        </>
      )}
    </svg>
  );
}

export function Plant({ id, color }: { id: ProductId; color: string }) {
  return (
    <svg className="msk-plant" viewBox="0 0 200 200" aria-hidden="true" fill={color}>
      {id === "gel" && (
        <>
          <path d="M100 186C96 130 98 80 108 20" stroke={color} strokeWidth="3" fill="none" />
          {[36, 66, 96, 126].map((y, i) => (
            <g key={y}>
              <ellipse cx={72 + i} cy={y + 8} rx="25" ry="12" transform={`rotate(22 ${72 + i} ${y + 8})`} />
              <ellipse cx={134 - i * 2} cy={y} rx="25" ry="12" transform={`rotate(-24 ${134 - i * 2} ${y})`} />
            </g>
          ))}
        </>
      )}
      {id === "serum" && (
        <>
          <path d="M100 8v46" stroke={color} strokeWidth="4" />
          <path d="M100 48c34 0 48 40 48 74s-22 66-48 66-48-32-48-66 14-74 48-74Z" />
          <path d="M100 62v112M76 76c-12 30-12 62 2 90M124 76c12 30 12 62-2 90" stroke="#000" strokeOpacity=".35" strokeWidth="2" fill="none" />
        </>
      )}
      {id === "creme" && (
        <>
          <circle cx="72" cy="112" r="46" />
          <circle cx="134" cy="84" r="36" />
          <ellipse cx="68" cy="112" rx="15" ry="26" fill="#000" />
          <ellipse cx="68" cy="112" rx="8" ry="17" />
          <path d="M72 66C90 40 110 34 134 48" stroke={color} strokeWidth="4" fill="none" />
        </>
      )}
      {id === "manteiga" && (
        <>
          <ellipse cx="82" cy="100" rx="46" ry="66" transform="rotate(-18 82 100)" />
          <ellipse cx="80" cy="70" rx="17" ry="22" transform="rotate(-18 80 70)" fill="#F5EEDF" fillOpacity=".75" />
          <ellipse cx="140" cy="132" rx="30" ry="42" transform="rotate(30 140 132)" />
        </>
      )}
    </svg>
  );
}
