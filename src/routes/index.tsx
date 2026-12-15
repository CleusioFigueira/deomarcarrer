import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Deomar Manuel Panzo | Portfólio" },
      {
        name: "description",
        content: "Portfólio de Deomar Manuel Panzo, com trabalhos de design, ilustração e audiovisual.",
      },
      { property: "og:title", content: "Deomar Manuel Panzo | Portfólio" },
      {
        property: "og:description",
        content: "Trabalhos de design gráfico, ilustração e audiovisual de Deomar Manuel Panzo.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:locale", content: "pt_PT" },
      { property: "og:image", content: `${SITE_URL}/og-image.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Deomar Manuel Panzo, design gráfico, ilustração e audiovisual." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/og-image.jpg` },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
  }),
  component: Index,
});

function Index() {
  return <Portfolio />;
}
