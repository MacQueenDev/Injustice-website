// Dados completos dos 4 Aquamans extraídos da Injustice Mobile Wiki (sem levels / sem elite)
const SHARED_SUPPORT_CARDS = [
  { item: 'Throne of Atlantis', type: 'Health', desc: '+10% de Vida (Health Boost).', cost: '3,000' },
  { item: "Poseidon's Trident", type: 'Damage', desc: '+10% de Dano (Damage Boost).', cost: '4,000' },
  { item: 'Armies of Atlantis', type: 'Energy', desc: '+10% de Regeneração de Energia.', cost: '5,000' },
  {
    item: 'Atlantean Polearm (Trident of Poseidon)',
    type: 'Gear',
    desc: '8%–18% de bônus de dano no Especial 2 · [Aquaman] 15%–25% de dano em área no Especial 1 · [Evoluído] 15%–25% de chance de Stun no Especial 2.',
    cost: '25,000 – 1,000,000'
  }
];

const SHARED_BASIC_ATTACKS = {
  light: { pattern: '2% - 2% - 2% - 2% - (3%)', total: '11%' },
  heavy: { pattern: '4% - 4% - 4%', total: '12%' },
  note: 'Aquaman possui um combo leve único de 4 golpes antes do Combo Ender (em vez dos 3 habituais), gerando mais poder.'
};

