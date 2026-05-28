export const C = {
  void: "#0a0a0c",
  purple: "#3C3489",
  purpleMid: "#534AB7",
  purpleLight: "#7F77DD",
  sapphire: "#185FA5",
  sapphireLight: "#378ADD",
  white: "#FFFFFF",
  ice: "#CCCCCC",
  surface: "#13131a",
  surface2: "#1a1a25",
  border: "#2a2a38",
};

export const fonts = `@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=DM+Sans:wght@300;400;500&display=swap');`;

// ─── CENTRALIZAÇÃO DOS NICKS E USUÁRIOS ──────────────────────────────────────
// Altere o nome ou as iniciais aqui e mudará automaticamente em todas as telas, chat e listas!
export const USERS = {
  me: { name: "AmassadorDeCAPACETES", initials: "EU" },
  kazu: { name: "X9", initials: "X9" },
  maya: { name: "BalançadorDeHashi", initials: "BH" },
  nexo: { name: "Cleiton", initials: "Cl" },
  trex: { name: "SonicATM", initials: "SA" },
  vera: { name: "AniquilaçãoSocial6741", initials: "AS" },
  dope: { name: "DonkeyPocket0", initials: "DP" },
};

export const FRIENDS = [
  { id: 1, initials: USERS.kazu.initials, name: USERS.kazu.name, bg: C.purple, status: "gaming" },
  { id: 2, initials: USERS.maya.initials, name: USERS.maya.name, bg: C.sapphire, status: "online" },
  { id: 3, initials: USERS.nexo.initials, name: USERS.nexo.name, bg: "#2a1a3a", status: "gaming" },
  { id: 4, initials: USERS.trex.initials, name: USERS.trex.name, bg: "#0d3358", status: "idle" },
  { id: 5, initials: USERS.vera.initials, name: USERS.vera.name, bg: "#1a1a35", status: "online" },
  { id: 6, initials: USERS.dope.initials, name: USERS.dope.name, bg: "#1a2a1a", status: "online" },
];

export const STATUS_COLOR = { gaming: C.purpleLight, online: "#4ade80", idle: "#facc15" };
export const STATUS_LABEL = { gaming: "Em jogo", online: "Online", idle: "Ausente" };

export const SESSIONS = [
  { id: 1, badge: "AO VIVO", badgeColor: C.purple, badgeText: C.purpleLight, dotColor: "#4ade80", title: "Ranked · Noite dos Brutos", meta: "Valorant  ·  Ascent  ·  Rodada 11", players: [USERS.kazu.initials, USERS.maya.initials, USERS.nexo.initials], extra: 2, btnLabel: "Assistir", btnBg: C.purple, accentGrad: `${C.purpleLight}, ${C.sapphire}`, cardBg: "#1c1a35" },
  { id: 2, badge: "ABERTO", badgeColor: C.sapphire, badgeText: C.sapphireLight, dotColor: "#60a5fa", title: "Casual · Quinta da Zueira", meta: "Minecraft  ·  Survival  ·  4 vagas", players: [USERS.trex.initials, USERS.vera.initials], extra: 0, btnLabel: "Entrar", btnBg: C.sapphire, accentGrad: `${C.sapphireLight}, ${C.purple}`, cardBg: "#0d1e35" },
  { id: 3, badge: "AO VIVO", badgeColor: C.purple, badgeText: C.purpleLight, dotColor: "#4ade80", title: "Draft · Liga Amadora", meta: "LoL  ·  Summoner's Rift  ·  Ban phase", players: [USERS.dope.initials, USERS.kazu.initials, USERS.vera.initials], extra: 2, btnLabel: "Assistir", btnBg: C.purple, accentGrad: `${C.purpleLight}, ${C.purpleLight}`, cardBg: "#1c1a35" },
];

export const MESSAGES = [
  { id: 1, initials: USERS.kazu.initials, bg: C.purple, name: USERS.kazu.name, time: "agora", text: "ei você tá on? vem jogar um ranked", unread: 3 },
  { id: 2, initials: USERS.nexo.initials, bg: "#2a1a3a", name: USERS.nexo.name, time: "14min", text: "squad completa pra amanhã confirmado", unread: 0 },
  { id: 3, initials: USERS.maya.initials, bg: C.sapphire, name: USERS.maya.name, time: "1h", text: "gg wp aquela partida foi insana 🔥", unread: 1 },
  { id: 4, initials: USERS.dope.initials, bg: "#1a2a1a", name: USERS.dope.name, time: "3h", text: "tmrw we run it back?", unread: 0 },
];

export const SQUADS = [
  { id: 1, name: "Noite dos Brutos", tag: "NDB", bg: C.purple, members: 12, active: 5, game: "Valorant", rank: "Platinum", owned: true },
  { id: 2, name: "Quinta da Zueira", tag: "QDZ", bg: C.sapphire, members: 8, active: 3, game: "Minecraft", rank: "—", owned: false },
  { id: 3, name: "Liga Amadora", tag: "LGA", bg: "#1a2a1a", members: 20, active: 7, game: "LoL", rank: "Gold", owned: false },
];

export const CHAT_DATA = {
  1: { name: USERS.kazu.name, initials: USERS.kazu.initials, bg: C.purple, game: "Valorant", messages: [
    { from: "them", text: "ei, c tá on?" },
    { from: "them", text: "vem jogar um ranked cmg rapidin" },
    { from: "me", text: "sim ja vou, 5min e tô colando" },
    { from: "them", text: "boa! pega o agente de suporte tá?" },
    { from: "me", text: "blz, vou de Sage" },
    { from: "them", text: "👌 te mando o invite" },
  ]},
  2: { name: USERS.nexo.name, initials: USERS.nexo.initials, bg: "#2a1a3a", game: "offline", messages: [
    { from: "them", text: "squad completa pra amanhã confirmado" },
    { from: "me", text: "boa! horário certo é 21h né?" },
    { from: "them", text: "isso, combinado" },
  ]},
  3: { name: USERS.maya.name, initials: USERS.maya.initials, bg: C.sapphire, game: "em jogo", messages: [
    { from: "them", text: "gg wp aquela partida foi insana 🔥" },
    { from: "me", text: "dms! aquele clutch no final 😂" },
    { from: "them", text: "precisei rezar kkkk" },
  ]},
  4: { name: USERS.dope.name, initials: USERS.dope.initials, bg: "#1a2a1a", game: "online", messages: [
    { from: "them", text: "tmrw we run it back?" },
    { from: "me", text: "100%, same time?" },
  ]},
};
