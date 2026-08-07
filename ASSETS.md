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

A foto do hero é o **LCP da página** — carrega com `priority` (sem lazy load).
Vale manter ela leve.

Para trocar uma foto do cardápio, basta substituir o arquivo mantendo o nome.
Para mudar o caminho, editar o campo `img` no array `itens` de
`components/Servicos.tsx`.

## Disponível, mas ainda não conectado

| Arquivo | Situação |
|---|---|
| `public/Logo.png` | Está no repositório, mas o logo do site ainda é **tipográfico** (`components/Logo.tsx`, usado na Navbar e no Footer). Para usar a imagem, é preciso trocar o componente por um `<Image>`. |

## Opcional

| Arquivo | Uso | Observação |
|---|---|---|
| `public/og.jpg` | Imagem de compartilhamento (WhatsApp/Instagram/Facebook) | 1200×630. **Não existe hoje** — o site usa a OG gerada em build por `app/opengraph-image.tsx`. Se adicionar, a foto do hero é a melhor candidata. |

## Dicas de foto

- Fundo escuro/neutro combina com o tema carvão (`#1A1A1A`) do site.
- Iluminação dramática, cheddar escorrendo, vapor — "apetitoso e urbano".
- Enquadre o burguer centralizado (o recorte é central).
- JPG, PNG ou WebP otimizados para web — ideal < 300 KB cada.
