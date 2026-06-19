# 71Burguer

Landing page de página única da **71Burguer** — hamburgueria artesanal em Pituba, Salvador (BA).
"Três carnes. Muito cheddar." Foco em conversão direta pelo WhatsApp.

## Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- TypeScript
- Fontes self-hosted via `next/font` (Bebas Neue + Inter)

## Desenvolvimento

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build de produção

```bash
npm run build
npm run start
```

## Estrutura

- `app/` — layout, página, metadados/SEO e OG image gerada.
- `components/` — seções da landing (Hero, Cardápio, FAQ, CTA, Footer, etc.).
- `lib/site.ts` — constantes centrais (link do WhatsApp, dados do negócio).
- `public/` — fotos dos produtos e do hero.

## Imagens

Veja `ASSETS.md` para o guia de fotos (nomes, proporções e tamanhos esperados).

## Deploy

Hospedado na [Vercel](https://vercel.com/). Cada push na branch principal dispara um novo deploy.