window.CHARACTERS_DATA = [
  {
    id: 'aquaman-prime',
    name: 'Aquaman/Prime',
    subtitle: 'Justice League · Prime · Challenge',
    img: '../assets/img/characters/aquaman-prime.webp',
    rarity: 'Gold',
    price: '220,000',
    damage: 950,
    health: 1050,
    badges: ['Gold', 'Prime', 'Justice League', 'Challenge', 'Bleed / DOT'],
    summary:
      'À primeira vista, Aquaman/Prime parece um personagem discreto. Porém, equipado com Tantu Totem e gears de DOT, torna-se um dos lutadores mais dominantes já lançados — amplamente reconhecido como a escolha definitiva para vencer rodadas avançadas do modo Survivor.',
    unlock: [
      'Challenge Mode',
      'Challenge Booster Pack',
      'Justice League Pack',
      'Special Challenge Booster Packs',
      'Phantom Zone (Veteran / Elite)',
      'Aquaman Celebration Pack',
      'Shazam Celebration Pack',
      'Joker Celebration Pack'
    ],
    unlockNote:
      'Desbloqueado para promoções diretas ao concluir seu Challenge Mode. Cópias obtidas em pacotes não liberam promoção direta com créditos.',
    passive: {
      name: 'Armies of Atlantis',
      summary:
        'Aquaman pode invocar um soldado de Atlantis ao usar o Especial 2 (Atlantean Hero), trazendo um lutador adicional para assumir o combate.',
      points: [
        'O soldado não gera poder nem utiliza ataques especiais, e Aquaman também não ganha poder enquanto o soldado está ativo.',
        'A invocação não causa dano direto (ativando a devolução de poder do Tantu Totem) e funciona mesmo sob efeito de Dead Zone.',
        'O soldado entra sempre com vida cheia, independentemente da vida atual de Aquaman (atingindo até 160% do dano e 60% da vida real de Aquaman no máximo).',
        'É possível fazer Tag-Out do soldado, devolvendo Aquaman à luta; após um ciclo de cooldown, a troca entre Aquaman e seu herói passa a ter cooldown zero.'
      ],
      callout:
        'O soldado não herda efeitos de gears equipados em Aquaman nem passivos de aliados, mas aumentos diretos nos atributos de Dano e Vida de Aquaman elevam os status do soldado.'
    },
    abilities: [
      {
        name: 'Trident Toss',
        type: 'Primeiro Especial (SP1)',
        desc: 'Aquaman arremessa seu Tridente à distância. Causa <strong>BLEED</strong>: dano contínuo (DOT) acumulativo.'
      },
      {
        name: 'Atlantean Hero',
        type: 'Segundo Especial (SP2)',
        desc: 'Invoca um soldado de elite de Atlantis para lutar no lugar de Aquaman. Não causa dano direto ao ativar.'
      },
      {
        name: 'Atlantean Rage',
        type: 'Super Move',
        desc: 'Convoca o maior predador dos oceanos para devastar o alvo. <strong>Imbloqueável.</strong>'
      }
    ],
    basicAttacks: SHARED_BASIC_ATTACKS,
    gearStrategy: {
      intro:
        'Aquaman/Prime possui sinergia extrema com o <strong>Tantu Totem</strong>: como ativar o Atlantean Hero não causa dano, todo o poder gasto é devolvido imediatamente.',
      builds: [
        {
          title: 'Build DOT Ofensivo Infinito',
          gears: ['Tantu Totem', "The Master's Death Cart", 'The Ibistick'],
          desc: 'Logo após invocar o Atlantean Hero, retorne Aquaman com 3 barras de poder e dispare Trident Toss. Os tiros de entrada do Death Cart aplicam o burn do Ibistick múltiplas vezes para dano de DOT massivo.'
        },
        {
          title: 'Build Sustain + Drain (Survivor)',
          gears: ['Tantu Totem', 'Heart of Darkness', 'Quake Engine'],
          desc: 'Oferece dreno contínuo de poder e mantém eficácia mesmo quando o Especial 1 está desabilitado — ideal para lutas de altíssimo nível no Survivor Mode.'
        }
      ]
    },
    interactions: {
      goodWith: [
        '<strong>Batman/Gaslight</strong> — o enxame de morcegos reaplica a cada Tag-In, impedindo ataques básicos inimigos.',
        '<strong>Catwoman/Batman Returns</strong> — amplifica o dano de Bleed do Especial 1.',
        '<strong>Hawkgirl/Blackest Night</strong> — cura a equipe sempre que um soldado atlante é nocauteado.',
        '<strong>The Batman Who Laughs/Metal</strong> — as trocas constantes disparam invocações repetidas do Savage Robin.',
        '<strong>Green Lantern/John Stewart</strong> — trata cada soldado como aliado distinto para conceder invulnerabilidade.'
      ],
      goodAgainst: [
        '<strong>Raven/Prime</strong> — o soldado absorve a troca de vida (Demonic Rage) no lugar de Aquaman.',
        '<strong>Lobo/Bounty Hunter & Hawkgirl/Prime</strong> — o soldado permite sair de campo mesmo sob efeito de Snare.',
        '<strong>Superman/Injustice 2</strong> — seu escudo passivo é consumido bloqueando apenas o primeiro acerto.',
        '<strong>Reverse Flash</strong> — o DOT contínuo ajuda a esgotar rapidamente suas cargas de Cellular Regeneration.'
      ],
      counteredBy: [
        '<strong>Doomsday/Prime, Deathstroke/Prime & Superman/Blackest Night</strong> — passivos ativados por nocaute disparam ao derrotar o soldado.',
        '<strong>Aquaman/Injustice 2</strong> — reflete todos os DOTs acumulados de volta com o dobro do dano.',
        '<strong>The Flash/Blackest Night</strong> — converte o Bleed em cura e geração de poder para toda a equipe Blackest Night.',
        '<strong>Hal Jordan/Yellow Lantern</strong> — rouba poder de Aquaman sempre que o soldado sai ou entra.'
      ]
    },
    supportCards: SHARED_SUPPORT_CARDS,
    trivia: [
      'Com o Especial 2 maximizado, o soldado atinge proporção equivalente a 1520 de dano base — acima do teto padrão de cartas Gold.',
      'O spam consecutivo de Trident Toss acumula múltiplas instâncias de Bleed e aumenta o dano recebido pelo inimigo.',
      'Se o inimigo usar dano em área (Area Effect) enquanto o soldado está ativo, o próprio Aquaman no banco também recebe esse dano.'
    ]
  },
  {
    id: 'aquaman-flashpoint',
    name: 'Aquaman/Flashpoint',
    subtitle: 'Flashpoint · Justice League · Online Battle',
    img: '../assets/img/characters/aquaman-flashpoint.webp',
    rarity: 'Gold',
    price: '479,000',
    damage: 1350,
    health: 1250,
    badges: ['Gold', 'Flashpoint', 'Justice League', 'Reflect SP', 'Power Drain'],
    summary:
      'Peça essencial da equipe Flashpoint e excelente lutador individual. Combina altos atributos base com dreno de poder em Combo Enders e um escudo de água que reflete 40% do dano de Ataques Especiais para todos os aliados Flashpoint.',
    unlock: [
      'Online Battle Seasons (Top 5%)',
      'Nth Metal Ultimate Pack',
      'Aquaman Celebration Pack',
      'Ultimate Bundle Top Teammates'
    ],
    unlockNote:
      'Recompensa exclusiva de temporadas ranqueadas Online Battle (MP) e pacotes especiais de Nth Metal.',
    passive: {
      name: 'Barrier Reef',
      summary:
        'Em Combo Enders (~40% de chance), Aquaman convoca uma onda que drena o poder do oponente. Além disso, personagens Flashpoint da equipe ganham um Water Shield ao fazer Tag-In que reflete 40% do dano de Especiais.',
      points: [
        'O Water Shield ativa sempre que um aliado Flashpoint entra em campo via Tag-In (não ativa no primeiro lutador ao iniciar a luta).',
        'Reflete 40% do dano do Especial de volta ao atacante e reduz o dano sofrido na mesma proporção, sendo consumido após receber o especial.',
        'Redução e reflexão de dano somam de forma aditiva: combinando gears defensivos é possível atingir 100% de mitigação e manter o escudo ativo indefinidamente.',
        'O escudo não impede efeitos secundários como DOT ou Power Drain aplicados pelo especial inimigo.'
      ],
      callout:
        'Ao lado de Batman/Flashpoint, os acertos críticos de Aquaman ganham dano crítico dobrado — tornando tanto seu Bleed (SP1) quanto seu SP2 devastadores.'
    },
    abilities: [
      {
        name: 'Trident Toss',
        type: 'Primeiro Especial (SP1)',
        desc: 'Arremessa o Tridente a longa distância. Causa <strong>BLEED</strong>: dano ao longo do tempo.'
      },
      {
        name: 'Cephalopod Strike',
        type: 'Segundo Especial (SP2)',
        desc: 'Aquaman canaliza a fúria dos mares junto a um predador oceânico gigante em múltiplos golpes pesados (Rapid Swipe + Rapid Tap).'
      },
      {
        name: 'Atlantean Rage',
        type: 'Super Move',
        desc: 'Convoca o maior predador dos oceanos. <strong>Imbloqueável.</strong>'
      }
    ],
    basicAttacks: SHARED_BASIC_ATTACKS,
    gearStrategy: {
      intro:
        'Extremamente versátil, podendo atuar como tanque imune a especiais ou como principal carregador ofensivo de crítico/DOT na equipe Flashpoint.',
      builds: [
        {
          title: 'Build Carry Ofensivo (Online Battle)',
          gears: ['Tantu Totem', "The Master's Death Cart", 'Astro-Harness'],
          desc: 'Permite encaixar Cephalopod Strike (SP2) logo nos disparos de entrada do Death Cart para contornar bloqueios e limpar equipes inteiras com reembolso de poder.'
        },
        {
          title: 'Build Tanque Imune a Especiais',
          gears: ['Batman Ninja Helmet', 'Killer Croc Companion EVOLVED', 'Gingold Soda / Scarecrow Mask'],
          desc: 'Soma redução de dano de especiais ao Water Shield (40%), atingindo imunidade total a ataques especiais sem consumir o escudo.'
        }
      ]
    },
    interactions: {
      goodWith: [
        '<strong>Batman/Flashpoint & Deathstroke/Flashpoint</strong> — recebem o Water Shield a cada Tag-In e multiplicam o potencial crítico e ofensivo do time.',
        '<strong>Hawkgirl/Prime</strong> — reduz o tempo de troca, permitindo renovar o Water Shield constantemente.',
        '<strong>Shazam/New 52 & Superman/New 52</strong> — Aquaman conta como membro da Justice League para receber redução extra de dano.',
        '<strong>Catwoman/Batman Returns</strong> — potencializa o Bleed do Especial 1.'
      ],
      goodAgainst: [
        '<strong>Bane/Luchador, Ares/Prime & Deathstroke/Arkham Origins</strong> — especialistas em dano explosivo de Especial sofrem enorme dano refletido pelo Water Shield.',
        '<strong>Shazam/Prime & Aquaman/Regime</strong> — o dreno de poder no Combo Ender impede que acumulem 3 barras para o Super Move.'
      ],
      counteredBy: [
        '<strong>Batman/Flashpoint, Catwoman/Batman Ninja & Jessica Cruz</strong> — causam dano massivo com ataques básicos, ignorando o Water Shield.',
        '<strong>Aquaman/Injustice 2</strong> — devolve o Bleed de Aquaman com o dobro da potência.',
        '<strong>Batman/Arkham Knight</strong> — pode escolher imunidade a DOT, Power Drain ou Crítico ao entrar na partida.',
        '<strong>Raven/Prime</strong> — o dano refletido pode acionar acidentalmente sua troca de vida.'
      ]
    },
    supportCards: SHARED_SUPPORT_CARDS,
    trivia: [
      'Possui o Especial 2 de maior dano bruto entre os três integrantes da equipe Flashpoint.',
      'A criatura invocada em Cephalopod Strike lembra a lula-de-Humboldt, grande predador agressivo encontrado no Pacífico.'
    ]
  },
  {
    id: 'aquaman-injustice2',
    name: 'Aquaman/Injustice 2',
    subtitle: 'Injustice 2 · Justice League · Challenge',
    img: '../assets/img/characters/aquaman-injustice2.webp',
    rarity: 'Gold',
    price: '479,000',
    damage: 1400,
    health: 1400,
    badges: ['Gold', 'Injustice 2', 'Justice League', 'Challenge', 'Rinse / Reflect DOT'],
    summary:
      'Empatado com a maior soma de atributos base entre os personagens Gold do jogo (1,400 / 1,400). Além do poder ofensivo bruto, sua passiva limpa qualquer DOT recebido e o devolve ao inimigo com o dobro do dano ao ativar qualquer Especial.',
    unlock: [
      'Challenge Mode',
      'Injustice 2 Aquaman Pack',
      'Injustice 2 Promo Pack',
      'Injustice 2 Premium Pack',
      'Holiday Booster Pack',
      'Ultimate Bundle Bringers Of Justice',
      'Aquaman Celebration Pack'
    ],
    unlockNote:
      'Desbloqueado para promoções diretas ao completar seu Challenge Mode; também disponível em pacotes temáticos de Injustice 2.',
    passive: {
      name: 'Atlantean Tactics',
      summary:
        'Sempre que Aquaman executa qualquer Ataque Especial (SP1 ou SP2), ele remove todos os efeitos de dano contínuo (DOT) de si mesmo e os aplica no oponente com o efeito dobrado.',
      points: [
        'A limpeza e reversão acontecem logo no início da animação do ataque especial.',
        'DOTs baseados em porcentagem de vida máxima (como The Ibistick) continuam escalando com base na vida alta de Aquaman quando devolvidos em dobro.',
        'Algumas propriedades únicas são preservadas ao refletir — por exemplo, o sangramento permanente de Catwoman/Arkham Knight continua impossível de limpar por troca no inimigo.',
        'Efeitos de área permanentes enquanto em campo (como o conjunto LexCorp de 3 peças ou Solomon Grundy/Earth 2) não podem ser removidos.'
      ],
      callout:
        'Usar o Especial 1 (Trident Toss) é a forma mais eficiente de acionar a passiva: custa apenas 1 barra, reflete os DOTs dobrados e ainda adiciona o multiplicador de 20% de dano do Bleed.'
    },
    abilities: [
      {
        name: 'Trident Toss',
        type: 'Primeiro Especial (SP1)',
        desc: 'Lança o Tridente contra o oponente. Causa <strong>BLEED</strong>: dano contínuo e aumenta o dano recebido pelo alvo.'
      },
      {
        name: 'The Oceanic Depths',
        type: 'Segundo Especial (SP2)',
        desc: 'Sequência frontal de golpes com o tridente finalizada por um ataque surpresa vindo das profundezas (Rapid Swipe + Meter Burn).'
      },
      {
        name: 'Atlantean Rage',
        type: 'Super Move',
        desc: 'Convoca o maior predador dos oceanos. <strong>Imbloqueável.</strong>'
      }
    ],
    basicAttacks: SHARED_BASIC_ATTACKS,
    gearStrategy: {
      intro:
        'Seus atributos altíssimos permitem builds focadas tanto em explosão de Especial 2 quanto em pressão constante de Especial 1 e DOT.',
      builds: [
        {
          title: 'Build Especialista em DOT & Pressão',
          gears: ['The Ibistick', 'Quake Engine', 'Claw of Horus'],
          desc: 'Multiplica o Bleed do SP1 com o burn do Ibistick e prolonga DOTs devolvidos com o Quake Engine, além de quebrar gears inimigos quando forçam Tag-Out.'
        },
        {
          title: 'Build Burst SP2 (Limpeza de Time)',
          gears: ['Tantu Totem', 'Heart of Darkness', "The Master's Death Cart"],
          desc: 'Aproveita os 1,400 de dano base para eliminar adversários em sequência com The Oceanic Depths, recuperando poder a cada nocaute.'
        }
      ]
    },
    interactions: {
      goodWith: [
        '<strong>Hawkgirl/Prime</strong> — prende inimigos com Snare para impedir que limpem os DOTs refletidos trocando de personagem.',
        '<strong>Green Lantern/Regime & Wonder Woman/New 52</strong> — aceleram o ganho de energia para disparar Especiais e limpar DOTs sempre que necessário.',
        '<strong>Catwoman/Batman Returns</strong> — amplifica o dano do Bleed nativo do Especial 1.'
      ],
      goodAgainst: [
        '<strong>Catwoman/Arkham Knight, Catwoman/Batman Returns, Scorpion & Black Adam/Kahndaq</strong> — transforma todo o arsenal de DOT deles contra eles próprios em dobro.',
        '<strong>Superman/Injustice 2, Batman/Dawn of Justice & Wally West</strong> — podem evadir ou anular o golpe do especial, mas ainda recebem o DOT refletido.'
      ],
      counteredBy: [
        '<strong>Nightwing, Lex Luthor & personagens de Power Drain</strong> — sem poder para usar especiais, Aquaman não consegue limpar os DOTs.',
        '<strong>Killer Frost/Prime & Hawkgirl/Regime</strong> — reduzem a geração de energia ou desabilitam ataques especiais.',
        '<strong>The Flash/Blackest Night</strong> — devolver DOTs dobrados contra uma equipe Blackest Night resulta em cura massiva para o inimigo.'
      ]
    },
    supportCards: SHARED_SUPPORT_CARDS,
    trivia: [
      'Lançado junto com Superman/Injustice 2 como promoção antecipada de Injustice 2, sendo as primeiras cartas a atingir o teto de 2,800 de soma de atributos base.',
      'Com seu lançamento, Aquaman tornou-se o primeiro personagem exclusivo de Challenge a possuir três variantes diferentes no jogo.'
    ]
  },
  {
    id: 'aquaman-regime',
    name: 'Aquaman/Regime',
    subtitle: 'Regime · Justice League · Challenge',
    img: '../assets/img/characters/aquaman-regime.webp',
    rarity: 'Gold',
    price: '192,000',
    damage: 800,
    health: 1050,
    badges: ['Gold', 'Regime', 'Justice League', 'Challenge', 'Team Power Drain'],
    summary:
      'Variante do Regime focada em controle total de energia da equipe adversária. É o único personagem do jogo capaz de zerar completamente as barras de poder de todo o time inimigo de uma só vez ao executar seu Super Move.',
    unlock: [
      'Challenge Mode',
      'Challenge Booster Pack',
      'Bleed Out Pack',
      'Special Challenge Booster Packs',
      'Aquaman Celebration Pack',
      'Phantom Zone (Veteran)'
    ],
    unlockNote:
      'Pode ser obtido garantidamente no Bleed Out Pack ou aleatoriamente em Challenge Booster Packs; promoção direta requer conclusão do seu Challenge.',
    passive: {
      name: 'Watery Grave',
      summary:
        'O Super Move de Aquaman drena TODO o poder de toda a equipe adversária — incluindo os oponentes que estão no banco.',
      points: [
        'Remove 100% das barras de poder acumuladas pelos três adversários simultaneamente.',
        'Ideal para neutralizar ameaças perigosas guardadas no banco (como Ares/Prime ou Deathstroke/Arkham Origins) de forma segura.',
        'Mecanicamente, o dreno remove a quantidade exata de poder que cada inimigo possui no momento; reduções universais de dano reduzem proporcionalmente o poder drenado.',
        'O Especial 1 aplica Bleed em um único acerto à distância, evitando alimentar energia excessiva ao oponente.'
      ],
      callout:
        'Aliados e equipamentos que concedem barras iniciais de energia são fundamentais para acelerar o acesso às 3 barras do Super Move.'
    },
    abilities: [
      {
        name: 'Trident Toss',
        type: 'Primeiro Especial (SP1)',
        desc: 'Arremessa o Tridente em um único impacto preciso. Causa <strong>BLEED</strong>: dano contínuo ao longo do tempo.'
      },
      {
        name: 'Trident Rush',
        type: 'Segundo Especial (SP2)',
        desc: 'Sequência direta de estocadas rápidas com o tridente (Meter Burn).'
      },
      {
        name: 'Atlantean Rage',
        type: 'Super Move',
        desc: 'Convoca o maior predador dos oceanos e aciona <strong>Watery Grave</strong>, drenando todo o poder do time inimigo. <strong>Imbloqueável.</strong>'
      }
    ],
    basicAttacks: SHARED_BASIC_ATTACKS,
    gearStrategy: {
      intro:
        'A estratégia gira em torno de geração acelerada de poder para disparar o Super Move rapidamente, ou suporte de Bleed no Especial 1.',
      builds: [
        {
          title: 'Build Super Move Rápido (Team Drain)',
          gears: ['Tantu Totem', "Ra's al Ghul's Scimitar", "The Master's Death Cart"],
          desc: 'Garante barras imediatas de energia ao entrar em combate para acionar Atlantean Rage e zerar o poder de toda a equipe inimiga.'
        },
        {
          title: 'Build Suporte Bleed (SP1)',
          gears: ['The Ibistick', 'Heart of Darkness', 'Quake Engine'],
          desc: 'Foca no uso econômico do Trident Toss para amplificar o dano recebido pelo inimigo em 20% para seus aliados principais.'
        }
      ]
    },
    interactions: {
      goodWith: [
        '<strong>The Joker/The Killing Joke</strong> — ao ser nocauteado, concede 3 barras cheias para Aquaman disparar o Super Move imediatamente.',
        '<strong>Batgirl/Prime & Wonder Woman/New 52</strong> — fornecem barras extras de poder para acelerar o Super Move.',
        '<strong>Catwoman/Batman Returns</strong> — aumenta consideravelmente o dano de Bleed do Especial 1.',
        '<strong>Shazam/New 52 & Superman/New 52</strong> — concedem mitigação de dano por Aquaman pertencer à Justice League.'
      ],
      goodAgainst: [
        '<strong>The Joker/The Killing Joke (inimigo)</strong> — após derrotar o Joker adversário, Aquaman pode zerar imediatamente as 3 barras ganhas pelo time rival.',
        '<strong>Bane/Arkham Origins & Shazam/Prime</strong> — anula o acúmulo de energia necessário para seus especiais e Super Moves.'
      ],
      counteredBy: [
        '<strong>Lobo/Prime, Static/Prime & Batman/Arkham Knight</strong> — imunes a efeitos de dreno de poder.',
        '<strong>Raven/Rebirth</strong> — ficar sem poder facilita a ativação da passiva dela ao entrar em campo.',
        '<strong>Lex Luthor, Nightwing & Black Adam/Kahndaq</strong> — drenam a energia de Aquaman antes que ele consiga juntar 3 barras.',
        '<strong>The Flash/Blackest Night</strong> — regenera vida e poder a partir do Bleed do Especial 1.'
      ]
    },
    supportCards: SHARED_SUPPORT_CARDS,
    trivia: [
      'É o único personagem de Injustice Mobile cujo Super Move aplica dreno de poder em toda a equipe inimiga.',
      'Seu Super Move causa uma pequena fração de dano em área nos oponentes no banco para viabilizar tecnicamente a aplicação do Power Drain.'
    ]
  }
];
