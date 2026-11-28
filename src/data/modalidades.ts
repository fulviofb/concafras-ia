/* As 9 coisas que a pessoa pode querer fazer. Para cada uma, dois caminhos:
   com o Claude (o assistente no computador usa as ferramentas por você)
   e sem o Claude (sites gratuitos no navegador). Linguagem simples, sem jargão. */

export type Caminho = {
  passos: string[];
  frase: string; // pronta para copiar
  custo: string;
  conferir: string;
};

export type Midia =
  | { tipo: 'video'; src: string; poster: string; vertical?: boolean }
  | { tipo: 'imagens'; srcs: string[] };

export type Exemplo = {
  titulo: string;
  legenda: string;
  midia: Midia;
};

export type Animacao =
  | 'laminas'
  | 'convite'
  | 'quadros'
  | 'corte'
  | 'letras'
  | 'onda'
  | 'boneco'
  | 'nota'
  | 'livro';

export type Modalidade = {
  id: string;
  titulo: string;
  resumo: string;
  animacao: Animacao;
  claude: Caminho;
  semClaude: Caminho;
  exemplo?: Exemplo;
};

export const notebookUrl =
  'https://notebooklm.google.com/notebook/cf3e4adf-5026-47bd-9d98-afdd08de258b';
export const elevenlabsAfiliado = 'https://try.elevenlabs.io/2e53vjf2o526';
export const promptOficinaUrl = 'https://oficina-ismael-site.vercel.app/prompt.html?t=turma';

