const today = new Date();
const editionDate = new Date(2026, 10, 27);
const todayElement = document.getElementById("today");
const yearElement = document.getElementById("year");
if (todayElement) {
  todayElement.textContent = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  }).format(editionDate);
}
if (yearElement) yearElement.textContent = today.getFullYear();

const categoryNames = {
  escola: "Nossa escola",
  cultura: "Cultura",
  "meio-ambiente": "Meio ambiente"
};
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");
const searchableArticles = [...document.querySelectorAll("[data-searchable]")];
const categoryLabel = document.getElementById("categoryLabel");
const featureSection = document.querySelector('[aria-labelledby="destaques-title"]');
const newsGrid = document.getElementById("newsGrid");
const newsLayout = document.querySelector(".news-layout");
let activeCategory = "todas";

function applyFilters() {
  const query = searchInput ? searchInput.value.trim().toLocaleLowerCase("pt-BR") : "";
  let visibleCount = 0;
  let visibleNewsCount = 0;
  let visibleFeaturedCount = 0;

  searchableArticles.forEach((article) => {
    const categoryMatches = activeCategory === "todas" || article.dataset.category === activeCategory;
    const queryMatches = article.textContent.toLocaleLowerCase("pt-BR").includes(query);
    article.classList.toggle("hidden-by-category", !categoryMatches);
    article.classList.toggle("hidden-by-search", !queryMatches);

    if (categoryMatches && queryMatches) {
      visibleCount += 1;
      if (article.classList.contains("news-card")) visibleNewsCount += 1;
      else visibleFeaturedCount += 1;
    }
  });

  if (featureSection) {
    featureSection.classList.toggle("hidden-by-filter", visibleFeaturedCount === 0);
    featureSection.querySelector(".lead-grid").classList.toggle(
      "category-focused",
      activeCategory !== "todas" || query.length > 0
    );
  }
  if (newsLayout) newsLayout.classList.toggle("category-filtered", activeCategory !== "todas");
  if (newsGrid) {
    newsGrid.classList.toggle("single-result", visibleNewsCount === 1);
    newsGrid.classList.toggle(
      "balanced-grid",
      activeCategory === "todas" && query.length === 0 && visibleNewsCount === 5
    );
  }
  if (categoryLabel) {
    categoryLabel.textContent = activeCategory === "todas"
      ? "• leia e descubra"
      : `• editoria ${categoryNames[activeCategory].toLocaleLowerCase("pt-BR")}`;
  }
  if (noResults) {
    noResults.textContent = query
      ? "Nenhuma notícia encontrada. Tente outra palavra."
      : "Ainda não há notícias nesta editoria.";
    noResults.style.display = visibleCount === 0 ? "block" : "none";
  }

  document.querySelectorAll("#navLinks a[data-filter]").forEach((link) => {
    const isCurrent = link.dataset.filter === activeCategory
      && (activeCategory !== "todas" || link.getAttribute("href") === "#inicio");
    if (isCurrent) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    menuToggle.textContent = isOpen ? "×" : "☰";
  });
  navLinks.addEventListener("click", (event) => {
    const filterLink = event.target.closest("a[data-filter]");
    if (filterLink) {
      activeCategory = filterLink.dataset.filter;
      applyFilters();
    }
    if (event.target.closest("a")) {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
      menuToggle.textContent = "☰";
    }
  });
}

if (searchInput) searchInput.addEventListener("input", applyFilters);
applyFilters();

const newsletterForm = document.getElementById("newsletterForm");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("newsletterStatus").textContent = "Formulário demonstrativo — inscrições ainda não estão ativadas.";
    event.currentTarget.reset();
  });
}

