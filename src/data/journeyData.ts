import type {
  AvatarPreset,
  DailyMissionTemplate,
  DailyTip,
  LevelDefinition,
  MedalDefinition,
  PhaseDefinition,
} from '../types/app';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_horizon_dawn_1797899912870.jpg';
export const SOS_IMAGE_PATH = '/src/assets/images/sos_calm_sanctuary_1797899913297.jpg';

export const CORE_CONCEPT_QUOTE =
  'Você não está competindo para esquecer alguém. Está evoluindo para não precisar mais se abandonar por ninguém.';

export const LEVELS: LevelDefinition[] = [
  {
    level: 1,
    name: 'Ferido',
    minXp: 0,
    maxXp: 500,
    description: 'Você reconheceu a dor e escolheu não fugir dela. Esse já é um ato de coragem.',
    encouragement: 'Respeite o seu ritmo. Feridas reais cicatrizam quando paramos de reabri-las.',
  },
  {
    level: 2,
    name: 'Despertando',
    minXp: 500,
    maxXp: 1300,
    description: 'Você começa a enxergar o ciclo com mais clareza e menos ilusão.',
    encouragement: 'A lucidez que incomoda hoje é a mesma que vai libertar você amanhã.',
  },
  {
    level: 3,
    name: 'Se fortalecendo',
    minXp: 1300,
    maxXp: 2600,
    description: 'Seus limites estão ficando mais firmes. Você já percebe que consegue esperar antes de agir.',
    encouragement: 'Cada impulso vencido devolve um pedaço da sua própria força.',
  },
  {
    level: 4,
    name: 'Reconstruindo',
    minXp: 2600,
    maxXp: 4500,
    description: 'Sua rotina e sua identidade voltam a girar em torno de você e dos seus sonhos.',
    encouragement: 'Você não está preenchendo um vazio; está edificando uma vida inteira nova.',
  },
  {
    level: 5,
    name: 'Independente',
    minXp: 4500,
    maxXp: 7000,
    description: 'Sua paz emocional não depende mais de uma resposta, de uma curtida ou de uma volta.',
    encouragement: 'Você se tornou o próprio porto seguro que tanto procurava fora.',
  },
  {
    level: 6,
    name: 'Livre',
    minXp: 7000,
    maxXp: 12000,
    description: 'Você concluiu o ciclo com dignidade e sabe exatamente o valor da própria presença.',
    encouragement: 'Amar de novo será uma escolha consciente, nunca mais uma necessidade de sobrevivência.',
  },
];

export const MEDALS: MedalDefinition[] = [
  {
    id: 'medal_24h',
    daysRequired: 1,
    title: '24 horas sem procurar',
    subtitle: 'O primeiro amanhecer',
    message: 'Você atravessou o dia mais difícil. Um ciclo de autocuidado começou hoje.',
    imagePath: '/src/assets/images/badge_24h_seed_1797899913045.jpg',
  },
  {
    id: 'medal_3d',
    daysRequired: 3,
    title: '3 dias escolhendo a si mesmo',
    subtitle: 'Semente de firmeza',
    message: 'Três dias sustentando sua decisão mesmo quando a saudade apertou. Você está crescendo.',
    svgVariant: 'days3',
  },
  {
    id: 'medal_7d',
    daysRequired: 7,
    title: '7 dias de evolução',
    subtitle: 'Bússola restaurada',
    message: 'Uma semana inteira de dignidade. O impulso começa a perder força diante da sua consciência.',
    imagePath: '/src/assets/images/badge_7d_shield_1797899913354.jpg',
  },
  {
    id: 'medal_15d',
    daysRequired: 15,
    title: '15 dias de reconstrução',
    subtitle: 'Nova estrutura',
    message: 'Duas semanas honrando seus limites. Sua mente começa a respirar fora da ansiedade.',
    svgVariant: 'days15',
  },
  {
    id: 'medal_30d',
    daysRequired: 30,
    title: '30 dias de amor-próprio',
    subtitle: 'Flor de lótus',
    message: 'Um mês escolhendo a própria paz. O que doía como urgência agora vira aprendizado.',
    imagePath: '/src/assets/images/badge_30d_lotus_1797899913560.jpg',
  },
  {
    id: 'medal_60d',
    daysRequired: 60,
    title: '60 dias de independência',
    subtitle: 'Eixo inabalável',
    message: 'Dois meses de autonomia emocional. Sua vida ganhou cor, planos e direção própria.',
    svgVariant: 'days60',
  },
  {
    id: 'medal_90d',
    daysRequired: 90,
    title: '90 dias de liberdade emocional',
    subtitle: 'Asas próprias',
    message: 'Você não esqueceu à força — você evoluiu. Hoje sua felicidade pertence inteiramente a você.',
    imagePath: '/src/assets/images/badge_90d_crown_1797899913505.jpg',
  },
];

