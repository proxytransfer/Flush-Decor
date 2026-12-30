# FlushDecor — Catálogo e Vendas Online

Site estático responsivo da Coleção Lounge, publicado no Render e conectado ao Supabase dedicado FlushDecor.

## Páginas e integração
- `index.html`: catálogo institucional e cartões ligados a `public.products`.
- `catalogo.html`: publicação digital editorial com oito páginas A3 verticais, navegação por índice, anterior/próxima, teclado e modo tela cheia.
- `catalogo.css` e `catalogo.js`: diagramação e navegação do catálogo digital.
- `vendas.html`: páginas comerciais, fichas técnicas e formulário de orçamento.
- `styles.css`: sistema visual responsivo e slots para fotografias oficiais.
- `app.js`: leitura de produtos publicados e envio de leads ao Supabase REST API.
- `config.js`: URL do projeto e chave publishable (nunca usar service_role).
- `../supabase/migrations/20261230_flushdecor_catalogue_and_sales.sql`: definição versionada de banco, RLS e bucket.

## Dados técnicos oficiais
### Cadeira São Paulo
70 × 78 × 96 cm; altura do assento 40 cm; estrutura lateral em ferro chato espelhado no desenho vetor-flecha; encosto traseiro em nogueira curva; revestimento em couro preto.

### Cadeira Nordeste
78 × 82 × 85 cm; altura do assento 42 cm; assento útil 62 × 56 cm; altura do braço 62 cm; base 74 cm; policarbonato maciço moldado 12 mm; lâmina estrutural inox espelhado 6 mm; espuma D33; inclinação 105°; três apoios, dois frontais em inox e coluna central traseira em madeira; sem parafusos aparentes.

## Supabase — estado aplicado
Projeto: `wyujyiedmhzhiktewjsm` (organização Flush-Decor, região us-east-1).
- Migration aplicada; `products` contém duas peças publicadas.
- `sales_leads` habilitada para INSERT anônimo com validação e token único.
- RLS impede leitura, atualização e exclusão pública dos pedidos.
- Bucket público `flushdecor-products` criado, limite 8 MB, MIME JPEG/PNG/WebP.
- Teste de INSERT sob role `anon` executado e removido; banco voltou a zero pedidos de teste.
- Security checks do Supabase: sem findings de severidade warning ou superior.

## Imagens oficiais — publicadas no catálogo
As fotografias de ambiente das duas peças foram extraídas diretamente do PDF original enviado pelo usuário e versionadas no GitHub em `site/assets/images/`.
- `cadeira-sao-paulo-ambiente.webp` — fotografia de ambiente da página 1.
- `cadeira-nordeste-ambiente.webp` — fotografia de ambiente da página 4.

Os campos `hero_image_url` dos dois produtos apontam para os caminhos estáticos do site. `site/app.js` aplica essas imagens nos cartões do catálogo e nas páginas comerciais, removendo os desenhos vetoriais provisórios. A imagem da Cadeira Nordeste também foi aplicada ao destaque principal. As pranchas técnicas das páginas 2 e 5 continuam no PDF-fonte e serão incorporadas como imagens secundárias numa atualização seguinte; `technical_image_url` permanece sem valor até essa inclusão.

Os binários estão servidos pelo próprio Render a partir do repositório privado, sem depender de URLs raw públicas do GitHub ou de upload anônimo no Storage.

## Render
Static Site: root directory `site`, build command `echo "FlushDecor static site ready"`, publish path `.`.