const stories = {
  abertura: {
    category: "Vida escolar",
    title: "Uma escola cheia de histórias. Um jornal para contar cada uma delas.",
    lead: "Conheça o Amâncio News: um espaço feito para compartilhar ideias, projetos e tudo o que movimenta a nossa comunidade.",
    image: "abertura",
    paragraphs: [
      "Toda escola é feita de pessoas, descobertas e momentos que merecem ser lembrados. O Amâncio News nasce para reunir essas histórias em um só lugar e aproximar ainda mais a comunidade escolar.",
      "Aqui, estudantes, educadores e famílias podem acompanhar projetos, conhecer talentos, celebrar conquistas e descobrir o que acontece dentro e fora da sala de aula.",
      "Este jornal também é um convite: participe, sugira pautas e compartilhe aquilo que torna a nossa escola especial. As próximas páginas serão escritas por todos nós."
    ]
  },
  curiosidade: {
    category: "Aprender",
    title: "Curiosidade: a melhor ferramenta para descobrir o mundo",
    lead: "Pequenas perguntas podem dar início a grandes ideias. Aprender começa quando a gente observa e quer saber mais.",
    image: "curiosidade",
    paragraphs: [
      "Por que o céu muda de cor? Como uma semente vira uma planta? Perguntas como essas são o primeiro passo de uma investigação e mostram que aprender pode começar em qualquer lugar.",
      "Na escola, a curiosidade ajuda a conectar assuntos, testar possibilidades e conversar com outras pessoas. Cada resposta também pode abrir caminho para uma nova pergunta.",
      "Vale anotar suas dúvidas, pesquisar fontes confiáveis e dividir suas descobertas com a turma. Uma boa pergunta pode inspirar todo mundo."
    ]
  },
  leitura: {
    category: "Cultura",
    title: "Entre páginas, novos mundos ganham vida",
    lead: "Um livro pode levar a lugares distantes, apresentar personagens inesquecíveis e despertar conversas que continuam depois da última página.",
    image: "leitura",
    paragraphs: [
      "Ler é uma forma de conhecer outras experiências e também de imaginar possibilidades. Há histórias para rir, refletir, sentir suspense e aprender sobre temas novos.",
      "Uma boa dica de leitura pode vir de um colega, de um professor ou de uma visita à biblioteca. Trocar recomendações é um jeito simples de descobrir títulos que talvez passassem despercebidos.",
      "Qual história ficou com você por mais tempo? Conte para alguém e ajude a próxima pessoa leitora a encontrar seu novo livro favorito."
    ]
  },
  comunidade: {
    category: "Comunidade",
    title: "Boas ideias florescem quando todo mundo participa",
    lead: "Uma comunidade escolar fica mais forte quando diferentes pessoas podem contribuir, escutar e construir algo em conjunto.",
    image: "comunidade",
    paragraphs: [
      "A escola é feita de muitas vozes e experiências. Quando estudantes, educadores e famílias compartilham sugestões, aparecem novos caminhos para aprender e conviver melhor.",
      "Participar pode ser tão simples quanto propor um tema para o jornal, colaborar em um projeto ou ajudar a acolher alguém. Pequenas atitudes também fazem diferença no dia a dia.",
      "O Amâncio News quer abrir espaço para essas ideias. Que assunto, projeto ou história você gostaria de ver por aqui?"
    ]
  },
  "consciencia-negra": {
    category: "Cultura",
    title: "Dia da Consciência Negra e Feira de Ciências: dois dias de cultura e conhecimento na Escola Amâncio Juvêncio da Fonseca",
    lead: "Na noite de 18 de novembro, a Escola Amâncio Juvêncio da Fonseca, em Claro dos Poções (MG), realizou uma celebração antecipada do Dia da Consciência Negra, comemorado em 20 de novembro.",
    image: "consciencia",
    imageCaption: "Escola Amâncio — painel da Consciência Negra fotografado durante a celebração.",
    byline: "Clésia Maria · Claro dos Poções (MG)",
    paragraphs: [
      "A programação contou com apresentações, peças teatrais e representações de figuras importantes da cultura negra.",
      "Estudantes participaram das encenações, representando personalidades negras, com a organização e o apoio dos professores.",
      {
        src: "../assets/images/escola/mural-cultura-negra.jpg",
        alt: "Mural com ilustrações e referências à cultura negra",
        caption: "Escola Amâncio — painel e trabalhos sobre cultura e representatividade negra."
      },
      "A aluna Isabelly Eduarda, do 1º ano parcial, representou Dandara dos Palmares. Ao falar sobre a Consciência Negra, ela disse:",
      {
        quote: "O jeito que falam sobre a consciência, são coisas que ocorrem diariamente, pessoas negras e pardas sendo destratadas apenas pela cor da pele, que insistem dizer que nós não temos cultura",
        attribution: "Isabelly Eduarda, aluna do 1º ano parcial"
      },
      {
        video: "../assets/videos/registro-expomancio.mp4",
        title: "Noite de apresentações pela Consciência Negra",
        caption: "Registro da celebração do Dia da Consciência Negra na Escola Amâncio."
      },
      "A celebração também contou com a presença de Rose Viola, candidata a vereadora em Claro dos Poções (MG). Eventos como esse lembram que todas as pessoas têm cultura, história e direito ao respeito. A escola encerrou a noite destacando o conhecimento como uma forma de combater o preconceito.",
      "Na quinta-feira, 19/11, aconteceu a feira de ciências Expomâncio, no turno da manhã. Estudantes de todas as séries apresentaram maquetes funcionais para alunos e familiares.",
      {
        src: "../assets/images/escola/ciencia-forense.jpg",
        alt: "Projeto de Ciência Forense exposto em uma feira escolar",
        caption: "Escola Amâncio — demonstração de circuito e projeto tecnológico na Expomâncio."
      },
      {
        src: "../assets/images/escola/maquete-expomancio.jpg",
        alt: "Robô Wall-E apresentado por estudantes na Feira de Ciências",
        caption: "Robô Wall-E apresentado na Feira de Ciências Expomâncio."
      },
      {
        quote: "O que mais me chamou atenção foi a criatividade dos alunos, a responsabilidade de fazer um bom trabalho e entregar algo bem feito",
        attribution: "Professora Thamires"
      },
      {
        video: "../assets/videos/registro-consciencia-negra.mp4",
        title: "Professora Thamires fala sobre a Expomâncio",
        caption: "Registro da fala da professora Thamires durante a Feira de Ciências Expomâncio."
      },
      {
        src: "../assets/images/escola/projeto-robotica.jpg",
        alt: "Circuito eletrônico de um projeto escolar",
        caption: "Escola Amâncio — exposição de um projeto de Ciência Forense na Expomâncio."
      },
      "A feira terminou com agradecimentos aos professores que orientaram os trabalhos, aos alunos que se dedicaram às apresentações e à comunidade que prestigiou o evento. A escola já espera a próxima edição, com novos projetos e descobertas."
    ]
  },
  "entrevistas-professores": {
    category: "Escola",
    title: "Entrevistas com os professores Márcio e Bruno",
    lead: "Os professores Márcio e Bruno falam sobre a Consciência Negra, o combate ao racismo, a cultura afro-brasileira e o desenvolvimento dos projetos apresentados na Feira de Ciências.",
    image: "entrevistas-professores",
    imageCaption: "Escola Amâncio — entrevista realizada durante a celebração da Consciência Negra.",
    byline: "Equipe Amâncio News",
    paragraphs: [
      { heading: "Entrevista com o professor Márcio" },
      {
        src: "../assets/images/escola/professor-marcio-recortado.jpeg",
        alt: "Professor Márcio",
        caption: "Professor Márcio — entrevista sobre o evento da Consciência Negra."
      },
      "Boa noite. Hoje estamos com o professor de História, Márcio, que vai falar um pouquinho sobre o evento da consciência negra para nós. Boa noite, Márcio.",
      "Boa noite, Érick. Tudo bem?",
      "Tudo bem.",
      "Eu estou aqui com algumas perguntinhas sobre a sua expectativa deste evento.",
      { question: "A primeira delas é quais são as suas principais expectativas em relação ao evento da consciência negra?" },
      "Bom, a gente espera que o evento traga uma reflexão em todos que estão participando, principalmente dos alunos e todos os envolvidos, sobre a contribuição e a cultura deixada pelos africanos, a cultura afro-brasileira aqui no Brasil.",
      { question: "Bom, e de que maneira o evento pode contribuir para a conscientização dos alunos sobre o racismo e a valorização da cultura afro-brasileira?" },
      "No meio de palestras, atividades, e sempre a gente estar trabalhando essa temática em sala de aula para a gente estar lembrando da contribuição que os ex-escravizados deixaram aqui no Brasil.",
      "E reforçar as raízes também, não é?",
      "Sim, com certeza.",
      { question: "Bom, e o que você, como professor, espera que os estudantes levem como aprendizado e reflexão após participarem deste evento?" },
      "A gente espera que compreendam a importância, o respeito, a igualdade e a valorização da diversidade, reconhecendo também que o racismo deve ser combatido não só nessa data, mas todos os dias.",
      "Sim, porque é um dia de lembrança para se conscientizar.",
      { question: "Na sua opinião, quais são os principais desafios para a construção de uma sociedade verdadeiramente igualitária em relação às questões raciais e qual o papel da educação nesse processo?" },
      "O principal desafio é combater o preconceito, a discriminação, as desigualdades.",
      "E a gente vai ver que a educação tem um papel muito importante nisso, uma vez que nós vamos ver que a educação tem um papel fundamental na formação de cidadãos conscientes que vão também estar sempre trabalhando a consciência da população sobre essa questão racial.",
      { question: "Agora a gente está querendo saber sobre a importância de reconhecer e valorizar a resistência e o protagonismo entre as contribuições da população negra na construção da história e identidade cultural brasileira, além do período da escravidão." },
      "É fundamental reconhecer que a população negra, ela foi protagonista da nossa história, contribuindo para a cultura, a economia, a política e a formação da nossa sociedade.",
      "Sua história, ela não se resume apenas à escravidão, mas também é marcada por resistência, por lutas e também por conquistas.",
      { question: "Agora a gente considerando sobre a formação histórica da sociedade brasileira. De que maneira o legado da escravidão ainda se manifesta nas desigualdades sociais, econômicas e raciais?" },
      "O que acontece atualmente sobre a desigualdade de gênero e até mesmo sobre a sua cor?",
      "Então, o legado da escravidão ainda aparece na desigualdade de oportunidades, no preconceito, na dificuldade de acesso à educação, ao emprego, às melhores condições de vida.",
      "Por isso, precisamos reconhecer essa realidade e lutar por uma sociedade mais justa, mais igualitária e mais humana.",
      "Márcio, agradeço por sua presença, por ter colaborado conosco e estar fazendo parte desse evento, que é muito importante para a nossa história e para a escola, para que todos tenham consciência do que é o racismo e do que é o preconceito. Muito obrigada.",
      "Nada, eu que agradeço pelo convite. É sempre importante, como falava ontem no palco lá, numa sociedade racista como a nossa, infelizmente, não basta não ser racista, nós temos que ser, cada dia, antirracistas. Muito obrigado.",
      { heading: "Entrevista com o professor Bruno" },
      {
        src: "../assets/images/escola/professor-bruno.jpeg",
        alt: "Professor Bruno",
        caption: "Professor Bruno — entrevista sobre a Feira de Ciências."
      },
      "Bruno, você foi um dos responsáveis pela organização da Feira de Ciências, certo? Que ocorreu na semana passada.",
      "Sim.",
      "Então nós iremos fazer três perguntas para você.",
      { question: "A primeira é que qual é o real significado por trás da organização da Feira de Ciências?" },
      "O significado foi impulsionar mais o conhecimento, tanto da parte básica e a parte técnica, né? E impulsionar também a parte informatizada, a parte mais, como se diz, tecnológica.",
      { question: "Quais consequências para o desenvolvimento futuro dos alunos o professor considera que pode existir?" },
      "Eu acho que pode ter uma integração, né, entre a parte profissional e os projetos elaborados.",
      { question: "Como avaliou o desempenho dos alunos?" },
      "Bom, foi muito bom, muito trabalho interessante, vários projetos bacanas também. Eu acho que foi bem realizado.",
      "Bruno, muito obrigada.",
      { heading: "Professor Márcio" },
      "O professor Márcio é nosso professor de História e teve uma participação importante no evento da Consciência Negra. Durante nossa entrevista, falou sobre a valorização da cultura afro-brasileira, o combate ao racismo e a importância do respeito e da igualdade. Também destacou que devemos ser antirracistas todos os dias.",
      { heading: "Professor Bruno" },
      "O professor Bruno foi um dos responsáveis pela organização da Feira de Ciências, que aconteceu na semana passada. Durante nossa entrevista, falou sobre a importância de incentivar o conhecimento, a tecnologia e a criatividade dos alunos. Também elogiou os projetos apresentados e avaliou que a feira foi muito bem realizada."
    ]
  },
  "racismo-preconceito": {
    category: "Opinião",
    title: "Racismo e preconceito",
    lead: "Combater o preconceito e o racismo exige olhar além da boa intenção individual.",
    image: "racismo-preconceito",
    imageCaption: "Imagem simbolizando resistência, igualdade e luta contra o racismo.",
    byline: "Artigo de opinião por Rafaelly e equipe",
    paragraphs: [
      "Combater o preconceito e o racismo exige olhar além da boa intenção individual. Enquanto o preconceito é um julgamento prévio nas atitudes e falas do dia a dia, o racismo envolve relações de poder e marcas históricas que se refletem no acesso ao emprego, na educação, na segurança e nos espaços de liderança.",
      "Grande parte do problema hoje aparece de forma sutil, nas desconfianças cotidianas, na falta de representatividade ou na reação defensiva quando alguém aponta uma injustiça. Dizer que não teve intenção não apaga o impacto real sobre quem sofre a discriminação.",
      "Mudar esse cenário pede mais do que discurso: exige escuta genuína, revisão de critérios e práticas que ampliem oportunidades de verdade. Igualdade só existe quando se traduz em chances concretas para todos.",
      "A educação e a cultura têm papel decisivo nessa transformação, pois formam o olhar que as pessoas lançam sobre o mundo desde cedo. Quando escolas, mídias e instituições valorizam histórias e vozes diversas de forma contínua, e não apenas em datas pontuais, reduzem-se estereótipos que parecem óbvios mas limitam trajetórias.",
      "Por fim, o enfrentamento diário depende de coragem coletiva para não normalizar o que exclui. Pequenas escolhas — como apoiar políticas de inclusão, questionar piadas que diminuem o outro e abrir espaço para quem costuma ser silenciado — constroem uma convivência mais justa na prática."
    ]
  },
  "cultura-destaques": {
    category: "Cultura",
    title: "Entre telas, sons e páginas: o que está em destaque?",
    lead: "A música, o cinema e a literatura fazem parte do nosso cotidiano e estão sempre se renovando. Com a influência das redes sociais, produções antigas voltam a ganhar popularidade, enquanto novos lançamentos despertam a curiosidade do público. Confira os destaques culturais desta edição!",
    image: "cultura-destaques",
    byline: "Equipe Amâncio News · Cultura",
    paragraphs: [
      { heading: "Música em destaque" },
      { subheading: "Sinais de Fogo — Preta Gil" },
      {
        src: "../assets/images/cultura/sinais-de-fogo-preta-gil.jpeg",
        alt: "Arte da música Sinais de Fogo por Preta Gil",
        caption: "Sinais de Fogo — música interpretada por Preta Gil."
      },
      "Lançada em 2003, a música Sinais de Fogo, interpretada por Preta Gil e composta por Ana Carolina e Totonho Villeroy, voltou a ganhar destaque em 2026. A canção entrou pela primeira vez no ranking Billboard Brasil Hot 100, mostrando como músicas antigas podem conquistar novas gerações.",
      "Seu retorno demonstra a influência das redes sociais e das plataformas digitais na popularização de músicas que marcaram outras épocas.",
      { callout: "Curiosidade", text: "A canção faz parte do álbum de estreia de Preta Gil, chamado Prêt-à-Porter." },
      { heading: "Cinema em destaque" },
      { subheading: "Jogos Vorazes: Amanhecer na Colheita" },
      {
        src: "../assets/images/cultura/jogos-vorazes-amanhecer-na-colheita.jpeg",
        alt: "Pôster de Jogos Vorazes: Amanhecer na Colheita",
        caption: "Jogos Vorazes: Amanhecer na Colheita — pôster do filme."
      },
      "A franquia Jogos Vorazes está de volta com uma nova produção dirigida por Francis Lawrence. O filme apresenta a história de Haymitch Abernathy durante a 50ª edição dos Jogos Vorazes, muitos anos antes dos acontecimentos envolvendo Katniss Everdeen.",
      "O lançamento despertou a expectativa dos fãs, principalmente por apresentar o passado de um personagem já conhecido pelo público.",
      { callout: "Por que está em destaque?", text: "O retorno de uma franquia famosa movimenta as redes sociais, com teorias, comentários e expectativas dos fãs sobre a nova história." },
      { callout: "Curiosidade", text: "O filme é baseado no livro de Suzanne Collins, publicado em 2025." },
      { heading: "Literatura em destaque" },
      { subheading: "Verity — Colleen Hoover" },
      {
        src: "../assets/images/cultura/verity-filme.jpeg",
        alt: "Pôster do filme Verity",
        caption: "Verity — pôster da adaptação para o cinema."
      },
      "Verity é um livro de suspense psicológico que conquistou muitos leitores. A história acompanha Lowen Ashleigh, uma escritora contratada para terminar uma série de livros de uma autora famosa. Durante seu trabalho, ela encontra um manuscrito que revela segredos misteriosos sobre o passado dessa escritora.",
      {
        src: "../assets/images/cultura/verity-livro.jpeg",
        alt: "Capa do livro Verity de Colleen Hoover",
        caption: "Verity — livro de suspense psicológico escrito por Colleen Hoover."
      },
      "A obra ganhou ainda mais visibilidade com sua adaptação para o cinema, estrelada por Anne Hathaway, Dakota Johnson e Josh Hartnett, aproximando novamente os leitores da história.",
      { callout: "Curiosidade", text: "O livro ganhou popularidade nas redes sociais, especialmente em comunidades literárias que compartilham resenhas e teorias sobre suas reviravoltas." },
      { heading: "Artistas e manifestações culturais" },
      { subheading: "A arte em diferentes formas de expressão" },
      "A cultura está presente em diversas manifestações artísticas, que representam sentimentos, histórias e diferentes formas de enxergar o mundo.",
      {
        list: [
          "Preta Gil: cantora brasileira que marcou a música nacional com sua autenticidade e diversidade musical.",
          "Suzanne Collins: escritora conhecida mundialmente pela franquia Jogos Vorazes.",
          "Colleen Hoover: autora de romances e suspenses que conquistou grande popularidade entre os leitores."
        ]
      },
      "Manifestações culturais em destaque:",
      {
        list: [
          "Música: expressão de sentimentos e ideias por meio dos sons.",
          "Cinema: arte que utiliza imagens e sons para contar histórias.",
          "Literatura: manifestação artística por meio da escrita."
        ]
      },
      { heading: "Indicação cultural" },
      { subheading: "Nossa indicação: Verity — livro e filme" },
      "Para quem gosta de mistério e suspense, recomendamos Verity. A obra apresenta uma história envolvente, cheia de segredos e acontecimentos inesperados.",
      "Além da leitura, assistir à adaptação cinematográfica é uma oportunidade de comparar como uma mesma história pode ser apresentada de diferentes maneiras.",
      { callout: "Por que recomendamos?", text: "É uma boa opção para quem gosta de histórias que despertam curiosidade e fazem o público criar suas próprias interpretações." },
      { heading: "Você sabia?" },
      { subheading: "Curiosidades do mundo cultural" },
      {
        list: [
          "Músicas antigas podem voltar a fazer sucesso por meio de trends e vídeos nas redes sociais.",
          "Jogos Vorazes apresenta uma sociedade fictícia dividida em distritos, governada pela Capital.",
          "Livros populares podem ganhar adaptações cinematográficas e alcançar novos públicos.",
          "O BookTok é uma comunidade do TikTok dedicada a indicações, resenhas e discussões literárias."
        ],
        ordered: true
      },
      { heading: "Desafio cultural" },
      { subheading: "Teste seus conhecimentos!" },
      {
        questions: [
          {
            question: "Quem interpreta a música Sinais de Fogo?",
            options: ["a) Ana Carolina", "b) Preta Gil", "c) Ivete Sangalo"]
          },
          {
            question: "Qual personagem protagoniza Jogos Vorazes: Amanhecer na Colheita?",
            options: ["a) Peeta Mellark", "b) Gale Hawthorne", "c) Haymitch Abernathy"]
          },
          {
            question: "Quem escreveu o livro Verity?",
            options: ["a) Suzanne Collins", "b) Colleen Hoover", "c) Paula Pimenta"]
          }
        ]
      },
      { heading: "Cultura que atravessa gerações" },
      "A música, o cinema e a literatura mostram como a cultura está sempre se transformando. Algumas produções conquistam o público por seus lançamentos, enquanto outras voltam a ganhar destaque depois de muitos anos. Com a influência das redes sociais, a arte alcança novas gerações e continua fazendo parte do cotidiano das pessoas."
    ]
  },
  "queimadas-cerrado": {
    category: "Meio ambiente",
    title: "Quando o Cerrado pega fogo: as queimadas que sufocam Claro dos Poções",
    lead: "Com seca prolongada e vegetação seca, focos de incêndio se espalham pela zona rural e chegam perto das casas, prejudicando a saúde, os animais e a produção no campo.",
    image: "queimadas-cerrado",
    imageCaption: "Reportagem sobre os impactos das queimadas no Cerrado e em Claro dos Poções (MG).",
    byline: "Reportagem: Meio Ambiente · Claro dos Poções (MG)",
    paragraphs: [
      { heading: "O fogo se espalha pela região" },
      "Basta um vento mais forte, um lote sujo ou uma bituca de cigarro jogada na beira da estrada para o fogo começar. Em Claro dos Poções, no Norte de Minas, as queimadas voltaram a fazer parte da rotina dos moradores, principalmente nos meses mais secos do ano.",
      {
        src: "../assets/images/meio-ambiente/queimada-claro-01.jpeg",
        alt: "Fogo e fumaça atrás de árvores durante a noite",
        caption: "Foco de incêndio noturno próximo a uma área com árvores."
      },
      "A cidade está em uma região de Cerrado, um bioma que até convive com o fogo, mas não na quantidade e na frequência que têm acontecido agora. Com a falta de chuva, o mato seco vira combustível. Qualquer faísca pode se transformar em um incêndio grande em poucos minutos.",
      "O problema não é só da zona rural. A fumaça invade a cidade, entra nas casas, fecha o céu e deixa o ar pesado. Quem tem asma ou bronquite, pessoas idosas e crianças pequenas sofrem ainda mais. Muita gente relata tosse, ardência nos olhos, dor de cabeça e dificuldade para respirar nos dias de queimada.",
      {
        src: "../assets/images/meio-ambiente/queimada-claro-02.jpeg",
        alt: "Chamas altas e fumaça iluminando o céu atrás de árvores",
        caption: "A fumaça e as chamas podem se espalhar e atingir áreas próximas."
      },
      { heading: "Seca agrava tudo" },
      "Claro dos Poções está entre os municípios mineiros que tiveram situação de emergência decretada por causa da seca. O Governo de Minas decretou emergência em mais de 80 cidades do Norte de Minas por causa do esgotamento das reservas de água.",
      "A lista inclui Claro dos Poções e cidades vizinhas como Bocaiúva, Engenheiro Navarro, Francisco Dumont e Montes Claros. O Norte de Minas também está entre as regiões com maior risco de estiagem prolongada e queimadas. A previsão citada para o período entre a primavera e o verão de 2026/2027 é de intensificação do El Niño.",
      { callout: "Menos chuva + calor + mato seco", text: "A combinação dessas condições aumenta o risco de fogo." },
      { heading: "Por que as queimadas acontecem?" },
      "Nem todo incêndio é natural. Muitos começam por ação humana:",
      {
        list: [
          "Limpeza de lote e de pasto com fogo.",
          "Queima de lixo em quintal.",
          "Ponta de cigarro jogada na estrada.",
          "Queimada para abrir área para plantar."
        ]
      },
      "O fogo não obedece a limites. Ele passa de um terreno para o outro, mata plantas e animais, destrói cercas, prejudica a roça e pode chegar perto das casas.",
      {
        src: "../assets/images/meio-ambiente/queimada-claro-03.jpeg",
        alt: "Incêndio avançando atrás de árvores perto de construções",
        caption: "Incêndio próximo a construções e à vegetação."
      },
      "Além disso, a queimada empobrece o solo. Na hora parece que “limpou”, mas depois a terra fica mais fraca, a água da chuva não entra direito e a produção cai.",
      { heading: "O que dizem os moradores" },
      {
        quote: "Quando começa a queimada, a gente não consegue nem abrir a janela de casa. A fumaça toma conta de tudo e a noite fica difícil de dormir.",
        attribution: "Moradora de Claro dos Poções"
      },
      {
        quote: "Já perdi pasto por causa de fogo que veio de outro terreno. O prejuízo é grande e ninguém paga.",
        attribution: "Produtor rural da região"
      },
      { heading: "Queimada é crime?" },
      "Colocar fogo em mata, lote ou vegetação sem autorização é crime ambiental e pode gerar multa e até prisão. Em caso de incêndio, ligue para o Corpo de Bombeiros pelo 193 e para a Defesa Civil.",
      "Para se proteger em dias de fumaça, o ideal é fechar as janelas, beber bastante água, evitar atividade física ao ar livre e usar máscara se precisar sair.",
      { heading: "O que pode ser feito?" },
      "A solução não depende só da prefeitura. Depende de todo mundo:",
      {
        list: [
          "Não colocar fogo em lixo, lote ou mato.",
          "Limpar o lote com roçadeira, sem queimar.",
          "Denunciar quem coloca fogo.",
          "Fazer campanhas e mutirões de conscientização nas escolas.",
          "Fazer aceiros na zona rural — faixas sem mato que ajudam a impedir o fogo de passar."
        ],
        ordered: true
      },
      { heading: "Preservar o Cerrado é cuidar da comunidade" },
      "As queimadas em Claro dos Poções não são um acidente: são resultado da seca, do calor e, principalmente, da falta de cuidado com o fogo.",
      "Enquanto cada um continuar achando que “é só uma queimadinha”, o Cerrado vai continuar pegando fogo, o ar vai continuar pesado e quem vai pagar a conta é a própria população.",
      "Preservar o meio ambiente aqui não é uma coisa distante. É cuidar do ar que a gente respira, da água que a gente bebe e da terra que sustenta as famílias da cidade."
    ]
  },
  arte: {
    category: "Cultura",
    title: "Expressar, criar, transformar: a arte também é conversa",
    lead: "Desenho, música, dança, teatro e tantas outras formas de arte ajudam a mostrar como vemos e sentimos o mundo.",
    image: "arte",
    paragraphs: [
      "A arte permite experimentar materiais, sons, movimentos e ideias. Não existe apenas um jeito de criar: cada pessoa encontra formas próprias de transformar uma inspiração em expressão.",
      "Na escola, atividades artísticas também aproximam pessoas. Um trabalho coletivo pode reunir diferentes pontos de vista e ensinar a observar com atenção o que os outros querem comunicar.",
      "Repare no que desperta sua imaginação e experimente criar algo a partir disso. O processo, assim como o resultado, tem muito a contar."
    ]
  },
  ciencia: {
    category: "Ciência",
    title: "Olhar de cientista: investigar começa com uma pergunta",
    lead: "Observar, levantar hipóteses, testar e compartilhar descobertas: a ciência começa com a vontade de entender melhor alguma coisa.",
    image: "ciencia",
    paragraphs: [
      "Uma investigação pode partir de uma situação do cotidiano. Primeiro, observamos o que acontece e formulamos uma pergunta clara sobre aquilo que queremos compreender.",
      "Depois, reunimos informações, pensamos em explicações possíveis e planejamos como verificá-las com segurança. Registrar os passos ajuda a comparar resultados e aprender com o que funcionou ou não.",
      "Compartilhar as descobertas também é parte importante da ciência. Assim, outras pessoas podem fazer perguntas, sugerir caminhos e continuar a investigação."
    ]
  },
  livros: {
    category: "Leitura",
    title: "Qual livro você levaria para uma ilha deserta?",
    lead: "Uma pergunta simples pode render uma conversa cheia de memórias, personagens favoritos e recomendações de leitura.",
    image: "livros",
    paragraphs: [
      "Escolher apenas um livro é difícil: talvez você prefira uma aventura longa, uma coleção de poemas, um mistério ou uma história que já leu muitas vezes.",
      "A resposta também pode mudar com o tempo. Às vezes escolhemos um livro pelo que ele nos ensinou; em outras, pela companhia de um personagem ou pelo mundo que criou.",
      "Faça a pergunta para seus colegas e descubra quantos títulos diferentes podem aparecer. Quem sabe você não encontra sua próxima leitura nessa lista?"
    ]
  }
};