export const PHASES: PhaseDefinition[] = [
  {
    id: 1,
    numberLabel: 'Fase 01',
    title: 'Aceitação',
    objective: 'Aceitar o fim do relacionamento.',
    description: 'Antes de reconstruir, precisamos parar de negociar com uma realidade que já se encerrou.',
    minDaysCompleted: 0,
    minMissionsCompleted: 0,
    unlockMessage: 'Você deu o primeiro passo para encarar a realidade de frente com compaixão.',
    missions: [
      {
        id: 'p1_m1',
        phaseId: 1,
        title: 'Não procurar a pessoa hoje',
        description: 'Atravesse o dia de hoje sem enviar mensagens, ligações ou sinais indiretos.',
        difficulty: 'essencial',
        xp: 100,
        deadlineLabel: 'Hoje, até 23:59',
        isNoContactCore: true,
      },
      {
        id: 'p1_m2',
        phaseId: 1,
        title: 'Não ficar olhando fotos antigas',
        description: 'Evite abrir galerias, arquivos ou memórias antigas que alimentam a saudade.',
        difficulty: 'moderada',
        xp: 80,
        deadlineLabel: 'Hoje, 24h',
      },
      {
        id: 'p1_m3',
        phaseId: 1,
        title: 'Não visitar o perfil nas redes sociais',
        description: 'Mantenha distância de stories, curtidas, comentários e atualizações online.',
        difficulty: 'desafiadora',
        xp: 100,
        deadlineLabel: 'Hoje, 24h',
      },
      {
        id: 'p1_m4',
        phaseId: 1,
        title: 'Escrever os motivos para seguir em frente',
        description: 'Registre com sinceridade por que encerrar esse ciclo é necessário para a sua paz.',
        difficulty: 'essencial',
        xp: 90,
        deadlineLabel: 'No seu ritmo hoje',
        actionType: 'reasons',
      },
      {
        id: 'p1_m5',
        phaseId: 1,
        title: 'Aceitar que nem tudo termina como gostaríamos',
        description: 'Respire fundo e registre uma reflexão aceitando a imperfeição deste desfecho.',
        difficulty: 'moderada',
        xp: 90,
        deadlineLabel: 'Antes de dormir',
      },
    ],
  },
  {
    id: 2,
    numberLabel: 'Fase 02',
    title: 'Desapego',
    objective: 'Diminuir a necessidade de contato.',
    description: 'Desapegar não é apagar o passado, é retirar a energia emocional que ainda mantinha o vínculo ativo.',
    minDaysCompleted: 0,
    minMissionsCompleted: 3,
    unlockMessage: 'Você desbloqueou a Fase 02 – Desapego. Agora o foco é silenciar a necessidade de contato.',
    missions: [
      {
        id: 'p2_m1',
        phaseId: 2,
        title: 'Não mandar mensagem',
        description: 'Mesmo se surgir um pensamento urgente, mantenha o celular longe da conversa antiga.',
        difficulty: 'desafiadora',
        xp: 110,
        deadlineLabel: '24 horas',
        isNoContactCore: true,
      },
      {
        id: 'p2_m2',
        phaseId: 2,
        title: 'Não ligar',
        description: 'Respeite o silêncio. Uma ligação por impulso costuma reabrir feridas de dias inteiros.',
        difficulty: 'moderada',
        xp: 90,
        deadlineLabel: '24 horas',
      },
      {
        id: 'p2_m3',
        phaseId: 2,
        title: 'Não procurar desculpas para conversar',
        description: 'Reconheça quando a mente inventa pretextos práticos apenas para matar a saudade.',
        difficulty: 'desafiadora',
        xp: 100,
        deadlineLabel: '24 horas',
      },
      {
        id: 'p2_m4',
        phaseId: 2,
        title: 'Não perguntar sobre a vida da pessoa',
        description: 'Evite sondar amigos em comum ou buscar notícias que não vão te trazer paz.',
        difficulty: 'moderada',
        xp: 95,
        deadlineLabel: '24 horas',
      },
      {
        id: 'p2_m5',
        phaseId: 2,
        title: 'Evitar ficar esperando uma mensagem',
        description: 'Deixe as notificações silenciadas e devolva sua atenção ao que acontece na sua vida.',
        difficulty: 'desafiadora',
        xp: 105,
        deadlineLabel: 'Hoje, até 23:59',
      },
    ],
  },
  {
    id: 3,
    numberLabel: 'Fase 03',
    title: 'Amor-Próprio',
    objective: 'Recuperar a autoestima.',
    description: 'Toda a atenção que você entregava para fora começa a voltar para quem mais precisa dela: você.',
    minDaysCompleted: 0,
    minMissionsCompleted: 7,
    unlockMessage: 'Você desbloqueou a Fase 03 – Amor-Próprio. Chegou o momento de se colocar em primeiro lugar.',
    missions: [
      {
        id: 'p3_m1',
        phaseId: 3,
        title: 'Fazer algo por mim',
        description: 'Reserve pelo menos 30 minutos para um gesto genuíno de cuidado ou prazer pessoal.',
        difficulty: 'essencial',
        xp: 90,
        deadlineLabel: 'Hoje',
      },
      {
        id: 'p3_m2',
        phaseId: 3,
        title: 'Cuidar da minha aparência',
        description: 'Vista algo que faça você se sentir bem consigo mesmo, mesmo sem ocasião especial.',
        difficulty: 'essencial',
        xp: 85,
        deadlineLabel: 'Hoje',
      },
      {
        id: 'p3_m3',
        phaseId: 3,
        title: 'Praticar uma atividade física',
        description: 'Caminhada, academia, alongamento ou dança: mova o corpo para aliviar a mente.',
        difficulty: 'moderada',
        xp: 100,
        deadlineLabel: 'Hoje',
      },
      {
        id: 'p3_m4',
        phaseId: 3,
        title: 'Escrever três qualidades que tenho',
        description: 'Reconheça sua força, caráter e gentileza com palavras claras no espaço de reflexão.',
        difficulty: 'essencial',
        xp: 85,
        deadlineLabel: 'Hoje',
      },
      {
        id: 'p3_m5',
        phaseId: 3,
        title: 'Não aceitar atenção pela metade',
        description: 'Reafirme o compromisso de não se contentar com migalhas ou indiferença.',
        difficulty: 'desafiadora',
        xp: 110,
        deadlineLabel: '24 horas',
      },
    ],
  },
  {
    id: 4,
    numberLabel: 'Fase 04',
    title: 'Controle Emocional',
    objective: 'Aprender a lidar com saudade e ansiedade.',
    description: 'Sentir saudade é humano. O poder está no espaço que você cria entre o sentimento e a atitude.',
    minDaysCompleted: 0,
    minMissionsCompleted: 11,
    unlockMessage: 'Você desbloqueou a Fase 04 – Controle Emocional. Você está dominando seus próprios impulsos.',
    missions: [
      {
        id: 'p4_m1',
        phaseId: 4,
        title: 'Não agir por impulso',
        description: 'Quando sentir uma onda emocional intensa, faça uma pausa consciente antes de responder ou agir.',
        difficulty: 'desafiadora',
        xp: 110,
        deadlineLabel: '24 horas',
      },
      {
        id: 'p4_m2',
        phaseId: 4,
        title: 'Esperar 30 minutos antes de mandar mensagem',
        description: 'Use o botão de emergência e aguarde o temporizador de 30 minutos sempre que bater a vontade.',
        difficulty: 'desafiadora',
        xp: 115,
        deadlineLabel: 'Sempre que surgir vontade',
        actionType: 'breathing',
      },
      {
        id: 'p4_m3',
        phaseId: 4,
        title: 'Praticar 10 minutos de respiração ou meditação',
        description: 'Desacelere seu sistema nervoso com respirações profundas e atenção plena no presente.',
        difficulty: 'moderada',
        xp: 95,
        deadlineLabel: 'Hoje',
        actionType: 'breathing',
      },
      {
        id: 'p4_m4',
        phaseId: 4,
        title: 'Não criar expectativas sobre uma possível volta',
        description: 'Solte cenários imaginários e devolva sua energia para o único lugar real: o hoje.',
        difficulty: 'desafiadora',
        xp: 105,
        deadlineLabel: '24 horas',
      },
      {
        id: 'p4_m5',
        phaseId: 4,
        title: 'Aprender a ficar bem sozinho',
        description: 'Transforme um momento de silêncio em boa companhia consigo mesmo.',
        difficulty: 'moderada',
        xp: 100,
        deadlineLabel: 'Hoje',
      },
    ],
  },
  {
    id: 5,
    numberLabel: 'Fase 05',
    title: 'Quebra de Padrões',
    objective: 'Deixar de repetir comportamentos prejudiciais.',
    description: 'Superar de verdade é garantir que você não voltará a se diminuir para caber na vida de alguém.',
    minDaysCompleted: 0,
    minMissionsCompleted: 15,
    unlockMessage: 'Você desbloqueou a Fase 05 – Quebra de Padrões. Hora de encerrar antigos ciclos internos.',
    missions: [
      {
        id: 'p5_m1',
        phaseId: 5,
        title: 'Não aceitar migalhas de atenção',
        description: 'Se algo vier pela metade, reconheça que você merece inteireza e reciprocidade.',
        difficulty: 'desafiadora',
        xp: 115,
        deadlineLabel: '24 horas',
      },
      {
        id: 'p5_m2',
        phaseId: 5,
        title: 'Não implorar por carinho',
        description: 'Afeto verdadeiro não precisa ser mendigado nem cobrado a cada conversa.',
        difficulty: 'desafiadora',
        xp: 115,
        deadlineLabel: '24 horas',
      },
      {
        id: 'p5_m3',
        phaseId: 5,
        title: 'Não justificar desrespeito',
        description: 'Escreva um comportamento que você não aceita mais em nenhuma relação da sua vida.',
        difficulty: 'moderada',
        xp: 100,
        deadlineLabel: 'Hoje',
      },
      {
        id: 'p5_m4',
        phaseId: 5,
        title: 'Não se comparar com outra pessoa',
        description: 'Cada história tem seu tempo. Sua única comparação saudável é com quem você era ontem.',
        difficulty: 'moderada',
        xp: 95,
        deadlineLabel: '24 horas',
      },
      {
        id: 'p5_m5',
        phaseId: 5,
        title: 'Estabelecer um limite saudável',
        description: 'Pratique dizer "não" ou proteger seu espaço em uma situação real do seu dia.',
        difficulty: 'desafiadora',
        xp: 120,
        deadlineLabel: 'Hoje',
      },
    ],
  },
  {
    id: 6,
    numberLabel: 'Fase 06',
    title: 'Reconstrução',
    objective: 'Voltar a viver a própria vida.',
    description: 'Existe uma versão inteira de você esperando espaço para existir com leveza, curiosidade e propósito.',
    minDaysCompleted: 0,
    minMissionsCompleted: 19,
    unlockMessage: 'Você desbloqueou a Fase 06 – Reconstrução. O mundo voltou a ter espaço para você.',
    missions: [
      {
        id: 'p6_m1',
        phaseId: 6,
        title: 'Sair de casa e conhecer um lugar novo',
        description: 'Um café, um parque, uma livraria ou uma rua diferente: crie memórias sem o passado.',
        difficulty: 'moderada',
        xp: 110,
        deadlineLabel: 'Esta semana',
      },
      {
        id: 'p6_m2',
        phaseId: 6,
        title: 'Retomar um hobby',
        description: 'Volte a fazer algo que trazia brilho aos seus olhos antes dessa fase difícil.',
        difficulty: 'essencial',
        xp: 100,
        deadlineLabel: 'Hoje',
      },
      {
        id: 'p6_m3',
        phaseId: 6,
        title: 'Conversar com amigos',
        description: 'Mande mensagem para alguém que realmente se importa com você e marque um papo.',
        difficulty: 'essencial',
        xp: 95,
        deadlineLabel: 'Hoje',
      },
      {
        id: 'p6_m4',
        phaseId: 6,
        title: 'Estabelecer uma meta pessoal',
        description: 'Defina um objetivo concreto para os próximos 30 dias em saúde, trabalho ou estudos.',
        difficulty: 'moderada',
        xp: 110,
        deadlineLabel: 'Hoje',
      },
      {
        id: 'p6_m5',
        phaseId: 6,
        title: 'Fazer algo que estava deixando para depois',
        description: 'Tire da gaveta um pequeno plano adiado e dê o primeiro passo concreto agora.',
        difficulty: 'moderada',
        xp: 105,
        deadlineLabel: 'Hoje',
      },
    ],
  },
  {
    id: 7,
    numberLabel: 'Fase 07',
    title: 'Liberdade Emocional',
    objective: 'Conquistar independência emocional.',
    description: 'Você atravessou a tempestade e descobriu que sua paz não precisa mais de permissão externa.',
    minDaysCompleted: 0,
    minMissionsCompleted: 23,
    unlockMessage: 'Você desbloqueou a Fase 07 – Liberdade Emocional. O capítulo da sua independência começou.',
    missions: [
      {
        id: 'p7_m1',
        phaseId: 7,
        title: 'Passar um dia sem procurar informações sobre a pessoa',
        description: 'Vá dormir hoje sabendo que sua mente esteve inteiramente focada na sua própria jornada.',
        difficulty: 'essencial',
        xp: 130,
        deadlineLabel: '24 horas',
        isNoContactCore: true,
      },
      {
        id: 'p7_m2',
        phaseId: 7,
        title: 'Reconhecer o quanto evoluí',
        description: 'Releia seu histórico e reconheça o abismo de maturidade que você construiu.',
        difficulty: 'essencial',
        xp: 110,
        deadlineLabel: 'Hoje',
      },
      {
        id: 'p7_m3',
        phaseId: 7,
        title: 'Planejar meus próximos objetivos',
        description: 'Desenhe os próximos passos da sua nova fase de vida com entusiasmo real.',
        difficulty: 'moderada',
        xp: 120,
        deadlineLabel: 'Hoje',
      },
      {
        id: 'p7_m4',
        phaseId: 7,
        title: 'Aprender que minha felicidade não depende de outra pessoa',
        description: 'Registre três fontes de alegria que nascem inteiramente de você e da sua rotina.',
        difficulty: 'moderada',
        xp: 120,
        deadlineLabel: 'Hoje',
      },
      {
        id: 'p7_m5',
        phaseId: 7,
        title: 'Escrever uma carta de despedida, sem precisar enviá-la',
        description: 'Encerre o capítulo no papel, com honestidade e paz, guardando apenas a lição.',
        difficulty: 'desafiadora',
        xp: 150,
        deadlineLabel: 'No seu tempo',
        actionType: 'letter',
      },
    ],
  },
];