export const modalidades: Modalidade[] = [
  {
    id: 'carrossel',
    titulo: 'Um post ou carrossel',
    resumo: 'Lâminas para o Instagram ou o WhatsApp, com texto curto e imagem.',
    animacao: 'laminas',
    claude: {
      passos: [
        'Diga o tema, para quem é e quantas lâminas quer.',
        'O Claude escreve o texto de cada lâmina e confere as citações.',
        'Ele gera as imagens e monta as lâminas prontas, no tamanho do Instagram.',
        'Você lê, pede ajustes e baixa as imagens.',
      ],
      frase:
        'Faça um carrossel de 6 lâminas para o Instagram sobre a caridade no dia a dia, para jovens. Texto curto em cada lâmina, uma imagem em aquarela, e confira toda citação na obra.',
      custo: 'Incluído na assinatura do Claude. Imagens no Google Flow: grátis.',
      conferir: 'Toda citação tem livro e capítulo? A última lâmina diz que a imagem foi feita com IA?',
    },
    semClaude: {
      passos: [
        'Peça o texto das lâminas ao ChatGPT ou ao Gemini.',
        'Gere uma imagem por lâmina no Gemini ou no Google Flow.',
        'Monte as lâminas no Canva (modelo "Post para Instagram, retrato").',
      ],
      frase:
        'Escreva o texto de um carrossel de 6 lâminas sobre a caridade no dia a dia, para jovens. No máximo 20 palavras por lâmina. Não invente citações.',
      custo: 'Grátis.',
      conferir: 'A IA de texto às vezes inventa citação. Procure cada frase no livro antes de publicar.',
    },
    exemplo: {
      titulo: 'Carrossel "Um curta de 40 segundos com IA"',
      legenda: 'Oito lâminas geradas e montadas pelo Claude, no formato 1080 × 1350 do Instagram.',
      midia: {
        tipo: 'imagens',
        srcs: ['01', '02', '03', '04', '05', '06', '07', '08'].map((n) => `/exemplos/carrossel-${n}.webp`),
      },
    },
  },
  {
    id: 'convite',
    titulo: 'Um convite de evento',
    resumo: 'A arte de uma palestra, semana espírita ou bazar, parada ou com movimento.',
    animacao: 'convite',
    claude: {
      passos: [
        'Passe os dados: nome do evento, data, hora, lugar e o público.',
        'O Claude cria a arte e uma versão animada curta para os stories.',
        'Ele entrega nos tamanhos de feed, stories e WhatsApp.',
      ],
      frase:
        'Crie o convite da palestra "O perdão que liberta", sábado, 14/3, às 19h30, no Centro Espírita Luz. Quero a arte para o feed, uma versão para os stories com um movimento suave de 8 segundos e um texto curto para o WhatsApp.',
      custo: 'Incluído na assinatura do Claude.',
      conferir: 'Data, hora e endereço certos? A arte é serena, sem exagero?',
    },
    semClaude: {
      passos: [
        'Peça ao Gemini uma imagem de fundo serena, sem texto.',
        'No Canva, escolha um modelo de convite e troque o fundo pela imagem.',
        'Para animar, use "Animar" no próprio Canva.',
      ],
      frase:
        'Crie uma imagem de fundo para o convite de uma palestra espírita sobre o perdão. Tons de azul e dourado, luz suave, sem pessoas e sem texto.',
      custo: 'Grátis.',
      conferir: 'Escreva o texto no Canva, não peça à IA de imagem: ela erra letras.',
    },
    exemplo: {
      titulo: 'Carrossel animado "Camadas"',
      legenda: 'O mesmo motor dos convites animados: texto e imagem que entram com movimento, feitos pelo Claude.',
      midia: { tipo: 'video', src: '/exemplos/carrossel-animado.mp4', poster: '/exemplos/carrossel-animado.jpg', vertical: true },
    },
  },
  {
    id: 'curta',
    titulo: 'Um curta animado',
    resumo: 'Uma história curta, com personagem, cenas e música. Para a evangelização ou as redes.',
    animacao: 'quadros',
    claude: {
      passos: [
        'Diga a mensagem que o curta quer deixar e para quem é.',
        'O Claude escreve o roteiro em cenas e faz as fichas do personagem e do lugar.',
        'Ele gera as imagens, você aprova, e só então ele anima cada cena.',
        'Ele junta cenas, música e a cartela final "feito com IA".',
      ],
      frase:
        'Vamos fazer um curta de 40 segundos para crianças de 7 a 12 anos com a mensagem "quem divide, multiplica". Siga o método da oficina: roteiro em cenas, fichas, imagens aprovadas antes de animar.',
      custo: 'Assinatura do Claude. A animação usa créditos do Google Flow ou roda no computador, de graça, se ele tiver placa de vídeo.',
      conferir: 'O personagem é o mesmo em todas as cenas? Algo assusta, castiga ou humilha? Nada de asas, auréola ou gente ajoelhada.',
    },
    semClaude: {
      passos: [
        'Abra o prompt pronto da oficina (botão abaixo), escolha o público e cole numa conversa nova do ChatGPT ou do Gemini.',
        'Logo depois, conte a sua ideia (a frase abaixo é um exemplo).',
        'Ele devolve roteiro, fichas e os pedidos de imagem e de animação.',
        'No Google Flow, gere as imagens de cada cena e depois anime uma por uma.',
        'Junte as cenas e a música no CapCut.',
      ],
      frase: 'Quero um curta de 40 segundos com a mensagem "quem divide, multiplica", para crianças de 7 a 12 anos.',
      custo: 'Imagens grátis. Vídeo no Flow usa créditos: um curta de 40 s gastou cerca de 200.',
      conferir: 'Resolva tudo na imagem antes de animar. Imagem é barata, vídeo é caro.',
    },
    exemplo: {
      titulo: 'O Prato Azul, curta da turma da oficina',
      legenda: 'Feito em uma manhã pela turma da Reunião Ismael (Palmelo, nov/2026), votando cada decisão pelo celular.',
      midia: { tipo: 'video', src: '/exemplos/prato-azul.mp4', poster: '/exemplos/prato-azul.jpg' },
    },
  },
  {
    id: 'cortes',
    titulo: 'Cortes de uma palestra',
    resumo: 'Trechos curtos de uma palestra longa, com legenda, para os stories e os Reels.',
    animacao: 'corte',
    claude: {
      passos: [
        'Entregue o vídeo da palestra (com autorização de quem fala).',
        'O Claude transcreve tudo e sugere os melhores trechos de 30 a 60 segundos.',
        'Você escolhe; ele corta, põe na vertical e legenda.',
      ],
      frase:
        'Esta é a palestra de sábado. Sugira 5 trechos de até 60 segundos que se sustentem sozinhos, corte em formato vertical e coloque legendas grandes.',
      custo: 'Incluído na assinatura do Claude. Tudo roda no computador.',
      conferir: 'O trecho não muda o sentido do que foi dito? A pessoa autorizou?',
    },
    semClaude: {
      passos: [
        'Gere a transcrição (o YouTube faz isso sozinho, em "Mostrar transcrição").',
        'Cole a transcrição no NotebookLM ou no ChatGPT e peça os melhores trechos, com o minuto.',
        'No CapCut, corte esses trechos, use "Legendas automáticas" e exporte na vertical.',
      ],
      frase:
        'Nesta transcrição, encontre 5 trechos de até 60 segundos que façam sentido sozinhos. Para cada um, dê o minuto de início e de fim e um título curto.',
      custo: 'Grátis.',
      conferir: 'Revise a legenda automática: ela erra nomes como Emmanuel e Kardec.',
    },
    exemplo: {
      titulo: 'Tutorial da lava e seca',
      legenda: 'Vídeo gravado no celular, cortado, narrado e legendado pelo Claude: o mesmo caminho dos cortes de palestra.',
      midia: { tipo: 'video', src: '/exemplos/lava-e-seca.mp4', poster: '/exemplos/lava-e-seca.jpg', vertical: true },
    },
  },
  {
    id: 'explica',
    titulo: 'Um vídeo que explica algo',
    resumo: 'Um assunto explicado passo a passo, com letras grandes, cores e voz.',
    animacao: 'letras',
    claude: {
      passos: [
        'Diga o assunto e o tempo que o vídeo deve ter.',
        'O Claude escreve o roteiro e mostra para você aprovar.',
        'Ele monta o vídeo com texto animado, imagens e narração, e entrega o arquivo.',
      ],
      frase:
        'Faça um vídeo de 1 minuto explicando o que é o passe, para quem nunca foi a um centro espírita. Tom acolhedor, letras grandes e narração calma.',
      custo: 'Incluído na assinatura do Claude. A narração pode usar o ElevenLabs (pago) ou uma voz gratuita.',
      conferir: 'A explicação está fiel às obras? Ficou simples para quem nunca ouviu falar?',
    },
    semClaude: {
      passos: [
        'Peça o roteiro ao ChatGPT, dividido em telas.',
        'No Canva, use um modelo de vídeo e cole uma frase por tela.',
        'Grave a narração no celular ou use o ElevenLabs e junte no Canva ou no CapCut.',
      ],
      frase:
        'Escreva o roteiro de um vídeo de 1 minuto explicando o que é o passe para quem nunca foi a um centro espírita. Divida em 8 telas, com no máximo 12 palavras cada.',
      custo: 'Grátis.',
      conferir: 'Leia em voz alta: se cansar, está longo demais.',
    },
    exemplo: {
      titulo: 'Vídeo de conceitos da oficina',
      legenda: 'Abertura do vídeo que explicou a oficina: quadros animados, o boneco do Eurípedes e a voz feita com IA, montados pelo Claude.',
      midia: { tipo: 'video', src: '/exemplos/video-conceitos.mp4', poster: '/exemplos/video-conceitos.jpg' },
    },
  },
  {
    id: 'voz',
    titulo: 'Narração e voz',
    resumo: 'Uma voz para ler um texto, um conto ou um podcast.',
    animacao: 'onda',
    claude: {
      passos: [
        'Entregue o texto, já revisado.',
        'O Claude gera a narração por partes, na voz escolhida, e junta tudo.',
        'Você escuta e pede para refazer só a frase que não ficou boa.',
      ],
      frase:
        'Narre este texto com uma voz calma e acolhedora, em ritmo lento. Gere por parágrafo para eu poder refazer só o que não ficar bom.',
      custo: 'ElevenLabs: tem plano grátis com limite; o pago começa barato. Há opções que rodam no computador, de graça.',
      conferir: 'Clonar a voz de alguém só com a autorização dessa pessoa. Diga no vídeo que a voz foi feita com IA.',
    },
    semClaude: {
      passos: [
        'Peça ao ChatGPT para deixar o texto bom de ouvir (frase abaixo).',
        'Grave você mesmo no celular, num cômodo com cortinas ou roupas (abafa o eco).',
        'Ou cole o texto no site do ElevenLabs e escolha uma voz em português.',
        'Baixe o áudio e junte ao vídeo no CapCut ou no Canva.',
      ],
      frase: 'Revise este texto para ser lido em voz alta: frases curtas, sem parênteses, e escreva os nomes próprios do jeito que se pronunciam.',
      custo: 'Grátis com limite de caracteres por mês.',
      conferir: 'Nomes próprios (Allan Kardec, Emmanuel) saem certos? Se não, escreva como se fala.',
    },
  },
  {
    id: 'apresentador',
    titulo: 'Um apresentador que fala',
    resumo: 'Um personagem que fala e gesticula, para apresentar um tema ou um vídeo.',
    animacao: 'boneco',
    claude: {
      passos: [
        'Escolha o personagem e o estilo: feltro, massinha, desenho animado.',
        'O Claude faz a ficha do personagem e gera ele falando, com gesto, em fundo verde.',
        'Ele põe o personagem sobre o vídeo, como um apresentador.',
      ],
      frase:
        'Crie um apresentador em estilo feltro para falar o texto abaixo. Fundo verde, gesto natural com as mãos, boca acompanhando a fala.',
      custo: 'Roda no computador, de graça, se ele tiver placa de vídeo. Senão, usa créditos do Flow.',
      conferir: 'Pessoa real (viva ou que já partiu) só com autorização da família ou da instituição. Nunca atribua a ela uma mensagem que não disse.',
    },
    semClaude: {
      passos: [
        'Peça o texto ao ChatGPT, em linguagem falada (frase abaixo).',
        'No HeyGen, escolha um avatar pronto ou crie um a partir de uma foto sua.',
        'Cole o texto e escolha uma voz em português.',
        'Baixe o vídeo e junte ao resto no CapCut.',
      ],
      frase: 'Escreva um texto de 40 segundos para um apresentador explicar o que é a evangelização infantil. Linguagem falada, frases curtas, tom acolhedor.',
      custo: 'HeyGen tem plano grátis com poucos minutos e marca d\'água.',
      conferir: 'Use foto sua ou de personagem criado. Nunca a foto de outra pessoa sem autorização.',
    },
    exemplo: {
      titulo: 'O boneco do Eurípedes falando',
      legenda: 'Teste para o vídeo de conceitos da oficina: personagem de feltro com voz, boca e gesto, gerado no próprio computador.',
      midia: { tipo: 'video', src: '/exemplos/euripedes-fala.mp4', poster: '/exemplos/euripedes-fala.jpg', vertical: true },
    },
  },
  {
    id: 'musica',
    titulo: 'Uma música ou vinheta',
    resumo: 'Uma canção, um tema de abertura ou uma trilha para o vídeo.',
    animacao: 'nota',
    claude: {
      passos: [
        'Diga para que é a música, o público e o clima.',
        'O Claude escreve a letra e o pedido de estilo, prontos para colar no Suno.',
        'Você gera no Suno, escolhe a melhor versão e o Claude encaixa no vídeo.',
      ],
      frase:
        'Faça uma canção infantil de 1 minuto sobre gratidão, para crianças de 3 a 6 anos. Melodia simples, refrão fácil de repetir. Prepare tudo para eu colar no Suno.',
      custo: 'Suno: grátis com alguns créditos por dia. Para uso fora do centro, o plano pago.',
      conferir: 'A letra é fiel e sem medo ou culpa? Dá para as crianças cantarem?',
    },
    semClaude: {
      passos: [
        'Peça a letra ao ChatGPT, com refrão curto.',
        'No Suno, cole a letra em "Lyrics" e descreva o estilo em "Style".',
        'Gere duas ou três vezes e fique com a melhor.',
      ],
      frase:
        'Escreva a letra de uma canção infantil sobre gratidão, com 2 estrofes curtas e um refrão de 4 versos fácil de repetir.',
      custo: 'Grátis com limite diário.',
      conferir: 'Ouça inteira: às vezes a IA troca palavras da letra.',
    },
    exemplo: {
      titulo: 'Jesus é o Presente (refrão)',
      legenda: 'Canção de Natal do Projeto Luz e Verso, com a letra na tela. Trecho do animatic do clipe, antes da animação final.',
      midia: { tipo: 'video', src: '/exemplos/jesus-presente.mp4', poster: '/exemplos/jesus-presente.jpg' },
    },
  },
  {
    id: 'estudo',
    titulo: 'Estudar e preparar o roteiro',
    resumo: 'Pesquisar nas obras e montar o roteiro de uma aula, palestra ou vídeo.',
    animacao: 'livro',
    claude: {
      passos: [
        'Diga o tema e as obras que quer usar.',
        'O Claude pesquisa e traz cada ideia com a citação e onde ela está.',
        'Ele monta o roteiro e marca o que você precisa conferir no livro.',
      ],
      frase:
        'Monte o roteiro de uma aula de 20 minutos sobre a prece, usando O Evangelho segundo o Espiritismo e O Livro dos Espíritos. Cada ideia com a citação e o número da questão ou do capítulo.',
      custo: 'Incluído na assinatura do Claude.',
      conferir: 'Abra o livro e confira cada citação. A IA pode errar o número da questão.',
    },
    semClaude: {
      passos: [
        'Abra o caderno pronto no NotebookLM (link abaixo) ou crie o seu com os livros que você tem em PDF.',
        'Pergunte sobre o tema. Ele responde citando a página da fonte.',
        'Peça um roteiro e um resumo em áudio, se quiser ouvir no caminho.',
      ],
      frase: 'Monte o roteiro de uma aula de 20 minutos sobre a prece, com as citações e de onde vieram.',
      custo: 'Grátis.',
      conferir: 'O NotebookLM só usa as fontes que você colocou. Por isso ele inventa menos.',
    },
  },
];
