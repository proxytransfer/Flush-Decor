# FlushDecor — Catálogo e Vendas Online

Site estático responsivo para a Coleção Lounge.

## Páginas
- `index.html`: catálogo institucional e apresentação da coleção.
- `vendas.html`: páginas comerciais dos produtos e formulário de orçamento.
- `styles.css`: sistema visual responsivo.
- `app.js`: navegação, seleção de produto e integração REST com Supabase.
- `config.js`: configuração pública do projeto Supabase.

## Produtos e dados publicados
### Cadeira São Paulo
70 × 78 × 96 cm; altura do assento 40 cm; estrutura lateral em ferro chato polido com desenho vetor-flecha; nogueira curva; estofamento em couro preto.

### Cadeira Nordeste
78 × 82 × 85 cm; altura do assento 42 cm; policarbonato transparente moldado 12 mm; lâmina estrutural em inox espelhado 6 mm; dois apoios frontais em inox e pé traseiro em madeira; espuma D33; inclinação 105°. A especificação comercial respeita o desenho corrigido: braço e meia-lua externa em policarbonato, lâmina inox na região central e madeira no apoio traseiro; sem parafusos aparentes.

## Supabase
Crie a tabela `public.sales_leads` com RLS habilitado e policy de INSERT para `anon` limitada às colunas necessárias. Não conceda SELECT público. Configure `supabaseUrl` e uma chave publishable/anon em `config.js`. Nunca exponha service_role.

## Imagens
Os renders e páginas técnicas estão no PDF de origem anexado à conversa, mas os arquivos binários de imagem ainda não estão publicados nesta pasta. Os espaços gráficos do site são estudos de silhueta identificados como tal; substituir pelos renders/fotografias oficiais antes de anunciar a coleção como fotografia de produto.

## Hospedagem
Render Static Site: root directory `site`, build command `echo "FlushDecor static site ready"`, publish path `.`.