export const MOTIVATIONAL_QUOTES: string[] = [
  'Você não está perdendo alguém. Está tendo a oportunidade de se reencontrar.',
  'Sentir saudade não significa que você precisa voltar. Significa apenas que você tem um coração real.',
  'Não tente manter na sua vida quem não está escolhendo ficar com você.',
  'A calma que você busca não está na resposta de ninguém — está no respeito que você constrói por si mesmo.',
  'Cada dia em silêncio digno ensina seu coração que você sobrevive e floresce sozinho.',
  'Você não precisa odiar quem partiu para amar profundamente a pessoa que está se tornando.',
  'Quando você para de aceitar migalhas, finalmente abre espaço para um amor inteiro.',
  'A dor do término passa. O orgulho de ter se respeitado fica para sempre.',
  'Hoje você não vai competir para esquecer alguém; vai evoluir para nunca mais se abandonar.',
  'O impulso dura alguns minutos. A paz de ter mantido sua dignidade dura o dia inteiro.',
  'Desapegar é devolver a chave da sua paz para o único dono verdadeiro: você.',
  'Nem todo ciclo termina com o final que sonhamos, mas todo recomeço merece a nossa inteireza.',
  'Você merece um amor que traga clareza, descanso e reciprocidade — nunca ansiedade constante.',
  'Pequenos passos constantes constroem uma liberdade que ninguém pode tirar de você.',
];

