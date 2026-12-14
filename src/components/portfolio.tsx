import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowDown, ArrowUpRight, Instagram, Mail, MessageCircle, X } from "lucide-react";

const name = "Deomar Manuel Panzo";
const roleLines = ["Design gráfico", "Ilustração", "Audiovisual e Multimédia"];
const galleryFrames = Array.from({ length: 8 }, (_, index) => index + 1);

export function Portfolio() {
  const [introVisible, setIntroVisible] = useState(true);
  const [introCount, setIntroCount] = useState(3);
  const [curtainsOpen, setCurtainsOpen] = useState(false);
  const [selectedFrame, setSelectedFrame] = useState<number | null>(null);

  useEffect(() => {
    const revealTargets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      revealTargets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    revealTargets.forEach((target) => target.classList.add("reveal-ready"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
    );

    revealTargets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIntroVisible(false);
      return;
    }

    let remaining = 3;
    let closeTimeout: number | undefined;
    const countdown = window.setInterval(() => {
      remaining -= 1;
      if (remaining > 0) {
        setIntroCount(remaining);
        return;
      }

      window.clearInterval(countdown);
      setCurtainsOpen(true);
      closeTimeout = window.setTimeout(() => setIntroVisible(false), 500);
    }, 700);

    return () => {
      window.clearInterval(countdown);
      if (closeTimeout !== undefined) window.clearTimeout(closeTimeout);
    };
  }, []);

  return (
    <div className="portfolio-shell">
      {introVisible && (
        <div className={`cinema-intro${curtainsOpen ? " is-open" : ""}`}>
          <div className="curtain-panel curtain-panel-left" aria-hidden="true" />
          <div className="curtain-panel curtain-panel-right" aria-hidden="true" />
          <div className="cinema-count" role="status" aria-live="polite" aria-atomic="true">
            {introCount}
          </div>
          <button className="intro-skip" type="button" onClick={() => setIntroVisible(false)}>
            Saltar abertura
          </button>
        </div>
      )}

      <header className="site-header">
        <a className="site-name" href="#inicio" aria-label="Deomar Panzo, início">
          Deomar Panzo
        </a>
        <nav className="primary-nav" aria-label="Navegação principal">
          <a href="#sobre">Sobre</a>
          <a href="#projectos">Projectos</a>
          <a href="#galeria">Galeria</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="inicio" aria-labelledby="hero-title">
          <div className="hero-decoration" aria-hidden="true">
            <span className="hero-orbit" />
            <span className="hero-red-mark" />
            <span className="hero-vertical-note">PORTFÓLIO</span>
          </div>
          <div className="hero-copy">
            <p className="hero-kicker">Design · Ilustração · Audiovisual</p>
            <h1 className="hero-title" id="hero-title" aria-label={name}>
              {Array.from(name).map((letter, index) => (
                <span
                  aria-hidden="true"
                  className={letter === " " ? "name-space" : "name-letter"}
                  key={`${letter}-${index}`}
                  style={{ animationDelay: `${index * 0.045}s` }}
                >
                  {letter === " " ? "\u00a0" : letter}
                </span>
              ))}
            </h1>
            <ul className="hero-roles" aria-label="Áreas de trabalho">
              {roleLines.map((role, index) => (
                <li
                  className="typed-role"
                  key={role}
                  style={{ animationDelay: `${0.45 + index * 0.72}s` }}
                >
                  {role}
                </li>
              ))}
            </ul>
          </div>
          <a className="scroll-cue" href="#sobre">
            <span>Descer</span>
            <ArrowDown aria-hidden="true" size={17} strokeWidth={1.7} />
          </a>
          <div className="hero-index" aria-hidden="true">
            01 / 05
          </div>
        </section>

        <section className="about-section notebook-page" id="sobre" aria-labelledby="about-title">
          <div className="section-shell about-layout">
            <div className="about-copy" data-reveal="rise">
              <p className="section-kicker">Um pouco sobre mim</p>
              <h2 className="section-title ink-title" id="about-title">
                Sobre
              </h2>
              <p className="about-text">
                Sou angolana e vivo em Portugal. Estudei Design Gráfico na Escola Profissional de
                Braga entre 2023 e 2026, onde fiz dois estágios. Agora estudo Audiovisual e
                Multimédia.
              </p>
            </div>
            <figure className="portrait-card" data-reveal="mask">
              <div className="portrait-placeholder" role="img" aria-label="Espaço reservado para uma fotografia de Deomar">
                <span className="portrait-corner portrait-corner-top" aria-hidden="true" />
                <span className="portrait-corner portrait-corner-bottom" aria-hidden="true" />
                <span className="portrait-placeholder-label">Fotografia por adicionar</span>
              </div>
              <figcaption>Retrato</figcaption>
            </figure>
          </div>
        </section>

        <section className="projects-section section-shell" id="projectos" aria-labelledby="projects-title">
          <div className="section-heading" data-reveal="rise">
            <p className="section-kicker">Trabalhos seleccionados</p>
            <h2 className="section-title" id="projects-title">
              Projectos
            </h2>
          </div>
          <div className="projects-grid">
            <a
              className="project-card project-card-blog"
              data-reveal="slide"
              href="https://deomarpanzoblog.lovable.app"
              target="_blank"
              rel="noreferrer"
            >
              <div className="project-art blog-art" aria-hidden="true">
                <span className="project-art-small">Caderno de autora</span>
                <span className="project-art-title">Deomar<br />Panzo</span>
                <span className="project-art-line" />
              </div>
              <div className="project-card-copy">
                <div>
                  <p className="project-type">Blog</p>
                  <h3>O meu site de autora</h3>
                  <p>O meu site de autora, com os livros e ilustrações.</p>
                </div>
                <ArrowUpRight className="project-arrow" aria-hidden="true" size={22} strokeWidth={1.6} />
              </div>
            </a>

            <Link className="project-card project-card-marskin" data-reveal="slide" to="/marskin">
              <div className="project-art marskin-art" aria-hidden="true">
                <span className="marskin-art-orbit" />
                <span className="marskin-art-title">marskin</span>
                <span className="marskin-art-caption">skin care, study</span>
              </div>
              <div className="project-card-copy">
                <div>
                  <p className="project-type">Projecto de curso</p>
                  <h3>Marskin</h3>
                  <p>Marca de cosméticos fictícia criada num trabalho do curso.</p>
                </div>
                <ArrowUpRight className="project-arrow" aria-hidden="true" size={22} strokeWidth={1.6} />
              </div>
            </Link>
          </div>
        </section>

        <section className="gallery-section" id="galeria" aria-labelledby="gallery-title">
          <div className="section-shell gallery-heading" data-reveal="rise">
            <div>
              <p className="section-kicker">Imagens em sequência</p>
              <h2 className="section-title" id="gallery-title">
                Galeria
              </h2>
            </div>
            <p className="gallery-instruction">Deslize para percorrer a tira. Toque num espaço para ampliar.</p>
          </div>
          <div className="filmstrip" data-reveal="fade">
            <div className="filmstrip-track">
              {galleryFrames.map((frame) => {
                const frameNumber = String(frame).padStart(2, "0");
                return (
                  <div className="film-cell" key={frame}>
                    <button
                      aria-label={`Ampliar espaço reservado ${frameNumber}`}
                      className="film-frame"
                      type="button"
                      onClick={() => setSelectedFrame(frame)}
                    >
                      <span className={`placeholder-art tone-${(frame - 1) % 4}`} aria-hidden="true">
                        <span className="placeholder-sun" />
                        <span className="placeholder-caption">Fotografia</span>
                        <span className="placeholder-number">{frameNumber}</span>
                      </span>
                    </button>
                    <span className="film-frame-label">{frameNumber}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contacto" aria-labelledby="contact-title">
          <div className="section-shell contact-layout">
            <div className="contact-card" data-reveal="rise">
              <p className="section-kicker">Contacto</p>
              <h2 className="contact-question" id="contact-title" data-reveal="type">
                Vamos trabalhar juntos?
              </h2>
              <p className="contact-note">Escreva-me através de um destes canais.</p>
              <div className="contact-links">
                <a href="https://wa.me/351964689040" target="_blank" rel="noreferrer">
                  <MessageCircle aria-hidden="true" size={19} strokeWidth={1.7} />
                  <span>WhatsApp</span>
                  <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.7} />
                </a>
                <a href="mailto:deomarmanuel6@gmail.com">
                  <Mail aria-hidden="true" size={19} strokeWidth={1.7} />
                  <span>Email</span>
                  <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.7} />
                </a>
                <a href="https://www.instagram.com/coelho_ilustrado" target="_blank" rel="noreferrer">
                  <Instagram aria-hidden="true" size={19} strokeWidth={1.7} />
                  <span>Instagram</span>
                  <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.7} />
                </a>
              </div>
            </div>
            <div className="contact-side-note" data-reveal="fade">
              <span className="contact-side-mark" aria-hidden="true">DP</span>
              <p>Deomar Manuel Panzo</p>
              <span>Portugal</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>Deomar Manuel Panzo</span>
        <a href="#inicio">Voltar ao início <span aria-hidden="true">↑</span></a>
      </footer>

      <DialogPrimitive.Root
        open={selectedFrame !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedFrame(null);
        }}
      >
        {selectedFrame !== null && (
          <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay className="lightbox-overlay" />
            <DialogPrimitive.Content className="lightbox-content">
              <DialogPrimitive.Title className="lightbox-title">
                Fotografia {String(selectedFrame).padStart(2, "0")}
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="lightbox-description">
                Espaço reservado até serem adicionadas as fotografias.
              </DialogPrimitive.Description>
              <div className={`lightbox-placeholder tone-${(selectedFrame - 1) % 4}`} aria-hidden="true">
                <span className="placeholder-sun" />
                <span className="placeholder-caption">Fotografia</span>
                <span className="placeholder-number">{String(selectedFrame).padStart(2, "0")}</span>
              </div>
              <DialogPrimitive.Close asChild>
                <button className="lightbox-close" type="button">
                  <X aria-hidden="true" size={17} strokeWidth={1.8} />
                  <span>Fechar</span>
                </button>
              </DialogPrimitive.Close>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        )}
      </DialogPrimitive.Root>
    </div>
  );
}