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

## Imagens e pranchas — inventário REV 0.5

Arquivos atualmente versionados em `site/assets/images/`:
- `cadeira-sao-paulo-ambiente.webp` — imagem de ambiente da Cadeira São Paulo usada nas páginas editoriais 2 e 3.
- `cadeira-nordeste-prancha-tecnica.webp` — prancha visual da Cadeira Nordeste com perspectiva 3/4, vista lateral, vista traseira e detalhe construtivo. É o mesmo binário que estava incorretamente nomeado como `cadeira-nordeste-ambiente.webp`; o nome antigo foi preservado para compatibilidade.

A prancha Nordeste agora é exibida inteira, sem recorte, nas páginas 5 e 6. A página 4 da São Paulo recebeu um painel editorial com o conceito de estrutura em flecha e os materiais/dimensões disponíveis.

**Pendência de origem, não mascarada:** as fotografias ambientais originais da Nordeste e a prancha técnica original da São Paulo constam no PDF-fonte de seis páginas, mas ainda não foram exportadas como arquivos de imagem independentes para este repositório. Não são substituídas por imagens geradas ou apresentadas como se já estivessem publicadas.
## Render
Static Site: root directory `site`, build command `echo "FlushDecor static site ready"`, publish path `.`.