export const DAILY_TIPS: DailyTip[] = [
  {
    id: 1,
    topic: 'Dependência emocional',
    title: 'Diferencie amor de medo de perder',
    body: 'Quando o medo de ficar sozinho fala mais alto que o respeito próprio, não é mais amor — é tentativa de controle para aliviar a ansiedade.',
    practice: 'Pergunte-se hoje: "Se eu não tivesse medo da solidão, eu ainda aceitaria isso?"',
  },
  {
    id: 2,
    topic: 'Como lidar com a saudade',
    title: 'Saudade é uma onda, não uma ordem',
    body: 'A mente idealiza momentos bons e esconde o que machucava. Sentir falta é natural, mas agir por causa disso reabre a ferida.',
    practice: 'Quando a saudade vier forte, releia dois motivos da sua lista pessoal para seguir em frente.',
  },
  {
    id: 3,
    topic: 'Controle de impulsos',
    title: 'A regra sagrada dos 30 minutos',
    body: 'A urgência química de mandar mensagem atinge o pico rapidamente e depois desacelera. Quem espera 30 minutos retoma o comando da razão.',
    practice: 'Use o temporizador de emergência sempre que sentir a mão coçar para abrir a conversa.',
  },
  {
    id: 4,
    topic: 'Autoestima',
    title: 'Sua presença tem valor real',
    body: 'Quando alguém não valoriza sua entrega, o problema nunca é excesso de amor — é falta de compatibilidade e reciprocidade.',
    practice: 'Escreva hoje algo que você admira na sua forma de cuidar e existir.',
  },
  {
    id: 5,
    topic: 'Ansiedade',
    title: 'Tire o corpo do estado de alerta',
    body: 'Checar o celular a cada minuto mantém seu cérebro esperando perigo ou alívio imediato. O descanso começa quando você reduz o estímulo.',
    practice: 'Deixe o celular em outro cômodo por 45 minutos enquanto toma um banho ou lê algo.',
  },
  {
    id: 6,
    topic: 'Autoconhecimento',
    title: 'Quem era você antes da espera?',
    body: 'Muitas vezes abrimos mão de gostos, horários e amigos para caber em uma relação. Recuperar esses pedaços é voltar para casa.',
    practice: 'Escolha uma música, comida ou atividade que sempre foi só sua e aproveite hoje.',
  },
  {
    id: 7,
    topic: 'Relacionamentos saudáveis',
    title: 'Clareza é o idioma do cuidado',
    body: 'Relacionamentos saudáveis não deixam você adivinhando o que sente o outro. Onde há confusão constante, falta segurança emocional.',
    practice: 'Reconheça que você merece vínculos leves, claros e sem jogos de silêncio.',
  },
  {
    id: 8,
    topic: 'Superação',
    title: 'Recaída não apaga evolução',
    body: 'Se você escorregou em um momento difícil, não jogue fora todo o caminho construído. Observe o gatilho, acolha-se e retome.',
    practice: 'Substitua a culpa por curiosidade: o que exatamente disparou a vontade naquele instante?',
  },
  {
    id: 9,
    topic: 'Inteligência emocional',
    title: 'Nomeie para acalmar',
    body: 'Dizer "estou sentindo ansiedade e solidão agora" em vez de "preciso falar com essa pessoa" separa a emoção do impulso.',
    practice: 'Escreva em uma linha no diário qual emoção está mais presente hoje.',
  },
  {
    id: 10,
    topic: 'Dependência emocional',
    title: 'Silêncio também é resposta',
    body: 'Não correr atrás de quem escolheu se afastar não é orgulho vazio; é lucidez sobre quem deseja caminhar ao seu lado.',
    practice: 'Deixe de preencher o silêncio do outro com a sua própria insistência.',
  },
  {
    id: 11,
    topic: 'Autoestima',
    title: 'Pare de se negociar pela metade',
    body: 'Toda vez que você aceita atenção intermitente, ensina ao outro que pode oferecer pouco e ainda ter a sua presença inteira.',
    practice: 'Fortaleça um limite simples no seu dia com gentileza e firmeza.',
  },
  {
    id: 12,
    topic: 'Superação',
    title: 'Não procure respostas em quem te feriu',
    body: 'O fechamento que você procura quase nunca vem da última conversa. Ele nasce quando você decide parar de esperar explicações.',
    practice: 'Feche o ciclo no seu próprio tempo através de uma escrita honesta só para você.',
  },
  {
    id: 13,
    topic: 'Ansiedade',
    title: 'Volte para o único lugar que existe',
    body: 'A ansiedade vive em cenários futuros de "e se". A paz vive em ações concretas que cabem nas próximas duas horas.',
    practice: 'Respire em 4 segundos, segure 4, solte em 6. Faça isso cinco vezes.',
  },
  {
    id: 14,
    topic: 'Autoconhecimento',
    title: 'Gatilhos mostram onde ainda dói',
    body: 'Uma música, um horário específico ou um domingo à tarde podem doer mais. Antecipar esses momentos tira o poder da surpresa.',
    practice: 'Planeje uma atividade prazerosa para o período do dia em que você costuma se sentir mais vulnerável.',
  },
  {
    id: 15,
    topic: 'Relacionamentos saudáveis',
    title: 'Amor não exige que você se encolha',
    body: 'Se para manter alguém você precisa esconder o que sente, pisar em ovos e aceitar menos, esse espaço ficou pequeno para você.',
    practice: 'Lembre-se: quem ama de verdade também cuida do seu coração.',
  },
];

