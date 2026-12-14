import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowDown, ArrowUpRight, Instagram, Mail, MessageCircle, X } from "lucide-react";
import marskinLogo from "@/assets/marskin-logo.jpg.asset.json";
import deomarPortrait from "@/assets/deomar-portrait.jpg.asset.json";
import portraitStudy from "@/assets/gallery-portrait-study.jpg.asset.json";
import benchStudy from "@/assets/gallery-bench-study.jpg.asset.json";
import streetMural from "@/assets/gallery-street-mural.jpg.asset.json";
import pinkStudy from "@/assets/gallery-pink-study.jpg.asset.json";
import monochromeStudy from "@/assets/gallery-monochrome-study.jpg.asset.json";

const name = "Deomar Manuel Panzo";
const nameLines = ["Deomar Manuel", "Panzo"];
const roleLines = ["Design gráfico", "Ilustração", "Audiovisual e Multimédia"];
const contactCopy = "Vamos trabalhar juntos?";
const galleryImages = [
  {
    src: portraitStudy.url,
    alt: "Composição gráfica com retrato a preto e branco.",
    width: 872,
    height: 521,
  },
  {
    src: benchStudy.url,
    alt: "Composição fotográfica a preto e branco com figura sentada.",
    width: 1920,
    height: 1080,
  },
  {
    src: streetMural.url,
    alt: "Fotografia de uma rua com um mural colorido.",
    width: 1920,
    height: 1279,
  },
  {
    src: pinkStudy.url,
    alt: "Retrato desfocado com marcas cor-de-rosa sobre a imagem.",
    width: 1920,
    height: 1279,
  },
  {
    src: monochromeStudy.url,
    alt: "Composição a preto e branco com retrato central e sobreposições.",
    width: 1920,
    height: 1080,
  },
];

