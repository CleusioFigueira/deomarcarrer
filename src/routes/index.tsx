import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio";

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
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Portfolio />;
}