export const EMERGENCY_ACTIVITIES: { title: string; duration: string; description: string }[] = [
  {
    title: 'Lave o rosto com água fria',
    duration: '1 min',
    description: 'O estímulo térmico aciona o reflexo de calma e reduz rapidamente a agitação física.',
  },
  {
    title: 'Caminhe sem levar o celular',
    duration: '15 min',
    description: 'Troque de ambiente por alguns minutos. Movimentar o corpo quebra o ciclo repetitivo de pensamentos.',
  },
  {
    title: 'Envie mensagem para alguém seguro',
    duration: '5 min',
    description: 'Desabafe com um amigo ou familiar de confiança sobre qualquer assunto — ou apenas diga que precisa de companhia.',
  },
  {
    title: 'Escreva tudo o que queria dizer',
    duration: '10 min',
    description: 'Coloque a emoção para fora no Diário sem enviar para ninguém. Descarregue a tensão com dignidade.',
  },
  {
    title: 'Tome um banho morno e troque de roupa',
    duration: '15 min',
    description: 'Reiniciar fisicamente ajuda o cérebro a encerrar um momento de crise emocional.',
  },
  {
    title: 'Beba água e ouça uma música nova',
    duration: '5 min',
    description: 'Evite músicas tristes que lembram o passado. Escolha um som tranquilo ou energizante.',
  },
];

