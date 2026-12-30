# FlushDecor — Catálogo e Vendas Online

Site estático responsivo para a Coleção Lounge.

## Páginas e integração
- `index.html`: catálogo institucional e cartões vinculados a `public.products`.
- `vendas.html`: páginas comerciais, fichas técnicas e formulário de orçamento.
- `styles.css`: sistema visual responsivo e renderização de fotografias oficiais.
- `app.js`: leitura pública de produtos e envio de leads ao Supabase REST API.
- `config.js`: URL do projeto e chave publishable/anon (nunca usar service_role).
- `../supabase/migrations/20261230_flushdecor_catalogue_and_sales.sql`: banco, RLS, permissões e bucket.

## Dados técnicos oficiais
### Cadeira São Paulo
70 × 78 × 96 cm; altura do assento 40 cm; estrutura lateral em ferro chato espelhado no desenho vetor-flecha; encosto traseiro em nogueira curva; revestimento em couro preto.

### Cadeira Nordeste
78 × 82 × 85 cm; altura do assento 42 cm; assento útil 62 × 56 cm; altura do braço 62 cm; base 74 cm; policarbonato maciço moldado 12 mm; lâmina estrutural inox espelhado 6 mm; espuma D33; inclinação 105°; três apoios, dois frontais em inox e coluna central traseira em madeira; sem parafusos aparentes.

## Ativação Supabase
A migration cria catálogo, leads e bucket público de imagens com políticas restritivas. A tabela de leads aceita INSERT anônimo, sem SELECT/UPDATE/DELETE. Para ativar, conectar um projeto dedicado FlushDecor, aplicar a migration e configurar `supabaseUrl` e `supabasePublishableKey` em `config.js`. Nunca utilizar chave `service_role` no navegador.

## Imagens oficiais
O PDF original `Catálogo Mobiliário Contemporâneo A3 (1).pdf` foi localizado e contém imagens ambientais e pranchas técnicas dos dois produtos. As imagens foram extraídas e otimizadas em pacote separado para upload ao bucket `flushdecor-products`. Depois, preencher `hero_image_url` e `technical_image_url` nas linhas de `products`. A aplicação passa a exibi-las automaticamente. Não há fotografias genéricas apresentadas como produto real.

## Render
Static Site: root directory `site`, build command `echo "FlushDecor static site ready"`, publish path `.`.
