import { createFileRoute } from "@tanstack/react-router";

import { MarskinPage } from "@/components/marskin/marskin";
import { SITE_URL } from "@/lib/site";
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
      { property: "og:url", content: `${SITE_URL}/marskin` },
      { property: "og:locale", content: "pt_PT" },
      { property: "og:image", content: `${SITE_URL}/og-marskin.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Marskin Cosméticos, produtos com ingredientes africanos." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/og-marskin.jpg` },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/marskin` },
      { rel: "stylesheet", href: marskinCss },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Italiana&display=swap" },
    ],
  }),
  component: MarskinPage,
});