export const STRENGTH_QUOTES: string[] = [
  'Você está sentindo saudade, e tudo bem. Mas não precisa transformar toda saudade em uma atitude. Espere, respire e cuide de você.',
  'Essa vontade vai passar quer você mande mensagem ou não. Mas o seu orgulho próprio só permanece inteiro se você escolher esperar.',
  'A mensagem que você quer enviar busca alívio por 5 minutos, mas pode custar dias de paz.',
  'Você já sobreviveu a todos os seus dias mais difíceis até aqui. Vai atravessar este minuto também.',
  'Não devolva o controle do seu humor para alguém que não está cuidando do seu coração.',
];

export const DEFAULT_NOTIFICATION_SLOTS: { time: string; message: string; label: string }[] = [
  {
    time: '08:00',
    label: 'Manhã',
    message: 'Bom dia! Hoje você tem mais uma oportunidade de escolher a si mesmo.',
  },
  {
    time: '12:00',
    label: 'Meio-dia',
    message: 'Não mande aquela mensagem por impulso. Respire. Você está construindo uma nova versão de si.',
  },
  {
    time: '18:00',
    label: 'Fim de tarde',
    message: 'Como está sua evolução hoje? Ainda temos missões para cumprir.',
  },
  {
    time: '21:00',
    label: 'Noite',
    message: 'Antes de dormir, lembre-se: sentir saudade não significa que você precisa voltar.',
  },
];