export function Portfolio() {
  const [introVisible, setIntroVisible] = useState(true);
  const [introCount, setIntroCount] = useState(3);
  const [curtainsOpen, setCurtainsOpen] = useState(false);
  const [introFinished, setIntroFinished] = useState(false);
  const [roleText, setRoleText] = useState("");
  const [roleAnimating, setRoleAnimating] = useState(false);
  const [contactStarted, setContactStarted] = useState(false);
  const [contactText, setContactText] = useState("");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [selectedImage, setSelectedImage] = useState<(typeof galleryImages)[number] | null>(null);
  const roleCursor = useRef({ roleIndex: 0, characterIndex: 0, deleting: false });
  const contactTitleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!reducedMotion) return;
    setRoleAnimating(false);
    setRoleText(roleLines[0] ?? "");
    if (contactStarted) setContactText(contactCopy);
  }, [reducedMotion, contactStarted]);

  useEffect(() => {
    if (!introFinished) return;

    const revealTargets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      revealTargets.forEach((target) => target.classList.add("is-visible"));
      setContactStarted(true);
      return;
    }

    revealTargets.forEach((target) => target.classList.add("reveal-ready"));
    const contactTitle = contactTitleRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === contactTitle) {
              setContactStarted(true);
              observer.unobserve(entry.target);
              return;
            }

            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
    );

    revealTargets.forEach((target) => observer.observe(target));
    if (contactTitle) observer.observe(contactTitle);
    return () => observer.disconnect();
  }, [introFinished]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIntroVisible(false);
      setIntroFinished(true);
      return;
    }

    const showTwo = window.setTimeout(() => setIntroCount(2), 800);
    const showOne = window.setTimeout(() => setIntroCount(1), 1600);
    const openCurtains = window.setTimeout(() => setCurtainsOpen(true), 2400);
    const finishIntro = window.setTimeout(() => {
      setIntroVisible(false);
      setIntroFinished(true);
    }, 3000);

    return () => {
      window.clearTimeout(showTwo);
      window.clearTimeout(showOne);
      window.clearTimeout(openCurtains);
      window.clearTimeout(finishIntro);
    };
  }, []);

  useEffect(() => {
    if (!introFinished) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRoleText(roleLines[0] ?? "");
      return;
    }

    setRoleAnimating(true);
  }, [introFinished]);

  useEffect(() => {
    if (!introFinished || !roleAnimating || reducedMotion) return;

    let timer: number | undefined;
    const tick = () => {
      const cursor = roleCursor.current;
      const currentRole = roleLines[cursor.roleIndex] ?? roleLines[0] ?? "";
      const characters = Array.from(currentRole);

      if (!cursor.deleting) {
        cursor.characterIndex += 1;
        setRoleText(characters.slice(0, cursor.characterIndex).join(""));
        if (cursor.characterIndex === characters.length) {
          cursor.deleting = true;
          timer = window.setTimeout(tick, 1500);
          return;
        }
        timer = window.setTimeout(tick, 70);
        return;
      }

      if (cursor.characterIndex > 0) {
        cursor.characterIndex -= 1;
        setRoleText(characters.slice(0, cursor.characterIndex).join(""));
        timer = window.setTimeout(tick, 40);
        return;
      }

      cursor.deleting = false;
      cursor.roleIndex = (cursor.roleIndex + 1) % roleLines.length;
      timer = window.setTimeout(tick, 70);
    };

    timer = window.setTimeout(tick, 70);
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [introFinished, roleAnimating, reducedMotion]);

  useEffect(() => {
    if (!contactStarted) return;

    if (reducedMotion) {
      setContactText(contactCopy);
      return;
    }

    const characters = Array.from(contactCopy);
    let index = 0;
    let timer: number | undefined;
    const typeNextCharacter = () => {
      index += 1;
      setContactText(characters.slice(0, index).join(""));
      if (index < characters.length) timer = window.setTimeout(typeNextCharacter, 70);
    };

    typeNextCharacter();
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [contactStarted, reducedMotion]);

  const skipIntro = () => {
    setIntroVisible(false);
    setIntroFinished(true);
  };

  return (
    <div className={`portfolio-shell${introFinished ? " intro-complete" : ""}`}>
      {introVisible && (
        <div className={`cinema-intro${curtainsOpen ? " is-open" : ""}`}>
          <div className="curtain-panel curtain-panel-left" aria-hidden="true" />
          <div className="curtain-panel curtain-panel-right" aria-hidden="true" />
          <div className="cinema-count" role="status" aria-live="polite" aria-atomic="true">
            {introCount}
          </div>
          <button className="intro-skip" type="button" onClick={skipIntro}>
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
          <a href="#projetos">Projetos</a>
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
              {nameLines.map((line) => (
                <span className="hero-name-line" key={line} aria-hidden="true">
                  {Array.from(line).map((letter, index) => (
                    <span
                      className="name-letter"
                      key={`${line}-${letter}-${index}`}
                      style={{ animationDelay: `${index * 0.045}s` }}
                    >
                      {letter}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
            <div className="hero-role-area">
              <p className="hero-roles" aria-hidden="true">
                <span className="typed-role">{roleText}</span>
                <span className={`role-caret${roleAnimating ? " is-playing" : ""}`} />
              </p>
              <span className="sr-only">{roleLines.join(". ")}</span>
              <button
                className="role-animation-toggle"
                type="button"
                disabled={reducedMotion}
                onClick={() => setRoleAnimating((playing) => !playing)}
              >
                {roleAnimating ? "Pausar animação" : "Reproduzir animação"}
              </button>
            </div>
          </div>
          <a className="scroll-cue" href="#sobre">
            <span>Descer</span>
            <ArrowDown aria-hidden="true" size={17} strokeWidth={1.7} />
          </a>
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
              <img
                className="portrait-image"
                src={deomarPortrait.url}
                alt="Retrato de Deomar ao ar livre."
                width={900}
                height={1600}
                loading="lazy"
              />
              <figcaption>Retrato</figcaption>
            </figure>
          </div>
        </section>

        <section className="projects-section section-shell" id="projetos" aria-labelledby="projects-title">
          <div className="section-heading" data-reveal="rise">
            <p className="section-kicker">Trabalhos selecionados</p>
            <h2 className="section-title" id="projects-title">
              Projetos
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
                  <h3>Blog de autora</h3>
                  <p>Os meus livros e ilustrações.</p>
                </div>
                <ArrowUpRight className="project-arrow" aria-hidden="true" size={22} strokeWidth={1.6} />
              </div>
            </a>

            <Link className="project-card project-card-marskin" data-reveal="slide" to="/marskin">
              <div className="project-art marskin-art" aria-hidden="true">
                <img className="marskin-logo" src={marskinLogo.url} alt="" width={1920} height={1357} />
              </div>
              <div className="project-card-copy">
                <div>
                  <p className="project-type">Projeto de curso</p>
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
              {galleryImages.map((image) => (
                <div className="film-cell" key={image.src}>
                  <button
                    aria-label={`Ampliar imagem: ${image.alt}`}
                    className="film-frame"
                    type="button"
                    onClick={() => setSelectedImage(image)}
                  >
                    <img
                      className="gallery-image"
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      loading="lazy"
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contacto" aria-labelledby="contact-title">
          <div className="section-shell contact-layout">
            <div className="contact-card" data-reveal="rise">
              <p className="section-kicker">Contacto</p>
              <h2
                className="contact-question"
                id="contact-title"
                ref={contactTitleRef}
                aria-label={contactCopy}
              >
                <span className="contact-question-reserve" aria-hidden="true">
                  {contactCopy}
                </span>
                <span className="contact-question-typed" aria-hidden="true">
                  {contactText}
                </span>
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
        open={selectedImage !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedImage(null);
        }}
      >
        {selectedImage !== null && (
          <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay className="lightbox-overlay" />
            <DialogPrimitive.Content className="lightbox-content">
              <DialogPrimitive.Title className="lightbox-title">
                Imagem da galeria
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="lightbox-description">
                {selectedImage.alt}
              </DialogPrimitive.Description>
              <img
                className="lightbox-image"
                src={selectedImage.src}
                alt={selectedImage.alt}
                width={selectedImage.width}
                height={selectedImage.height}
              />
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