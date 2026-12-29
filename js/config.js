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

    // LOCALIZAÇÃO — o endereço exato NÃO aparece no site.
    // A Juli manda a localização pelo WhatsApp quando confirmar o horário.
    localizacao: {
      cidade: 'Presidente Prudente',
      estado: 'SP',
      bairro: '',  // opcional, ex.: 'Zona Sul'. Vazio = não aparece no site.
      texto: 'Atendimento só com hora marcada. O endereço exato eu te mando pelo WhatsApp quando a gente confirmar seu horário.'
    },

    // Como os horários aparecem na página (pode ter quantas linhas quiser).
    // Sem horário fixo: o atendimento é combinado com cada cliente.
    // Se um dia quiser horário fixo, use linhas como as de exemplo abaixo.
    horarios: [
      { dias: 'Horário combinado com você pelo WhatsApp', horas: '' }
      // { dias: 'Terça a sábado', horas: '10h às 19h' },
      // { dias: 'Domingo e segunda', horas: 'fechado' },
    ],

    // Horários no formato do Google (dados estruturados). Exemplos:
    // 'Tu-Sa 10:00-19:00'   →  terça a sábado, das 10h às 19h
    // 'Mo,We 13:00-20:00'   →  segunda e quarta, das 13h às 20h
    // Mo Tu We Th Fr Sa Su = seg ter qua qui sex sáb dom
    horariosGoogle: [
      // '[PREENCHER]'
    ]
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
    localizacao: 'Oi Juli! Vim pelo site e queria saber onde fica o estúdio 🖤',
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
    { id: 'dark',      nome: 'Dark / Sombrio',       descricao: 'Luas, caveiras, morcegos, bruxaria e tudo que mora no obscuro.' },
    { id: 'geek',      nome: 'Geek & Anime',         descricao: 'Anime, mangá, games e cultura japonesa com o meu traço.' },
    { id: 'flash',     nome: 'Flash autoral',        descricao: 'Desenhos meus, prontos, tatuados uma vez só.' }
  ],

  /* -----------------------------------------------------------------------
     PORTFÓLIO
     Para adicionar uma tattoo: coloque a foto em img/portfolio/ e copie uma
     linha abaixo, trocando arquivo, estilo (o id de um estilo acima) e o alt
     (descrição da foto para leitores de tela e para o Google).
     No site aparece só o estilo embaixo de cada foto.
     São 12 tattoos (3 fileiras de 4 no computador). Para manter o visual
     equilibrado, use múltiplos de 4. Deixe pelo menos uma tattoo de cada
     estilo, senão o filtro daquele estilo some.
     ----------------------------------------------------------------------- */
  portfolio: [
    { arquivo: 'img/portfolio/tattoo-01.jpg', estilo: 'fineline',  alt: 'Duas tatuagens de lagosta em traço fino nos tornozelos de um casal, uma delas com um coraçãozinho' },
    { arquivo: 'img/portfolio/tattoo-02.jpg', estilo: 'blackwork', alt: 'Tatuagem blackwork de coração sagrado com cruz e raios no punho e na mão' },
    { arquivo: 'img/portfolio/tattoo-03.jpg', estilo: 'dark',      alt: 'Tatuagem de sol com lua e uma adaga envolvida por uma serpente no braço' },
    { arquivo: 'img/portfolio/tattoo-04.jpg', estilo: 'dark',      alt: 'Tatuagem neotribal com pontas e sombreado na lombar' },
    { arquivo: 'img/portfolio/tattoo-05.jpg', estilo: 'blackwork', alt: 'Tatuagem blackwork neotribal descendo pelo antebraço até a mão' },
    { arquivo: 'img/portfolio/tattoo-06.jpg', estilo: 'floral',    alt: 'Tatuagem de casinha com duas rosas vermelhas no antebraço' },
    { arquivo: 'img/portfolio/tattoo-07.jpg', estilo: 'geek',      alt: 'Tatuagem de personagem de anime em moldura com amarrações vermelhas no antebraço' },
    { arquivo: 'img/portfolio/tattoo-08.jpg', estilo: 'fineline',  alt: 'Tatuagem colorida com a frase "tudo que importa é o agora e nada mais" e uma flor' },
    { arquivo: 'img/portfolio/tattoo-09.jpg', estilo: 'geek',      alt: 'Tatuagem de dado de RPG de 20 lados na perna' },
    { arquivo: 'img/portfolio/tattoo-10.jpg', estilo: 'floral',    alt: 'Tatuagem de flor delicada com botões no peito' },
    { arquivo: 'img/portfolio/tattoo-11.jpg', estilo: 'flash',     alt: 'Tatuagem de beija-flor com orquídea e folhas no braço' },
    { arquivo: 'img/portfolio/tattoo-12.jpg', estilo: 'flash',     alt: 'Tatuagem de coração preto com chifres e moldura pontiaguda no punho' },
    { arquivo: 'img/portfolio/tattoo-13.jpg', estilo: 'flash',     alt: 'Tatuagem em traço fino de copo de drink com gelo, limão e canudo no braço' },
    { arquivo: 'img/portfolio/tattoo-14.jpg', estilo: 'blackwork', alt: 'Tatuagem de duas carpas formando um yin-yang no antebraço' },
    { arquivo: 'img/portfolio/tattoo-15.jpg', estilo: 'geek',      alt: 'Tatuagem de cabeça de alien com flores na perna' },
    { arquivo: 'img/portfolio/tattoo-16.jpg', estilo: 'geek',      alt: 'Tatuagem de Darth Vader com respingos vermelhos no antebraço' },
    { arquivo: 'img/portfolio/tattoo-17.jpg', estilo: 'floral',    alt: 'Tatuagem ornamental de flor aberta com arabescos e folhas em preto sólido na perna' },
    { arquivo: 'img/portfolio/tattoo-18.jpg', estilo: 'fineline',  alt: 'Tatuagem em traço fino de duas orquídeas com botão e ramos no tornozelo' }
  ],

  /* -----------------------------------------------------------------------
     FLASHES DISPONÍVEIS
     - valor: opcional. Se ficar vazio (''), a etiqueta mostra "disponível".
     - Quando um flash for tatuado, apague a linha dele (ou troque por outro).
     - A página inicial mostra só os primeiros (quantos: flashesNaInicial).
       A página flashes.html ("Ver todos os flashes") mostra TODOS da lista.
     - Os 6 primeiros da lista são os destaques da página inicial.
     - Os nomes aparecem no card e na mensagem do WhatsApp: pode trocar à vontade.
     ----------------------------------------------------------------------- */
  flashesNaInicial: 6,
  flashes: [
    { arquivo: 'img/flashes/flash-001.webp', nome: 'Cogumelo encantado', valor: '', alt: 'Desenho de cogumelo pintado com chapéu torcido e espinhos na base' },
    { arquivo: 'img/flashes/flash-002.webp', nome: 'Dama alada', valor: '', alt: 'Desenho de mulher de cabelo longo com asas de morcego e estrelas' },
    { arquivo: 'img/flashes/flash-003.webp', nome: 'Lamparina', valor: '', alt: 'Desenho de lamparina antiga pendurada em suporte com arabescos' },
    { arquivo: 'img/flashes/flash-004.webp', nome: 'Vaso de flores com lua', valor: '', alt: 'Desenho de vaso ornamentado com duas flores e lua crescente' },
    { arquivo: 'img/flashes/flash-005.webp', nome: 'Andorinha com estrela', valor: '', alt: 'Desenho de andorinha em voo com arabescos e estrela' },
    { arquivo: 'img/flashes/flash-006.webp', nome: 'Sukuna', valor: '', alt: 'Desenho do personagem de anime Sukuna com respingos de tinta' },
    { arquivo: 'img/flashes/flash-007.webp', nome: 'Borboleta com coração', valor: '', alt: 'Desenho de borboleta ornamental com coração' },
    { arquivo: 'img/flashes/flash-008.webp', nome: 'Mariposa-lua', valor: '', alt: 'Desenho de mariposa-lua com lua crescente e folhas' },
    { arquivo: 'img/flashes/flash-009.webp', nome: 'Taça de vinho', valor: '', alt: 'Desenho de taça de vinho tinto' },
    { arquivo: 'img/flashes/flash-010.webp', nome: 'Drink vermelho', valor: '', alt: 'Desenho de taça de martini com drink vermelho' },
    { arquivo: 'img/flashes/flash-011.webp', nome: 'Taça de martini', valor: '', alt: 'Desenho de taça de martini' },
    { arquivo: 'img/flashes/flash-012.webp', nome: 'Mini taça de martini', valor: '', alt: 'Desenho em silhueta de taça de martini' },
    { arquivo: 'img/flashes/flash-013.webp', nome: 'Mini taça de vinho', valor: '', alt: 'Desenho em silhueta de taça de vinho' },
    { arquivo: 'img/flashes/flash-014.webp', nome: 'Coração em faixas rosa', valor: '', alt: 'Desenho de coração em faixas na cor rosa' },
    { arquivo: 'img/flashes/flash-015.webp', nome: 'Coração em faixas vermelho', valor: '', alt: 'Desenho de coração em faixas na cor vermelha' },
    { arquivo: 'img/flashes/flash-016.webp', nome: 'Coração em faixas preto', valor: '', alt: 'Desenho de coração em faixas na cor preta' },
    { arquivo: 'img/flashes/flash-017.webp', nome: 'Coração com corvo', valor: '', alt: 'Desenho de corvo dentro de um coração' },
    { arquivo: 'img/flashes/flash-018.webp', nome: 'Coração fino com brilhos', valor: '', alt: 'Desenho de coração fino e alongado com dois brilhos' },
    { arquivo: 'img/flashes/flash-019.webp', nome: 'Flor-de-lis ornamental', valor: '', alt: 'Desenho de flor-de-lis com folhas' },
    { arquivo: 'img/flashes/flash-020.webp', nome: 'Cartela de minis', valor: '', alt: 'Cartela de mini desenhos com corações, luas crescentes e brilhos' },
    { arquivo: 'img/flashes/flash-021.webp', nome: 'Dalek', valor: '', alt: 'Desenho de Dalek, de Doctor Who' },
    { arquivo: 'img/flashes/flash-022.webp', nome: 'Marvin, o robô', valor: '', alt: 'Desenho do robô Marvin, de O Guia do Mochileiro das Galáxias' },
    { arquivo: 'img/flashes/flash-023.webp', nome: 'Dado de 20 lados', valor: '', alt: 'Desenho de dado de RPG de 20 lados' },
    { arquivo: 'img/flashes/flash-024.webp', nome: 'Relíquias da Morte', valor: '', alt: 'Desenho do símbolo das Relíquias da Morte, de Harry Potter' },
    { arquivo: 'img/flashes/flash-025.webp', nome: 'TARDIS', valor: '', alt: 'Desenho da cabine TARDIS, de Doctor Who' },
    { arquivo: 'img/flashes/flash-026.webp', nome: 'Naruto', valor: '', alt: 'Desenho do rosto do Naruto' },
    { arquivo: 'img/flashes/flash-027.webp', nome: 'Óculos e raio', valor: '', alt: 'Desenho dos óculos redondos e do raio do Harry Potter' },
    { arquivo: 'img/flashes/flash-028.webp', nome: 'Plataforma 9¾', valor: '', alt: 'Desenho do número 9 e três quartos' },
    { arquivo: 'img/flashes/flash-029.webp', nome: 'Bad Wolf', valor: '', alt: 'Lettering Bad Wolf, de Doctor Who' },
    { arquivo: 'img/flashes/flash-030.webp', nome: 'Pomo de ouro', valor: '', alt: 'Desenho do pomo de ouro com asas' },
    { arquivo: 'img/flashes/flash-031.webp', nome: 'Óculos da Luna', valor: '', alt: 'Desenho dos óculos da Luna Lovegood' },
    { arquivo: 'img/flashes/flash-032.webp', nome: 'Mariposa ornamental', valor: '', alt: 'Desenho de mariposa com asas ornamentadas' },
    { arquivo: 'img/flashes/flash-033.webp', nome: 'Aranha com olho', valor: '', alt: 'Desenho de aranha com olho vermelho no corpo' },
    { arquivo: 'img/flashes/flash-034.webp', nome: 'Flor em moldura de coração', valor: '', alt: 'Desenho de flor dentro de moldura ornamental em forma de coração' },
    { arquivo: 'img/flashes/flash-035.webp', nome: 'Coração derretendo', valor: '', alt: 'Desenho de coração derretendo' },
    { arquivo: 'img/flashes/flash-036.webp', nome: 'Morcego', valor: '', alt: 'Desenho de morcego preto' },
    { arquivo: 'img/flashes/flash-037.webp', nome: 'Gato em traço fino', valor: '', alt: 'Desenho de perfil de gato em traço fino com coraçãozinho' },
    { arquivo: 'img/flashes/flash-038.webp', nome: 'Gatinho com flor', valor: '', alt: 'Desenho de rosto de gatinho com uma flor na cabeça' },
    { arquivo: 'img/flashes/flash-039.webp', nome: 'Mariposa-lua blackwork', valor: '', alt: 'Desenho de mariposa-lua em preto sólido' },
    { arquivo: 'img/flashes/flash-040.webp', nome: 'Teia com galhos', valor: '', alt: 'Desenho de teia de aranha entre galhos com folhas' },
    { arquivo: 'img/flashes/flash-041.webp', nome: 'Flor e borboleta', valor: '', alt: 'Desenho de flor que se transforma em borboleta' },
    { arquivo: 'img/flashes/flash-042.webp', nome: 'Borboleta delicada', valor: '', alt: 'Desenho de borboleta em traço fino' },
    { arquivo: 'img/flashes/flash-043.webp', nome: 'Borboleta realista', valor: '', alt: 'Desenho de borboleta realista em preto e cinza' },
    { arquivo: 'img/flashes/flash-044.webp', nome: 'Borboleta amarela', valor: '', alt: 'Desenho de borboleta amarela e preta' },
    { arquivo: 'img/flashes/flash-045.webp', nome: 'Beija-flor', valor: '', alt: 'Desenho de beija-flor em voo' },
    { arquivo: 'img/flashes/flash-046.webp', nome: 'Chapéu de bruxa', valor: '', alt: 'Desenho de chapéu de bruxa com laço e folhas' },
    { arquivo: 'img/flashes/flash-047.webp', nome: 'Abóbora', valor: '', alt: 'Desenho de abóbora com folhas e brilhos' },
    { arquivo: 'img/flashes/flash-048.webp', nome: 'Poção mágica', valor: '', alt: 'Desenho de frasco de poção com etiqueta' },
    { arquivo: 'img/flashes/flash-049.webp', nome: 'Fantasminha apaixonado', valor: '', alt: 'Desenho de fantasminha com olhos de coração' },
    { arquivo: 'img/flashes/flash-050.webp', nome: 'Luminária vintage', valor: '', alt: 'Desenho de luminária antiga com franjas' },
    { arquivo: 'img/flashes/flash-051.webp', nome: 'Lua com estrelas', valor: '', alt: 'Desenho de lua crescente com rosto e estrelas' },
    { arquivo: 'img/flashes/flash-052.webp', nome: 'Doce de Halloween', valor: '', alt: 'Desenho de bala embrulhada com rosto de abóbora' },
    { arquivo: 'img/flashes/flash-053.webp', nome: 'Coração Spooky', valor: '', alt: 'Desenho de coração escrito Spooky com morcegos' },
    { arquivo: 'img/flashes/flash-054.webp', nome: 'Buquê de florzinhas', valor: '', alt: 'Desenho de buquê de flores em traço fino' },
    { arquivo: 'img/flashes/flash-055.webp', nome: 'Xícara de chá', valor: '', alt: 'Desenho de xícara de chá com saquinho' },
    { arquivo: 'img/flashes/flash-056.webp', nome: 'Raminho de flores', valor: '', alt: 'Desenho de raminho de flores em traço fino' },
    { arquivo: 'img/flashes/flash-057.webp', nome: 'Coração com espinhos', valor: '', alt: 'Desenho de coração com pontas' },
    { arquivo: 'img/flashes/flash-058.webp', nome: 'Tulipa', valor: '', alt: 'Desenho de tulipa' },
    { arquivo: 'img/flashes/flash-059.webp', nome: 'Florzinhas', valor: '', alt: 'Desenho de florzinhas em traço fino' },
    { arquivo: 'img/flashes/flash-060.webp', nome: 'Buquê de flores', valor: '', alt: 'Desenho de buquê de flores com raminhos' },
    { arquivo: 'img/flashes/flash-061.webp', nome: 'Café com coração', valor: '', alt: 'Desenho de xícara de café com coração na espuma' },
    { arquivo: 'img/flashes/flash-062.webp', nome: "C'est la vie", valor: '', alt: "Lettering cursivo C'est la vie" },
    { arquivo: 'img/flashes/flash-063.webp', nome: 'Flor-de-lis', valor: '', alt: 'Desenho de flor-de-lis' },
    { arquivo: 'img/flashes/flash-064.webp', nome: 'Losango com lua', valor: '', alt: 'Desenho geométrico de losango com lua' },
    { arquivo: 'img/flashes/flash-065.webp', nome: 'Lua com rosto', valor: '', alt: 'Desenho de lua crescente com rosto de perfil' },
    { arquivo: 'img/flashes/flash-066.webp', nome: 'Cristais', valor: '', alt: 'Desenho de cristais' },
    { arquivo: 'img/flashes/flash-067.webp', nome: 'Estrela de quatro pontas', valor: '', alt: 'Desenho de estrela de quatro pontas' },
    { arquivo: 'img/flashes/flash-068.webp', nome: 'Lótus ornamental', valor: '', alt: 'Desenho de flor de lótus ornamental' },
    { arquivo: 'img/flashes/flash-069.webp', nome: 'Florzinha preta', valor: '', alt: 'Desenho de florzinha em preto sólido' },
    { arquivo: 'img/flashes/flash-070.webp', nome: 'Raminho de folhas', valor: '', alt: 'Desenho de raminho de folhas em traço fino' },
    { arquivo: 'img/flashes/flash-071.webp', nome: 'Ramo com brilhos', valor: '', alt: 'Desenho de ramo de flores com brilhos' },
    { arquivo: 'img/flashes/flash-072.webp', nome: 'Floral vertical', valor: '', alt: 'Desenho de flor ornamental vertical' },
    { arquivo: 'img/flashes/flash-073.webp', nome: 'Flor em traço fino', valor: '', alt: 'Desenho de flor em traço fino' },
    { arquivo: 'img/flashes/flash-074.webp', nome: 'Lavanda', valor: '', alt: 'Desenho de ramo de lavanda' },
    { arquivo: 'img/flashes/flash-075.webp', nome: 'Margarida', valor: '', alt: 'Desenho de margarida em traço fino' },
    { arquivo: 'img/flashes/flash-076.webp', nome: 'Lírio ornamental', valor: '', alt: 'Desenho de lírio ornamental' },
    { arquivo: 'img/flashes/flash-077.webp', nome: 'Porco Rosso', valor: '', alt: 'Desenho do Porco Rosso, do Studio Ghibli, entre folhas' },
    { arquivo: 'img/flashes/flash-078.webp', nome: 'Kiki e Jiji', valor: '', alt: 'Desenho da Kiki com o gato Jiji, do Studio Ghibli' },
    { arquivo: 'img/flashes/flash-079.webp', nome: 'Gatobus', valor: '', alt: 'Desenho do Gatobus, de Meu Amigo Totoro' },
    { arquivo: 'img/flashes/flash-080.webp', nome: 'Totoro', valor: '', alt: 'Desenho do Totoro entre folhas' },
    { arquivo: 'img/flashes/flash-081.webp', nome: 'Ponyo', valor: '', alt: 'Desenho da Ponyo entre folhas' },
    { arquivo: 'img/flashes/flash-082.webp', nome: 'Bolha da Ponyo', valor: '', alt: 'Desenho de personagem do Studio Ghibli dentro de uma bolha' },
    { arquivo: 'img/flashes/flash-083.webp', nome: 'Vitral gótico dourado', valor: '', alt: 'Desenho de janela gótica com estrela dourada' },
    { arquivo: 'img/flashes/flash-084.webp', nome: 'Vitral gótico', valor: '', alt: 'Desenho de janela gótica com estrela' },
    { arquivo: 'img/flashes/flash-085.webp', nome: 'Teia com coração rosa', valor: '', alt: 'Desenho de teia de aranha com coração rosa' },
    { arquivo: 'img/flashes/flash-086.webp', nome: 'Teia com coração vermelho', valor: '', alt: 'Desenho de teia de aranha com coração vermelho' },
    { arquivo: 'img/flashes/flash-087.webp', nome: 'Teia com coração roxo', valor: '', alt: 'Desenho de teia de aranha com coração roxo' },
    { arquivo: 'img/flashes/flash-088.webp', nome: 'Teia com coração preto', valor: '', alt: 'Desenho de teia de aranha com coração preto' },
    { arquivo: 'img/flashes/flash-089.webp', nome: 'Vaso Beetlejuice colorido', valor: '', alt: 'Desenho de vaso roxo com vermes listrados' },
    { arquivo: 'img/flashes/flash-090.webp', nome: 'Vaso Beetlejuice', valor: '', alt: 'Desenho de vaso com vermes listrados em preto e branco' },
    { arquivo: 'img/flashes/flash-091.webp', nome: 'Fantasma', valor: '', alt: 'Desenho de fantasma' },
    { arquivo: 'img/flashes/flash-092.webp', nome: 'Brilhos', valor: '', alt: 'Desenho de três brilhos' },
    { arquivo: 'img/flashes/flash-093.webp', nome: 'Coruja', valor: '', alt: 'Desenho de coruja num galho' },
    { arquivo: 'img/flashes/flash-094.webp', nome: 'Candelabro', valor: '', alt: 'Desenho de candelabro com velas e fumaça' },
    { arquivo: 'img/flashes/flash-095.webp', nome: 'Frankenstein', valor: '', alt: 'Desenho do rosto do Frankenstein em preto e branco' },
    { arquivo: 'img/flashes/flash-096.webp', nome: 'Frankenstein verde', valor: '', alt: 'Desenho do rosto do Frankenstein em verde' },
    { arquivo: 'img/flashes/flash-097.webp', nome: 'Teia com gota', valor: '', alt: 'Desenho de teia de aranha com gota pendurada' },
    { arquivo: 'img/flashes/flash-098.webp', nome: 'Gato preto', valor: '', alt: 'Desenho de gato preto sentado' },
    { arquivo: 'img/flashes/flash-099.webp', nome: 'Gato diabinho', valor: '', alt: 'Desenho de gato com chifres de diabinho' },
    { arquivo: 'img/flashes/flash-100.webp', nome: 'Vitral de teia', valor: '', alt: 'Desenho de vitral redondo em forma de teia' },
    { arquivo: 'img/flashes/flash-101.webp', nome: 'Mariposa caveira', valor: '', alt: 'Desenho de mariposa com caveira nas costas' },
    { arquivo: 'img/flashes/flash-102.webp', nome: 'Flor em moldura', valor: '', alt: 'Desenho de flor dentro de moldura ornamental' },
    { arquivo: 'img/flashes/flash-103.webp', nome: 'Faca com laço', valor: '', alt: 'Desenho de faca com laço' },
    { arquivo: 'img/flashes/flash-104.webp', nome: 'Ramo de folhas', valor: '', alt: 'Desenho de ramo de folhas em traço fino' },
    { arquivo: 'img/flashes/flash-105.webp', nome: 'Tulipa ornamental', valor: '', alt: 'Desenho de tulipa ornamental' },
    { arquivo: 'img/flashes/flash-106.webp', nome: 'Coração com rosa', valor: '', alt: 'Desenho de coração com rosa e estrela' },
    { arquivo: 'img/flashes/flash-107.webp', nome: 'Coração pontilhado', valor: '', alt: 'Desenho de coração pontilhado com estrela' },
    { arquivo: 'img/flashes/flash-108.webp', nome: 'Coração-sangrento', valor: '', alt: 'Desenho da flor coração-sangrento' },
    { arquivo: 'img/flashes/flash-109.webp', nome: 'Abóbora de Halloween', valor: '', alt: 'Desenho de abóbora de Halloween com moldura' },
    { arquivo: 'img/flashes/flash-110.webp', nome: 'Ornamento gótico', valor: '', alt: 'Desenho de ornamento gótico em losango' },
    { arquivo: 'img/flashes/flash-111.webp', nome: 'Ornamento losango', valor: '', alt: 'Desenho de ornamento em losango com flor' },
    { arquivo: 'img/flashes/flash-112.webp', nome: 'Mariposa com luas', valor: '', alt: 'Desenho de mariposa com luas e estrelas nas asas' },
    { arquivo: 'img/flashes/flash-113.webp', nome: 'Morcego blackwork', valor: '', alt: 'Desenho de morcego grande em preto sólido' },
    { arquivo: 'img/flashes/flash-114.webp', nome: 'Janela gótica com cruz', valor: '', alt: 'Desenho de janela gótica com cruz' },
    { arquivo: 'img/flashes/flash-115.webp', nome: 'Caveira', valor: '', alt: 'Desenho de caveira' },
    { arquivo: 'img/flashes/flash-116.webp', nome: 'Cruz gótica', valor: '', alt: 'Desenho de cruz gótica em preto sólido' },
    { arquivo: 'img/flashes/flash-117.webp', nome: 'Caveira de gato', valor: '', alt: 'Desenho de crânio de gato' },
    { arquivo: 'img/flashes/flash-118.webp', nome: 'Fantasma em moldura', valor: '', alt: 'Desenho de fantasma dentro de moldura gótica' },
    { arquivo: 'img/flashes/flash-119.webp', nome: 'Bule', valor: '', alt: 'Desenho de bule de chá' },
    { arquivo: 'img/flashes/flash-120.webp', nome: 'Cruz ornamental', valor: '', alt: 'Desenho de cruz ornamental' },
    { arquivo: 'img/flashes/flash-121.webp', nome: 'Corações em fio', valor: '', alt: 'Desenho de dois corações ligados por fios' },
    { arquivo: 'img/flashes/flash-122.webp', nome: 'Gato com faca', valor: '', alt: 'Desenho de gato segurando uma faca na boca' },
    { arquivo: 'img/flashes/flash-123.webp', nome: 'Borboleta verde', valor: '', alt: 'Desenho de borboleta verde e preta' },
    { arquivo: 'img/flashes/flash-124.webp', nome: 'Folhas com estrela vermelha', valor: '', alt: 'Desenho de folhas com estrela vermelha' },
    { arquivo: 'img/flashes/flash-125.webp', nome: 'Folhas com estrela preta', valor: '', alt: 'Desenho de folhas com estrela preta' },
    { arquivo: 'img/flashes/flash-126.webp', nome: 'Rosa', valor: '', alt: 'Desenho de rosa com folhas' },
    { arquivo: 'img/flashes/flash-127.webp', nome: 'Asa de morcego', valor: '', alt: 'Desenho de asa de morcego' },
    { arquivo: 'img/flashes/flash-128.webp', nome: 'Aranha alada', valor: '', alt: 'Desenho de aranha com asas' },
    { arquivo: 'img/flashes/flash-129.webp', nome: 'Morceguinho', valor: '', alt: 'Desenho de morcego pequeno' },
    { arquivo: 'img/flashes/flash-130.webp', nome: 'Xícara listrada', valor: '', alt: 'Desenho de xícara listrada' }
  ],

  /* -----------------------------------------------------------------------
     SOBRE A JULI (texto escrito pela Juli)
     ----------------------------------------------------------------------- */
  sobre: {
    titulo: 'Oi, eu sou a Juli.',
    paragrafos: [
      'Sempre amei arte, desde pequena adorava desenhar. Acho que a criatividade transforma o nosso mundo pra melhor. E ter arte no nosso corpo é uma forma de expressão muito legal. Às vezes é uma lembrança, um pet que amamos ou uma estética que gostamos. As opções são infinitas.',
      'Por isso, a gente começa com uma ideia que o cliente traz e vai transformando isso no resultado final com muito carinho. Assim, você tem algo único pra sempre marcado na pele.',
      'Aqui o cuidado e respeito vêm desde o primeiro contato. Cada um vem com a sua própria história e suas dúvidas. Acolhemos tudo isso direcionando pra algo que funcione na pele!'
    ],
    assinatura: 'Juli'
  },

  /* -----------------------------------------------------------------------
     COMO FUNCIONA (processo)
     ----------------------------------------------------------------------- */
  processo: [
    { titulo: 'Você me conta a ideia',            texto: 'Pode ser uma frase, um rabisco, uma foto, uma memória.' },
    { titulo: 'A gente conversa',                 texto: 'Tamanho, local do corpo, estilo e o que essa tattoo significa pra você.' },
    { titulo: 'Faço um desenho exclusivo pra você', texto: 'Nada de copiar a tattoo de outra pessoa: a referência vira um desenho seu.' },
    { titulo: 'Ajustamos juntas',                 texto: 'Até ficar do seu jeito.' },
    { titulo: 'Dia da sessão',                    texto: 'Ambiente seguro, material descartável e tempo pra você se sentir à vontade.' },
    { titulo: 'Pós-tattoo',                       texto: 'Eu acompanho a cicatrização e respondo tudo.' }
  ],

  /* -----------------------------------------------------------------------
     BIOSSEGURANÇA
     [CONFIRMAR com a Juli] — itens e textos.
     ----------------------------------------------------------------------- */
  biosseguranca: {
    titulo: 'Cuidar da arte começa por cuidar de quem está na maca.',
    itens: [
      { titulo: 'Material descartável',         texto: 'Agulhas e materiais de uso único, abertos na sua frente.' },
      { titulo: 'Esterilização e higiene',      texto: 'Ambiente higienizado e protegido antes de cada sessão.' },
      { titulo: 'Tintas e produtos de qualidade', texto: 'Uso só produtos de procedência, feitos para a pele.' },
      { titulo: 'Orientação completa',          texto: 'Você sai sabendo exatamente como cuidar da sua tattoo.' }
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
     DEPOIMENTOS — conversas reais do WhatsApp, recriadas no estilo do site
     Use SÓ conversas reais, com autorização da cliente.
     - quem:   primeiro nome da cliente (deixe '' se não souber: aparece "Cliente")
     - tattoo: o que foi tatuado (não aparece no card; é lido por leitores de tela)
     - mensagens: em ordem. de: 'cliente' (esquerda) ou 'juli' (direita)
         texto: a mensagem (use \n para quebrar linha)
         img/alt: foto ou desenho enviado na conversa (opcional)
         hora: horário que aparece no balão
         reacao: emoji de reação embaixo do balão (opcional)
     Não coloque telefone, comprovante, sobrenome nem foto de perfil.
     ----------------------------------------------------------------------- */
  depoimentos: [
    {
      quem: 'Harumi', tattoo: 'Gatinho-abelha',
      mensagens: [
        { de: 'cliente', texto: 'Vai ser meu Sagú', hora: '17:06' },
        { de: 'cliente', texto: 'Ele tinha uma manchinha na testa', hora: '17:07' },
        { de: 'juli', img: 'img/depoimentos/gato-abelha.jpg', alt: 'Desenho de gatinho preto vestido de abelha', hora: '17:07', reacao: '❤️' },
        { de: 'cliente', texto: 'Perfeito', hora: '17:07' },
        { de: 'cliente', texto: 'Isso ficou 💗', hora: '17:24' },
        { de: 'cliente', texto: 'Fofo', hora: '17:24' },
        { de: 'juli', texto: 'Ebaa 🥰', hora: '17:24' }
      ]
    },
    {
      quem: 'André', tattoo: 'Casinha com rosas',
      mensagens: [
        { de: 'juli', img: 'img/depoimentos/casinha.jpg', alt: 'Desenho de casinha com duas rosas vermelhas', hora: '16:18' },
        { de: 'juli', texto: 'Oi Dé', hora: '16:21' },
        { de: 'juli', texto: 'O que acha?', hora: '16:21' },
        { de: 'cliente', texto: 'Tá perfeita Ju!!!!!', hora: '17:20' },
        { de: 'juli', texto: 'Ah fico muito feliiz', hora: '17:43' },
        { de: 'juli', texto: 'Tá chegando o dia, finalmente', hora: '17:44' }
      ]
    },
    {
      quem: 'Josiani', tattoo: 'Depois da sessão',
      mensagens: [
        { de: 'cliente', texto: 'Bom dia amiga\nSó pra reforçar que eu amei muito seu trabalho', hora: '09:49' },
        { de: 'cliente', texto: 'Fico olhando toda hora 💗', hora: '09:49' },
        { de: 'cliente', img: 'img/depoimentos/sessao.jpg', alt: 'Foto da Juli tatuando o punho da cliente', hora: '09:58' },
        { de: 'cliente', texto: 'E essa fotinha você tá linda', hora: '09:59' }
      ]
    },
    {
      quem: 'Harumi', tattoo: 'Setsuko',
      mensagens: [
        { de: 'juli', img: 'img/depoimentos/setsuko.jpg', alt: 'Desenho da Setsuko com flores de cerejeira e um tororo', texto: 'Só dei uma simplificada no tororo pra combinar mais com o outro, tudo bem?', hora: '15:11', reacao: '❤️' },
        { de: 'cliente', texto: 'Tá perfeita', hora: '15:12' },
        { de: 'juli', texto: 'Ótimo 😁', hora: '15:12' },
        { de: 'cliente', texto: 'E eu não vi ngm que tenha feito assim Setsuko. Nenhuma referência', hora: '15:13' },
        { de: 'cliente', texto: 'Vai ser muito legal ter essa tattoo', hora: '15:13' }
      ]
    },
    {
      quem: '', tattoo: '“Uma pela outra, sempre”',
      mensagens: [
        { de: 'cliente', texto: 'Obrigada 😍\nAdoramos a tattoo', hora: '11:08' },
        { de: 'juli', texto: 'Que bom que vocês gostaram\nFico muito feliz 🥹', hora: '10:14' },
        { de: 'cliente', img: 'img/depoimentos/familia.jpg', alt: 'Três antebraços com a mesma tatuagem “uma pela outra, sempre” e Nossa Senhora', texto: 'Boa tarde 🌻 tiramos uma foto 🥰', hora: '14:56' },
        { de: 'juli', texto: 'Ah que gracinha 🥹', hora: '15:15' }
      ]
    },
    {
      quem: '', tattoo: 'Tribal no antebraço',
      mensagens: [
        { de: 'cliente', texto: 'Q lindoo', hora: '17:11' },
        { de: 'cliente', texto: 'Eu amei', hora: '17:11' },
        { de: 'juli', texto: 'Ebaaa', hora: '17:13', reacao: '🖤' }
      ]
    }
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
      resposta: 'Depende do tamanho, do local do corpo e da complexidade da arte. Cada desenho é único, então o orçamento é feito pelo WhatsApp depois que você me conta a ideia.'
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
      resposta: 'Durma bem, se alimente antes, beba bastante água, evite álcool no dia anterior e vá com uma roupa confortável que deixe o local da tattoo fácil de acessar. Se possível, hidrate a pele na área onde será a tattoo.'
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
  }
};
