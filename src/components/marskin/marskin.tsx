import { Link } from "@tanstack/react-router";
import { ArrowLeft, Check, MessageCircle, Moon, RotateCcw, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Vessel, products, type ProductId } from "./products";

const headline = "Cuidado que começa na árvore.";

const rituals = {
  manha: [
    { id: "gel" as const, step: "Primeiro, limpar" },
    { id: "serum" as const, step: "Depois, o sérum" },
  ],
  noite: [
    { id: "gel" as const, step: "Primeiro, limpar" },
    { id: "creme" as const, step: "Depois, o creme" },
    { id: "manteiga" as const, step: "No fim, o corpo" },
  ],
};

const questions: { text: string; answers: { label: string; id: ProductId }[] }[] = [
  {
    text: "O que procura primeiro?",
    answers: [
      { label: "Pele limpa", id: "gel" },
      { label: "Luminosidade", id: "serum" },
      { label: "Conforto", id: "creme" },
      { label: "Corpo macio", id: "manteiga" },
    ],
  },
  {
    text: "Quando cuida da pele?",
    answers: [
      { label: "De manhã", id: "serum" },
      { label: "À noite", id: "creme" },
      { label: "Depois do banho", id: "manteiga" },
      { label: "Ao chegar a casa", id: "gel" },
    ],
  },
  {
    text: "Que textura prefere?",
    answers: [
      { label: "Gel", id: "gel" },
      { label: "Líquida", id: "serum" },
      { label: "Creme", id: "creme" },
      { label: "Manteiga", id: "manteiga" },
    ],
  },
];

const find = (id: ProductId) => products.find((p) => p.id === id)!;

function Journey() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  // Vertical scroll drives the horizontal film.
  useEffect(() => {
    const section = ref.current;
    const strip = track.current;
    if (!section || !strip) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    section.classList.add("is-pinned");
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -rect.top / distance));
      strip.style.transform = `translate3d(${-progress * (products.length - 1) * 100}vw, 0, 0)`;
      section.style.setProperty("--progress", String(progress));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="msk-journey" ref={ref} aria-label="Da origem ao frasco">
      <div className="msk-stage">
        <h2>Da origem ao frasco</h2>
        <div className="msk-track" ref={track}>
          {products.map((p) => (
            <article className="msk-slide" key={p.id}>
              <img
                className="msk-scene"
                src={`/images/marskin-${p.id}-origem.webp`}
                alt={`${p.name} com ${p.ingredient.toLowerCase()}`}
                width={800}
                height={760}
              />
              <h3>{p.ingredient}</h3>
              <p>{p.origin}</p>
            </article>
          ))}
        </div>
        <div className="msk-progress" aria-hidden="true" />
      </div>
    </section>
  );
}

