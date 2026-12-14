import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/marskin")({
  head: () => ({
    meta: [
      { title: "Marskin | Deomar Manuel Panzo" },
      {
        name: "description",
        content: "Página provisória do projecto académico Marskin, uma marca fictícia de cosméticos.",
      },
      { property: "og:title", content: "Marskin | Deomar Manuel Panzo" },
      {
        property: "og:description",
        content: "Página provisória do projecto académico Marskin, uma marca fictícia de cosméticos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MarskinPage,
});

function MarskinPage() {
  return (
    <main className="marskin-page">
      <header className="marskin-header">
        <Link className="back-link" to="/">
          Voltar ao portfólio
        </Link>
        <span className="marskin-header-label">Projecto de curso</span>
      </header>
      <section className="marskin-main" aria-labelledby="marskin-title">
        <p className="section-kicker">Marca fictícia de cosméticos</p>
        <h1 id="marskin-title">Marskin</h1>
        <p className="marskin-description">
          Marca de cosméticos fictícia criada num trabalho do curso.
        </p>
        <div className="marskin-note">
          <span className="marskin-note-index">01</span>
          <p>Esta página é provisória. O conteúdo do projecto será acrescentado mais tarde.</p>
        </div>
      </section>
      <footer className="marskin-footer">Deomar Manuel Panzo</footer>
    </main>
  );
}