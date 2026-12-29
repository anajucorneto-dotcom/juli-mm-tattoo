# Juli MM Tattoo — landing page

Site de uma página do estúdio **Juli MM Tattoo** (Presidente Prudente – SP).
Feito em HTML, CSS e JavaScript puros: não tem framework nem etapa de build. Dá pra publicar direto no GitHub Pages.

```
/index.html        → estrutura da página, SEO e tags de compartilhamento
/flashes.html      → página com TODOS os flashes (botão "Ver todos os flashes")
/css/style.css     → visual (cores, fontes, layout, animações)
/js/config.js      → ⭐ TODO o conteúdo editável (o arquivo que você vai mexer)
/js/main.js        → lógica (monta as seções a partir do config, animações)
/img/              → fotos da Juli e do estúdio
/img/textura/      → papel amassado, grão do papel e papel rasgado (identidade visual)
/img/elementos/    → recortes da identidade visual: prendedores, botão, etiquetas, laço, bloco, papel preto
/img/portfolio/    → fotos das tattoos
/img/flashes/      → desenhos dos flashes
/referencias/      → imagens de referência visual (não aparecem no site)
/favicon.ico, favicon-32.png → ícone da aba (feito com a logo da Juli)
/apple-touch-icon.png, icon-192.png, icon-512.png, site.webmanifest → ícone ao salvar o site na tela do celular
/img/logo/         → logo da Juli: originais (preta e branca, fundo transparente) e a versão do rodapé (logo-juli-rodape.webp)
```

---

## 1. Como trocar as fotos

Todas as imagens já estão "ligadas" no site. Enquanto um arquivo não existe, aparece um **placeholder de papel amassado vinho** com o nome do arquivo esperado e a proporção. Para trocar, salve a foto **com o nome exato** na pasta certa. Não precisa mexer em código.

| Onde aparece | Arquivo | Proporção |
|---|---|---|
| Topo (hero): Juli recortada, **sem fundo** (PNG ou WebP transparente) | `img/juli-hero.webp` | 4:5 |
| Sobre: retrato da Juli | `img/juli-sobre.jpg` | 3:4 |
| Sobre: foto secundária (presa com o botão) | `img/juli-desenhando.jpg` | 1:1 |
| Processo: a ideia → a arte → a tattoo | `img/processo-01.jpg` a `processo-03.jpg` | 4:5 |
| Biossegurança: estúdio/materiais | `img/estudio-01.jpg` | 4:5 |
| Portfólio: 18 tatuagens | `img/portfolio/tattoo-01.jpg` … `tattoo-18.jpg` | 4:5 |
| Flashes: 126 desenhos (os 6 primeiros aparecem na página inicial) | `img/flashes/flash-001.webp` … `flash-130.webp` (alguns números foram retirados: desenhos repetidos ou já tatuados) | 1:1 (quadrado, fundo branco) |
| Logo (opcional) | `img/logo.svg` | — |
| Compartilhamento (preview no WhatsApp/Instagram) | `img/og-image.jpg` | 1200×630 px |

