# 📸 Assets do 71Burguer

Todas as imagens ficam na **raiz de `public/`** e são referenciadas com caminho
absoluto (`/arquivo.png`). Servidas via `next/image`, com `object-cover` — a
foto preenche o espaço e recorta o excesso, então seguir a proporção evita
cortes indesejados.

## Em uso hoje

| Arquivo | Onde aparece | Proporção | Componente |
|---|---|---|---|
| `public/hero-burguer.png` | Hero — foto principal | **1:1** (quadrada) | `components/Hero.tsx` |
| `public/classico.png` | Card "71 Clássico" | **16:10** | `components/Servicos.tsx` |
| `public/bacon-duplo.png` | Card "71 Bacon Duplo" | **16:10** | `components/Servicos.tsx` |
| `public/frango.png` | Card "71 Frango Cheddar" | **16:10** | `components/Servicos.tsx` |
| `public/combo.png` | Card "Combo 71" | **16:10** | `components/Servicos.tsx` |
| `public/logo-71.png` | Logo na Navbar (só o "71") | **1,14:1** | `components/Logo.tsx` |
| `public/logo-71burguer.png` | Logo no Footer (lockup completo) | **1,24:1** (empilhado) | `components/Logo.tsx` |

A foto do hero é o **LCP da página** — carrega com `priority` (sem lazy load).
Vale manter ela leve.

Para trocar uma foto do cardápio, basta substituir o arquivo mantendo o nome.
Para mudar o caminho, editar o campo `img` no array `itens` de
`components/Servicos.tsx`.

## Sobre o logo

O logo tem **duas variantes**, ambas PNG com fundo transparente. O componente
`Logo.tsx` guarda as dimensões intrínsecas; o tamanho de exibição vem do
`className`:

| Variante | Arquivo | Onde | Tamanho de exibição |
|---|---|---|---|
| `mark` | `logo-71.png` (274×240, ~8 KB) | Navbar | `h-10 w-auto` |
| `full` | `logo-71burguer.png` (522×420, ~19 KB) | Footer | `h-24 w-auto` |

O lockup completo é empilhado ("71" sobre "BURGUER"). Na navbar, a ~40 px de
altura, o "BURGUER" fica pequeno demais para ler — por isso ali entra só o
"71", que é a parte reconhecível da marca.

As duas foram derivadas de `design/Logo.png` (1587×2245, ~132 KB), a **arte
original**: um pôster em retrato, sem canal alpha, com o fundo escuro chapado
no arquivo e muita margem morta em volta.

Ela vive em `design/` — **fora de `public/`** — porque é material de origem: o
site não a referencia, e qualquer arquivo dentro de `public/` seria publicado e
servido no deploy sem necessidade. Use `design/` para as próximas artes-fonte
(PSD, AI, exports em alta) pelo mesmo motivo.

> Para gerar uma nova versão a partir de outra arte: recortar na caixa da arte,
> remover o fundo (PNG com alpha) e exportar com ~420 px de altura. O fundo do
> site é `#1A1A1A` — um PNG sem transparência aparece como um retângulo colado
> na navbar.

## Opcional

| Arquivo | Uso | Observação |
|---|---|---|
| `public/og.jpg` | Imagem de compartilhamento (WhatsApp/Instagram/Facebook) | 1200×630. **Não existe hoje** — o site usa a OG gerada em build por `app/opengraph-image.tsx`. Se adicionar, a foto do hero é a melhor candidata. |

## Dicas de foto

- Fundo escuro/neutro combina com o tema carvão (`#1A1A1A`) do site.
- Iluminação dramática, cheddar escorrendo, vapor — "apetitoso e urbano".
- Enquadre o burguer centralizado (o recorte é central).
- JPG, PNG ou WebP otimizados para web — ideal < 300 KB cada.
