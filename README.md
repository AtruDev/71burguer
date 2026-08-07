# 71Burguer

Landing page de página única da **71Burguer** — hamburgueria artesanal em Pituba,
Salvador (BA). *"Três carnes. Muito cheddar."*

O objetivo do site é um só: **converter visita em pedido pelo WhatsApp**. Não há
carrinho, checkout nem backend — todos os CTAs abrem o WhatsApp com uma mensagem
pré-preenchida.

## Stack

- [Next.js 14](https://nextjs.org/) (App Router) + [React 18](https://react.dev/)
- TypeScript
- [Tailwind CSS](https://tailwindcss.com/) com paleta e fontes customizadas
- Fontes self-hosted via `next/font` (Bebas Neue nos títulos, Inter no corpo)
- `next/image` para as fotos dos produtos

Sem banco de dados, sem variáveis de ambiente, sem dependências de runtime além
do próprio Next.

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:3000
```

### Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento com hot reload |
| `npm run build` | Build de produção |
| `npm run start` | Sobe o build de produção (rodar `build` antes) |
| `npm run lint` | ESLint via `eslint-config-next` |

## Estrutura

```
app/
  layout.tsx           Fontes, metadados/SEO, <html lang="pt-BR">
  page.tsx             Monta a página única na ordem das seções
  globals.css          Estilos base do Tailwind
  icon.svg             Favicon
  opengraph-image.tsx  Imagem de compartilhamento gerada em build
components/            Uma seção por arquivo (ver abaixo)
lib/site.ts            Constantes do negócio (WhatsApp, nome, tagline, local)
public/                Fotos do hero, dos produtos e logo
```

### Ordem das seções (`app/page.tsx`)

`Navbar` → `Hero` → `ProvasSocial` → `Servicos` (cardápio) → `ComoFunciona` →
`Depoimentos` → `FAQ` → `CTAFinal` → `Footer`, mais o `FloatingWhatsApp` fixo no
canto da tela.

Componentes de apoio: `Logo`, `WhatsAppButton` (CTA reutilizável) e `Reveal`
(animação de entrada por scroll, usa a keyframe `fade-up` do Tailwind).

## Personalizando

**Contato/WhatsApp** — `lib/site.ts`. Número, mensagem pré-preenchida e link
ficam em um só lugar; todos os botões consomem `WHATSAPP_LINK`.

**Cardápio e preços** — array `itens` no topo de `components/Servicos.tsx`
(nome, descrição, preço e caminho da foto).

> ⚠️ Os preços atuais são **valores de exemplo** — trocar pelos reais antes de
> publicar.

**Cores e tipografia** — `tailwind.config.ts`:

| Token | Cor | Uso |
|---|---|---|
| `primary` | `#C0272D` | Vermelho Burguer |
| `accent` | `#F5A623` | Amarelo Cheddar (badges de preço) |
| `dark` | `#1A1A1A` | Carvão (fundo padrão) |
| `light` | `#F7F4EF` | Off-white (seção do cardápio) |
| `whatsapp` | `#25D366` | Verde dos CTAs de WhatsApp |

Classes `font-title` (Bebas Neue) e `font-body` (Inter) apontam para as
variáveis injetadas pelo `next/font` no `layout.tsx`.

**SEO** — `app/layout.tsx` concentra title/description/keywords, Open Graph e
Twitter Card, com foco em "hambúrguer Pituba Salvador". O domínio canônico
(`SITE_URL`) também está lá.

## Imagens

As fotos ficam em `public/` e são referenciadas na raiz: `hero-burguer.png`,
`classico.png`, `bacon-duplo.png`, `frango.png`, `combo.png`, mais os dois
arquivos do logo (`logo-71.png` e `logo-71burguer.png`).

`ASSETS.md` documenta cada arquivo: onde aparece, proporção esperada, qual
componente consome e dicas de enquadramento.

O logo (`components/Logo.tsx`) tem duas variantes: `mark` (só o "71") na Navbar
e `full` (lockup completo) no Footer. As duas são PNGs com fundo transparente
derivados da arte original, que fica em `design/Logo.png` — **fora de
`public/`**, já que é material de origem e não precisa ser servido no deploy.

Não existe `public/og.jpg`, então a imagem de compartilhamento é a gerada em
build por `app/opengraph-image.tsx`.

## Deploy

Hospedado na [Vercel](https://vercel.com/) — cada push na branch `main` dispara
um novo deploy. Não há configuração extra: o projeto usa os defaults do Next.
