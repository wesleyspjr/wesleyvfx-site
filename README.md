# wesleyvfx.com

Portfólio de Wesley Junior — VFX Compositor & Motion Designer.
Feito em Next.js e publicado na Vercel.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Onde editar cada coisa

| O quê | Arquivo |
| --- | --- |
| Textos do site (inglês e português) | `src/context/LanguageContext.tsx` |
| Link do IMDb | `src/data/portfolio.ts` (campo `imdb`) |
| Projetos da grade "Selected Works" | `src/data/projectsConfig.json` |
| E-mails, WhatsApp, redes sociais, currículos, reels | `src/data/portfolio.ts` |
| Estúdios, ferramentas e foto da seção "Sobre" | `src/data/portfolio.ts` (`STUDIOS`, `TOOLS`, `photo`) |
| Créditos de filmes (pôsteres IMDb) | `src/components/FilmCreditsCarousel.tsx` |
| Logos de clientes (arquivos em `public/client-logos/web/`, WebP) | `src/components/BrandStrip.tsx` |
| Título e descrição para Google e redes sociais (por idioma) | `src/app/seo.ts` |
| Imagem que aparece ao compartilhar o link | `public/og-image.jpg` (1200x630) |

## Domínio

O endereço principal é `www.wesleyvfx.com`. Quem entra pelo `wesleyvfx.com.br` é redirecionado
automaticamente (regra em `next.config.ts`).

## Idiomas

- Inglês em `/` e português em `/pt` (cada um com seu título, descrição e `lang`).
- Na primeira visita, quem tem o navegador em português vai direto para `/pt`.
- A escolha feita nas bandeiras fica salva (cookie `lang`). A regra está em `src/proxy.ts`.

## Vídeos

As prévias dos projetos ficam em `public/projects/mp4/` e os posters em
`public/projects/posters/`. Veja `public/projects/mp4/README.txt` para
o formato recomendado e os comandos de conversão.
