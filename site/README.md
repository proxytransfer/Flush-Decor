# FlushDecor — Catálogo e Vendas Online

Site estático responsivo da Coleção Lounge, publicado no Render e conectado ao Supabase dedicado FlushDecor.

## Páginas e integração
- `index.html`: catálogo institucional e cartões ligados a `public.products`.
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

## Imagens oficiais — etapa pendente
O pacote `FlushDecor_REV_0.3_Imagens_Oficiais.zip` contém quatro imagens extraídas e quatro versões WebP otimizadas, com SHA-256 em `docs/REV_0.3_IMAGE_ASSET_MANIFEST.md`. O bucket já está criado, mas ainda está vazio. Upload administrativo pendente; não foi aberta permissão de upload anônimo. Depois do upload, preencher `hero_image_url` e `technical_image_url` em `public.products`. O frontend já lê e apresenta esses campos automaticamente.

## Render
Static Site: root directory `site`, build command `echo "FlushDecor static site ready"`, publish path `.`.
