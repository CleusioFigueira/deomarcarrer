# Deomarcarrer

Cria o portfólio de Deomar Manuel Panzo com a identidade visual do projecto do blog referenciado (cores, fontes e estilo). Não alteres o blog. Texto em português de Portugal, sem travessões, sem emojis e sem frases publicitárias. Ícones apenas da biblioteca Lucide, só quando forem úteis, nunca estrelas ou brilhos.

Secções:

1. Abertura: contagem de cinema 3, 2, 1 e cortina que abre. Dura no máximo 3 segundos e pode ser saltada.

2. Início: o nome surge letra a letra. Por baixo, em máquina de escrever: "Design gráfico", "Ilustração", "Audiovisual e Multimédia".

3. Sobre: "Sou angolana e vivo em Portugal. Estudei Design Gráfico na Escola Profissional de Braga entre 2023 e 2026, onde fiz dois estágios. Agora estudo Audiovisual e Multimédia." Foto revelada por máscara.

4. Projectos: Blog (https://deomarpanzoblog.lovable.app), "O meu site de autora, com os livros e ilustrações." Marskin (rota /marskin), "Marca de cosméticos fictícia criada num trabalho do curso." Por agora, /marskin é uma página provisória.

5. Galeria em tira de filme, com ampliação ao tocar. Usa espaços reservados até eu enviar as fotos.

6. Contacto: "Vamos trabalhar juntos?" em máquina de escrever. WhatsApp https://wa.me/351964689040, email deomarmanuel6@gmail.com, Instagram https://www.instagram.com/coelho_ilustrado

As secções aparecem com o scroll, com animações variadas e fluidas. Desenha primeiro para telemóvel. Respeita a preferência de movimento reduzido. Não inventes prémios, clientes nem experiências.

Identidade visual do blog referenciado (projecto "Deomar Panzo: Literary Echoes", https://deomarpanzoblog.lovable.app), copiada do seu src/styles.css e src/routes/__root.tsx:

Fontes (Google Fonts): https://fonts.googleapis.com/css2?family=Patrick+Hand&family=Poppins:wght@600;700;800&family=Work+Sans:wght@400;500;600;700&display=swap
--font-sans: "Work Sans", sans-serif; --font-display: "Poppins", sans-serif; --font-hand: "Patrick Hand", cursive;

Cores (tema escuro por defeito, em :root):
--radius: 0.25rem;
--background: oklch(0.16 0.004 90);
--foreground: oklch(0.95 0.005 90);
--card: oklch(0.2 0.004 90);
--popover: oklch(0.18 0.004 90);
--primary: oklch(0.49 0.2 18);
--primary-foreground: oklch(0.98 0.002 90);
--secondary: oklch(0.23 0.004 90);
--muted: oklch(0.23 0.004 90);
--muted-foreground: oklch(0.74 0.008 90);
--accent: oklch(0.32 0.11 18);
--accent-foreground: oklch(0.98 0.002 90);
--border: oklch(0.34 0.006 90);
--input: oklch(0.34 0.006 90);
--ring: oklch(0.6 0.2 18);
--paper: oklch(0.9 0.012 90);
--paper-muted: oklch(0.84 0.012 90);
--paper-border: oklch(0.69 0.012 90);
--ink: oklch(0.2 0.008 90);
--ink-muted: oklch(0.39 0.01 90);

Estilo: ::selection com fundo primary; focus-visible com contorno 2px ring e offset 3px.
.paper-texture { background-image: radial-gradient(color-mix(in oklab, var(--ink) 12%, transparent) 0.6px, transparent 0.6px); background-size: 5px 5px; }
.notebook-page { background-image: linear-gradient(color-mix(in oklab, var(--primary) 13%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in oklab, var(--primary) 13%, transparent) 1px, transparent 1px), radial-gradient(color-mix(in oklab, var(--ink) 9%, transparent) 0.5px, transparent 0.5px); background-size: 28px 28px, 28px 28px, 5px 5px; }
.bg-hero-overlay { background: linear-gradient(90deg, color-mix(in oklab, var(--background) 98%, transparent) 0%, color-mix(in oklab, var(--background) 78%, transparent) 50%, color-mix(in oklab, var(--background) 18%, transparent) 100%), linear-gradient(0deg, var(--background) 0%, transparent 45%); }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { scroll-behavior: auto !important; animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; } }

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://deomarcarrer.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c80148d3-ff37-4315-b411-61565f3b54c0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