Dicas:
- **Proporção** é o formato da foto (4:5 = retrato de Instagram). Se a foto tiver outro formato, o site corta as bordas para caber.
- **Peso:** exporte com no máximo ~1600 px no lado maior e comprima (ex.: [squoosh.app](https://squoosh.app)). Fotos leves deixam o site rápido no celular.
- **Nomes:** tudo minúsculo, sem acento e sem espaço, exatamente como na tabela.
- **Logo:** se existir `img/logo.svg`, ele substitui o texto "Juli MM Tattoo" no topo e no rodapé. Se não existir, fica o texto.

### Identidade visual (papéis, prendedores e etiquetas)

Os elementos gráficos do site saem das fotos de identidade visual. Elas já foram recortadas e otimizadas, e não precisam ser trocadas:

| Elemento | Arquivo | Onde aparece |
|---|---|---|
| Papel amassado preto | `img/textura/papel-amassado-preto.jpg` | fundo das seções pretas e da faixa de estilos |
| Relevo do papel amassado vinho | `img/textura/papel-amassado-relevo.jpg` | fundo das seções vinho, uva e cacau, nos selos de valores e nos placeholders |
| Grão do papel creme | `img/textura/papel-creme-grao.jpg` | fundo das seções claras e dos cartões |
| Papel rasgado com rolinho | `img/textura/rasgo-faixa.jpg` | frase do manifesto |
| Contorno do rasgo | `img/textura/rasgo-sobe.webp`, `rasgo-desce.webp` | bordas rasgadas entre as seções |
| Prendedor vermelho | `img/elementos/prendedor-vermelho.webp` | retrato do Sobre |
| Prendedor preto | `img/elementos/prendedor-preto.webp` | fotos do Processo |
| Prendedor de papel vermelho | `img/elementos/prendedor-papel.webp` | formulário e depoimentos |
| Botão preto | `img/elementos/botao.webp` | foto "Juli desenhando" |
| Etiqueta kraft | `img/elementos/etiqueta-kraft.webp` | Sobre ("arte autoral, feita com você") |
| Etiquetas vinho | `img/elementos/etiquetas-vinho.webp` | preço/"disponível" dos flashes |
| Laço xadrez | `img/elementos/laco.webp` | cartão dos Flashes |
| Bloco kraft com prendedor | `img/elementos/bloco-kraft.webp` | título do FAQ |
| Papel preto rasgado | `img/elementos/papel-preto.webp` | cartão "Estúdio de tatuagem" (Contato) |

> **Qualidade:** as texturas de papel amassado são ladrilhos sem emenda que se repetem no tamanho natural, sem ampliar. Se conseguir versões maiores das fotos (2000 px ou mais), dá para gerar ladrilhos mais nítidos com o mesmo nome de arquivo.
>
> As cores do papel amassado acompanham a paleta: o relevo da foto é aplicado por cima da cor de cada seção, então trocar `--vinho`, `--uva` ou `--cacau` no `style.css` muda o papel junto.

## 2. Como editar o `config.js`

Abra `js/config.js` num editor de texto (no próprio GitHub: clique no arquivo → ícone de lápis ✏️). Tudo está comentado em português. Lá você muda:

- WhatsApp, Instagram, cidade/bairro e horários (hoje: "Horário combinado com você pelo WhatsApp")
- as **mensagens automáticas** de cada botão do WhatsApp (cada botão tem a sua, pra você saber de onde a pessoa veio)
- estilos, portfólio, flashes, texto do "Sobre", processo, biossegurança, valores, depoimentos, cuidados e FAQ
- as opções do formulário de pré-orçamento

Regras para não quebrar nada:
1. Texto sempre entre aspas simples: `'assim'`. Se o texto tiver apóstrofo, use aspas duplas: `"pingo d'água"`.
2. Cada item de uma lista termina com **vírgula**.
3. Procure por `[PREENCHER]` e `[CONFIRMAR]` para achar o que ainda falta.
4. Depois de salvar, abra o site e confira. Se a página aparecer vazia, provavelmente faltou uma vírgula ou uma aspa. Desfaça a última mudança e tente de novo.

### Localização (sem endereço exato)
O site mostra só a cidade, e o bairro se você preencher `bairro` em `localizacao` no `config.js`. No lugar do mapa fica um cartão ilustrado. O botão **"Pedir a localização"** abre o WhatsApp com uma mensagem pronta, e a Juli manda o endereço quando confirmar o horário.

Se o estúdio tiver perfil no Google Meu Negócio, configure lá como **"área de atendimento"** para o endereço também não aparecer na busca do Google.

> **O site não atualizou?** O navegador guarda o CSS e o JS por alguns minutos. Sempre que mudar `config.js`, `main.js` ou `style.css`, troque o número depois de `?v=` nas linhas do `<link>` e dos `<script>` do `index.html` e do `flashes.html` (por exemplo `?v=20261229b` → `?v=20261230a`). Assim todo mundo vê a versão nova na hora.

## 3. Como adicionar uma tattoo no portfólio

1. Salve a foto em `img/portfolio/`, por exemplo `tattoo-19.jpg`.
2. No `config.js`, dentro de `portfolio: [ ... ]`, copie uma linha e ajuste:

```js
{ arquivo: 'img/portfolio/tattoo-19.jpg', estilo: 'floral', alt: 'Tatuagem de rosa em traço fino no tornozelo' },
```

- `estilo` precisa ser o `id` de um dos estilos (`fineline`, `floral`, `blackwork`, `dark`, `geek`, `flash`). É assim que o filtro funciona.
- `alt` é a descrição da foto para pessoas com deficiência visual e para o Google. Descreva o que aparece.
- Embaixo da foto aparece só o nome do estilo. A ordem no site é a ordem da lista.

## Como adicionar um depoimento

Os depoimentos são conversas reais do WhatsApp **recriadas** no site, com a fonte e as cores do site. Não são os prints, então nenhum telefone, comprovante ou foto de perfil aparece. No `config.js`, dentro de `depoimentos: [ ... ]`, copie um bloco e ajuste:

```js
{
  quem: 'Luana', tattoo: 'Rosa fineline',
  mensagens: [
    { de: 'cliente', texto: 'Amei demais!!', hora: '14:02' },
    { de: 'juli', texto: 'Que bom 🥰', hora: '14:05', reacao: '❤️' }
  ]
},
```

- `quem` é o primeiro nome da cliente. Deixe `''` para aparecer só "Cliente".
- `de: 'cliente'` fica à esquerda (balão claro) e `de: 'juli'` à direita (balão vinho).
- Para uma foto ou desenho no balão, salve em `img/depoimentos/` e use `img: 'img/depoimentos/arquivo.jpg', alt: 'descrição'`.
- Use `\n` para quebrar a linha dentro de uma mensagem.
- Só coloque conversas com autorização da cliente.

## 4. Como adicionar (ou tirar) um flash

1. Salve o desenho em `img/flashes/`, por exemplo `flash-131.webp`.
2. No `config.js`, dentro de `flashes: [ ... ]`, adicione:

```js
{ arquivo: 'img/flashes/flash-131.webp', nome: 'Serpente e lua', valor: '', alt: 'Desenho de serpente enrolada numa lua' },
```

- `valor` é opcional. Vazio (`''`) mostra **"disponível"** na etiqueta; preenchido (`'R$ 350'`) mostra o valor.
- O botão "Quero esse flash" já abre o WhatsApp com o nome do flash na mensagem.
- Quando um flash for tatuado, apague a linha dele.
- A página inicial mostra só os primeiros flashes da lista (quantos: `flashesNaInicial`, no `config.js`). O botão **"Ver todos os flashes"** leva para `flashes.html`, que mostra a lista inteira. O contador "N desenhos disponíveis agora" se atualiza sozinho.
- Não precisa mexer no `flashes.html`: ele lê a mesma lista do `config.js`.

## 5. Como trocar as fontes (Canva)

As fontes atuais são provisórias (Google Fonts). No topo do `css/style.css` tem um bloco **🔤 FONTES — TROCAR AQUI** com o passo a passo. Resumindo: coloque os arquivos `.woff2` numa pasta `/fonts`, ative os `@font-face` e troque os nomes em `--font-display`, `--font-impact` e `--font-body`.

## 6. Como ver o site no computador

Dá pra abrir o `index.html` direto, com dois cliques. Para testar como no servidor, rode na pasta do projeto:

```bash
python3 -m http.server 8000
```

E acesse `http://localhost:8000`.

## 7. Como publicar no GitHub Pages

1. No GitHub, abra o repositório **juli-mm-tattoo** → **Settings** (Configurações).
2. No menu da esquerda, clique em **Pages**.
3. Em **Build and deployment → Source**, escolha **Deploy from a branch**.
4. Em **Branch**, escolha **main** e a pasta **/ (root)** → **Save**.
5. Espere 1 ou 2 minutos e recarregue a página de configurações. Vai aparecer o endereço do site, algo como `https://SEU-USUARIO.github.io/juli-mm-tattoo/`.

A cada alteração enviada para a branch `main` (inclusive editando pelo site do GitHub), o site se atualiza sozinho em cerca de um minuto.

**Domínio próprio** (ex.: `julimmtattoo.com.br`): em **Settings → Pages → Custom domain**. Depois, troque o endereço em `siteUrl` no `config.js` e nas tags `canonical`, `og:url`, `og:image` e `twitter:image` do `index.html`.

## 8. Acessibilidade e desempenho (já incluídos)

- Respeita a opção **"reduzir movimento"** do celular/computador: com ela ativa, as animações ficam desligadas.
- Navegação por teclado no menu, filtros, lightbox (← → Esc) e FAQ; link "pular para o conteúdo"; foco visível.
- Imagens abaixo da dobra carregam só quando a pessoa chega nelas (`loading="lazy"`).
- Dados estruturados de **TattooParlor** (SEO local) gerados a partir do `config.js`.

## 9. Histórico e decisões (para continuar o trabalho depois)

Resumo do que já foi decidido com a Juli, para quem for mexer no site depois
(inclusive o Claude numa próxima conversa: peça para ele ler esta seção).

**Textos e conteúdo**
- Horário: "Horário combinado com você pelo WhatsApp" (sem horário fixo).
- Endereço exato não aparece no site; é mandado pelo WhatsApp.
- Processo, etapa 03: "Faço um desenho exclusivo pra você".
- Estilo Dark / Sombrio: "... e tudo que mora no obscuro."
- Título da página de flashes ("Todos os flashes disponíveis") e botão
  "Quero esse flash" em preto.

**Portfólio (18 fotos)**
- Sem título nas fotos: só o estilo aparece embaixo.
- Toda foto nova recebe o mesmo tratamento: recorte do corpo, enquadramento
  na tattoo e fundo de tecido preto (4:5, 880×1100). Outras pessoas, roupas
  e outras tatuagens que confundem são retiradas.
- No computador a última fileira fica com 2 fotos: a Juli decidiu manter as 18.

**Flashes (126 desenhos)**
- Os 6 primeiros aparecem na página inicial; a página de flashes mostra
  24 por vez com o botão "Ver mais".
- Retirados: "Morcego blackwork" e "Flor-de-lis" (eram repetidos),
  "Beija-flor" e "Mariposa ornamental" (já tatuados).
- Renomeados: "Vitral Wandinha", "Turnip Head", "Óculos Harry Potter".
- Desenhos iguais em várias cores (teia com coração, coração em faixas,
  vitral gótico, folhas com estrela) ficam todos: são opções de cor.
- Tocar no desenho amplia o flash na tela.

**Depoimentos**
- Viram cards no estilo de conversa do WhatsApp, com a fonte do site
  (não são prints).
- Aparece só o primeiro nome da cliente, ou "Cliente" quando não se sabe.
  O nome da tattoo não aparece no card.
- Nunca mostrar telefone, foto de perfil, sobrenome ou comprovante.
- Pendente: confirmar com as clientes que elas autorizam, e descobrir o
  primeiro nome das 2 que aparecem como "Cliente".

**Técnico**
- Sempre que mudar `config.js`, `main.js` ou `style.css`, troque o `?v=`
  nas duas páginas (`index.html` e `flashes.html`). Hoje está `?v=20261229g`.
- `img/og-image.jpg` (1200×630) é a imagem que aparece ao compartilhar o link.
- O topo se ajusta à altura da tela: o botão "Quero criar minha tattoo"
  aparece sem rolar em celulares de tela baixa e em tablets.