export const AVATAR_PRESETS: { id: AvatarPreset; label: string; gradient: string }[] = [
  { id: 'aurora', label: 'Aurora', gradient: 'from-[#1E2B58] via-[#49327A] to-[#D4AF37]' },
  { id: 'horizon', label: 'Horizonte', gradient: 'from-[#0D1E3D] via-[#274678] to-[#E5C169]' },
  { id: 'lotus', label: 'Lótus', gradient: 'from-[#2A1940] via-[#66418A] to-[#DFBD69]' },
  { id: 'moon', label: 'Lua Nova', gradient: 'from-[#0B1124] via-[#24325B] to-[#9DAAD0]' },
  { id: 'compass', label: 'Bússola', gradient: 'from-[#18223D] via-[#3A3566] to-[#C8A132]' },
  { id: 'phoenix', label: 'Renovo', gradient: 'from-[#1C142A] via-[#54325A] to-[#E2B75B]' },
];

const DAILY_MISSION_POOL: Omit<DailyMissionTemplate, 'day'>[] = [
  {
    phaseId: 1,
    title: 'Hoje você não vai procurar quem não está procurando você.',
    description: 'Passar 24 horas sem iniciar contato desnecessário com a pessoa.',
    difficulty: 'essencial',
    xp: 100,
    isNoContactCore: true,
  },
  {
    phaseId: 1,
    title: 'Proteja seus olhos da saudade digital',
    description: 'Evite visitar perfis, stories ou checar "visto por último" durante todo o dia.',
    difficulty: 'desafiadora',
    xp: 100,
    isNoContactCore: true,
  },
  {
    phaseId: 1,
    title: 'Guarde memórias fora da vista',
    description: 'Não abra fotos antigas nem releia conversas passadas hoje.',
    difficulty: 'moderada',
    xp: 90,
    isNoContactCore: false,
  },
  {
    phaseId: 1,
    title: 'Feche o ciclo com lucidez',
    description: 'Adicione ou releia um motivo verdadeiro pelo qual você escolheu seguir em frente.',
    difficulty: 'essencial',
    xp: 85,
    isNoContactCore: false,
  },
  {
    phaseId: 2,
    title: 'Silêncio que cura e fortalece',
    description: 'Atravesse 24 horas sem enviar mensagens, áudios ou sinais indiretos.',
    difficulty: 'desafiadora',
    xp: 110,
    isNoContactCore: true,
  },
  {
    phaseId: 2,
    title: 'Sem pretextos para quebrar o silêncio',
    description: 'Se surgir uma "desculpa urgente" para mandar mensagem, pause e anote no diário.',
    difficulty: 'desafiadora',
    xp: 105,
    isNoContactCore: false,
  },
  {
    phaseId: 2,
    title: 'Nenhuma busca por notícias',
    description: 'Não pergunte sobre a vida da pessoa a amigos, familiares ou conhecidos.',
    difficulty: 'moderada',
    xp: 95,
    isNoContactCore: false,
  },
  {
    phaseId: 2,
    title: 'Deixe de esperar a notificação',
    description: 'Foque sua atenção em tarefas reais do seu dia, sem aguardar mensagens.',
    difficulty: 'moderada',
    xp: 100,
    isNoContactCore: false,
  },
  {
    phaseId: 3,
    title: 'Um gesto real de amor-próprio',
    description: 'Reserve 30 minutos hoje para fazer algo exclusivo para o seu bem-estar.',
    difficulty: 'essencial',
    xp: 95,
    isNoContactCore: false,
  },
  {
    phaseId: 3,
    title: 'Movimente a energia do corpo',
    description: 'Faça uma caminhada, alongamento ou treino de pelo menos 20 minutos.',
    difficulty: 'moderada',
    xp: 100,
    isNoContactCore: false,
  },
  {
    phaseId: 3,
    title: 'Valorize quem olha no espelho',
    description: 'Cuide da sua aparência hoje e reconheça três qualidades que ninguém tira de você.',
    difficulty: 'essencial',
    xp: 90,
    isNoContactCore: false,
  },
  {
    phaseId: 4,
    title: 'Pausa consciente de 30 minutos',
    description: 'Diante de qualquer saudade forte hoje, aguarde 30 minutos e respire fundo antes de agir.',
    difficulty: 'desafiadora',
    xp: 115,
    isNoContactCore: true,
  },
  {
    phaseId: 4,
    title: 'Desacelere a ansiedade em 10 minutos',
    description: 'Pratique respiração guiada ou meditação silenciosa para acalmar sua mente.',
    difficulty: 'moderada',
    xp: 95,
    isNoContactCore: false,
  },
  {
    phaseId: 4,
    title: 'Solte cenários de volta',
    description: 'Sempre que imaginar um reencontro, traga o foco de volta para um objetivo seu de hoje.',
    difficulty: 'desafiadora',
    xp: 105,
    isNoContactCore: false,
  },
  {
    phaseId: 5,
    title: 'Zero migalhas de atenção hoje',
    description: 'Reafirme seus limites: você não implora carinho nem justifica falta de respeito.',
    difficulty: 'desafiadora',
    xp: 120,
    isNoContactCore: true,
  },
  {
    phaseId: 5,
    title: 'Encerre a comparação',
    description: 'Afaste pensamentos de comparação com outras pessoas e honre o seu próprio ritmo.',
    difficulty: 'moderada',
    xp: 100,
    isNoContactCore: false,
  },
  {
    phaseId: 6,
    title: 'Crie uma nova memória sem o passado',
    description: 'Vá a um lugar diferente, retome um hobby ou avance em um plano pessoal adiado.',
    difficulty: 'moderada',
    xp: 115,
    isNoContactCore: false,
  },
  {
    phaseId: 6,
    title: 'Conecte-se com quem te faz bem',
    description: 'Converse com um amigo ou familiar que acolhe você com verdade.',
    difficulty: 'essencial',
    xp: 95,
    isNoContactCore: false,
  },
  {
    phaseId: 7,
    title: 'Um dia inteiro de liberdade mental',
    description: 'Passe 24 horas sem procurar nenhuma informação sobre a pessoa e celebre sua autonomia.',
    difficulty: 'desafiadora',
    xp: 130,
    isNoContactCore: true,
  },
  {
    phaseId: 7,
    title: 'Desenhe o próximo capítulo',
    description: 'Planeje um objetivo empolgante para os próximos 30 dias da sua nova vida.',
    difficulty: 'moderada',
    xp: 120,
    isNoContactCore: false,
  },
];

