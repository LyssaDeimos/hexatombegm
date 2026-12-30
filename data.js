// Hexatombe Controller — Dados Canônicos extraídos de Arquivos Secretos #2 e #3 (Jambô Editora / Ordem Paranormal)

window.HEXATOMBE_DATA = {
  mandamentos: [
    { num: "I", text: "Cada equipe tem um sacrifício. Um cordeiro marcado por um estigma da Coroa de Espinhos." },
    { num: "II", text: "Deve morrer um sacrifício por noite, com a sexta noite sendo banhada pela Lua de Sangue." },
    { num: "III", text: "Aqueles que perderem seu sacrifício ou abandonarem a Coroa de Espinhos serão marcados como desertores." },
    { num: "IV", text: "Desertores serão castigados pela Coroa de Espinhos a cada novo sacrifício realizado." },
    { num: "V", text: "Desertores perecerão perante a Lua de Sangue a não ser que o sacrifício final seja realizado até a meia-noite." },
    { num: "VI", text: "Todos aqueles elegidos como sacrifício originalmente estarão mortos ao final do sexto dia." },
    { num: "VII", text: "Se mais de um sacrifício morrer na mesma noite, o responsável pela morte do segundo sacrifício herda o seu estigma." },
    { num: "VIII", text: "Se um segundo sacrifício tirar a própria vida no mesmo dia que outro sacrifício já foi realizado, o seu estigma será herdado por outro participante digno eleito pela Coroa de Espinhos." },
    { num: "IX", text: "Se não houver alguém digno de se tornar um sacrifício perante a Lua de Sangue, o Hexatombe fracassará." },
    { num: "X", text: "Se menos de seis pessoas estiverem presentes no sacrifício final, o Hexatombe fracassará." }
  ],

  estigmas: [
    {
      id: "desejo",
      nome: "Desejo",
      subtitulo: "Ambição, Inveja",
      mandamento: "Encare o limiar e retorne à tua forma prístina.",
      missao: "Encare a morte e recupere-se por completo, e será recompensado à altura.",
      recompensa: "Após cair morrendo pela primeira vez no dia, você recebe +15 PV temporários e levanta, retornando à luta.",
      poderSacrificio: "Fruto da Ambição: Escolha um poder ou ritual que conheça. A habilidade se torna um gatilho para assumir sua forma poderosa (como As Máscaras, AS #2 p. 97)."
    },
    {
      id: "culpa",
      nome: "Culpa",
      subtitulo: "Vergonha, Arrependimento, Sofrimento",
      mandamento: "Carrega o fardo daquele sucumbido em teu amparo.",
      missao: "Deixe um aliado morrer quando ele poderia ter sido salvo e será recompensado à altura.",
      recompensa: "Recebe um poder de quem morreu.",
      poderSacrificio: "Causar Culpa (Padrão, 3 PE): Alcance curto, Vontade (DT Pre +5) evita. Falha: fica indefeso por memórias vívidas de culpa (novo teste no início dos turnos)."
    },
    {
      id: "rancor",
      nome: "Rancor",
      subtitulo: "Frustração, Ansiedade, Ira",
      mandamento: "Liberta tua cólera primordial e aniquila a díade.",
      missao: "Mate duas pessoas no mesmo dia e será recompensado à altura.",
      recompensa: "Quando causa dano, você causa +5 pontos de dano do mesmo tipo.",
      poderSacrificio: "Ódio Suprimido (Completa, 3 PE): Alcance curto, Fortitude e Reflexos (DT Pre +5). Falha Fortitude: espancado, caído + dano corpo a corpo. Falha Reflexos: atingido à distância. Após explosão, fica exausto até o fim da cena."
    },
    {
      id: "prazer",
      nome: "Prazer",
      subtitulo: "Euforia, Luxúria, Gula",
      mandamento: "Farta-te em um banquete superior à tua fome e sorva insaciável além da tua sede.",
      missao: "Consuma 3 águas e 3 comidas na mesma noite e será recompensado à altura.",
      recompensa: "Você recebe +10 PV máximos.",
      poderSacrificio: "Estimular Hedonismo (Padrão, 3 PE): Alcance curto, Vontade (DT Pre +5) evita. Falha: sentidos transmitem apenas prazer e euforia; perde autopreservação e fica indefeso por 1 rodada."
    },
    {
      id: "obsessao",
      nome: "Obsessão",
      subtitulo: "Servidão, Paixão",
      mandamento: "Testifica tua lealdade e sangra sob as mãos de teu vínculo.",
      missao: "Seja gravemente ferido por um membro da sua própria equipe e será recompensado à altura.",
      recompensa: "Você recebe RD 5.",
      poderSacrificio: "Despertar Obsessão (Padrão, 3 PE): Encara alvo em alcance curto. Desviar olhar: fica desprevenido por 1 rodada. Encarar: Vontade (DT Pre +5); falha obriga a se aproximar e adorar ou fazer ataque de automutilação."
    },
    {
      id: "orgulho",
      nome: "Orgulho",
      subtitulo: "Desprezo, Arrogância",
      mandamento: "Abata incólume o indigno que ousaria te flagelar.",
      missao: "Mate alguém sem que essa pessoa te fira e será recompensado à altura.",
      recompensa: "Você recebe +10 PE máximos.",
      poderSacrificio: "Arrogância Diabólica (Padrão, 3 PE): Alcance médio, Vontade (DT Pre +5). Falha: realiza ação extremamente imprudente no próximo turno. Passou: ainda sofre 2d6 de dano mental inevitável."
    }
  ],

  desertorRegras: [
    "-1d20 em testes (penalidade permanente base, além das cumulativas).",
    "Pontos de vida máximos são reduzidos pela metade.",
    "Sempre que um novo sacrifício ocorrer: teste de Fortitude (DT 20). Se falhar, fica inconsciente até o amanhecer ou ser acordado.",
    "A cada novo sacrifício realizado: perde 1d10 PV máximos e atuais e sofre -1 em testes (cumulativo até -6d10 PV máximos/atuais e -6 em testes).",
    "Se não realizarem o sacrifício final até a meia-noite do 6º dia, os desertores definham e morrem sob a Lua de Sangue."
  ],

  fasesDia: [
    {
      id: "preparacao",
      nome: "Preparação",
      momento: "Início do Dia",
      descricao: "Personagens conversam na base, decidem quem fica (melhorias, descanso) e quem sai para explorar ou atacar rivais."
    },
    {
      id: "execucao",
      nome: "Execução",
      momento: "Manhã e Tarde",
      descricao: "Execução das ações planejadas: exploração point-crawl (testes de jornada), procura de recursos, obras na base e encontros diurnos."
    },
    {
      id: "conclusao",
      nome: "Conclusão",
      momento: "Noite e Caçada",
      descricao: "Retorno à base ou caçada noturna aos sacrifícios. Consomem 1 Água e 1 Comida por pessoa (penalidade de -10 PV máx sem água / -10 PE máx sem comida) e realizam descanso (precário por padrão)."
    }
  ],

  melhoriasBase: [
    { id: "limpeza", nome: "Limpeza da base", custo: "0 Sucata", beneficio: "Obrigatório para liberar outras melhorias." },
    { id: "filtro", nome: "Filtro de água", custo: "1 Sucata", beneficio: "Fornece 6 águas por dia." },
    { id: "geladeira", nome: "Geladeira", custo: "1 Sucata", beneficio: "Fornece 6 comidas por dia." },
    { id: "camas", nome: "Camas", custo: "1 Sucata", beneficio: "Melhora a condição de descanso de precário para normal." },
    { id: "arvore", nome: "Casa na árvore", custo: "2 Sucatas", beneficio: "Observatório: jogadores podem fazer 1 pergunta sobre o estado do Hexatombe por dia." },
    { id: "defesas", nome: "Defesas externas", custo: "1 Sucata", beneficio: "Personagens na base recebem +2 em Iniciativa, Luta, Pontaria e na Defesa." },
    { id: "academia", nome: "Academia", custo: "1 Sucata", beneficio: "Bônus de exercitar-se muda para +2d6." },
    { id: "enfermaria", nome: "Enfermaria improvisada", custo: "Materiais de enfermaria", beneficio: "A ação dormir sempre é beneficiada por cuidados prolongados (OPRPG, p. 46)." },
    { id: "biblioteca", nome: "Biblioteca do Pomba", custo: "Documentos dos Pássaros", beneficio: "Pomba revela novas informações todos os dias. Alternativamente, muda o bônus de ler para +2d6." },
    { id: "musica", nome: "Sala de música", custo: "Produtos da Psikolera", beneficio: "Dançar no interlúdio: +2 em testes de Agi e Pre, mas -2 em For e Vig até o fim do dia." },
    { id: "adega", nome: "Adega de vinho", custo: "Vinhos dos Vampiros", beneficio: "Beber vinho de Sangue: +2 em testes de For e Vig, mas -2 em Int e Pre até o fim do dia." },
    { id: "garagem", nome: "Garagem", custo: "Carro dos Couraças", beneficio: "Permite guardar o carro dos Couraças na base." }
  ],

  tabelas: {
    jornadaRuim: [
      { roll: "1", nome: "Encontro inesperado", efeito: "Interrompa a jornada e role imediatamente um encontro de exploração diurno ou noturno, dependendo do horário." },
      { roll: "2", nome: "Barranco", efeito: "Um personagem aleatório cai do barranco: 2d6 dano de impacto e fatigado até o fim da próxima cena (Fortitude DT 20 reduz à metade e evita condição)." },
      { roll: "3", nome: "Animal peçonhento", efeito: "Um personagem aleatório perde 1 PV e fica envenenado (enjoado) até dormir (Fortitude DT 20 evita condição)." },
      { roll: "4", nome: "Solo instável", efeito: "Todos afundam no solo e ficam agarrados. Afundam mais por rodada; ao final da 3ª rodada ficam asfixiados e paralisados. Escapar: Atletismo ou Acrobacia (DT 20)." },
      { roll: "5", nome: "Espinheiro", efeito: "Dois personagens aleatórios se ferem: 2d4 dano de perfuração (Reflexos DT 20 reduz à metade)." },
      { roll: "6", nome: "\"Pacote\" aéreo", efeito: "Um personagem aleatório é atingido por uma ave: fica alquebrado e sofre -2 em testes baseados em Carisma/Presença até se limpar." }
    ],
    encontrosNoturnosBase: [
      { min: 1, max: 2, nome: "Acerto de contas", efeito: "Conforme a noite cai, o membro de uma equipe rival chega cobrando uma luta um contra um." },
      { min: 3, max: 4, nome: "Sobrevivente", efeito: "Um grito se aproxima da base. Um sobrevivente muito ferido chega sozinho clamando por ajuda... ou será uma armadilha?" },
      { min: 5, max: 6, nome: "Caçadores", efeito: "Três membros de uma equipe rival chegam para atacar o sacrifício dos personagens. Vão embora assim que um sacrifício for realizado." }
    ],
    encontrosDiurnosBase: [
      { min: 1, max: 2, nome: "Uma ajuda extra", efeito: "Um participante forte de outra equipe sugere uma parceria pontual. Se aceitarem, aparecerá depois para fornecer ajuda." },
      { min: 3, max: 4, nome: "Bisbilhoteiro", efeito: "Barulhos ao redor da base. Percepção oposto a Furtividade para flagrar um membro rival observando escondido." },
      { min: 5, max: 6, nome: "Visita mal intencionada", efeito: "Uma dupla rival faz perguntas e observa os arredores. Ao sair, deixam um presente adulterado na porta (comida envenenada, armadilha etc.)." },
      { min: 7, max: 8, nome: "Invasão acanhada", efeito: "Um animal local invade a base. Se matarem, recebem 3 comidas. Se pouparem, abriga-se na base até se tornar uma criatura sanguinária ao fim do 5º dia." }
    ],
    encontrosDiurnosExploracao: [
      { min: 1, max: 2, nome: "Fogo cruzado", efeito: "Os personagens chegam no meio de um combate entre duas outras equipes. Podem ajudar uma delas ou evitar se envolver." },
      { min: 3, max: 4, nome: "Negociação", efeito: "Dupla rival vasculhando o local. Podem negociar e dividir recursos (atitude depende da relação entre as equipes)." },
      { min: 5, max: 6, nome: "Encontro às escondidas", efeito: "Os personagens flagravam dois participantes de equipes distintas em um encontro secreto." },
      { min: 7, max: 8, nome: "Pedágio", efeito: "Um participante forte rival exige toda a comida e água que o grupo carrega para deixá-los passar com vida." },
      { min: 9, max: 10, nome: "Armadilha", efeito: "Armadilha debilitante impede fuga (arame farpado, fosso etc.). Em seguida, 3 membros de equipe rival surgem para questionar e ameaçar." }
    ],
    encontrosNoturnosExploracao: [
      { min: 1, max: 2, nome: "Armadilha", efeito: "Armadilha debilitante impede fuga. Logo após, 3 membros de uma equipe rival aparecem para questionar e ameaçar." },
      { min: 3, max: 4, nome: "Predador noturno", efeito: "Um animal perigoso ataca o grupo. Percepção oposto a Furtividade do animal; quem falhar fica surpreendido na 1ª rodada." },
      { min: 5, max: 6, nome: "Criatura noturna", efeito: "Uma criatura paranormal (ex: Arara-devorada, Felino-devorado, Zumbi de Sangue, Quibungo) ataca. Percepção vs Furtividade; falha = surpreendido." },
      { min: 7, max: 8, nome: "Confronto antecipado", efeito: "Equipe adversária indo caçar um sacrifício tromba com o grupo. Sem sacrifício presente pode haver diálogo; caso contrário, combate até um sacrifício morrer." }
    ],
    recursos: [
      { n: 1, dt15: "Comida", dt20: "Bandagem", dt25: "Bússola" },
      { n: 2, dt15: "Sucata", dt20: "Incenso", dt25: "Caixa de Ferramentas" },
      { n: 3, dt15: "Água", dt20: "Pedra de Amolar", dt25: "Kit de Escalada" },
      { n: 4, dt15: "Bandagem", dt20: "Comida", dt25: "Catalisador Ampliador" },
      { n: 5, dt15: "Incenso", dt20: "Sucata", dt25: "Catalisador Perturbador" },
      { n: 6, dt15: "Dose de Álcool", dt20: "Água", dt25: "Catalisador Potencializador" },
      { n: 7, dt15: "Balas Curtas", dt20: "Bússola", dt25: "Comida" },
      { n: 8, dt15: "Balas Longas", dt20: "Caixa de Ferramentas", dt25: "Sucata" },
      { n: 9, dt15: "Cartuchos", dt20: "Dose de Álcool", dt25: "Água" },
      { n: 10, dt15: "Catalisador Ampliador", dt20: "Balas Curtas", dt25: "Pedra de Amolar" },
      { n: 11, dt15: "Catalisador Perturbador", dt20: "Balas Longas", dt25: "Munição Explosiva" },
      { n: 12, dt15: "Catalisador Potencializador", dt20: "Cartuchos", dt25: "Dinamite" }
    ],
    danoMassivoVeiculos: [
      { n: 1, nome: "Perda Total", efeito: "O carro apaga. Piloto gasta ação padrão + Pilotagem (DT 20) para religar; falha = não funciona mais." },
      { n: 2, nome: "Freio Defeituoso", efeito: "Ao frear, Pilotagem (DT 20). Falha: continua andando metade do deslocamento antes de parar." },
      { n: 3, nome: "Pneu Furado", efeito: "-1d20 em Pilotagem e -3m deslocamento por pneu furado." },
      { n: 4, nome: "Suspensão Danificada", efeito: "Rodar em terreno difícil faz o veículo perder 2d6 PV por rodada." },
      { n: 5, nome: "Motor Superaquecido", efeito: "Ao percorrer ao menos metade do deslocamento numa rodada, role 1d6; ímpar = Perda Total." },
      { n: 6, nome: "Faróis Quebrados", efeito: "Pilotar na escuridão com faróis quebrados equivale a dirigir cego." },
      { n: 7, nome: "Tanque Furado", efeito: "Sempre que rolar dados de gasto de combustível, 1 deles já é considerado 1 automático." },
      { n: 8, nome: "Portas Danificadas", efeito: "Ao fazer manobras evasivas, ocupantes fazem Reflexos (DT 20) ou caem para fora (2d6 impacto e caído)." }
    ],
    vdPadrao: [
      { vd: 10, patente: "Recruta", atk: [1, 5], dano: "6", pv: 15, def: 14, fort: [1, 5], ref: [1, 0], von: [1, 0], dt: 13, pp: "1d6" },
      { vd: 20, patente: "Recruta", atk: [2, 5], dano: "12", pv: 35, def: 16, fort: [2, 5], ref: [1, 0], von: [1, 0], dt: 14, pp: "2d6" },
      { vd: 30, patente: "Recruta", atk: [2, 10], dano: "17", pv: 70, def: 19, fort: [2, 5], ref: [1, 5], von: [1, 0], dt: 15, pp: "2d8" },
      { vd: 60, patente: "Operador", atk: [3, 10], dano: "26", pv: 105, def: 21, fort: [3, 10], ref: [2, 5], von: [2, 0], dt: 19, pp: "3d6" },
      { vd: 80, patente: "Operador", atk: [3, 10], dano: "32", pv: 140, def: 23, fort: [3, 10], ref: [2, 5], von: [2, 0], dt: 20, pp: "3d8" },
      { vd: 100, patente: "Operador", atk: [3, 15], dano: "38", pv: 200, def: 25, fort: [3, 10], ref: [2, 5], von: [2, 0], dt: 21, pp: "4d6" },
      { vd: 120, patente: "Agente Especial", atk: [3, 15], dano: "62", pv: 240, def: 28, fort: [4, 10], ref: [3, 10], von: [2, 5], dt: 23, pp: "4d6" },
      { vd: 140, patente: "Agente Especial", atk: [4, 15], dano: "69", pv: 280, def: 31, fort: [4, 10], ref: [3, 10], von: [2, 5], dt: 24, pp: "4d8" },
      { vd: 160, patente: "Agente Especial", atk: [4, 20], dano: "77", pv: 320, def: 34, fort: [4, 10], ref: [3, 10], von: [2, 5], dt: 25, pp: "4d8" },
      { vd: 180, patente: "Oficial de Operações", atk: [4, 20], dano: "104", pv: 360, def: 36, fort: [4, 15], ref: [3, 15], von: [2, 10], dt: 28, pp: "6d6" },
      { vd: 200, patente: "Oficial de Operações", atk: [4, 25], dano: "113", pv: 400, def: 38, fort: [4, 15], ref: [3, 15], von: [2, 10], dt: 29, pp: "6d6" },
      { vd: 240, patente: "Oficial de Operações", atk: [5, 30], dano: "131", pv: 600, def: 42, fort: [4, 20], ref: [4, 15], von: [3, 10], dt: 31, pp: "6d8" },
      { vd: 300, patente: "Oficial de Operações", atk: [5, 35], dano: "159", pv: 750, def: 48, fort: [5, 25], ref: [4, 20], von: [3, 15], dt: 39, pp: "7d8" },
      { vd: 360, patente: "Agente de Elite", atk: [5, 40], dano: "212", pv: 1080, def: 56, fort: [5, 30], ref: [5, 25], von: [4, 20], dt: 42, pp: "8d8" },
      { vd: 400, patente: "Agente de Elite", atk: [5, 45], dano: "233", pv: 1200, def: 60, fort: [5, 35], ref: [5, 30], von: [4, 25], dt: 44, pp: "10d8" }
    ]
  },

  itensReferencia: [
    { nome: "Bandagem", cat: "I", esp: "0,5", desc: "Ação padrão: cura 2d4+2 PV e remove sangrando em você ou adjacente. Com Dose de Álcool: cura 2d8+2 PV." },
    { nome: "Bússola", cat: "I", esp: "1", desc: "Utensílio: +2 em Sobrevivência para se guiar e não se perder." },
    { nome: "Caixa de Ferramentas", cat: "I", esp: "2", desc: "Utensílio: +2 em Profissão quando auxiliado por ferramentas." },
    { nome: "Dose de Álcool", cat: "I", esp: "0,5", desc: "Ação padrão: +2 contra infecções/doenças de contato, ou potencializa Bandagem para 2d8+2 PV." },
    { nome: "Incenso", cat: "I", esp: "0,5", desc: "Ação de interlúdio: todos na cena recuperam 1d4 PE (1x por dia)." },
    { nome: "Kit de Escalada", cat: "I", esp: "2", desc: "Utensílio: +2 em Atletismo para escalar." },
    { nome: "Pedra de Amolar", cat: "I", esp: "0,5", desc: "Ação de interlúdio: arma corpo a corpo de corte/perfuração causa +1d4 dano na próxima cena." },
    { nome: "Paçoca", cat: "0", esp: "0,5", desc: "Conta como prato rápido; em ocasiões especiais (1x/dia), recupera 1d8+1 PV, PE e SAN." },
    { nome: "Bloody Mary Batizada", cat: "II", esp: "1", desc: "Remove 1 condição mental e/ou de medo, mas sofre 2d4 dano mental." },
    { nome: "Machado do Mutilador", cat: "IV", esp: "1", desc: "Arma tática 1 mão (Sangue): 1d8 corte + 1d8 Sangue (multiplica no crítico), 20/x3. Gaste 1 PE ao atingir para causar sangramento cumulativo (1d6 PV cada)." },
    { nome: "Manoplas do Colosso", cat: "IV", esp: "2", desc: "Par de manoplas (Energia): 1d6 impacto + 1d10 Energia, 20/x2. Regras de ataque desarmado se aplicam." },
    { nome: "Punhal X", cat: "IV", esp: "1", desc: "Arma simples ágil/arremesso curto (Conhecimento): 1d4 perfuração + 1d6 Conhecimento, 19/x2. Gaste 2 PE para deixar alvo desprevenido e cego por 1 rodada (1x/cena)." },
    { nome: "Sniper Fantasma", cat: "IV", esp: "2", desc: "Fuzil de precisão longo (Morte): 2d10 balístico + 2d4 Morte, 19/x3. Veterano em Pontaria mirando: +5 margem de ameaça. Reduzido a 0 PV morre em 2 turnos (não 3)." },
    { nome: "Faca Predadora", cat: "IV", esp: "1", desc: "Arma simples ágil (Sangue): 1d4 perfuração + 2d10 Sangue, 19/x3. Gaste 2 PE ao acertar para recuperar 2d10 PV (excedente vira PV temp)." },
    { nome: "Garra do Harpia", cat: "I", esp: "2", desc: "Arma tática ágil 2 mãos (única): 2d8 corte, 19/x2. Gaste 2 PE ao causar dano para manobra de agarrar livre. Compatível com Combater com Duas Armas." },
    { nome: "Crânio Dominador", cat: "III", esp: "1", desc: "Padrão + 2 PE: paralisa até 2 alvos em alcance curto (Reflexos DT Pre evita). Correntes: Def 10, RD 10, 20 PV. Recarga 24h." },
    { nome: "Gaiola do Corvo", cat: "IV", esp: "2", desc: "Padrão: Lodo em raio de 18m (terreno difícil). Início da rodada: 3d10 Morte (Fort DT Vig metade). Morrendo no Lodo é consumido em cinzas." },
    { nome: "Camiseta Psikolera", cat: "II", esp: "1", desc: "Vestimenta (Sangue): enquanto estiver machucado, rolagens de dano causam +2d8 Sangue." },
    { nome: "Dupla Obsessiva", cat: "III", esp: "2", desc: "Maça (2d4 perf + 1d6 Sangue, 20/x3) e Florete (1d6 perf + 2d4 Sangue, 18/x2). Empunhando ambas: 2 ataques; Reação 2 PE redireciona ataque de aliado para você." },
    { nome: "Armaduras de Guevara (Couraças)", cat: "III", esp: "0", desc: "Proteção pesada (Sangue): Defesa +10 (+1/semana até +20), RD Bal/Imp/Perf 5 e Sangue 10, Vuln. Morte. Tocar exige Vontade (DT 6d6) para não equipar." }
  ],

  equipes: [
    {
      id: "mascarados",
      nome: "Os Mascarados",
      subtitulo: "Agentes da Ordo Realitas nos corpos dos assassinos",
      cor: "#9F2F2D",
      bgPastel: "#FDEBEC",
      sacrificioId: "juan",
      estigmaId: "desejo",
      baseId: "base_mascarados",
      status: "ativa",
      recursos: { agua: 6, comida: 6, sucata: 2, especiais: ["Máscaras / Itens Amaldiçoados"] },
      melhorias: ["limpeza"],
      notas: "Cinco agentes infiltrados (Jasper, Tuco, Maria, Lena, Remi) habitam os corpos dos assassinos (Aguiar, Dalmo, Jae-Yoon, Kemi, Labirinto). Podem despertar a Intenção Assassina ou usar a ficha de Agente."
    },
    {
      id: "psikolera",
      nome: "PSIKOLERA",
      subtitulo: "Banda de nu-metal e cultistas mascarados",
      cor: "#956400",
      bgPastel: "#FBF3DB",
      sacrificioId: "caito",
      estigmaId: "rancor",
      baseId: "base_psikolera",
      status: "ativa",
      recursos: { agua: 5, comida: 5, sucata: 2, especiais: ["Produtos da Psikolera", "Instrumentos Musicais"] },
      melhorias: ["limpeza", "musica"],
      notas: "Ao vestir máscaras (Hora do Show), ativam Música do Diabo em ordem: 1. Franco, 2. Cindy, 3. Alê, 4. Eloy, 5. Caio (+1d4 até +1d12 de dano)."
    },
    {
      id: "couracas",
      nome: "Os Couraças",
      subtitulo: "Legião blindada sob a tirania de Escarlata",
      cor: "#7A3B2E",
      bgPastel: "#F6ECEA",
      sacrificioId: "miasma",
      estigmaId: "obsessao",
      baseId: "base_couracas",
      status: "ativa",
      recursos: { agua: 4, comida: 4, sucata: 6, especiais: ["Carro dos Couraças", "Armaduras de Guevara"] },
      melhorias: ["limpeza", "defesas", "garagem"],
      notas: "Baseados no Ferro-Velho. Todos possuem RD Balístico/Impacto/Perfuração 5, Sangue 10 e Vulnerabilidade a Morte."
    },
    {
      id: "passaros",
      nome: "Os Pássaros",
      subtitulo: "Grupo unido por confiança silenciosa e conhecimento",
      cor: "#1F6C9F",
      bgPastel: "#E1F3FE",
      sacrificioId: "suellen",
      estigmaId: "prazer",
      baseId: "base_passaros",
      status: "ativa",
      recursos: { agua: 6, comida: 6, sucata: 2, especiais: ["Documentos dos Pássaros", "Mapas do Pomba"] },
      melhorias: ["limpeza", "biblioteca"],
      notas: "Funcionam como uma família: Coruja cozinha, Papagaio prepara chás, Pomba desenha mapas da arena."
    },
    {
      id: "vampiros",
      nome: "Os Vampiros",
      subtitulo: "Equipe misteriosa ligada aos Vinhos de Sangue",
      cor: "#5E2B4D",
      bgPastel: "#F3EBF0",
      sacrificioId: null,
      estigmaId: "orgulho",
      baseId: "base_vampiros",
      status: "ativa",
      recursos: { agua: 3, comida: 3, sucata: 1, especiais: ["Vinhos dos Vampiros"] },
      melhorias: ["limpeza", "adega"],
      notas: "Mencionados em AS #2 (Adega de vinho) e AS #3 (p. 137). Adicione NPCs customizados ou da sua campanha nesta equipe."
    },
    {
      id: "transtornados",
      nome: "Equipe 6 / Transtornados",
      subtitulo: "Rede de informações e sobreviventes rivais (ex: Giovanni Opspor)",
      cor: "#4A4945",
      bgPastel: "#ECEBE8",
      sacrificioId: null,
      estigmaId: "culpa",
      baseId: "povoado",
      status: "ativa",
      recursos: { agua: 3, comida: 3, sucata: 3, especiais: ["Informações (1 rec.) / Segredos (3 rec.)"] },
      melhorias: ["limpeza"],
      notas: "Espaço reservado para a 6ª equipe da sua mesa ou rede de troca de informações de Giovanni Opspor (AS #3 p. 121)."
    }
  ],

  lugares: [
    {
      id: "base_mascarados",
      nome: "Base dos Mascarados",
      tipo: "Base",
      x: 20, y: 52,
      conexoes: ["povoado", "caatinga_norte", "circo"],
      descoberto: true,
      estado: "seguro",
      descricao: "Refúgio inicial dos Mascarados na arena. Pode receber melhorias como Filtro, Geladeira, Camas e Casa na Árvore."
    },
    {
      id: "base_psikolera",
      nome: "Palco / Base PSIKOLERA",
      tipo: "Base",
      x: 78, y: 24,
      conexoes: ["povoado", "circo", "caatinga_norte"],
      descoberto: true,
      estado: "hostil",
      descricao: "Abrigo improvisado com instrumentos amplificados e equipamentos de show dos PSIKOLERA."
    },
    {
      id: "base_couracas",
      nome: "Ferro-Velho dos Couraças",
      tipo: "Base",
      x: 80, y: 74,
      conexoes: ["povoado", "caatinga_sul"],
      descoberto: true,
      estado: "hostil",
      descricao: "Mausoléu industrial cercado de metal retorcido, garagem blindada e oficinas onde Escarlata mantém seu séquito."
    },
    {
      id: "base_passaros",
      nome: "Ninho dos Pássaros",
      tipo: "Base",
      x: 22, y: 22,
      conexoes: ["caatinga_norte", "povoado"],
      descoberto: true,
      estado: "neutro",
      descricao: "Posto elevado e silencioso com mapas detalhados da caatinga, anotações ocultistas e estoques organizados."
    },
    {
      id: "povoado",
      nome: "O Povoado Abandonado & Capela",
      tipo: "Ponto Central",
      x: 50, y: 48,
      conexoes: ["base_mascarados", "base_psikolera", "base_couracas", "base_passaros", "circo", "base_vampiros", "caatinga_sul"],
      descoberto: true,
      estado: "corrompido",
      descricao: "Antigo vilarejo da caatinga corrompido pelo Serafim Vermelho em 1966. Casas simples com grafites de competidores passados e altares de sacrifício."
    },
    {
      id: "circo",
      nome: "Circo dos Irmãos Davo",
      tipo: "Exploração",
      x: 52, y: 18,
      conexoes: ["base_mascarados", "base_psikolera", "povoado"],
      descoberto: true,
      estado: "neutro",
      descricao: "Circo abandonado de 1960 ('Circo Diabólico'). Possui jogos ainda em funcionamento: Acerte os Dardos, Máquina de Soco e painéis de fotos."
    },
    {
      id: "base_vampiros",
      nome: "Adega / Território dos Vampiros",
      tipo: "Base",
      x: 22, y: 80,
      conexoes: ["povoado", "caatinga_sul"],
      descoberto: false,
      estado: "hostil",
      descricao: "Domínio recluso onde descansam os Vampiros e seus estoques de Vinhos de Sangue."
    },
    {
      id: "caatinga_norte",
      nome: "Caatinga Norte & Presas",
      tipo: "Ermo",
      x: 42, y: 8,
      conexoes: ["base_passaros", "base_mascarados", "base_psikolera"],
      descoberto: true,
      estado: "corrompido",
      descricao: "Vegetação seca se transformando em emaranhado carnoso. Próxima ao paredão indestrutível de espinhos que fecha a arena."
    },
    {
      id: "caatinga_sul",
      nome: "Mata Sangrenta Sul",
      tipo: "Ermo",
      x: 54, y: 84,
      conexoes: ["povoado", "base_vampiros", "base_couracas"],
      descoberto: false,
      estado: "corrompido",
      descricao: "Terreno irregular onde rondam jaguatiricas, araras corrompidas e predadores do Hexatombe."
    }
  ],

  npcs: [
    // ==================== OS MASCARADOS ====================
    {
      id: "jonas_aguiar",
      nome: "Jonas Aguiar",
      codinome: "Mutilador Noturno",
      epigrafe: "Aguiar mentia pra si mesmo que era a justiça...",
      epigrafeDestaque: "mas ele matava por esporte.",
      subtitulo: "O Mutilador Noturno (Corpo) / Jasper (Agente)",
      equipeId: "mascarados",
      lugarId: "base_mascarados",
      papel: "Mascarado",
      isSacrificio: false,
      vivo: true,
      vd: 80,
      tipo: "Pessoa · Médio",
      atributos: { agi: 2, for: 3, int: 1, pre: 2, vig: 2 },
      pv: 120, pvMax: 120, pvTemp: 0,
      pe: 20, peMax: 20,
      defesa: 21,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 2, bonus: 5 },
        { nome: "Iniciativa", dice: 2, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 2, bonus: 5 },
        { nome: "Reflexos", dice: 2, bonus: 5 },
        { nome: "Vontade", dice: 2, bonus: 5 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Adestramento", dice: 2, bonus: 5 },
        { nome: "Atletismo", dice: 3, bonus: 10 },
        { nome: "Crime", dice: 2, bonus: 5 },
        { nome: "Enganação", dice: 2, bonus: 5 },
        { nome: "Furtividade", dice: 2, bonus: 5 },
        { nome: "Investigação", dice: 1, bonus: 5 },
        { nome: "Pilotagem", dice: 2, bonus: 5 },
        { nome: "Sobrevivência", dice: 1, bonus: 5 }
      ],
      ataques: [
        { nome: "Machado (x2)", alcance: "Corpo a corpo", dice: 3, bonus: 10, critMin: 20, critMult: 3, dano: "1d8+10", tipo: "corte", extra: "+1d8 Sangue (multiplica no crítico) e sangrando" },
        { nome: "Revólver (x2)", alcance: "Curto", dice: 2, bonus: 10, critMin: 19, critMult: 3, dano: "2d6+10", tipo: "balístico", extra: "" }
      ],
      habilidades: [
        { tipo: "Reação", nome: "Revidar", desc: "1x/rodada, quando um ataque contra Jonas erra, pode fazer um ataque corpo a corpo contra o atacante." },
        { tipo: "Livre", nome: "Golpe Cruel", desc: "1x/rodada ao atacar, recebe +5 no teste de ataque e na rolagem de dano." },
        { tipo: "Padrão", nome: "Predador de Sangue", desc: "Memoriza odor de 1 vítima (precisa de fonte do odor) e ganha +1d20 para rastrear, perceber e atacar." },
        { tipo: "Intenção", nome: "Filho da Dor (Reação)", desc: "Após ser ferido 3 vezes (mín. 5 de dano cada), ativa RD 25, mas perde 5 PV no início de seus turnos." }
      ],
      aliadoInfo: "Bônus: +1d20 em ataques. Investigador e Caçador: 1 PE para +1d8 em Investigação ou Sobrevivência.",
      formaAlternativa: {
        nome: "Mutilador Noturno (Intenção Assassina)",
        vd: 140,
        pvMax: 260,
        defesa: 29,
        sentidos: [
          { nome: "Percepção", dice: 2, bonus: 10 },
          { nome: "Iniciativa", dice: 2, bonus: 10 }
        ],
        resistenciasTestes: [
          { nome: "Fortitude", dice: 2, bonus: 10 },
          { nome: "Reflexos", dice: 2, bonus: 10 },
          { nome: "Vontade", dice: 2, bonus: 10 }
        ],
        pericias: [
          { nome: "Adestramento", dice: 2, bonus: 10 },
          { nome: "Atletismo", dice: 3, bonus: 15 },
          { nome: "Crime", dice: 2, bonus: 10 },
          { nome: "Enganação", dice: 2, bonus: 10 },
          { nome: "Furtividade", dice: 2, bonus: 10 },
          { nome: "Investigação", dice: 1, bonus: 10 },
          { nome: "Pilotagem", dice: 2, bonus: 10 },
          { nome: "Sobrevivência", dice: 1, bonus: 10 }
        ],
        ataques: [
          { nome: "Machado (x2)", alcance: "Corpo a corpo", dice: 3, bonus: 15, critMin: 20, critMult: 3, dano: "1d8+20", tipo: "corte", extra: "+2d8 Sangue (multiplica no crítico) e sangrando" },
          { nome: "Revólver (x2)", alcance: "Curto", dice: 2, bonus: 15, critMin: 19, critMult: 3, dano: "3d6+20", tipo: "balístico", extra: "" }
        ],
        habilidades: [
          { tipo: "Passiva", nome: "Predador Perfeito", desc: "Pode fazer uma ação padrão adicional por rodada. Se não matar alguém até o fim da cena, a intenção assassina adormece até dormir." },
          { tipo: "Reação", nome: "Revidar Violento", desc: "2x/rodada, quando um ataque corpo a corpo erra, faz um contra-ataque corpo a corpo." },
          { tipo: "Livre", nome: "Golpe Mutilador", desc: "1x/rodada ao atacar, +5 no ataque e +10 no dano." },
          { tipo: "Intenção", nome: "Filho da Dor (Reação)", desc: "Após 3 ferimentos (>=5 dano), ativa RD 25, perdendo 5 PV no início de seus turnos." }
        ]
      }
    },
    {
      id: "dalmo_magno",
      nome: "Dalmo Magno",
      codinome: "O Colosso",
      epigrafe: "Na jaula não existe misericórdia...",
      epigrafeDestaque: "só o peso de quem fica de pé.",
      subtitulo: "O Colosso (Corpo) / Tuco (Agente)",
      equipeId: "mascarados",
      lugarId: "base_mascarados",
      papel: "Mascarado",
      isSacrificio: false,
      vivo: true,
      vd: 80,
      tipo: "Pessoa · Médio",
      atributos: { agi: 1, for: 4, int: 1, pre: 1, vig: 3 },
      pv: 140, pvMax: 140, pvTemp: 0,
      pe: 20, peMax: 20,
      defesa: 23,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 1, bonus: 5 },
        { nome: "Iniciativa", dice: 1, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 3, bonus: 10 },
        { nome: "Reflexos", dice: 1, bonus: 5 },
        { nome: "Vontade", dice: 1, bonus: 5 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Atletismo", dice: 4, bonus: 10 },
        { nome: "Intimidação", dice: 1, bonus: 10 },
        { nome: "Pilotagem", dice: 1, bonus: 10 }
      ],
      ataques: [
        { nome: "Pancada (x2)", alcance: "Corpo a corpo", dice: 4, bonus: 10, critMin: 20, critMult: 2, dano: "2d6+10", tipo: "impacto", extra: "+1d10 Energia" }
      ],
      habilidades: [
        { tipo: "Passiva", nome: "Lutador de Arena", desc: "+5 em testes de manobras de combate (incluindo resistir)." },
        { tipo: "Reação", nome: "Corpo Fechado", desc: "1x/rodada ao sofrer dano, levanta a guarda e recebe RD 10 contra o dano sofrido." },
        { tipo: "Reação", nome: "Pressão Atmosférica", desc: "1x/rodada ao acertar alvo agarrado: +1d10 Energia e atordoado por 1 rodada (Fort DT 20 evita; 1x/cena por ser)." },
        { tipo: "Livre", nome: "Golpes de Arena", desc: "1x/rodada ao acertar corpo a corpo, faz 1 pancada adicional ou manobra contra o mesmo alvo." }
      ],
      aliadoInfo: "Bônus: +1d10 Energia ao causar dano. Motorista Veterano: 2 PE para treinamento/+1d20 em Pilotagem na cena.",
      formaAlternativa: {
        nome: "Colosso (Intenção Assassina)",
        vd: 140,
        pvMax: 280,
        defesa: 31,
        sentidos: [
          { nome: "Percepção", dice: 1, bonus: 10 },
          { nome: "Iniciativa", dice: 1, bonus: 10 }
        ],
        resistenciasTestes: [
          { nome: "Fortitude", dice: 3, bonus: 15 },
          { nome: "Reflexos", dice: 1, bonus: 10 },
          { nome: "Vontade", dice: 1, bonus: 10 }
        ],
        pericias: [
          { nome: "Atletismo", dice: 4, bonus: 15 },
          { nome: "Intimidação", dice: 1, bonus: 15 },
          { nome: "Pilotagem", dice: 1, bonus: 15 }
        ],
        ataques: [
          { nome: "Pancada (x2)", alcance: "Corpo a corpo", dice: 4, bonus: 15, critMin: 20, critMult: 2, dano: "4d6+20", tipo: "impacto", extra: "" }
        ],
        habilidades: [
          { tipo: "Passiva", nome: "Campeão de Arena", desc: "+10 em testes de manobras de combate. Se não matar alguém até o fim da cena, adormece até dormir." },
          { tipo: "Reação", nome: "Campo de Pressão", desc: "1x/rodada ao sofrer dano, recebe RD 15 contra o dano sofrido." },
          { tipo: "Reação", nome: "Implosão Atmosférica", desc: "Ao acertar alvo agarrado: +1d10 Energia, atordoado 1 rodada (Fort DT 24 evita), caído e sangrando." },
          { tipo: "Livre", nome: "Golpes de Jaula", desc: "1x/rodada ao acertar corpo a corpo, faz pancada adicional ou manobra (+1d10 impacto se acertar)." }
        ]
      }
    },
    {
      id: "jae_yoon",
      nome: "Park Jae-Yoon",
      codinome: "X",
      epigrafe: "Quando você nota o risco na parede...",
      epigrafeDestaque: "a lâmina já escolheu seu nome.",
      subtitulo: "X (Corpo) / Maria (Agente)",
      equipeId: "mascarados",
      lugarId: "base_mascarados",
      papel: "Mascarado",
      isSacrificio: false,
      vivo: true,
      vd: 80,
      tipo: "Pessoa · Médio",
      atributos: { agi: 3, for: 2, int: 3, pre: 1, vig: 1 },
      pv: 100, pvMax: 100, pvTemp: 0,
      pe: 20, peMax: 20,
      defesa: 22,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 1, bonus: 5 },
        { nome: "Iniciativa", dice: 3, bonus: 10 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 1, bonus: 5 },
        { nome: "Reflexos", dice: 3, bonus: 10 },
        { nome: "Vontade", dice: 1, bonus: 5 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Acrobacia", dice: 3, bonus: 5 },
        { nome: "Atletismo", dice: 2, bonus: 5 },
        { nome: "Crime", dice: 3, bonus: 10 },
        { nome: "Enganação", dice: 1, bonus: 10 },
        { nome: "Furtividade", dice: 3, bonus: 10 },
        { nome: "Investigação", dice: 3, bonus: 10 },
        { nome: "Tecnologia", dice: 3, bonus: 5 }
      ],
      ataques: [
        { nome: "Punhal (x2)", alcance: "Corpo a corpo", dice: 3, bonus: 10, critMin: 19, critMult: 2, dano: "2d4+10", tipo: "perfuração", extra: "+1d6 Conhecimento" }
      ],
      habilidades: [
        { tipo: "Reação", nome: "Esquiva Tática", desc: "1x/rodada ao sofrer ataque, recebe +10 na Defesa." },
        { tipo: "Reação", nome: "Perito", desc: "1x/rodada em teste de perícia treinada, soma +1d8 no resultado." },
        { tipo: "Livre", nome: "Assassinato Furtivo", desc: "1x/rodada contra alvo desprevenido ou flanqueado: +3d8 pontos de dano." },
        { tipo: "Livre", nome: "Punhal X", desc: "1x/rodada ao atacar, deixa o alvo desprevenido; se causar dano, fica cego 1 rodada (1x/cena por alvo)." },
        { tipo: "Completa", nome: "Zona dos Sussurros", desc: "Marca até 3 cômodos com 'X': +5 em ataque e sem penalidade de Furtividade após atacar." },
        { tipo: "Intenção", nome: "Poder de Intenção (Reação)", desc: "Prova sangue de ser adjacente machucado: +1d8 dano, +2 margem de ameaça até fim da cena; crítico silencia por 1d4 rodadas." }
      ],
      aliadoInfo: "Bônus: Ataque Furtivo (+1d6 extra). Figura Influente: 3 PE para rolar novamente Diplomacia, Enganação ou Intimidação.",
      formaAlternativa: {
        nome: "X (Intenção Assassina)",
        vd: 140,
        pvMax: 200,
        defesa: 30,
        sentidos: [
          { nome: "Percepção", dice: 1, bonus: 10 },
          { nome: "Iniciativa", dice: 3, bonus: 15 }
        ],
        resistenciasTestes: [
          { nome: "Fortitude", dice: 1, bonus: 10 },
          { nome: "Reflexos", dice: 3, bonus: 15 },
          { nome: "Vontade", dice: 1, bonus: 10 }
        ],
        pericias: [
          { nome: "Acrobacia", dice: 3, bonus: 10 },
          { nome: "Atletismo", dice: 2, bonus: 10 },
          { nome: "Crime", dice: 3, bonus: 15 },
          { nome: "Enganação", dice: 1, bonus: 15 },
          { nome: "Furtividade", dice: 3, bonus: 15 },
          { nome: "Investigação", dice: 3, bonus: 15 },
          { nome: "Tecnologia", dice: 3, bonus: 10 }
        ],
        ataques: [
          { nome: "Punhal (x2)", alcance: "Corpo a corpo", dice: 3, bonus: 15, critMin: 19, critMult: 2, dano: "4d4+20", tipo: "perfuração", extra: "+2d6 Conhecimento" }
        ],
        habilidades: [
          { tipo: "Reação", nome: "Analítico", desc: "1x/rodada em teste treinado, soma +1d12." },
          { tipo: "Reação", nome: "Esquiva Sombria", desc: "2x/rodada ao sofrer ataque, +10 na Defesa." },
          { tipo: "Livre", nome: "Assassinato Cruel", desc: "1x/rodada contra desprevenido/flanqueado: +6d8 de dano." },
          { tipo: "Livre", nome: "Punhal X", desc: "Deixa desprevenido; dano cega por 2 rodadas." },
          { tipo: "Completa", nome: "Zona das Sombras", desc: "+5 ataque e Furtividade sem penalidade; em Assassinato Cruel, rola de novo resultados 7 ou 8 somando ao dano final." }
        ]
      }
    },
    {
      id: "kemi",
      nome: "Kemi",
      codinome: "Fantasma",
      epigrafe: "Ninguém escuta o disparo que decide o fim...",
      epigrafeDestaque: "só o silêncio depois da mira.",
      subtitulo: "Fantasma (Corpo) / Lena Viegas (Agente)",
      equipeId: "mascarados",
      lugarId: "base_mascarados",
      papel: "Mascarado",
      isSacrificio: false,
      vivo: true,
      vd: 80,
      tipo: "Pessoa · Médio",
      atributos: { agi: 3, for: 1, int: 3, pre: 2, vig: 1 },
      pv: 90, pvMax: 90, pvTemp: 0,
      pe: 20, peMax: 20,
      defesa: 23,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 2, bonus: 5 },
        { nome: "Iniciativa", dice: 3, bonus: 10 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 1, bonus: 5 },
        { nome: "Reflexos", dice: 3, bonus: 10 },
        { nome: "Vontade", dice: 2, bonus: 5 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Acrobacia", dice: 3, bonus: 10 },
        { nome: "Atletismo", dice: 1, bonus: 5 },
        { nome: "Crime", dice: 3, bonus: 10 },
        { nome: "Furtividade", dice: 3, bonus: 10 },
        { nome: "Investigação", dice: 3, bonus: 10 },
        { nome: "Medicina", dice: 3, bonus: 5 },
        { nome: "Ocultismo", dice: 3, bonus: 5 },
        { nome: "Sobrevivência", dice: 2, bonus: 5 }
      ],
      ataques: [
        { nome: "Fuzil de Precisão", alcance: "Longo", dice: 3, bonus: 10, critMin: 17, critMult: 3, dano: "2d10+20", tipo: "balístico", extra: "+2d4 Morte (Sniper da Morte: morre em 2 turnos)" },
        { nome: "Facada (x2)", alcance: "Corpo a corpo", dice: 3, bonus: 10, critMin: 19, critMult: 2, dano: "2d4+10", tipo: "perfuração", extra: "" }
      ],
      habilidades: [
        { tipo: "Passiva", nome: "Sniper da Morte", desc: "Alvo reduzido a 0 PV pela sniper morre ao iniciar 2 turnos morrendo (em vez de 3)." },
        { tipo: "Reação", nome: "Esquiva Tática", desc: "1x/rodada, +10 na Defesa contra um ataque." },
        { tipo: "Reação", nome: "Perito", desc: "1x/rodada em perícia treinada, soma +1d8." },
        { tipo: "Livre", nome: "Disparo da Morte", desc: "1x/rodada com arma de fogo, +2 na margem de ameaça." },
        { tipo: "Intenção", nome: "Vingança do Protetor (Reação)", desc: "Ao ouvir grito de morte de aliado protegido (ou ficar morrendo), faz um ataque contra o responsável." }
      ],
      aliadoInfo: "Bônus: +3d4 Morte no dano (ignora 10 RD). 2 PE após ataque à distância para ação de movimento adicional.",
      formaAlternativa: {
        nome: "Fantasma (Intenção Assassina)",
        vd: 140,
        pvMax: 180,
        defesa: 30,
        sentidos: [
          { nome: "Percepção", dice: 2, bonus: 10 },
          { nome: "Iniciativa", dice: 3, bonus: 15 }
        ],
        resistenciasTestes: [
          { nome: "Fortitude", dice: 1, bonus: 10 },
          { nome: "Reflexos", dice: 3, bonus: 15 },
          { nome: "Vontade", dice: 2, bonus: 10 }
        ],
        pericias: [
          { nome: "Acrobacia", dice: 3, bonus: 15 },
          { nome: "Atletismo", dice: 1, bonus: 10 },
          { nome: "Crime", dice: 3, bonus: 15 },
          { nome: "Furtividade", dice: 3, bonus: 15 },
          { nome: "Investigação", dice: 3, bonus: 15 },
          { nome: "Medicina", dice: 3, bonus: 10 },
          { nome: "Ocultismo", dice: 3, bonus: 10 },
          { nome: "Sobrevivência", dice: 2, bonus: 10 }
        ],
        ataques: [
          { nome: "Fuzil de Precisão", alcance: "Longo", dice: 3, bonus: 15, critMin: 17, critMult: 3, dano: "4d10+40", tipo: "balístico", extra: "+4d4 Morte" },
          { nome: "Facada (x2)", alcance: "Corpo a corpo", dice: 3, bonus: 15, critMin: 19, critMult: 2, dano: "4d4+20", tipo: "perfuração", extra: "" }
        ],
        habilidades: [
          { tipo: "Reação", nome: "Esquiva Fantasma", desc: "2x/rodada, +10 na Defesa." },
          { tipo: "Reação", nome: "Analítica", desc: "1x/rodada em perícia treinada, soma +1d12." },
          { tipo: "Livre", nome: "Disparo Espiral", desc: "1x/rodada com arma de fogo: +2 margem de ameaça, ignora cobertura e 10 de RD." },
          { tipo: "Intenção", nome: "Vingança do Protetor (Reação)", desc: "Ataca quem deixou aliado morrendo ou quem a deixou morrendo." }
        ]
      }
    },
    {
      id: "labirinto",
      nome: "Labirinto",
      codinome: "Labirinto",
      epigrafe: "Todos os corredores parecem saída...",
      epigrafeDestaque: "até conduzirem de volta ao sangue.",
      subtitulo: "Ocultista da Antena do Medo / Remi (Agente)",
      equipeId: "mascarados",
      lugarId: "base_mascarados",
      papel: "Mascarado",
      isSacrificio: false,
      vivo: true,
      vd: 80,
      tipo: "Pessoa · Médio",
      atributos: { agi: 1, for: 1, int: 3, pre: 3, vig: 2 },
      pv: 120, pvMax: 120, pvTemp: 0,
      pe: 24, peMax: 24,
      defesa: 20,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 3, bonus: 5 },
        { nome: "Iniciativa", dice: 1, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 2, bonus: 5 },
        { nome: "Reflexos", dice: 1, bonus: 5 },
        { nome: "Vontade", dice: 3, bonus: 10 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Ciências", dice: 3, bonus: 10 },
        { nome: "Intuição", dice: 3, bonus: 5 },
        { nome: "Investigação", dice: 3, bonus: 10 },
        { nome: "Medicina", dice: 3, bonus: 10 },
        { nome: "Ocultismo", dice: 3, bonus: 15 },
        { nome: "Sobrevivência", dice: 3, bonus: 5 },
        { nome: "Tecnologia", dice: 3, bonus: 10 }
      ],
      ataques: [
        { nome: "Pancada com Antena (x2)", alcance: "Corpo a corpo", dice: 1, bonus: 5, critMin: 20, critMult: 2, dano: "1d8+10", tipo: "impacto", extra: "" },
        { nome: "Rajada Caótica (Energia 2)", alcance: "Médio", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "8d8", tipo: "Energia", extra: "Reflexos DT 20 reduz à metade" }
      ],
      habilidades: [
        { tipo: "Passiva", nome: "Antena do Medo", desc: "Armazena 1 ritual na antena e o libera com ação padrão sem custo adicional." },
        { tipo: "Padrão", nome: "Ritual: Capturar Momento (Morte 2)", desc: "Marca até 3 locais com símbolos invisíveis que captam imagem e som em alcance médio." },
        { tipo: "Padrão", nome: "Ritual: Labirinto Mental (Conhecimento 2)", desc: "Alcance médio: alvo se move em direção aleatória por 1d4 rodadas (Vontade DT 20 no início do turno liberta)." },
        { tipo: "Padrão", nome: "Ritual: Mapa Sanguíneo (Sangue 2)", desc: "Sinaliza em tempo real todos os seres em raio de 1 km (Vontade DT 20 evita)." },
        { tipo: "Intenção", nome: "Novo Caminho (Reação/Padrão)", desc: "Após testemunhar a morte de alguém em alcance curto, absorve intenções e cura metade dos PV máximos do cadáver em um ser em alcance curto." }
      ],
      aliadoInfo: "Sem versão aliado oficial; use os rituais de suporte ou Remi como aliado (+1d20 em Artes e Ocultismo).",
      formaAlternativa: {
        nome: "Labirinto (Intenção Assassina)",
        vd: 140,
        pvMax: 240,
        defesa: 28,
        sentidos: [
          { nome: "Percepção", dice: 3, bonus: 10 },
          { nome: "Iniciativa", dice: 1, bonus: 10 }
        ],
        resistenciasTestes: [
          { nome: "Fortitude", dice: 2, bonus: 10 },
          { nome: "Reflexos", dice: 1, bonus: 10 },
          { nome: "Vontade", dice: 3, bonus: 15 }
        ],
        pericias: [
          { nome: "Ciências", dice: 3, bonus: 15 },
          { nome: "Intuição", dice: 3, bonus: 10 },
          { nome: "Investigação", dice: 3, bonus: 15 },
          { nome: "Medicina", dice: 3, bonus: 15 },
          { nome: "Ocultismo", dice: 3, bonus: 20 },
          { nome: "Sobrevivência", dice: 3, bonus: 10 },
          { nome: "Tecnologia", dice: 3, bonus: 15 }
        ],
        ataques: [
          { nome: "Pancada com Antena (x2)", alcance: "Corpo a corpo", dice: 1, bonus: 10, critMin: 20, critMult: 2, dano: "2d8+20", tipo: "impacto", extra: "" },
          { nome: "Tempestade Caótica (Energia)", alcance: "Médio", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "8d10", tipo: "Energia", extra: "Reflexos DT 25 metade; pode disparar novo raio por rodada até fim da cena" },
          { nome: "Consumir Momento (Explosão Morte)", alcance: "Médio", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "8d8", tipo: "Morte", extra: "Fortitude DT 25 reduz à metade" }
        ],
        habilidades: [
          { tipo: "Padrão", nome: "Labirinto Abissal", desc: "Prende mente em alcance médio até o fim da cena (Vontade DT 25 por turno liberta)." },
          { tipo: "Padrão", nome: "Revelação Sanguínea", desc: "Mapa em raio de 1 km revela localização e saúde (ileso/ferido/machucado/morrendo) — Vontade DT 25." },
          { tipo: "Intenção", nome: "Absorver Intenção (Reação)", desc: "Testemunhar morte: cura metade dos PV máx do cadáver em alcance curto." }
        ]
      }
    },
    {
      id: "juan",
      nome: "Juan",
      codinome: "O Cordeiro do Desejo",
      epigrafe: "Marcado pela Coroa de Espinhos...",
      epigrafeDestaque: "preso entre sobreviver e ceder.",
      subtitulo: "O Sacrifício dos Mascarados (Estigma: Desejo)",
      equipeId: "mascarados",
      lugarId: "base_mascarados",
      papel: "Sacrifício",
      isSacrificio: true,
      estigmaId: "desejo",
      vivo: true,
      vd: 80,
      tipo: "Pessoa · Média",
      atributos: { agi: 2, for: 1, int: 2, pre: 3, vig: 2 },
      pv: 100, pvMax: 100, pvTemp: 0,
      pe: 24, peMax: 24,
      defesa: 20,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 3, bonus: 5 },
        { nome: "Iniciativa", dice: 3, bonus: 10 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 1, bonus: 5 },
        { nome: "Reflexos", dice: 2, bonus: 10 },
        { nome: "Vontade", dice: 3, bonus: 10 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Atletismo", dice: 2, bonus: 5 },
        { nome: "Enganação", dice: 3, bonus: 5 },
        { nome: "Intimidação", dice: 3, bonus: 10 },
        { nome: "Ocultismo", dice: 2, bonus: 10 }
      ],
      ataques: [
        { nome: "Facada (x2)", alcance: "Corpo a corpo", dice: 2, bonus: 10, critMin: 19, critMult: 2, dano: "2d4+10", tipo: "perfuração", extra: "+2d10 Sangue (Faca Predadora cura 2d10 PV)" },
        { nome: "Descarnar Discente (Sangue 2)", alcance: "Toque", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "10d8", tipo: "corte/Sangue", extra: "Hemorragia 4d8 Sangue/turno (Fort DT 20, 2 sucessos estanca)" }
      ],
      habilidades: [
        { tipo: "Reação", nome: "Faca Predadora", desc: "1x/rodada ao acertar ataque, recupera 2d10 PV (excesso vira PV temporário)." },
        { tipo: "Padrão", nome: "Armadura de Sangue Diabólica", desc: "Desperta a forma Juan Diabólico (VD 140)." },
        { tipo: "Padrão", nome: "Perturbação Discente (Conhecimento 2)", desc: "Alcance curto, Vontade DT 20 anula. Ordens: Fuja, Largue, Senta, Venha ou Sofra (3d8 Conhecimento + abalado)." },
        { tipo: "Padrão", nome: "Vínculo de Sangue (Sangue 4)", desc: "Alcance curto (Fort DT 20 evita). Metade do dano sofrido é transferida ao alvo (ou invertido)." },
        { tipo: "Intenção", nome: "Prove-se Digno (Reação)", desc: "Se obedecer a Ele, 1x/cena pode transformar um teste em sucesso automático (20 natural)." }
      ],
      aliadoInfo: "Bônus: +1d20 em Intimidação e Ocultismo. Ligado ao Sangue: conjura Armadura de Sangue e Descarnar (-1 PE se já conhecer).",
      formaAlternativa: {
        nome: "Juan Diabólico",
        vd: 140,
        pvMax: 280,
        defesa: 31,
        sentidos: [
          { nome: "Percepção", dice: 3, bonus: 10 },
          { nome: "Iniciativa", dice: 3, bonus: 15 }
        ],
        resistenciasTestes: [
          { nome: "Fortitude", dice: 1, bonus: 10 },
          { nome: "Reflexos", dice: 2, bonus: 15 },
          { nome: "Vontade", dice: 3, bonus: 15 }
        ],
        pericias: [
          { nome: "Atletismo", dice: 2, bonus: 10 },
          { nome: "Enganação", dice: 3, bonus: 10 },
          { nome: "Intimidação", dice: 3, bonus: 15 },
          { nome: "Ocultismo", dice: 2, bonus: 15 }
        ],
        ataques: [
          { nome: "Facada Diabólica (x2)", alcance: "Corpo a corpo", dice: 2, bonus: 15, critMin: 19, critMult: 2, dano: "4d4+20", tipo: "perfuração", extra: "+4d10 Sangue (cura 4d10 PV)" },
          { nome: "Descarnar Discente Diabólico", alcance: "Curto", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "12d8", tipo: "corte/Sangue", extra: "Hemorragia 5d8 Sangue/turno (Fort DT 25)" }
        ],
        habilidades: [
          { tipo: "Passiva", nome: "Sede Diabólica", desc: "Se não matar uma pessoa até o fim da cena, a forma diabólica adormece até dormir." },
          { tipo: "Padrão", nome: "Perturbação Diabólica", desc: "Alcance médio, Vontade DT 25 anula. Sofra: 5d8 Conhecimento + abalado." },
          { tipo: "Padrão", nome: "Vínculo de Sangue Diabólico", desc: "Alcance médio, Fortitude DT 25 evita." },
          { tipo: "Intenção", nome: "Prove-se Digno (Reação)", desc: "1x/cena após obedecer a Ele, sucesso automático (20 natural)." }
        ]
      }
    },

    // ==================== OS AGENTES (FICHAS DE CONSCIÊNCIA) ====================
    {
      id: "agente_jasper",
      nome: "Jasper Nascimento",
      subtitulo: "Agente no corpo de Jonas Aguiar",
      equipeId: "mascarados",
      lugarId: "base_mascarados",
      papel: "Agente",
      isSacrificio: false,
      vivo: true,
      vd: 80,
      tipo: "Pessoa · Médio",
      atributos: { agi: 3, for: 3, int: 1, pre: 1, vig: 2 },
      pv: 90, pvMax: 90, pvTemp: 0,
      pe: 20, peMax: 20,
      defesa: 23,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 2, bonus: 0 },
        { nome: "Iniciativa", dice: 3, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 2, bonus: 5 },
        { nome: "Reflexos", dice: 3, bonus: 10 },
        { nome: "Vontade", dice: 2, bonus: 0 }
      ],
      resistenciasDano: "Paranormal 5",
      vulnerabilidades: "",
      pericias: [
        { nome: "Atletismo", dice: 3, bonus: 10 },
        { nome: "Religião", dice: 1, bonus: 5 }
      ],
      ataques: [
        { nome: "Foices Acorrentadas Separadas (x2)", alcance: "4,5m", dice: 3, bonus: 10, critMin: 19, critMult: 2, dano: "3d4+10", tipo: "corte", extra: "Manobras +5" },
        { nome: "Foices Acopladas", alcance: "4,5m", dice: 3, bonus: 10, critMin: 20, critMult: 4, dano: "6d4+10", tipo: "corte", extra: "Ceifar (Completa): +4d4 corte em todos adjacentes e sangrando" }
      ],
      habilidades: [
        { tipo: "Passiva", nome: "Conduíte Paranormal", desc: "RD paranormal 5 e +5 em resistências contra rituais e habilidades de criaturas." },
        { tipo: "Passiva", nome: "Correntes Acopladas", desc: "Não pode ser desarmado; alcance 4,5m; +5 em manobras." },
        { tipo: "Livre", nome: "Puxar pra Briga", desc: "Ao acertar, puxa alvo para adjacente. Se afastar causa -1d20 contra outros por 1 rodada." }
      ],
      aliadoInfo: "Bônus: RD paranormal 5. Letalidade do Ceifador: 2 PE para +2 na margem de ameaça."
    },
    {
      id: "agente_tuco",
      nome: "Tuco Belez",
      subtitulo: "Agente no corpo de Dalmo Magno",
      equipeId: "mascarados",
      lugarId: "base_mascarados",
      papel: "Agente",
      isSacrificio: false,
      vivo: true,
      vd: 80,
      tipo: "Pessoa · Médio",
      atributos: { agi: 1, for: 3, int: 1, pre: 2, vig: 3 },
      pv: 90, pvMax: 90, pvTemp: 0,
      pe: 20, peMax: 20,
      defesa: 24,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 2, bonus: 5 },
        { nome: "Iniciativa", dice: 1, bonus: 10 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 3, bonus: 5 },
        { nome: "Reflexos", dice: 1, bonus: 10 },
        { nome: "Vontade", dice: 2, bonus: 5 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Atletismo", dice: 3, bonus: 10 },
        { nome: "Furtividade", dice: 1, bonus: 10 }
      ],
      ataques: [
        { nome: "Porrada / Foices (x2)", alcance: "Corpo a corpo", dice: 3, bonus: 10, critMin: 19, critMult: 2, dano: "2d6+10", tipo: "impacto", extra: "Imobilização Militar: agarrar +12" },
        { nome: "Pistola (x2)", alcance: "Curto", dice: 1, bonus: 10, critMin: 18, critMult: 2, dano: "1d12+10", tipo: "balístico", extra: "" },
        { nome: "Marteladas (Completa)", alcance: "Adjacente", dice: 3, bonus: 10, critMin: 20, critMult: 2, dano: "6d6+20", tipo: "impacto", extra: "Fortitude DT 20 reduz à metade" }
      ],
      habilidades: [
        { tipo: "Passiva", nome: "Aí Sim, Neném", desc: "+1d20 em ataque contra alvos não engajados em combate." },
        { tipo: "Passiva", nome: "Sentido Tático", desc: "Imune a desprevenido; alvo ferido falha automaticamente em Furtividade contra Tuco por 1 rodada." },
        { tipo: "Movimento", nome: "Movimentação Tática", desc: "Move o dobro do deslocamento em direção a cobertura ou inimigo." }
      ],
      aliadoInfo: "Bônus: +1d20 em Luta e +1d6 dano corpo a corpo. Instintos Militares: concede Sentido Tático."
    },
    {
      id: "agente_maria",
      nome: "Maria Helena Rodrigues",
      subtitulo: "Agente no corpo de Park Jae-Yoon",
      equipeId: "mascarados",
      lugarId: "base_mascarados",
      papel: "Agente",
      isSacrificio: false,
      vivo: true,
      vd: 80,
      tipo: "Pessoa · Médio",
      atributos: { agi: 3, for: 1, int: 3, pre: 2, vig: 1 },
      pv: 80, pvMax: 80, pvTemp: 0,
      pe: 22, peMax: 22,
      defesa: 21,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 2, bonus: 5 },
        { nome: "Iniciativa", dice: 3, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 1, bonus: 5 },
        { nome: "Reflexos", dice: 3, bonus: 10 },
        { nome: "Vontade", dice: 2, bonus: 5 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Enganação", dice: 2, bonus: 10 },
        { nome: "Medicina", dice: 3, bonus: 5 },
        { nome: "Ocultismo", dice: 3, bonus: 5 }
      ],
      ataques: [
        { nome: "Pistola (x2)", alcance: "Curto", dice: 3, bonus: 10, critMin: 18, critMult: 2, dano: "1d12+10", tipo: "balístico", extra: "" },
        { nome: "Hemofagia (Sangue 2)", alcance: "Toque", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "6d6", tipo: "Sangue", extra: "Fort DT 20 metade; cura metade do dano" }
      ],
      habilidades: [
        { tipo: "Passiva", nome: "Estágio Terminal", desc: "Quando machucada, recebe 1 ação de movimento extra até o fim da cena." },
        { tipo: "Passiva", nome: "Fim Precoce", desc: "Ao matar alguém, +1d20 em todos os testes até o fim da cena." },
        { tipo: "Passiva", nome: "Kian Vai Nos Salvar", desc: "Se motivada pela fé em Kian, pode conjurar 1 ritual de Conhecimento até 3º círculo na cena." },
        { tipo: "Padrão", nome: "Tratamento de Emergência", desc: "Toque: +2d10+10 PV temporários ao alvo (quando acabam, alvo fica fraco até o fim da cena)." }
      ],
      aliadoInfo: "Bônus: +1d20 em Medicina. Acesso a Kian Vai Nos Salvar."
    },
    {
      id: "agente_lena",
      nome: "Lena Viegas",
      subtitulo: "Agente no corpo de Kemi",
      equipeId: "mascarados",
      lugarId: "base_mascarados",
      papel: "Agente",
      isSacrificio: false,
      vivo: true,
      vd: 80,
      tipo: "Pessoa · Médio",
      atributos: { agi: 2, for: 1, int: 3, pre: 3, vig: 1 },
      pv: 80, pvMax: 80, pvTemp: 0,
      pe: 24, peMax: 24,
      defesa: 22,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 3, bonus: 0 },
        { nome: "Iniciativa", dice: 2, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 1, bonus: 0 },
        { nome: "Reflexos", dice: 2, bonus: 5 },
        { nome: "Vontade", dice: 3, bonus: 10 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Diplomacia", dice: 3, bonus: 5 },
        { nome: "Investigação", dice: 3, bonus: 5 },
        { nome: "Ocultismo", dice: 3, bonus: 10 }
      ],
      ataques: [
        { nome: "Pistola (x2)", alcance: "Curto", dice: 2, bonus: 10, critMin: 18, critMult: 2, dano: "1d12+10", tipo: "balístico", extra: "" },
        { nome: "Eletrocussão Discente (Energia 1)", alcance: "Linha 30m", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "6d6", tipo: "Energia", extra: "Fortitude DT 20 reduz à metade" },
        { nome: "Flagelo de Sangue (Sangue 2)", alcance: "Toque", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "10d6", tipo: "Sangue", extra: "Por rodada se desobedecer ordem (Fort DT 20 metade)" }
      ],
      habilidades: [
        { tipo: "Livre", nome: "Catalisadores Sofisticados", desc: "1x/cena ganha 3d6; gasta 1d6/ritual para +1d6 dano, +1d6 cura ou +1d6 DT." },
        { tipo: "Padrão", nome: "Cicatrização Discente (Morte 1)", desc: "Cura 5d8+5 PV em toque; alvo envelhece 1 ano." },
        { tipo: "Padrão", nome: "Esconder dos Olhos (Conhecimento 2)", desc: "Invisível 1 rodada (camuflagem total, +15 Furtividade)." }
      ],
      aliadoInfo: "Bônus: +1d20 em Ocultismo e Vontade. Versatilidade Mística: 3 PE para efeito de Catalisador Sofisticado."
    },
    {
      id: "agente_remi",
      nome: "Riado \"Remi\" Risco",
      subtitulo: "Agente no corpo de Labirinto",
      equipeId: "mascarados",
      lugarId: "base_mascarados",
      papel: "Agente",
      isSacrificio: false,
      vivo: true,
      vd: 80,
      tipo: "Pessoa · Médio",
      atributos: { agi: 2, for: 1, int: 3, pre: 2, vig: 2 },
      pv: 90, pvMax: 90, pvTemp: 0,
      pe: 24, peMax: 24,
      defesa: 21,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 2, bonus: 5 },
        { nome: "Iniciativa", dice: 3, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 2, bonus: 0 },
        { nome: "Reflexos", dice: 2, bonus: 5 },
        { nome: "Vontade", dice: 2, bonus: 10 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Artes", dice: 2, bonus: 10 },
        { nome: "Ocultismo", dice: 3, bonus: 5 }
      ],
      ataques: [
        { nome: "Espada Enferrujada (x2)", alcance: "Corpo a corpo", dice: 3, bonus: 10, critMin: 19, critMult: 2, dano: "2d8+10", tipo: "corte", extra: "Usa Intelecto; rerrola erro 1x/rodada (+1 dado se acertar)" },
        { nome: "Desfazer Sinapses Discente", alcance: "Longo (5 alvos)", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "3d6+3", tipo: "Conhecimento", extra: "Vontade DT 20 metade e evita frustrado" }
      ],
      habilidades: [
        { tipo: "Passiva", nome: "Sem Espaço Para Erro", desc: "1x/rodada ao errar com espada, rola novamente (+1 dado dano se acertar). Ataque/dano com Int." },
        { tipo: "Movimento", nome: "Dedilhar Harpa", desc: "Escolhe até próximo turno: +5 ataque, +5 dano, +2 margem ameaça ou alcance 9m." },
        { tipo: "Padrão", nome: "Rituais", desc: "Amaldiçoar Arma Discente (+2d6 Sangue/Conhecimento) e Distorcer Aparência (+10 Enganação)." }
      ],
      aliadoInfo: "Bônus: +1d20 em Artes e Ocultismo. Sintonização Mental com Arma/Proteção."
    },

    // ==================== PSIKOLERA ====================
    {
      id: "ale",
      nome: "Alê",
      codinome: "Alê · Teclados",
      epigrafe: "Cada acorde sustenta o ritual...",
      epigrafeDestaque: "até a máscara assumir o palco.",
      subtitulo: "Tecladista · PSIKOLERA",
      equipeId: "psikolera",
      lugarId: "base_psikolera",
      papel: "PSIKOLERA",
      isSacrificio: false,
      vivo: true,
      vd: 80,
      tipo: "Pessoa · Médio",
      atributos: { agi: 3, for: 1, int: 3, pre: 3, vig: 1 },
      pv: 45, pvMax: 45, pvTemp: 0,
      pe: 22, peMax: 22,
      defesa: 18,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 3, bonus: 10 },
        { nome: "Iniciativa", dice: 3, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 1, bonus: 0 },
        { nome: "Reflexos", dice: 3, bonus: 5 },
        { nome: "Vontade", dice: 3, bonus: 10 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Artes", dice: 3, bonus: 10 },
        { nome: "Ocultismo", dice: 3, bonus: 10 }
      ],
      ataques: [
        { nome: "Cortar com Teclado (x2)", alcance: "Corpo a corpo", dice: 1, bonus: 10, critMin: 19, critMult: 2, dano: "2d6+10", tipo: "corte", extra: "" },
        { nome: "Desfazer Sinapses", alcance: "Médio", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "3d10+10", tipo: "Conhecimento", extra: "Confuso 1 rodada (Vontade DT 20 metade e evita)" }
      ],
      habilidades: [
        { tipo: "Padrão", nome: "Hora do Show (Máscara)", desc: "+5 ataque, +10 Defesa, +20 PV atuais/máx, +5 DT, +2 dados dano, libera Música do Diabo (3º a tocar). Desarmar/Quebrar máscara: O+10 (RD 10, PV 5)." },
        { tipo: "Padrão", nome: "Ritual: Cicatrização Discente (Morte 1)", desc: "Adjacente cura 5d8+5 PV e envelhece 1 ano." },
        { tipo: "Padrão", nome: "Ritual: Proteção Sigilosa (Conhecimento 2)", desc: "Raio 3m: aliados recebem +5 Defesa, resistências e Furtividade até fim da cena." }
      ],
      aliadoInfo: "Bônus: 1x/cena rola novamente um teste. Prever Resultados: 1x/missão (2 PE) rola 2d20 para substituir qualquer d20 futuro.",
      horaDoShow: true
    },
    {
      id: "caio",
      nome: "Caio",
      codinome: "Caio · Vocal",
      epigrafe: "O microfone ecoa pela caatinga...",
      epigrafeDestaque: "mas é a lâmina que canta mais alto.",
      subtitulo: "Vocalista · PSIKOLERA",
      equipeId: "psikolera",
      lugarId: "base_psikolera",
      papel: "PSIKOLERA",
      isSacrificio: false,
      vivo: true,
      vd: 80,
      tipo: "Pessoa · Médio",
      atributos: { agi: 2, for: 2, int: 1, pre: 2, vig: 2 },
      pv: 60, pvMax: 60, pvTemp: 0,
      pe: 18, peMax: 18,
      defesa: 17,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 2, bonus: 0 },
        { nome: "Iniciativa", dice: 2, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 2, bonus: 10 },
        { nome: "Reflexos", dice: 2, bonus: 5 },
        { nome: "Vontade", dice: 2, bonus: 0 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Artes", dice: 2, bonus: 10 },
        { nome: "Atletismo", dice: 2, bonus: 10 }
      ],
      ataques: [
        { nome: "Ataque com Espada (x2)", alcance: "Corpo a corpo", dice: 2, bonus: 10, critMin: 19, critMult: 2, dano: "2d8+10", tipo: "corte", extra: "" },
        { nome: "Berrão", alcance: "Toque", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "4d8", tipo: "impacto", extra: "Surdo 1 rodada e solta o que segura (largar reduz à metade e evita)" },
        { nome: "Corte na Jugular", alcance: "Adjacente", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "2d8+10", tipo: "corte", extra: "Reflexos DT 20 metade; sangrando" }
      ],
      habilidades: [
        { tipo: "Padrão", nome: "Hora do Show (Máscara)", desc: "+5 ataque, +10 Defesa (27), +20 PV atuais/máx (80), +5 DT, +2 dados dano, Música do Diabo (5º a tocar). Máscara: 2d20+10 (RD 10, PV 5)." }
      ],
      aliadoInfo: "Bônus: +1d20 Furtividade. Barulheira (1 PE, 1x/cena): inimigos sofrem -1d20 em testes que não visem Caio.",
      horaDoShow: true
    },
    {
      id: "eloy_furtado",
      nome: "Eloy Furtado",
      codinome: "Eloy · Bateria",
      epigrafe: "O compasso não perdoa falhas...",
      epigrafeDestaque: "cada batida esmaga os ossos.",
      subtitulo: "Baterista · PSIKOLERA",
      equipeId: "psikolera",
      lugarId: "base_psikolera",
      papel: "PSIKOLERA",
      isSacrificio: false,
      vivo: true,
      vd: 80,
      tipo: "Pessoa · Médio",
      atributos: { agi: 1, for: 3, int: 1, pre: 1, vig: 3 },
      pv: 70, pvMax: 70, pvTemp: 0,
      pe: 18, peMax: 18,
      defesa: 16,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 1, bonus: 0 },
        { nome: "Iniciativa", dice: 2, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 3, bonus: 10 },
        { nome: "Reflexos", dice: 2, bonus: 5 },
        { nome: "Vontade", dice: 1, bonus: 0 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Artes", dice: 1, bonus: 10 },
        { nome: "Atletismo", dice: 3, bonus: 10 }
      ],
      ataques: [
        { nome: "Pancada (x2)", alcance: "Corpo a corpo", dice: 3, bonus: 10, critMin: 19, critMult: 2, dano: "4d4+10", tipo: "impacto", extra: "" },
        { nome: "Moeller Method", alcance: "Adjacente", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "4d4+10", tipo: "impacto", extra: "Fort DT 20: falha = 4d4+10 + aturdido e repete até passar ou 3 falhas seguidas (passar = 2d4+5)" }
      ],
      habilidades: [
        { tipo: "Padrão", nome: "Hora do Show (Máscara)", desc: "+5 ataque, +10 Defesa (26), +20 PV atuais/máx (90), +5 DT, +2 dados dano, Música do Diabo (4º a tocar). Máscara: 3d20+10 (RD 10, PV 5)." }
      ],
      aliadoInfo: "Bônus: RD 5. Porrada Rítmica: 1 PE para rerrolar todos os resultados 1 e 2 no dano.",
      horaDoShow: true
    },
    {
      id: "franco",
      nome: "Franco",
      codinome: "Franco · Guitarra",
      epigrafe: "Riffs inflamáveis e gasolina...",
      epigrafeDestaque: "o show só termina em cinzas.",
      subtitulo: "Guitarrista · PSIKOLERA",
      equipeId: "psikolera",
      lugarId: "base_psikolera",
      papel: "PSIKOLERA",
      isSacrificio: false,
      vivo: true,
      vd: 80,
      tipo: "Pessoa · Médio",
      atributos: { agi: 2, for: 2, int: 1, pre: 1, vig: 2 },
      pv: 55, pvMax: 55, pvTemp: 0,
      pe: 18, peMax: 18,
      defesa: 16,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 1, bonus: 0 },
        { nome: "Iniciativa", dice: 2, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 2, bonus: 5 },
        { nome: "Reflexos", dice: 2, bonus: 10 },
        { nome: "Vontade", dice: 1, bonus: 0 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Acrobacia", dice: 2, bonus: 10 },
        { nome: "Artes", dice: 1, bonus: 10 }
      ],
      ataques: [
        { nome: "Bater com Guitarra (x2)", alcance: "Corpo a corpo", dice: 2, bonus: 5, critMin: 20, critMult: 2, dano: "1d10+5", tipo: "impacto", extra: "" },
        { nome: "Incinerar", alcance: "Curto", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "6d6+5", tipo: "fogo", extra: "Em chamas (Reflexos DT 20 metade e evita)" },
        { nome: "Imolar (Lança-chamas)", alcance: "Curto", dice: 1, bonus: 0, critMin: 21, critMult: 1, dano: "8d6+10", tipo: "fogo", extra: "Role 1d20: 10+ acerta alvo (Ref DT 20); 9- vaza em Franco (4d6 fogo + em chamas)" }
      ],
      habilidades: [
        { tipo: "Padrão", nome: "Hora do Show (Máscara)", desc: "+5 ataque, +10 Defesa (26), +20 PV atuais/máx (75), +5 DT, +2 dados dano, Música do Diabo (1º a tocar). Máscara: 2d20+5 (RD 10, PV 5)." }
      ],
      aliadoInfo: "Bônus: +1d20 e +1d6 dano para quebrar objetos. Fogo em Geral: 1 PE ao atacar deixa em chamas.",
      horaDoShow: true
    },
    {
      id: "cindy_lopes",
      nome: "Cindy Lopes",
      codinome: "Cindy · Baixo",
      epigrafe: "Sorriso frio sob a distorção...",
      epigrafeDestaque: "o grave atravessa o peito.",
      subtitulo: "Baixista · PSIKOLERA",
      equipeId: "psikolera",
      lugarId: "base_psikolera",
      papel: "PSIKOLERA",
      isSacrificio: false,
      vivo: true,
      vd: 80,
      tipo: "Pessoa · Médio",
      atributos: { agi: 3, for: 1, int: 2, pre: 3, vig: 1 },
      pv: 50, pvMax: 50, pvTemp: 0,
      pe: 20, peMax: 20,
      defesa: 17,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 3, bonus: 5 },
        { nome: "Iniciativa", dice: 3, bonus: 10 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 1, bonus: 0 },
        { nome: "Reflexos", dice: 3, bonus: 10 },
        { nome: "Vontade", dice: 3, bonus: 5 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Artes", dice: 3, bonus: 10 },
        { nome: "Enganação", dice: 3, bonus: 10 }
      ],
      ataques: [
        { nome: "Disparo com Baixo (x2)", alcance: "Médio", dice: 3, bonus: 10, critMin: 19, critMult: 3, dano: "2d8+10", tipo: "balístico", extra: "" },
        { nome: "Pancada com Baixo (x2)", alcance: "Corpo a corpo", dice: 1, bonus: 10, critMin: 20, critMult: 2, dano: "1d6+10", tipo: "impacto", extra: "" },
        { nome: "Silenciar", alcance: "Médio", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "2d6", tipo: "mental", extra: "Trêmulo 3 rodadas (Vontade DT 20 metade e 1 rodada)" }
      ],
      habilidades: [
        { tipo: "Padrão", nome: "Hora do Show (Máscara)", desc: "+5 ataque, +10 Defesa (27), +20 PV atuais/máx (70), +5 DT, +2 dados dano, Música do Diabo (2º a tocar). Máscara: 1d20+10 (RD 10, PV 5)." }
      ],
      aliadoInfo: "Bônus: +5 Diplomacia, Enganação e Intimidação. Tiro de Aviso: 2 PE ao acertar para +2d8 balístico.",
      horaDoShow: true
    },
    {
      id: "caito",
      nome: "Caíto",
      codinome: "Cordeiro do Rancor",
      epigrafe: "Um estopim acuado entre máscaras...",
      epigrafeDestaque: "carregando uma ira prestes a explodir.",
      subtitulo: "O Sacrifício dos PSIKOLERA (Estigma: Rancor)",
      equipeId: "psikolera",
      lugarId: "base_psikolera",
      papel: "Sacrifício",
      isSacrificio: true,
      estigmaId: "rancor",
      vivo: true,
      vd: 20,
      tipo: "Pessoa · Médio",
      atributos: { agi: 2, for: 1, int: 2, pre: 1, vig: 1 },
      pv: 20, pvMax: 20, pvTemp: 0,
      pe: 10, peMax: 10,
      defesa: 17,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 1, bonus: 5 },
        { nome: "Iniciativa", dice: 2, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 1, bonus: 0 },
        { nome: "Reflexos", dice: 2, bonus: 5 },
        { nome: "Vontade", dice: 1, bonus: 5 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Furtividade", dice: 2, bonus: 5 }
      ],
      ataques: [
        { nome: "Disparo de Pistola (x2)", alcance: "Curto", dice: 2, bonus: 5, critMin: 18, critMult: 2, dano: "1d12+5", tipo: "balístico", extra: "" },
        { nome: "Ódio Suprimido (Completa)", alcance: "Curto (todos)", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "1d4+6", tipo: "impacto", extra: "Fort DT 20 (1d4+6 impacto + caído) e Ref DT 20 (1d12+5 balístico). Depois fica exausto até fim da cena." }
      ],
      habilidades: [
        { tipo: "Completa", nome: "Ódio Suprimido", desc: "Explosão de raiva em alcance curto (Fort e Ref DT 20). Fica exausto até o fim da cena." }
      ],
      aliadoInfo: "Sacrifício do Rancor (PSIKOLERA)."
    },

    // ==================== OS COURAÇAS ====================
    {
      id: "escarlata",
      nome: "Escarlata",
      codinome: "Escarlata",
      epigrafe: "Ferro, sangue e devoção absoluta...",
      epigrafeDestaque: "ninguém deixa os Couraças inteiro.",
      subtitulo: "Líder · Os Couraças",
      equipeId: "couracas",
      lugarId: "base_couracas",
      papel: "Couraça",
      isSacrificio: false,
      vivo: true,
      vd: 120,
      tipo: "Pessoa · Médio",
      atributos: { agi: 3, for: 2, int: 3, pre: 4, vig: 2 },
      pv: 100, pvMax: 100, pvTemp: 0,
      pe: 30, peMax: 30,
      defesa: 28,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 4, bonus: 10 },
        { nome: "Iniciativa", dice: 3, bonus: 10 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 2, bonus: 5 },
        { nome: "Reflexos", dice: 3, bonus: 5 },
        { nome: "Vontade", dice: 4, bonus: 10 }
      ],
      resistenciasDano: "Balístico, impacto, perfuração 5, Sangue 10",
      vulnerabilidades: "Morte",
      pericias: [
        { nome: "Atletismo", dice: 2, bonus: 5 },
        { nome: "Enganação", dice: 4, bonus: 10 },
        { nome: "Ocultismo", dice: 3, bonus: 10 }
      ],
      ataques: [
        { nome: "Rasgar com Garras (x2)", alcance: "Corpo a corpo", dice: 3, bonus: 15, critMin: 19, critMult: 2, dano: "4d10+10", tipo: "corte", extra: "" },
        { nome: "Descarnar Discente (Sangue 2)", alcance: "Toque", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "10d8", tipo: "corte/Sangue", extra: "Fort DT 29 metade; hemorragia 4d8/turno (Fort DT 23)" },
        { nome: "Hemofagia Discente (Sangue 2)", alcance: "Corpo a corpo", dice: 3, bonus: 15, critMin: 19, critMult: 2, dano: "4d10+10", tipo: "corte", extra: "+6d6 Sangue; cura metade do dano total" }
      ],
      habilidades: [
        { tipo: "Padrão", nome: "Sedução", desc: "Alvo escolhe: nada / um pouco a fim (+1d8 PE temp) / muito a fim (+2d8 PE temp). Fica suscetível a Dominação." },
        { tipo: "Padrão", nome: "Dominação", desc: "Dá ordem a alvo seduzido (Vontade DT 23 - 1d8 ou 2d8). Falha: obedece." },
        { tipo: "Especial", nome: "Dar o Fora", desc: "Vontade DT 23 + 1d8/2d8 para encerrar Sedução; falha causa 1d6 dano mental." },
        { tipo: "Padrão", nome: "Flagelo de Sangue Discente", desc: "Marca ordem; desobedecer causa 10d6 Sangue e enjoado (Fort DT 23 metade)." }
      ],
      aliadoInfo: "Bônus: +5 em testes para proteger ou beneficiar Escarlata. A Dor do Amor: perca 1d8+1 PV para ganhar 10 PE temporários."
    },
    {
      id: "ana",
      nome: "Ana",
      subtitulo: "Combatente · Os Couraças",
      equipeId: "couracas",
      lugarId: "base_couracas",
      papel: "Couraça",
      isSacrificio: false,
      vivo: true,
      vd: 100,
      tipo: "Pessoa · Médio",
      atributos: { agi: 2, for: 3, int: 1, pre: 1, vig: 3 },
      pv: 90, pvMax: 90, pvTemp: 0,
      pe: 20, peMax: 20,
      defesa: 27,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 1, bonus: 5 },
        { nome: "Iniciativa", dice: 2, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 3, bonus: 10 },
        { nome: "Reflexos", dice: 2, bonus: 5 },
        { nome: "Vontade", dice: 1, bonus: 5 }
      ],
      resistenciasDano: "Balístico, impacto, perfuração 5, Sangue 10",
      vulnerabilidades: "Morte",
      pericias: [
        { nome: "Atletismo", dice: 3, bonus: 10 }
      ],
      ataques: [
        { nome: "Ataque com Maça", alcance: "Corpo a corpo", dice: 3, bonus: 15, critMin: 20, critMult: 3, dano: "6d4+10", tipo: "perfuração", extra: "" },
        { nome: "Ataque com Espada", alcance: "Corpo a corpo", dice: 3, bonus: 15, critMin: 19, critMult: 2, dano: "4d6+10", tipo: "corte", extra: "" },
        { nome: "Hemofagia (Sangue 2)", alcance: "Toque", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "6d6", tipo: "Sangue", extra: "Fort DT 20 metade; cura metade do dano" }
      ],
      habilidades: [
        { tipo: "Passiva", nome: "Paixão Servil", desc: "Em alcance curto de Escarlata: +1d6 em testes e rolagens (+1d10 se Escarlata foi atacada)." },
        { tipo: "Padrão", nome: "Fúria Apaixonada", desc: "Se Escarlata morrer, 1x/cena faz 3 ataques (2 maça, 1 espada) com +1d10 de dano cada contra o assassino." }
      ],
      aliadoInfo: "Bônus: +1 dado de dano corpo a corpo. Dupla Empunhadura: 1 PE para Combater com Duas Armas (ou sem penalidade)."
    },
    {
      id: "argano",
      nome: "Argano",
      subtitulo: "Colosso Blindado · Os Couraças",
      equipeId: "couracas",
      lugarId: "base_couracas",
      papel: "Couraça",
      isSacrificio: false,
      vivo: true,
      vd: 100,
      tipo: "Pessoa · Médio",
      atributos: { agi: 1, for: 4, int: 1, pre: 0, vig: 4 },
      pv: 120, pvMax: 120, pvTemp: 0,
      pe: 20, peMax: 20,
      defesa: 26,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: -2, bonus: 0 },
        { nome: "Iniciativa", dice: 1, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 4, bonus: 10 },
        { nome: "Reflexos", dice: 1, bonus: 5 },
        { nome: "Vontade", dice: -2, bonus: 0 }
      ],
      resistenciasDano: "Balístico, impacto, perfuração 5, Sangue 10",
      vulnerabilidades: "Morte",
      pericias: [
        { nome: "Atletismo", dice: 4, bonus: 10 }
      ],
      ataques: [
        { nome: "Maça Pesada", alcance: "Corpo a corpo", dice: 4, bonus: 15, critMin: 20, critMult: 3, dano: "4d8+20", tipo: "perfuração", extra: "" },
        { nome: "Golpe Arrasador (após Erguer Maça)", alcance: "Adjacente", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "4d12+20", tipo: "perfuração", extra: "Fortitude DT 21 reduz à metade" },
        { nome: "Esmagar Ossos (Completa)", alcance: "Curto (caído/atordoado)", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "4d10+20", tipo: "perfuração", extra: "Ref DT 21 metade e evita ficar fraco por 1 dia" }
      ],
      habilidades: [
        { tipo: "Reação", nome: "Guardião", desc: "1x/rodada em alcance curto de Escarlata, sofre um dano direcionado a ela." },
        { tipo: "Padrão", nome: "Erguer Maça", desc: "Prepara o Golpe Arrasador para o turno seguinte." }
      ],
      aliadoInfo: "Bônus: +1d12 perfuração ao causar dano. Cobertura Viva: 1 PE para cobertura leve até se mover."
    },
    {
      id: "chispa",
      nome: "Chispa",
      subtitulo: "Triciclo Armado · Os Couraças",
      equipeId: "couracas",
      lugarId: "base_couracas",
      papel: "Couraça",
      isSacrificio: false,
      vivo: true,
      vd: 100,
      tipo: "Pessoa · Médio",
      atributos: { agi: 3, for: 1, int: 4, pre: 1, vig: 1 },
      pv: 90, pvMax: 90, pvTemp: 0,
      pe: 20, peMax: 20,
      defesa: 26,
      deslocamento: "15m | 10q",
      sentidos: [
        { nome: "Percepção", dice: 1, bonus: 10 },
        { nome: "Iniciativa", dice: 3, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 1, bonus: 5 },
        { nome: "Reflexos", dice: 3, bonus: 10 },
        { nome: "Vontade", dice: 1, bonus: 10 }
      ],
      resistenciasDano: "Balístico, impacto, perfuração 5, Sangue 10",
      vulnerabilidades: "Morte",
      pericias: [
        { nome: "Pilotagem", dice: 3, bonus: 10 },
        { nome: "Tecnologia", dice: 4, bonus: 10 }
      ],
      ataques: [
        { nome: "Tiro de Escopeta", alcance: "Curto", dice: 3, bonus: 15, critMin: 20, critMult: 3, dano: "6d6+20", tipo: "balístico", extra: "" },
        { nome: "Granada Flamejante", alcance: "Curto (3m raio)", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "6d6", tipo: "fogo", extra: "Em chamas (Ref DT 21 metade e evita)" },
        { nome: "Investida com Lança (Completa)", alcance: "Médio", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "6d8+20", tipo: "perfuração", extra: "Alvo escolhe saltar (Ref DT 21) ou resistir/atacar antes de sofrer dano" }
      ],
      habilidades: [
        { tipo: "Passiva", nome: "Motor Frágil", desc: "Ataques ao motor têm -1d20 (Def 26, RD 5, 20 PV). Destruído: 4d6 dano a Chispa, fica imóvel/desprevenido e perde Acelerar/Investida (1d4+1h para consertar)." },
        { tipo: "Reação", nome: "Acelerar", desc: "1x/rodada, +5 Defesa e resistências contra um ataque ou efeito." }
      ],
      aliadoInfo: "Bônus: +9m deslocamento. Traquitana Explosiva: 1x/combate (1 PE) entrega uma granada."
    },
    {
      id: "torvo",
      nome: "Torvo",
      subtitulo: "Cão / Fonte de Rituais · Os Couraças",
      equipeId: "couracas",
      lugarId: "base_couracas",
      papel: "Couraça",
      isSacrificio: false,
      vivo: true,
      vd: 20,
      tipo: "Pessoa · Médio",
      atributos: { agi: 1, for: 1, int: 1, pre: 1, vig: 2 },
      pv: 30, pvMax: 30, pvTemp: 0,
      pe: 10, peMax: 10,
      defesa: 21,
      deslocamento: "0m | 0q",
      sentidos: [
        { nome: "Percepção", dice: 1, bonus: 0 },
        { nome: "Iniciativa", dice: 1, bonus: 0 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 2, bonus: 5 },
        { nome: "Reflexos", dice: 1, bonus: 0 },
        { nome: "Vontade", dice: 1, bonus: 10 }
      ],
      resistenciasDano: "Balístico, impacto, perfuração 5, Sangue 10",
      vulnerabilidades: "Morte",
      pericias: [],
      ataques: [
        { nome: "Manopla Espinhenta", alcance: "Corpo a corpo", dice: 1, bonus: 10, critMin: 20, critMult: 2, dano: "1d6+5", tipo: "perfuração", extra: "" }
      ],
      habilidades: [
        { tipo: "Passiva", nome: "Fonte de Rituais", desc: "Em alcance curto de Escarlata, ela pode causar +2d6 dano em rituais fazendo Torvo perder 2d6 PV." }
      ],
      aliadoInfo: "Bônus: rituais de Sangue sem componentes e -1 PE. Catalisador Vivo: 1 PE aplica efeito de catalisador."
    },
    {
      id: "miasma",
      nome: "Miasma",
      codinome: "Cordeiro da Obsessão",
      epigrafe: "Acorrentado à própria devoção...",
      epigrafeDestaque: "sangra por ordem de quem o domina.",
      subtitulo: "O Sacrifício dos Couraças (Estigma: Obsessão)",
      equipeId: "couracas",
      lugarId: "base_couracas",
      papel: "Sacrifício",
      isSacrificio: true,
      estigmaId: "obsessao",
      vivo: true,
      vd: 40,
      tipo: "Pessoa · Médio",
      atributos: { agi: 2, for: 2, int: 1, pre: 1, vig: 2 },
      pv: 30, pvMax: 30, pvTemp: 0,
      pe: 14, peMax: 14,
      defesa: 18,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 1, bonus: 0 },
        { nome: "Iniciativa", dice: 2, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 2, bonus: 5 },
        { nome: "Reflexos", dice: 2, bonus: 0 },
        { nome: "Vontade", dice: 1, bonus: 0 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [],
      ataques: [
        { nome: "Golpe com Correntes", alcance: "Corpo a corpo", dice: 2, bonus: 5, critMin: 20, critMult: 2, dano: "2d8+5", tipo: "impacto", extra: "" }
      ],
      habilidades: [
        { tipo: "Padrão", nome: "Despertar Obsessão", desc: "Alcance curto: desviar olhar sofre 2d8+5 impacto; encarar faz Vontade DT 25 ou adora Escarlata / automutila-se." }
      ],
      aliadoInfo: "Sacrifício da Obsessão (Os Couraças)."
    },

    // ==================== OS PÁSSAROS ====================
    {
      id: "harpia",
      nome: "Harpia",
      codinome: "Harpia",
      epigrafe: "Olhos no alto, garras prontas...",
      epigrafeDestaque: "o ninho protege os seus até a última pena.",
      subtitulo: "Líder · Os Pássaros",
      equipeId: "passaros",
      lugarId: "base_passaros",
      papel: "Pássaro",
      isSacrificio: false,
      vivo: true,
      vd: 80,
      tipo: "Pessoa · Médio",
      atributos: { agi: 3, for: 3, int: 2, pre: 2, vig: 3 },
      pv: 100, pvMax: 100, pvTemp: 0,
      pe: 20, peMax: 20,
      defesa: 22,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 2, bonus: 10 },
        { nome: "Iniciativa", dice: 3, bonus: 10 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 3, bonus: 10 },
        { nome: "Reflexos", dice: 3, bonus: 10 },
        { nome: "Vontade", dice: 2, bonus: 5 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Adestramento", dice: 2, bonus: 10 },
        { nome: "Atletismo", dice: 3, bonus: 10 },
        { nome: "Furtividade", dice: 3, bonus: 10 },
        { nome: "Sobrevivência", dice: 2, bonus: 10 },
        { nome: "Tática", dice: 2, bonus: 10 }
      ],
      ataques: [
        { nome: "Garra do Harpia (x2)", alcance: "Corpo a corpo", dice: 3, bonus: 10, critMin: 19, critMult: 2, dano: "2d8+10", tipo: "corte", extra: "Agarrar livre (+15)" },
        { nome: "Pistola (x2)", alcance: "Curto", dice: 3, bonus: 10, critMin: 18, critMult: 2, dano: "1d12+10", tipo: "balístico", extra: "" },
        { nome: "Assobio: Sangrar", alcance: "Longo", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "5d6", tipo: "perfuração", extra: "Fort DT 20 metade e evita sangrando" },
        { nome: "Assobio: Cegar", alcance: "Longo", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "3d6", tipo: "perfuração", extra: "Ref DT 20 metade e evita cego 1 rodada" }
      ],
      habilidades: [
        { tipo: "Livre", nome: "Agarrar", desc: "Se acertar com Garra do Harpia, tenta agarrar (3d20+15)." },
        { tipo: "Livre", nome: "Assobio do Harpia", desc: "1x/rodada aves em alcance longo: Cegar (3d6 perf), Distrair (pasmo 1 rodada, Von DT 20) ou Sangrar (5d6 perf)." }
      ],
      aliadoInfo: "Bônus: não fica desprevenido contra alvos ocultos e rerrola falha por camuflagem. Aves de Rapina: 2 PE deixa alvo desprevenido."
    },
    {
      id: "coruja",
      nome: "Coruja",
      subtitulo: "Cecília Clemm · Os Pássaros",
      equipeId: "passaros",
      lugarId: "base_passaros",
      papel: "Pássaro",
      isSacrificio: false,
      vivo: true,
      vd: 40,
      tipo: "Pessoa · Médio",
      atributos: { agi: 3, for: 1, int: 3, pre: 2, vig: 1 },
      pv: 50, pvMax: 50, pvTemp: 0,
      pe: 18, peMax: 18,
      defesa: 19,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 2, bonus: 10 },
        { nome: "Iniciativa", dice: 3, bonus: 10 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 1, bonus: 0 },
        { nome: "Reflexos", dice: 3, bonus: 10 },
        { nome: "Vontade", dice: 2, bonus: 5 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Adestramento", dice: 2, bonus: 10 },
        { nome: "Atualidades", dice: 3, bonus: 10 },
        { nome: "Ciências", dice: 3, bonus: 10 },
        { nome: "Furtividade", dice: 3, bonus: 10 },
        { nome: "Sobrevivência", dice: 3, bonus: 10 }
      ],
      ataques: [
        { nome: "Tiro de Zarabatana", alcance: "Curto", dice: 3, bonus: 10, critMin: 19, critMult: 2, dano: "1d4+1", tipo: "perfuração", extra: "Dardo Sedativo: inconsciente (Fort DT 20 evita)" }
      ],
      habilidades: [
        { tipo: "Passiva", nome: "Validação de Hipótese", desc: "Ao obter crítico, recebe +1d20 em testes contra o mesmo alvo." },
        { tipo: "Padrão", nome: "Rituais (DT 20)", desc: "Aprimorar Físico (Sangue 2: +1 Agi/For) e Aprimorar Mente (Conhecimento 2: +1 Int/Pre)." }
      ],
      aliadoInfo: "Bônus: treinamento em 2 perícias de Int. Olhos Treinados: 2 PE ignora cobertura leve e camuflagem leve."
    },
    {
      id: "corvo",
      nome: "Corvo",
      subtitulo: "Ocultista · Os Pássaros",
      equipeId: "passaros",
      lugarId: "base_passaros",
      papel: "Pássaro",
      isSacrificio: false,
      vivo: true,
      vd: 40,
      tipo: "Pessoa · Médio",
      atributos: { agi: 2, for: 1, int: 3, pre: 3, vig: 1 },
      pv: 60, pvMax: 60, pvTemp: 0,
      pe: 18, peMax: 18,
      defesa: 18,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 2, bonus: 10 },
        { nome: "Iniciativa", dice: 3, bonus: 10 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 1, bonus: 5 },
        { nome: "Reflexos", dice: 2, bonus: 5 },
        { nome: "Vontade", dice: 3, bonus: 10 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Adestramento", dice: 3, bonus: 10 },
        { nome: "Atualidades", dice: 3, bonus: 10 },
        { nome: "Furtividade", dice: 3, bonus: 10 },
        { nome: "Ocultismo", dice: 3, bonus: 10 },
        { nome: "Sobrevivência", dice: 3, bonus: 10 }
      ],
      ataques: [
        { nome: "Pancada", alcance: "Corpo a corpo", dice: 1, bonus: 5, critMin: 20, critMult: 2, dano: "1d4+5", tipo: "impacto", extra: "" }
      ],
      habilidades: [
        { tipo: "Passiva", nome: "Silêncio Fúnebre", desc: "Se morto, ganha 30 PV temp; testes contra aliados em 30m sofrem -2d20." },
        { tipo: "Livre", nome: "Esconder os Olhos (Conhecimento 1)", desc: "Invisível 1 rodada (+15 Furtividade)." },
        { tipo: "Padrão", nome: "Cicatrização Discente / Definhar / Tecer Ilusão", desc: "Cura 5d8+5 (envelhece 1 ano); Definhar deixa exausto (Fort DT 15)." }
      ],
      aliadoInfo: "Bônus: 1x/cena fica com 1 PV em vez de cair a 0. Pela Hora da Morte: 2 PE causa 1d8 PV em machucados."
    },
    {
      id: "papagaio",
      nome: "Papagaio",
      subtitulo: "Malandro · Os Pássaros",
      equipeId: "passaros",
      lugarId: "base_passaros",
      papel: "Pássaro",
      isSacrificio: false,
      vivo: true,
      vd: 40,
      tipo: "Pessoa · Médio",
      atributos: { agi: 2, for: 2, int: 1, pre: 3, vig: 2 },
      pv: 60, pvMax: 60, pvTemp: 0,
      pe: 16, peMax: 16,
      defesa: 21,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 3, bonus: 10 },
        { nome: "Iniciativa", dice: 2, bonus: 10 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 1, bonus: 5 },
        { nome: "Reflexos", dice: 2, bonus: 5 },
        { nome: "Vontade", dice: 3, bonus: 10 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Adestramento", dice: 3, bonus: 10 },
        { nome: "Artes", dice: 3, bonus: 5 },
        { nome: "Crime", dice: 2, bonus: 10 },
        { nome: "Diplomacia", dice: 3, bonus: 10 },
        { nome: "Enganação", dice: 3, bonus: 10 }
      ],
      ataques: [
        { nome: "Garrafada (x2)", alcance: "Corpo a corpo", dice: 2, bonus: 10, critMin: 20, critMult: 2, dano: "1d4+10", tipo: "impacto", extra: "Desarmar livre (+15)" }
      ],
      habilidades: [
        { tipo: "Padrão", nome: "Cachimbo do Capeta", desc: "Alvo adjacente fica asfixiado (Fort DT 20 evita); precisa gastar ação padrão para recuperar fôlego." },
        { tipo: "Livre", nome: "Desarmar", desc: "Ao acertar garrafada, tenta desarmar com 2d20+15." }
      ],
      aliadoInfo: "Bônus: recupera 1d6 PE no interlúdio. Meter o Migué: 1x/cena (2 PE) troca o atributo de um teste."
    },
    {
      id: "pomba",
      nome: "Pomba",
      subtitulo: "Explorador · Os Pássaros",
      equipeId: "passaros",
      lugarId: "base_passaros",
      papel: "Pássaro",
      isSacrificio: false,
      vivo: true,
      vd: 40,
      tipo: "Pessoa · Médio",
      atributos: { agi: 2, for: 1, int: 3, pre: 3, vig: 1 },
      pv: 50, pvMax: 50, pvTemp: 0,
      pe: 16, peMax: 16,
      defesa: 20,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 2, bonus: 10 },
        { nome: "Iniciativa", dice: 2, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 2, bonus: 5 },
        { nome: "Reflexos", dice: 2, bonus: 5 },
        { nome: "Vontade", dice: 2, bonus: 10 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Percepção", dice: 2, bonus: 10 },
        { nome: "Intuição", dice: 2, bonus: 10 },
        { nome: "Atletismo", dice: 1, bonus: 15 },
        { nome: "Investigação", dice: 2, bonus: 10 },
        { nome: "Sobrevivência", dice: 2, bonus: 5 },
        { nome: "Pilotagem", dice: 2, bonus: 5 },
        { nome: "Furtividade", dice: 2, bonus: 5 },
        { nome: "Ciências", dice: 2, bonus: 10 }
      ],
      ataques: [
        { nome: "Ataque com Canivete (x2)", alcance: "Corpo a corpo", dice: 2, bonus: 10, critMin: 20, critMult: 2, dano: "1d4+5", tipo: "corte", extra: "" }
      ],
      habilidades: [
        { tipo: "Passiva", nome: "Ensinamentos do Ninho", desc: "Após presenciar morte de aliado, pode usar 1 habilidade dele uma vez até fim da cena." },
        { tipo: "Passiva", nome: "Voe Para Longe", desc: "Na 1ª rodada de combate, move o dobro com uma ação de movimento." }
      ],
      aliadoInfo: "Bônus: treinamento/+2 em Crime e Sobrevivência. Atalhos em Todo Lugar: 2 PE para movimento extra."
    },
    {
      id: "suellen",
      nome: "Suellen",
      codinome: "Cordeira do Prazer",
      epigrafe: "Entre a fome e a sobrevivência...",
      epigrafeDestaque: "o estigma cobra seu tributo na carne.",
      subtitulo: "O Sacrifício dos Pássaros (Estigma: Prazer)",
      equipeId: "passaros",
      lugarId: "base_passaros",
      papel: "Sacrifício",
      isSacrificio: true,
      estigmaId: "prazer",
      vivo: true,
      vd: 20,
      tipo: "Pessoa · Médio",
      atributos: { agi: 1, for: 2, int: 2, pre: 2, vig: 2 },
      pv: 30, pvMax: 30, pvTemp: 0,
      pe: 12, peMax: 12,
      defesa: 15,
      deslocamento: "9m | 6q",
      sentidos: [
        { nome: "Percepção", dice: 2, bonus: 5 },
        { nome: "Iniciativa", dice: 1, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 2, bonus: 5 },
        { nome: "Reflexos", dice: 2, bonus: 5 },
        { nome: "Vontade", dice: 2, bonus: 5 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [
        { nome: "Adestramento", dice: 2, bonus: 10 },
        { nome: "Atualidades", dice: 2, bonus: 10 },
        { nome: "Enganação", dice: 2, bonus: 10 }
      ],
      ataques: [
        { nome: "Golpe com Cutelo", alcance: "Corpo a corpo", dice: 2, bonus: 5, critMin: 20, critMult: 2, dano: "1d8+5", tipo: "corte", extra: "" }
      ],
      habilidades: [
        { tipo: "Padrão", nome: "Estimular Hedonismo", desc: "Alcance curto, Vontade DT 20 evita. Alvo fica indefeso por 1 rodada tomado por prazer e euforia." }
      ],
      aliadoInfo: "Sacrifício do Prazer (Os Pássaros)."
    },

    // ==================== AMEAÇAS & FAUNA DO HEXATOMBE ====================
    {
      id: "arara_vermelha",
      nome: "Arara-vermelha",
      subtitulo: "Fauna Local da Caatinga",
      equipeId: "ameacas",
      lugarId: "caatinga_norte",
      papel: "Ameaça",
      isSacrificio: false,
      vivo: true,
      vd: 10,
      tipo: "Animal · Pequeno",
      atributos: { agi: 2, for: 1, int: 0, pre: 2, vig: 1 },
      pv: 8, pvMax: 8, pvTemp: 0,
      pe: 0, peMax: 0,
      defesa: 12,
      deslocamento: "3m | voo 9m",
      sentidos: [
        { nome: "Percepção", dice: 2, bonus: 5 },
        { nome: "Iniciativa", dice: 2, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 1, bonus: 0 },
        { nome: "Reflexos", dice: 2, bonus: 5 },
        { nome: "Vontade", dice: 2, bonus: 0 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [],
      ataques: [
        { nome: "Bicada", alcance: "Corpo a corpo", dice: 2, bonus: 5, critMin: 20, critMult: 2, dano: "1d6+2", tipo: "perfuração", extra: "" },
        { nome: "Arranhão (x2)", alcance: "Corpo a corpo", dice: 2, bonus: 5, critMin: 20, critMult: 2, dano: "1d4+2", tipo: "corte", extra: "" }
      ],
      habilidades: [
        { tipo: "Passiva", nome: "E do Nada", desc: "Na 1ª rodada, todos que agirem após ela ficam desprevenidos contra ela." }
      ]
    },
    {
      id: "arara_devorada",
      nome: "Arara-devorada",
      subtitulo: "Criatura de Sangue · VD 80",
      equipeId: "ameacas",
      lugarId: "caatinga_norte",
      papel: "Ameaça",
      isSacrificio: false,
      vivo: true,
      vd: 80,
      tipo: "Sangue · Criatura · Médio",
      atributos: { agi: 3, for: 2, int: 0, pre: 2, vig: 2 },
      pv: 120, pvMax: 120, pvTemp: 0,
      pe: 0, peMax: 0,
      defesa: 21,
      deslocamento: "9m | voo 12m",
      sentidos: [
        { nome: "Percepção", dice: 2, bonus: 5 },
        { nome: "Iniciativa", dice: 3, bonus: 10 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 2, bonus: 5 },
        { nome: "Reflexos", dice: 3, bonus: 10 },
        { nome: "Vontade", dice: 2, bonus: 0 }
      ],
      resistenciasDano: "Balístico, impacto, perfuração 5, Sangue 10",
      vulnerabilidades: "Morte",
      pericias: [],
      ataques: [
        { nome: "Bicada", alcance: "Corpo a corpo", dice: 3, bonus: 5, critMin: 20, critMult: 2, dano: "1d8+5", tipo: "perfuração", extra: "+1d8 Sangue" },
        { nome: "Garras (x2)", alcance: "Corpo a corpo", dice: 3, bonus: 5, critMin: 20, critMult: 2, dano: "1d6+5", tipo: "corte", extra: "Agarrão livre (3d20+7)" }
      ],
      habilidades: [
        { tipo: "Passiva", nome: "Presença Perturbadora", desc: "DT 20 · 3d8 mental · NEX 40% imune." },
        { tipo: "Passiva", nome: "E do Nada", desc: "1ª rodada: alvos depois dela ficam desprevenidos contra ela." },
        { tipo: "Completa", nome: "Penas Afiadas", desc: "Raio 9m (Ref DT 20 evita). Role 1d6: 1-2 Vermelha (sangrando); 3-4 Azul (lento); 5-6 Amarela (fraco)." }
      ]
    },
    {
      id: "arara_infernal",
      nome: "Arara-infernal",
      subtitulo: "Criatura de Sangue · VD 120 (Dia Final)",
      equipeId: "ameacas",
      lugarId: "caatinga_sul",
      papel: "Ameaça",
      isSacrificio: false,
      vivo: true,
      vd: 120,
      tipo: "Sangue · Criatura · Grande",
      atributos: { agi: 4, for: 2, int: 0, pre: 2, vig: 3 },
      pv: 220, pvMax: 220, pvTemp: 0,
      pe: 0, peMax: 0,
      defesa: 26,
      deslocamento: "12m | voo 15m",
      sentidos: [
        { nome: "Percepção", dice: 2, bonus: 5 },
        { nome: "Iniciativa", dice: 4, bonus: 10 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 3, bonus: 10 },
        { nome: "Reflexos", dice: 4, bonus: 10 },
        { nome: "Vontade", dice: 2, bonus: 5 }
      ],
      resistenciasDano: "Balístico, impacto, perfuração 10, Sangue 20",
      vulnerabilidades: "Morte",
      pericias: [],
      ataques: [
        { nome: "Bicada", alcance: "Corpo a corpo", dice: 4, bonus: 10, critMin: 20, critMult: 2, dano: "1d10+10", tipo: "perfuração", extra: "+1d10 Sangue" },
        { nome: "Garras (x4)", alcance: "Corpo a corpo", dice: 4, bonus: 10, critMin: 20, critMult: 2, dano: "1d8+10", tipo: "corte", extra: "Agarrão livre (4d20+12)" },
        { nome: "Mastigar (Movimento)", alcance: "Agarrado", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "6d10", tipo: "Sangue", extra: "Fort DT 23 metade; se matar engole e cura 2d10 PV" }
      ],
      habilidades: [
        { tipo: "Passiva", nome: "Presença Perturbadora", desc: "DT 23 · 4d6 mental · NEX 50% imune." },
        { tipo: "Completa", nome: "Penas Afiadas", desc: "Raio 9m (Ref DT 23 evita). 2d6 PV + cor (1d6): 1-2 sangrando; 3-4 lento; 5-6 fraco." }
      ]
    },
    {
      id: "jaguatirica",
      nome: "Jaguatirica",
      subtitulo: "Fauna Local da Caatinga",
      equipeId: "ameacas",
      lugarId: "caatinga_sul",
      papel: "Ameaça",
      isSacrificio: false,
      vivo: true,
      vd: 10,
      tipo: "Animal · Pequeno",
      atributos: { agi: 2, for: 1, int: 0, pre: 1, vig: 1 },
      pv: 16, pvMax: 16, pvTemp: 0,
      pe: 0, peMax: 0,
      defesa: 13,
      deslocamento: "12m | 8q",
      sentidos: [
        { nome: "Percepção", dice: 1, bonus: 5 },
        { nome: "Iniciativa", dice: 2, bonus: 5 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 1, bonus: 0 },
        { nome: "Reflexos", dice: 2, bonus: 5 },
        { nome: "Vontade", dice: 1, bonus: 0 }
      ],
      resistenciasDano: "",
      vulnerabilidades: "",
      pericias: [],
      ataques: [
        { nome: "Mordida", alcance: "Corpo a corpo", dice: 2, bonus: 5, critMin: 20, critMult: 2, dano: "1d6+2", tipo: "corte", extra: "" },
        { nome: "Arranhar (x2)", alcance: "Corpo a corpo", dice: 2, bonus: 5, critMin: 20, critMult: 2, dano: "1d4+2", tipo: "corte", extra: "" }
      ],
      habilidades: [
        { tipo: "Movimento", nome: "Pulo do Gato", desc: "Salta alcance curto e causa +1d4 dano se atacar no mesmo turno (livre 1x/rodada contra desprevenido)." }
      ]
    },
    {
      id: "felino_devorado",
      nome: "Felino-devorado",
      subtitulo: "Criatura de Sangue · VD 80",
      equipeId: "ameacas",
      lugarId: "caatinga_sul",
      papel: "Ameaça",
      isSacrificio: false,
      vivo: true,
      vd: 80,
      tipo: "Sangue · Criatura · Médio",
      atributos: { agi: 3, for: 2, int: 0, pre: 2, vig: 2 },
      pv: 140, pvMax: 140, pvTemp: 0,
      pe: 0, peMax: 0,
      defesa: 23,
      deslocamento: "12m | 8q",
      sentidos: [
        { nome: "Percepção", dice: 2, bonus: 10 },
        { nome: "Iniciativa", dice: 3, bonus: 10 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 2, bonus: 5 },
        { nome: "Reflexos", dice: 3, bonus: 10 },
        { nome: "Vontade", dice: 2, bonus: 0 }
      ],
      resistenciasDano: "Balístico, impacto, perfuração 5, Sangue 10",
      vulnerabilidades: "Morte",
      pericias: [],
      ataques: [
        { nome: "Mordidas (x2)", alcance: "Corpo a corpo", dice: 3, bonus: 10, critMin: 20, critMult: 2, dano: "1d8+5", tipo: "corte", extra: "+1d8 Sangue" },
        { nome: "Garras (x2)", alcance: "Corpo a corpo", dice: 3, bonus: 10, critMin: 20, critMult: 2, dano: "1d6+5", tipo: "corte", extra: "" },
        { nome: "Chicotada Perfurante", alcance: "Curto", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "4d8", tipo: "Sangue", extra: "Caído + movido em alcance curto (Ref DT 20 metade e evita)" }
      ],
      habilidades: [
        { tipo: "Passiva", nome: "Presença Perturbadora", desc: "DT 20 · 3d8 mental · NEX 40% imune." },
        { tipo: "Passiva", nome: "Camuflagem Perversa", desc: "Sempre em camuflagem leve; 1x/cena ignora um crítico; -1d20 para percebê-lo ou rastreá-lo." },
        { tipo: "Movimento", nome: "Pulo do Felino", desc: "Salta e causa +1d8 dano adicional (livre 1x/rodada contra desprevenido)." }
      ]
    },
    {
      id: "felino_infernal",
      nome: "Felino-infernal",
      subtitulo: "Criatura de Sangue · VD 120 (Dia Final)",
      equipeId: "ameacas",
      lugarId: "caatinga_sul",
      papel: "Ameaça",
      isSacrificio: false,
      vivo: true,
      vd: 120,
      tipo: "Sangue · Criatura · Grande",
      atributos: { agi: 4, for: 2, int: 0, pre: 2, vig: 3 },
      pv: 230, pvMax: 230, pvTemp: 0,
      pe: 0, peMax: 0,
      defesa: 28,
      deslocamento: "12m | 8q",
      sentidos: [
        { nome: "Percepção", dice: 2, bonus: 10 },
        { nome: "Iniciativa", dice: 4, bonus: 10 }
      ],
      resistenciasTestes: [
        { nome: "Fortitude", dice: 3, bonus: 10 },
        { nome: "Reflexos", dice: 4, bonus: 10 },
        { nome: "Vontade", dice: 2, bonus: 5 }
      ],
      resistenciasDano: "Balístico, impacto, perfuração 10, Sangue 20",
      vulnerabilidades: "Morte",
      pericias: [],
      ataques: [
        { nome: "Mordidas (x2)", alcance: "Corpo a corpo", dice: 4, bonus: 10, critMin: 20, critMult: 2, dano: "2d8+5", tipo: "corte", extra: "+2d8 Sangue" },
        { nome: "Garras (x2)", alcance: "Corpo a corpo", dice: 4, bonus: 10, critMin: 20, critMult: 2, dano: "2d6+5", tipo: "corte", extra: "" },
        { nome: "Chicotada Perfurante", alcance: "Curto", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "6d8", tipo: "Sangue", extra: "Caído, sangrando e movido (Ref DT 23 metade)" },
        { nome: "Boca da Loucura", alcance: "Adjacente", dice: 0, bonus: 0, critMin: 21, critMult: 1, dano: "4d6+4d6", tipo: "Sangue/mental", extra: "Ref DT 23 evita; agarrado sofre dano todo turno" }
      ],
      habilidades: [
        { tipo: "Passiva", nome: "Presença Perturbadora", desc: "DT 23 · 4d6 mental · NEX 50% imune." },
        { tipo: "Passiva", nome: "Camuflagem Perversa", desc: "Camuflagem leve permanente; 1x/cena ignora crítico; -2d20 para perceber/rastrear." }
      ]
    }
  ]
};