const articleDetail = document.getElementById("articleDetail");
if (articleDetail) {
  const story = stories[new URLSearchParams(window.location.search).get("artigo")];
  if (!story) {
    articleDetail.hidden = true;
    document.getElementById("articleNotFound").hidden = false;
    document.title = "Notícia não encontrada — Amâncio News";
  } else {
    document.title = `${story.title} — Amâncio News`;
    document.getElementById("articleCategory").textContent = story.category;
    document.getElementById("articleTitle").textContent = story.title;
    document.getElementById("articleLead").textContent = story.lead;
    document.getElementById("articleByline").textContent = story.byline || "Por equipe Amâncio News · Edição de estreia";
    const articleImage = document.getElementById("articleImage");
    articleImage.classList.add(story.image);
    articleImage.setAttribute("aria-label", story.title);
    const articleImageCaption = document.getElementById("articleImageCaption");
    articleImageCaption.textContent = story.imageCaption || "";
    const articleBody = document.getElementById("articleBody");
    story.paragraphs.forEach((item) => {
      if (typeof item === "string") {
        const paragraph = document.createElement("p");
        paragraph.textContent = item;
        articleBody.appendChild(paragraph);
        return;
      }

      if (item.src) {
        const figure = document.createElement("figure");
        figure.className = "article-inline-image";
        const photo = document.createElement("img");
        photo.src = item.src;
        photo.alt = item.alt;
        photo.loading = "lazy";
        photo.decoding = "async";
        const caption = document.createElement("figcaption");
        caption.textContent = item.caption;
        figure.append(photo, caption);
        articleBody.appendChild(figure);
        return;
      }

      if (item.video) {
        const figure = document.createElement("figure");
        figure.className = "article-inline-video";
        const heading = document.createElement("div");
        heading.className = "article-video-heading";
        const label = document.createElement("span");
        label.className = "article-video-label";
        label.textContent = "Jornal em movimento";
        const title = document.createElement("h3");
        title.textContent = item.title;
        heading.append(label, title);
        const video = document.createElement("video");
        video.src = item.video;
        video.controls = true;
        video.preload = "metadata";
        video.playsInline = true;
        video.setAttribute("aria-label", item.title);
        const caption = document.createElement("figcaption");
        caption.textContent = item.caption;
        figure.append(heading, video, caption);
        articleBody.appendChild(figure);
        return;
      }

      if (item.heading || item.subheading) {
        const heading = document.createElement(item.heading ? "h3" : "h4");
        heading.className = item.heading ? "article-section-heading" : "article-subheading";
        heading.textContent = item.heading || item.subheading;
        articleBody.appendChild(heading);
        return;
      }

      if (item.callout) {
        const callout = document.createElement("aside");
        callout.className = "article-callout";
        const title = document.createElement("strong");
        title.textContent = item.callout;
        const text = document.createElement("p");
        text.textContent = item.text;
        callout.append(title, text);
        articleBody.appendChild(callout);
        return;
      }

      if (item.question) {
        const question = document.createElement("p");
        question.className = "article-interview-question";
        const strong = document.createElement("strong");
        strong.textContent = item.question;
        question.appendChild(strong);
        articleBody.appendChild(question);
        return;
      }

      if (item.list) {
        const list = document.createElement(item.ordered ? "ol" : "ul");
        list.className = "article-list";
        item.list.forEach((text) => {
          const entry = document.createElement("li");
          entry.textContent = text;
          list.appendChild(entry);
        });
        articleBody.appendChild(list);
        return;
      }

      if (item.questions) {
        const quiz = document.createElement("ol");
        quiz.className = "article-quiz";
        item.questions.forEach((questionData) => {
          const questionItem = document.createElement("li");
          const question = document.createElement("p");
          question.textContent = questionData.question;
          const options = document.createElement("ul");
          options.className = "article-quiz-options";
          questionData.options.forEach((text) => {
            const option = document.createElement("li");
            option.textContent = text;
            options.appendChild(option);
          });
          questionItem.append(question, options);
          quiz.appendChild(questionItem);
        });
        articleBody.appendChild(quiz);
        return;
      }

      const quote = document.createElement("blockquote");
      quote.className = "article-quote";
      quote.append(document.createTextNode(`“${item.quote}”`));
      const attribution = document.createElement("cite");
      attribution.textContent = `— ${item.attribution}`;
      quote.appendChild(attribution);
      articleBody.appendChild(quote);
    });
  }
}
