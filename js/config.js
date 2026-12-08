/* =========================================================================
   JULI MM TATTOO — CONFIGURAÇÃO DO SITE
   -------------------------------------------------------------------------
   Este é o ÚNICO arquivo que você precisa editar no dia a dia.
   Tudo o que muda (contatos, estilos, portfólio, flashes, FAQ...) fica aqui
   e o js/main.js monta a página sozinho.

   Regrinhas para não quebrar nada:
   - Textos ficam sempre entre aspas: 'assim'.
   - Se o texto tiver apóstrofo ('), use aspas duplas: "d'água".
   - Cada item de uma lista termina com vírgula.
   - Procure por [PREENCHER] e [CONFIRMAR] para achar o que falta.
   ========================================================================= */

window.SITE_CONFIG = {

  /* -----------------------------------------------------------------------
     MARCA
     ----------------------------------------------------------------------- */
  marca: {
    nome: 'Juli MM Tattoo',
    tatuadora: 'Juliana (Juli)',
    assinatura: 'Arte autoral, feita com você',
    cidade: 'Presidente Prudente',
    estado: 'SP',
    // Endereço público do site. Se usar domínio próprio, troque aqui
    // e também nas tags og:url / og:image do index.html.
    siteUrl: 'https://anajucorneto-dotcom.github.io/juli-mm-tattoo/',
    descricao: 'Tatuadora em Presidente Prudente (SP). Tatuagem autoral criada junto com você: fineline, floral, blackwork, dark e geek.'
  },

  /* -----------------------------------------------------------------------
     CONTATO E LOCALIZAÇÃO
     ----------------------------------------------------------------------- */
  contato: {
    // Só números, com 55 (Brasil) + DDD. Sem espaços nem traços.
    whatsappNumero: '5518996771090',
    whatsappExibicao: '(18) 99677-1090',
    // Mesmo número no formato internacional (usado no Google).
    telefoneInternacional: '+55 18 99677-1090',

    instagramUsuario: '@julimmtattoo',
    instagramUrl: 'https://www.instagram.com/julimmtattoo/',

    endereco: {
      rua: '[PREENCHER — rua e número]',
      complemento: '',                       // ex.: 'Sala 2' (opcional)
      bairro: '[PREENCHER — bairro]',
      cidade: 'Presidente Prudente',
      estado: 'SP',
      cep: '[PREENCHER — CEP]'
    },

    // Como os horários aparecem na página (pode ter quantas linhas quiser).
    horarios: [
      { dias: '[PREENCHER — dias de atendimento]', horas: '[PREENCHER — horários]' }
      // { dias: 'Terça a sábado', horas: '10h às 19h' },
      // { dias: 'Domingo e segunda', horas: 'fechado' },
    ],

    // Horários no formato do Google (dados estruturados). Exemplos:
    // 'Tu-Sa 10:00-19:00'   →  terça a sábado, das 10h às 19h
    // 'Mo,We 13:00-20:00'   →  segunda e quarta, das 13h às 20h
    // Mo Tu We Th Fr Sa Su = seg ter qua qui sex sáb dom
    horariosGoogle: [
      // '[PREENCHER]'
    ],

    // Link "Como chegar": abra o estúdio no Google Maps > Compartilhar > Copiar link.
    mapsLink: '[PREENCHER — link do Google Maps]',

    // Mapa incorporado: Google Maps > Compartilhar > Incorporar um mapa >
    // copie SÓ o endereço que fica dentro de src="..." e cole aqui.
    // Enquanto estiver vazio, aparece um placeholder estilizado.
    mapsEmbedUrl: '',

    // Link para as avaliações do estúdio no Google.
    googleAvaliacoes: '[PREENCHER — link das avaliações no Google]'
  },

  /* -----------------------------------------------------------------------
     MENSAGENS DO WHATSAPP
     Cada botão manda uma mensagem diferente. Assim, quando a pessoa chama,
     você sabe de onde ela veio.
     ----------------------------------------------------------------------- */
  whatsapp: {
    header:     'Oi Juli! Vim pelo site e quero agendar uma tattoo 🖤',
    menu:       'Oi Juli! Vim pelo site e queria conversar sobre uma tattoo 🖤',
    hero:       'Oi Juli! Vim pelo site e quero criar uma tattoo 🖤',
    processo:   'Oi Juli! Vi como funciona o seu processo e quero começar meu projeto ✍️',
    // {flash} é trocado automaticamente pelo nome do flash.
    flash:      'Oi Juli! Vi no site e quero o flash {flash} ✨',
    // Primeira linha da mensagem montada pelo formulário de pré-orçamento.
    formulario: 'Oi Juli! 🖤 Vim pelo site.',
    ctaFinal:   'Oi Juli! Vim pelo site e quero criar a minha tattoo com você 🌙',
    contato:    'Oi Juli! Vim pelo site e queria tirar uma dúvida 🖤',
    flutuante:  'Oi Juli! Vim pelo site 🖤',
    faq:        'Oi Juli! Li as perguntas frequentes do site e fiquei com uma dúvida 🖤',
    cuidados:   'Oi Juli! Tô cuidando da minha tattoo e queria tirar uma dúvida 🩹'
  },

  /* -----------------------------------------------------------------------
     ESTILOS
     [PREENCHER] Lista PROVISÓRIA: a Juli vai confirmar os estilos.
     - id: palavra curta, sem acento e sem espaço (é usada no filtro do portfólio)
     - nome: como aparece no site
     - descricao: frase curta
     ----------------------------------------------------------------------- */
  estilosProvisorios: true,
  estilos: [
    { id: 'fineline',  nome: 'Fineline',             descricao: 'Traço fino e delicado, para detalhes que parecem desenhados a lápis.' },
    { id: 'floral',    nome: 'Floral & Ornamental',  descricao: 'Flores, folhas e arabescos que acompanham o desenho do seu corpo.' },
    { id: 'blackwork', nome: 'Blackwork',            descricao: 'Preto sólido, contraste forte e presença.' },
    { id: 'dark',      nome: 'Dark / Sombrio',       descricao: 'Luas, caveiras, morcegos, bruxaria e tudo que mora no escuro.' },
    { id: 'geek',      nome: 'Geek & Anime',         descricao: 'Anime, mangá, games e cultura japonesa com o meu traço.' },
    { id: 'flash',     nome: 'Flash autoral',        descricao: 'Desenhos meus, prontos, tatuados uma vez só.' }
  ],

  /* -----------------------------------------------------------------------
     PORTFÓLIO
     Para adicionar uma tattoo: coloque a foto em img/portfolio/ e copie uma
     linha abaixo, trocando arquivo, título, estilo (o id de um estilo acima)
     e o alt (descrição da foto para leitores de tela e para o Google).
     Os títulos abaixo são EXEMPLOS: troque pelos reais quando subir as fotos.
     ----------------------------------------------------------------------- */
  portfolio: [
    { arquivo: 'img/portfolio/tattoo-01.jpg', titulo: 'Floral no antebraço',        estilo: 'floral',    alt: 'Tatuagem floral em traço fino no antebraço' },
    { arquivo: 'img/portfolio/tattoo-02.jpg', titulo: 'Lua e estrelas na nuca',     estilo: 'fineline',  alt: 'Tatuagem fineline de lua crescente com estrelas na nuca' },
    { arquivo: 'img/portfolio/tattoo-03.jpg', titulo: 'Caveira com rosas',          estilo: 'dark',      alt: 'Tatuagem de caveira cercada de rosas' },
    { arquivo: 'img/portfolio/tattoo-04.jpg', titulo: 'Ornamental nas costas',      estilo: 'floral',    alt: 'Tatuagem ornamental simétrica nas costas' },
    { arquivo: 'img/portfolio/tattoo-05.jpg', titulo: 'Personagem de anime',        estilo: 'geek',      alt: 'Tatuagem de personagem de anime no braço' },
    { arquivo: 'img/portfolio/tattoo-06.jpg', titulo: 'Faixa blackwork',            estilo: 'blackwork', alt: 'Tatuagem blackwork em faixa ao redor do braço' },
    { arquivo: 'img/portfolio/tattoo-07.jpg', titulo: 'Gatinho na costela',         estilo: 'fineline',  alt: 'Tatuagem fineline de gato na costela' },
    { arquivo: 'img/portfolio/tattoo-08.jpg', titulo: 'Morcego e lua',              estilo: 'dark',      alt: 'Tatuagem de morcego com lua cheia' },
    { arquivo: 'img/portfolio/tattoo-09.jpg', titulo: 'Flash de cogumelos',         estilo: 'flash',     alt: 'Tatuagem flash de cogumelos com estrelas' },
    { arquivo: 'img/portfolio/tattoo-10.jpg', titulo: 'Sakura e katana',            estilo: 'geek',      alt: 'Tatuagem de katana com flores de cerejeira' },
    { arquivo: 'img/portfolio/tattoo-11.jpg', titulo: 'Mandala no ombro',           estilo: 'blackwork', alt: 'Tatuagem de mandala em preto no ombro' },
    { arquivo: 'img/portfolio/tattoo-12.jpg', titulo: 'Raminho na clavícula',       estilo: 'floral',    alt: 'Tatuagem delicada de ramo de flores na clavícula' }
  ],

  /* -----------------------------------------------------------------------
     FLASHES DISPONÍVEIS
     - valor: opcional. Se ficar vazio (''), a etiqueta mostra "disponível".
     - Quando um flash for tatuado, apague a linha dele (ou troque por outro).
     Nomes abaixo são EXEMPLOS.
     ----------------------------------------------------------------------- */
  flashes: [
    { arquivo: 'img/flashes/flash-01.jpg', nome: 'Lua com rosas',       valor: '', alt: 'Desenho de lua crescente envolvida por rosas' },
    { arquivo: 'img/flashes/flash-02.jpg', nome: 'Gatinho bruxo',       valor: '', alt: 'Desenho de gato preto com chapéu de bruxa' },
    { arquivo: 'img/flashes/flash-03.jpg', nome: 'Caveira floral',      valor: '', alt: 'Desenho de caveira com flores' },
    { arquivo: 'img/flashes/flash-04.jpg', nome: 'Cogumelos mágicos',   valor: '', alt: 'Desenho de cogumelos com estrelas' },
    { arquivo: 'img/flashes/flash-05.jpg', nome: 'Morcego fineline',    valor: '', alt: 'Desenho de morcego em traço fino' },
    { arquivo: 'img/flashes/flash-06.jpg', nome: 'Onigiri sorridente',  valor: '', alt: 'Desenho de onigiri fofo com rostinho' }
  ],

  /* -----------------------------------------------------------------------
     SOBRE A JULI (texto em primeira pessoa — rascunho para revisar)
     ----------------------------------------------------------------------- */
  sobre: {
    titulo: 'Oi, eu sou a Juli.',
    paragrafos: [
      'Desenhar sempre foi o meu jeito de entender as coisas. A tatuagem veio depois, como um jeito de guardar na pele o que a gente tem de mais nosso: uma memória, uma virada, uma piada interna, o bicho que a gente ama.',
      'Aqui ninguém escolhe tattoo em catálogo. Você chega com uma ideia, um rabisco ou uma lembrança, e a gente cria junto até virar um desenho que só faz sentido em você.',
      'Recebo cada corpo e cada história com respeito, sem julgamento. Primeira tattoo, medo de agulha, dúvida boba: pode perguntar tudo.',
      'Meu traço vive entre o delicado e o sombrio: flores finas, luas, caveiras, bichos, anime, terror e rock. Se a sua ideia mora nesse universo (ou em qualquer outro), bora desenhar.'
    ],
    assinatura: 'Juli'
  },

  /* -----------------------------------------------------------------------
     COMO FUNCIONA (processo)
     ----------------------------------------------------------------------- */
  processo: [
    { titulo: 'Você me conta a ideia',            texto: 'Pode ser uma frase, um rabisco, uma foto, uma memória.' },
    { titulo: 'A gente conversa',                 texto: 'Tamanho, local do corpo, estilo e o que essa tattoo significa pra você.' },
    { titulo: 'Eu desenho exclusivo pra você',    texto: 'Nada de copiar a tattoo de outra pessoa: a referência vira um desenho seu.' },
    { titulo: 'Ajustamos juntas',                 texto: 'Até ficar do seu jeito.' },
    { titulo: 'Dia da sessão',                    texto: 'Ambiente seguro, material descartável e tempo pra você se sentir à vontade.' },
    { titulo: 'Pós-tattoo',                       texto: 'Eu acompanho a cicatrização e respondo tudo.' }
  ],

  /* -----------------------------------------------------------------------
     BIOSSEGURANÇA
     [CONFIRMAR com a Juli] — itens e textos.
     icone: 'luva' | 'brilho' | 'tinta' | 'coracao'
     ----------------------------------------------------------------------- */
  biosseguranca: {
    titulo: 'Cuidar da arte começa por cuidar de quem está na maca.',
    itens: [
      { icone: 'luva',    titulo: 'Material descartável',         texto: 'Agulhas e materiais de uso único, abertos na sua frente.' },
      { icone: 'brilho',  titulo: 'Esterilização e higiene',      texto: 'Ambiente higienizado e protegido antes de cada sessão.' },
      { icone: 'tinta',   titulo: 'Tintas e produtos de qualidade', texto: 'Uso só produtos de procedência, feitos para a pele.' },
      { icone: 'coracao', titulo: 'Orientação completa',          texto: 'Você sai sabendo exatamente como cuidar da sua tattoo.' }
    ]
  },

  /* -----------------------------------------------------------------------
     VALORES
     ----------------------------------------------------------------------- */
  valores: [
    { titulo: 'Respeito',      texto: 'Cada corpo, cada história e cada escolha são recebidos sem julgamento.' },
    { titulo: 'Criatividade',  texto: 'Toda ideia encontra um traço próprio, do flash ao projeto autoral.' },
    { titulo: 'Biossegurança', texto: 'Cuidar da arte começa por cuidar de quem está na maca.' },
    { titulo: 'Acolhimento',   texto: 'Da primeira mensagem ao pós-tatuagem, ninguém precisa ter receio de perguntar.' }
  ],

  /* -----------------------------------------------------------------------
     DEPOIMENTOS
     Use SÓ depoimentos reais, com autorização da cliente.
     ----------------------------------------------------------------------- */
  depoimentos: [
    { texto: '[depoimento real de cliente]', nome: '[nome / @]', tattoo: '' },
    { texto: '[depoimento real de cliente]', nome: '[nome / @]', tattoo: '' },
    { texto: '[depoimento real de cliente]', nome: '[nome / @]', tattoo: '' }
  ],

  /* -----------------------------------------------------------------------
     CUIDADOS PÓS-TATTOO
     [CONFIRMAR] conteúdo base — revisar com a Juli.
     ----------------------------------------------------------------------- */
  cuidados: [
    { titulo: 'Lave com sabonete neutro', texto: 'Com as mãos limpas, água corrente e espuma leve. Sem esfregar.' },
    { titulo: 'Seque com papel',          texto: 'Encoste papel-toalha descartável, sem friccionar. Nada de toalha de banho.' },
    { titulo: 'Hidrate',                  texto: 'Passe uma camada fina da pomada que eu indicar, algumas vezes ao dia.' },
    { titulo: 'Não coce nem arranque',    texto: 'As casquinhas saem sozinhas. Coçou? Dá uns tapinhas leves.' },
    { titulo: 'Fuja do sol e da água',    texto: 'Nada de sol, piscina e mar enquanto a pele estiver cicatrizando.' },
    { titulo: 'Ficou na dúvida? Me chama', texto: 'Qualquer coisa estranha ou pergunta boba: me manda mensagem.' }
  ],

  /* -----------------------------------------------------------------------
     PERGUNTAS FREQUENTES
     - confirmar: anotação interna (NÃO aparece no site). Quando a Juli
       confirmar a resposta, ajuste o texto e apague a anotação.
     ----------------------------------------------------------------------- */
  faq: [
    {
      pergunta: 'Quanto custa uma tatuagem?',
      resposta: 'Depende do tamanho, do local do corpo e da quantidade de detalhes. Cada desenho é único, então o orçamento é feito pelo WhatsApp depois que você me conta a ideia.'
    },
    {
      pergunta: 'Posso levar minha própria ideia ou referência?',
      resposta: 'Pode e deve! É assim que o processo começa. Manda foto, print, rabisco, música, o que for. A partir disso eu crio o seu desenho.'
    },
    {
      pergunta: 'Você tatua desenho igual ao de outra pessoa?',
      resposta: 'Não. A referência serve de ponto de partida e vira uma arte autoral, só sua. Assim ninguém sai por aí com a tattoo que é de outra pessoa.'
    },
    {
      pergunta: 'Preciso ter 18 anos?',
      resposta: 'Sim. Para tatuar é obrigatório ser maior de idade e apresentar documento com foto no dia da sessão.',
      confirmar: '[CONFIRMAR regra para menores com responsável]'
    },
    {
      pergunta: 'Dói muito?',
      resposta: 'Depende do local e da pessoa. Algumas regiões são mais sensíveis que outras. Eu explico tudo antes, faço pausas quando você precisar e respeito o seu tempo.'
    },
    {
      pergunta: 'Como funciona o agendamento e o sinal?',
      resposta: 'O agendamento é feito pelo WhatsApp. Depois que a gente fecha a ideia e o orçamento, eu te passo as datas disponíveis e explico como funciona a reserva do horário.',
      confirmar: '[CONFIRMAR valor do sinal, prazo e regras de remarcação]'
    },
    {
      pergunta: 'Como me preparar para a sessão?',
      resposta: 'Durma bem, se alimente antes, beba bastante água, evite álcool no dia anterior e vá com uma roupa confortável que deixe o local da tattoo fácil de acessar.'
    },
    {
      pergunta: 'Quanto tempo leva para cicatrizar?',
      resposta: 'Cada pele tem seu tempo, e o tamanho e o local da tattoo também contam. No dia da sessão eu te explico o que esperar em cada fase e acompanho tudo com você.',
      confirmar: '[CONFIRMAR prazo médio de cicatrização]'
    },
    {
      pergunta: 'Faz cobertura ou retoque?',
      resposta: 'Cada caso é um caso. Me manda uma foto da tattoo pelo WhatsApp que eu te digo o que dá pra fazer.',
      confirmar: '[CONFIRMAR se faz cobertura e regras de retoque]'
    },
    {
      pergunta: 'Quais as formas de pagamento?',
      resposta: 'Eu te passo as formas de pagamento junto com o orçamento, pelo WhatsApp.',
      confirmar: '[CONFIRMAR formas de pagamento: Pix, cartão, parcelamento...]'
    }
  ],

  /* -----------------------------------------------------------------------
     FORMULÁRIO DE PRÉ-ORÇAMENTO (opções dos campos)
     ----------------------------------------------------------------------- */
  formulario: {
    locais: ['Braço', 'Antebraço', 'Perna', 'Costas', 'Costela', 'Mão', 'Pescoço', 'Outro'],
    tamanhos: ['P (até 7 cm)', 'M (até 15 cm)', 'G (acima de 15 cm)', 'Não sei'],
    estiloAjuda: 'Não sei, quero ajuda'
  },

  /* -----------------------------------------------------------------------
     PALAVRAS DOS ADESIVOS DO TOPO (hero)
     ----------------------------------------------------------------------- */
  adesivosHero: ['autoral', 'fineline', 'feito junto', 'Presidente Prudente']
};