function Ritual() {
  const [time, setTime] = useState<keyof typeof rituals>("manha");
  return (
    <section className={`msk-ritual is-${time}`} aria-labelledby="ritual-title">
      <div className="msk-shell">
        <h2 id="ritual-title">O seu ritual</h2>
        <div className="msk-switch" role="group" aria-label="Momento do dia">
          <button type="button" aria-pressed={time === "manha"} onClick={() => setTime("manha")}>
            <Sun size={17} aria-hidden="true" /> Manhã
          </button>
          <button type="button" aria-pressed={time === "noite"} onClick={() => setTime("noite")}>
            <Moon size={17} aria-hidden="true" /> Noite
          </button>
        </div>
        <ol className="msk-steps" key={time}>
          {rituals[time].map(({ id, step }) => (
            <li key={id}>
              <Vessel id={id} />
              <div>
                <h3>{step}</h3>
                <p>{find(id).name}</p>
                <p>{find(id).use}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Explore({ selected, onSelect }: { selected: ProductId; onSelect: (id: ProductId) => void }) {
  const [point, setPoint] = useState<"origin" | "texture" | "use">("origin");
  const product = find(selected);
  const points = [
    { key: "origin" as const, label: "Origem" },
    { key: "texture" as const, label: "Textura" },
    { key: "use" as const, label: "Como usar" },
  ];
  return (
    <section className="msk-explore msk-shell" id="produtos" aria-labelledby="explore-title">
      <h2 id="explore-title">Explore o frasco</h2>
      <div className="msk-tabs" role="group" aria-label="Produto">
        {products.map((p) => (
          <button key={p.id} type="button" aria-pressed={p.id === selected} onClick={() => onSelect(p.id)}>
            {p.ingredient}
          </button>
        ))}
      </div>
      <div className="msk-hotspots" key={selected}>
        <Vessel id={selected} />
        {points.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`msk-dot is-${item.key}`}
            aria-pressed={point === item.key}
            onClick={() => setPoint(item.key)}
          >
            <span>{item.label}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <h3>{product.name}</h3>
        <p>{product[point]}</p>
      </div>
    </section>
  );
}

function Quiz({ onResult }: { onResult: (id: ProductId) => void }) {
  const [answers, setAnswers] = useState<ProductId[]>([]);
  const question = questions[answers.length];
  // Most voted product wins; a tie goes to the first answer.
  const result = question
    ? null
    : [...answers].sort((a, b) => answers.filter((x) => x === b).length - answers.filter((x) => x === a).length)[0];

  return (
    <section className="msk-quiz" aria-labelledby="quiz-title">
      <div className="msk-shell">
        <h2 id="quiz-title">Encontre o seu ritual</h2>
        {question ? (
          <div key={answers.length} className="msk-question">
            <p>{question.text}</p>
            <div className="msk-answers">
              {question.answers.map((answer) => (
                <button
                  key={answer.label}
                  type="button"
                  onClick={() => {
                    const next = [...answers, answer.id];
                    setAnswers(next);
                  }}
                >
                  {answer.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          result && (
            <div className="msk-result" role="status">
              <Vessel id={result} />
              <h3>{find(result).name}</h3>
              <p>{find(result).use}</p>
              <a href="#encomenda" onClick={() => onResult(result)}>
                Encomendar este produto
              </a>
              <button type="button" onClick={() => setAnswers([])}>
                <RotateCcw size={16} aria-hidden="true" /> Recomeçar
              </button>
            </div>
          )
        )}
      </div>
    </section>
  );
}

function Order({ selected, onSelect }: { selected: ProductId; onSelect: (id: ProductId) => void }) {
  const [sent, setSent] = useState(false);
  const product = find(selected);
  return (
    <section className="msk-order msk-shell" id="encomenda" aria-labelledby="order-title">
      <h2 id="order-title">Encomenda</h2>
      <p>Esta é uma demonstração. Nenhuma mensagem é enviada.</p>
      <label htmlFor="msk-product">Produto</label>
      <select
        id="msk-product"
        value={selected}
        onChange={(event) => {
          onSelect(event.target.value as ProductId);
          setSent(false);
        }}
      >
        {products.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>
      <button type="button" className="msk-send" onClick={() => setSent(true)}>
        <MessageCircle size={19} aria-hidden="true" /> Pedir por WhatsApp
      </button>
      <div aria-live="polite">
        {sent && (
          <div className="msk-chat">
            <p>Olá! Gostaria de encomendar: {product.name}.</p>
            <p>
              <Check size={16} aria-hidden="true" /> Pedido simulado com sucesso.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export function MarskinPage() {
  const [selected, setSelected] = useState<ProductId>("serum");
  const [typed, setTyped] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(headline);
      return;
    }
    let index = 0;
    let timer = window.setTimeout(function type() {
      index += 1;
      setTyped(headline.slice(0, index));
      if (index < headline.length) timer = window.setTimeout(type, 65);
    }, 1500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="msk">
      <header className="msk-header">
        <Link to="/">
          <ArrowLeft size={16} aria-hidden="true" /> Voltar ao portfólio
        </Link>
        <a href="#encomenda">Encomendar</a>
      </header>

      <section className="msk-hero" aria-labelledby="msk-title">
        <div className="msk-logo">
          <img src="/images/marskin-logo.webp" alt="Marskin Cosméticos" width={1600} height={1131} />
        </div>
        <h1 id="msk-title" aria-label={headline}>
          <span className="msk-reserve" aria-hidden="true">
            {headline}
          </span>
          <span className="msk-typed" aria-hidden="true">
            {typed}
          </span>
        </h1>
        <div className="msk-lineup">
          {products.map((p) => (
            <Vessel key={p.id} id={p.id} />
          ))}
        </div>
      </section>

      <Journey />
      <Ritual />
      <Explore selected={selected} onSelect={setSelected} />
      <Quiz onResult={setSelected} />
      <Order selected={selected} onSelect={setSelected} />

      <footer className="msk-footer">
        Marca fictícia criada por Deomar Manuel Panzo num trabalho do curso.
      </footer>
    </main>
  );
}
