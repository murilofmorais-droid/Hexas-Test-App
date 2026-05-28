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

export const FRIENDS = [
  { id: 1, initials: "KZ", name: "Kazu", bg: C.purple, status: "gaming" },
  { id: 2, initials: "MR", name: "Maya", bg: C.sapphire, status: "online" },
  { id: 3, initials: "NX", name: "Nexo", bg: "#2a1a3a", status: "gaming" },
  { id: 4, initials: "TR", name: "Trex", bg: "#0d3358", status: "idle" },
  { id: 5, initials: "VR", name: "Vera", bg: "#1a1a35", status: "online" },
  { id: 6, initials: "DP", name: "Dope", bg: "#1a2a1a", status: "online" },
];

export const STATUS_COLOR = { gaming: C.purpleLight, online: "#4ade80", idle: "#facc15" };
export const STATUS_LABEL = { gaming: "Em jogo", online: "Online", idle: "Ausente" };

export const SESSIONS = [
  { id: 1, badge: "AO VIVO", badgeColor: C.purple, badgeText: C.purpleLight, dotColor: "#4ade80", title: "Ranked · Noite dos Brutos", meta: "Valorant  ·  Ascent  ·  Rodada 11", players: ["KZ", "MR", "NX"], extra: 2, btnLabel: "Assistir", btnBg: C.purple, accentGrad: `${C.purpleLight}, ${C.sapphire}`, cardBg: "#1c1a35" },
  { id: 2, badge: "ABERTO", badgeColor: C.sapphire, badgeText: C.sapphireLight, dotColor: "#60a5fa", title: "Casual · Quinta da Zueira", meta: "Minecraft  ·  Survival  ·  4 vagas", players: ["TR", "VR"], extra: 0, btnLabel: "Entrar", btnBg: C.sapphire, accentGrad: `${C.sapphireLight}, ${C.purple}`, cardBg: "#0d1e35" },
  { id: 3, badge: "AO VIVO", badgeColor: C.purple, badgeText: C.purpleLight, dotColor: "#4ade80", title: "Draft · Liga Amadora", meta: "LoL  ·  Summoner's Rift  ·  Ban phase", players: ["DP", "KZ", "VR"], extra: 2, btnLabel: "Assistir", btnBg: C.purple, accentGrad: `${C.purpleLight}, ${C.purpleLight}`, cardBg: "#1c1a35" },
];

export const MESSAGES = [
  { id: 1, initials: "KZ", bg: C.purple, name: "Kazu", time: "agora", text: "ei você tá on? vem jogar um ranked", unread: 3 },
  { id: 2, initials: "NX", bg: "#2a1a3a", name: "Nexo", time: "14min", text: "squad completa pra amanhã confirmado", unread: 0 },
  { id: 3, initials: "MR", bg: C.sapphire, name: "Maya", time: "1h", text: "gg wp aquela partida foi insana 🔥", unread: 1 },
  { id: 4, initials: "DP", bg: "#1a2a1a", name: "Dope", time: "3h", text: "tmrw we run it back?", unread: 0 },
];

export const SQUADS = [
  { id: 1, name: "Noite dos Brutos", tag: "NDB", bg: C.purple, members: 12, active: 5, game: "Valorant", rank: "Platinum", owned: true },
  { id: 2, name: "Quinta da Zueira", tag: "QDZ", bg: C.sapphire, members: 8, active: 3, game: "Minecraft", rank: "—", owned: false },
  { id: 3, name: "Liga Amadora", tag: "LGA", bg: "#1a2a1a", members: 20, active: 7, game: "LoL", rank: "Gold", owned: false },
];

export const CHAT_DATA = {
  1: { name: "Kazu", initials: "KZ", bg: C.purple, game: "Valorant", messages: [
    { from: "them", text: "ei, c tá on?" },
    { from: "them", text: "vem jogar um ranked cmg rapidin" },
    { from: "me", text: "sim ja vou, 5min e tô colando" },
    { from: "them", text: "boa! pega o agente de suporte tá?" },
    { from: "me", text: "blz, vou de Sage" },
    { from: "them", text: "👌 te mando o invite" },
  ]},
  2: { name: "Nexo", initials: "NX", bg: "#2a1a3a", game: "offline", messages: [
    { from: "them", text: "squad completa pra amanhã confirmado" },
    { from: "me", text: "boa! horário certo é 21h né?" },
    { from: "them", text: "isso, combinado" },
  ]},
  3: { name: "Maya", initials: "MR", bg: C.sapphire, game: "em jogo", messages: [
    { from: "them", text: "gg wp aquela partida foi insana 🔥" },
    { from: "me", text: "dms! aquele clutch no final 😂" },
    { from: "them", text: "precisei rezar kkkk" },
  ]},
  4: { name: "Dope", initials: "DP", bg: "#1a2a1a", game: "online", messages: [
    { from: "them", text: "tmrw we run it back?" },
    { from: "me", text: "100%, same time?" },
  ]},
};
