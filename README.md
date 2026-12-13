# espantalho-prototipo
## Desenvolvimento

Use Node 22 ou 24, npm ci e npm run dev. Para conferir a exportação, execute npm run build e depois npm test. O Next gera o site estático em out/. Sirva essa pasta via HTTP.

Sem SITE_URL, a prévia permanece fora da indexação. No build destinado à indexação, defina SITE_URL com a origem HTTPS oficial sem barra final. Isso gera sitemap.xml, robots.txt, URLs canônicas e metadados. Confira o domínio antes de distribuir o build.

## Dados da unidade

- app/loja.json recebe os horários de domingo a sábado no fuso de Manaus. Use HH:MM-HH:MM e separe turnos com vírgula. Para exceções, use datas YYYY-MM-DD e horários ou Fechado.
- fotos.fachada, fotos.oficina e fotos.equipe aceitam objetos com src, alt, width e height. Coloque os arquivos em public/imagens-reais/ e use caminhos iniciados por /imagens-reais/.
- google requer nota, total, url e avaliacoes com autor e texto. Cada item pode incluir nota inteira de 1 a 5 e foto local autorizada.
- Confirme os contatos em app/store.ts e a lista de marcas e serviços em app/data.ts. A foto de troca de óleo usa a imagem automotiva geral até ser fornecida uma específica.
- O rastreamento de cliques usa gtag ou dataLayer quando disponíveis. Nenhum identificador foi instalado.

Para importar as fotos da unidade, execute node fotos.mjs PASTA antes do build. A ordem dos arquivos numerados de 1 a 5 é fachada, miniaturas, entrada da oficina, recepção e expositores. O script gera WebP e registra as dimensões em app/loja.json.