export const NINETY_DAY_MISSIONS: DailyMissionTemplate[] = Array.from({ length: 90 }, (_, index) => {
  const day = index + 1;
  const phaseId =
    day <= 10 ? 1 : day <= 22 ? 2 : day <= 36 ? 3 : day <= 50 ? 4 : day <= 64 ? 5 : day <= 78 ? 6 : 7;

  const phaseTemplates = DAILY_MISSION_POOL.filter((item) => item.phaseId === phaseId);
  const template = phaseTemplates[index % phaseTemplates.length];

  return {
    day,
    phaseId,
    title: day === 1 ? 'Hoje você não vai procurar quem não está procurando você.' : template.title,
    description: template.description,
    difficulty: template.difficulty,
    xp: template.xp + (day >= 30 ? 15 : 0) + (day >= 60 ? 15 : 0),
    isNoContactCore: template.isNoContactCore || day % 2 === 1,
  };
});

export function getTodayKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getYesterdayKey(date: Date = new Date()): string {
  const prev = new Date(date);
  prev.setDate(prev.getDate() - 1);
  return getTodayKey(prev);
}

export function getLevelFromXp(xp: number): {
  current: LevelDefinition;
  next: LevelDefinition | null;
  progressPercent: number;
  xpInLevel: number;
  xpForNext: number;
} {
  let current = LEVELS[0];
  for (const level of LEVELS) {
    if (xp >= level.minXp) {
      current = level;
    }
  }
  const nextIndex = LEVELS.findIndex((l) => l.level === current.level) + 1;
  const next = nextIndex < LEVELS.length ? LEVELS[nextIndex] : null;
  if (!next) {
    return {
      current,
      next: null,
      progressPercent: 100,
      xpInLevel: xp - current.minXp,
      xpForNext: 0,
    };
  }
  const span = next.minXp - current.minXp;
  const xpInLevel = Math.max(0, xp - current.minXp);
  const progressPercent = Math.min(100, Math.round((xpInLevel / span) * 100));
  return {
    current,
    next,
    progressPercent,
    xpInLevel,
    xpForNext: span - xpInLevel,
  };
}

export function getDailyMissionForDay(dayNumber: number): DailyMissionTemplate {
  const idx = Math.max(0, Math.min(89, (dayNumber - 1) % 90));
  return NINETY_DAY_MISSIONS[idx];
}

export function getDailyTipForDate(dateKey: string): DailyTip {
  const hash = dateKey.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return DAILY_TIPS[hash % DAILY_TIPS.length];
}

export function getQuoteForDate(dateKey: string): string {
  const hash = dateKey.split('').reduce((acc, ch) => acc * 3 + ch.charCodeAt(0), 7);
  return MOTIVATIONAL_QUOTES[Math.abs(hash) % MOTIVATIONAL_QUOTES.length];
}

export function formatShortDateBR(dateKey: string): string {
  const parts = dateKey.split('-');
  if (parts.length !== 3) return dateKey;
  return `${parts[2]}/${parts[1]}`;
}
