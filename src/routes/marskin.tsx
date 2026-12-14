import { createFileRoute } from "@tanstack/react-router";

import { MarskinPage } from "@/components/marskin/marskin";
import marskinCss from "@/components/marskin/marskin.css?url";

const description = "Marca fictícia de cosméticos com ingredientes africanos, criada num trabalho do curso.";

export const Route = createFileRoute("/marskin")({
  head: () => ({
    meta: [
      { title: "Marskin Cosméticos" },
      { name: "description", content: description },
      { property: "og:title", content: "Marskin Cosméticos" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: marskinCss },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Italiana&display=swap" },
    ],
  }),
  component: MarskinPage,
});
