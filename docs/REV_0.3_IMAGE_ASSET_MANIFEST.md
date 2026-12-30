# REV 0.3 — Manifesto de integridade das imagens oficiais

Fonte: PDF `Catálogo Mobiliário Contemporâneo A3 (1).pdf`, enviado pelo usuário em 30/12/2026.

## Fotografias de ambiente publicadas

| Arquivo GitHub | Página de origem | Dimensão | SHA-256 |
|---|---:|---:|---|
| `site/assets/images/cadeira-sao-paulo-ambiente.webp` | 1 | 512 × 290 | `b2b07ce9e3f7dfd563c0a857700951d85e5da9a8e14f1454426a248dbbbfccd1` |
| `site/assets/images/cadeira-nordeste-ambiente.webp` | 4 | 512 × 290 | `20765ac38dc7fa3b0a86c4b571e3f3eb8f95bbaf8a00b51a888569e56d4b42f9` |

## Pranchas técnicas ainda não publicadas
- Cadeira São Paulo: página 2.
- Cadeira Nordeste: página 5.
- Dimensões e materiais: páginas 3 e 6.

## Integração
- Os dois arquivos de ambiente estão versionados diretamente no GitHub.
- `public.products.hero_image_url` aponta para os caminhos estáticos do Render.
- `site/app.js` usa os campos de imagem no catálogo e na página comercial.
- Nenhuma permissão de upload público foi habilitada no Supabase.
- O bucket `flushdecor-products` permanece reservado para futuros uploads autenticados.

## Origem e integridade
As imagens foram extraídas dos objetos raster incorporados às páginas 1 e 4 do PDF original, sem geração de imagens substitutas. Foram redimensionadas para 512 px de largura e convertidas para WebP otimizado para carregamento web.
