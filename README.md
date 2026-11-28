# Bianca & Bruno — 20.02.2027

Site do casamento, feito para celular. Tudo é estático (HTML, CSS e JS puros, sem build), então roda direto no GitHub Pages.

## O que configurar antes de publicar

Tudo fica em **`js/config.js`**:

| Campo | O que colocar |
|---|---|
| `whatsapp` | Número que recebe as confirmações, só dígitos com 55 + DDD. Ex.: `5541999998888` |
| `planilha` | Endereço do App da Web da Planilha Google que guarda a lista de convidados e recebe as confirmações (veja `planilha/LEIA-ME.md`) |
| `convidados` | Só para usar sem planilha: lista de convites no próprio site, com confirmação pelo WhatsApp. Com a planilha, deixe vazia |
| `pix.chave` | Sua chave Pix. Com ela, cada presente gera QR Code e "copia e cola" já com o valor |
| `pix.nome` / `pix.cidade` | Nome e cidade do recebedor (sem acento) |
| `presentes` | A lista de presentes e valores |
| `fotos` | Fotos e legendas da galeria "Nossa história" |
| `confirmarAte` | Prazo para confirmar presença (opcional) |
| `musica` | Caminho de um .mp3 (opcional). Toca quando o convidado abre o envelope |

**Se preferir usar o QR Code gerado no app do banco:** deixe `pix.chave` vazio, salve a imagem como `img/pix-qrcode.png` e, se quiser, cole o código copia e cola do banco em `pix.copiaECola`. Nesse modo o convidado digita o valor manualmente.

## Confirmações de presença

O jeito recomendado é a Planilha Google: siga `planilha/LEIA-ME.md`. A pasta `planilha/` não precisa ir para o GitHub.

## Publicar no GitHub Pages

1. Crie um repositório público, por exemplo `casamento`.
2. Envie **todo o conteúdo desta pasta** para a raiz do repositório (em *Add file › Upload files* dá para arrastar tudo de uma vez).
3. Vá em *Settings › Pages*, em *Source* escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
4. Em 1–2 minutos o site fica em `https://SEU-USUARIO.github.io/casamento/`.

Depois, abra `index.html` e troque `SEU-USUARIO` e `NOME-DO-REPOSITORIO` nas tags `og:` do topo. Isso faz o link aparecer no WhatsApp com a foto do convite.

## Testes antes de divulgar

- Faça um Pix de R$ 1 pra você mesmo usando o "copia e cola" de um presente e confira se o nome que aparece no app é o seu.
- Confirme presença com um nome de teste e veja a linha aparecer na planilha.
- Busque alguns nomes da lista com e sem acento (ex.: "joao" e "João") para conferir se aparecem.
- Abra o "Google Maps" e o "Waze" e confira se o pino cai na chácara. Se não cair, troque `local.busca` por coordenadas (`"-25.45,-49.52"`), que você pega tocando e segurando no ponto certo do Google Maps.
- Se mudar o horário, altere também `evento.ics` (é o arquivo que o iPhone usa no "Salvar na agenda"; os horários lá estão em UTC, ou seja, +3h).

## Dicas

- O envelope aparece uma vez por visita. Para pular direto para uma seção, use o link com âncora, ex.: `.../casamento/#presentes` ou `#confirmar`.
- Fotos novas: coloque em `img/` em JPG com no máximo ~1400 px no lado maior, para carregar rápido no 4G.
