import { useState } from "react";

const C = {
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

const fonts = `@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=DM+Sans:wght@300;400;500&display=swap');`;

// ─── tiny helpers ────────────────────────────────────────────────────────────
const Av = ({ initials, bg = C.purple, size = 38, radius = 9, style = {} }) => (
  <div style={{
    width: size, height: size, borderRadius: radius, background: bg, flexShrink: 0,
    fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: size * 0.37,
    display: "flex", alignItems: "center", justifyContent: "center", color: C.white,
    ...style,
  }}>{initials}</div>
);

const Badge = ({ children, color = C.purple, textColor = C.purpleLight }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 5,
    background: `${color}55`, border: `1px solid ${textColor}66`,
    borderRadius: 4, padding: "2px 8px", fontSize: 10,
    color: textColor, fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase",
  }}>{children}</span>
);

const Dot = ({ color }) => (
  <div style={{ width: 6, height: 6, borderRadius: "50%", background: color, boxShadow: `0 0 5px ${color}` }} />
);

const SectionLabel = ({ children }) => (
  <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "1.2px", color: C.ice, opacity: 0.45, textTransform: "uppercase", marginBottom: 8, padding: "0 2px" }}>{children}</div>
);

const GearSep = ({ label }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 10, color: C.ice, opacity: 0.3, fontWeight: 600, letterSpacing: ".8px", textTransform: "uppercase" }}>
    <div style={{ flex: 1, height: 1, background: C.border }} />
    {label}
    <div style={{ flex: 1, height: 1, background: C.border }} />
  </div>
);

const Btn = ({ children, onClick, bg = C.purple, style = {} }) => (
  <button onClick={onClick} style={{
    background: bg, border: "none", borderRadius: 7, padding: "6px 14px",
    fontSize: 12, fontWeight: 600, color: C.white, cursor: "pointer",
    fontFamily: "'DM Sans',sans-serif", letterSpacing: "0.3px", ...style,
  }}>{children}</button>
);

const IconBtn = ({ children, onClick, badge = false }) => (
  <div onClick={onClick} style={{
    width: 34, height: 34, borderRadius: 8, background: C.surface2,
    border: `1px solid ${C.border}`, display: "flex", alignItems: "center",
    justifyContent: "center", cursor: "pointer", position: "relative",
  }}>
    {children}
    {badge && <div style={{ position: "absolute", top: 4, right: 4, width: 6, height: 6, borderRadius: "50%", background: C.purpleLight, border: `1.5px solid ${C.void}` }} />}
  </div>
);

// ─── ICONS ───────────────────────────────────────────────────────────────────
const IcoHome = ({ color = C.ice }) => <svg width="20" height="20" fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
const IcoSquad = ({ color = C.ice }) => <svg width="20" height="20" fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const IcoMsg = ({ color = C.ice }) => <svg width="20" height="20" fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
const IcoUser = ({ color = C.ice }) => <svg width="20" height="20" fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const IcoPlay = () => <svg width="22" height="22" fill="none" stroke={C.white} strokeWidth="2.2" viewBox="0 0 24 24"><polygon points="5,3 19,12 5,21"/></svg>;
const IcoPlus = () => <svg width="22" height="22" fill="none" stroke={C.white} strokeWidth="2.2" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>;
const IcoBell = () => <svg width="16" height="16" fill="none" stroke={C.ice} strokeWidth="2" viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>;
const IcoSearch = () => <svg width="16" height="16" fill="none" stroke={C.ice} strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>;
const IcoBack = () => <svg width="20" height="20" fill="none" stroke={C.ice} strokeWidth="2" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>;
const IcoMic = ({ on }) => <svg width="18" height="18" fill="none" stroke={on ? C.purpleLight : C.ice} strokeWidth="2" viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>;
const IcoHead = ({ on }) => <svg width="18" height="18" fill="none" stroke={on ? "#4ade80" : C.ice} strokeWidth="2" viewBox="0 0 24 24"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>;
const IcoStar = ({ filled }) => <svg width="14" height="14" fill={filled ? "#facc15" : "none"} stroke={filled ? "#facc15" : C.ice} strokeWidth="2" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
const IcoShield = () => <svg width="14" height="14" fill="none" stroke={C.purpleLight} strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
const IcoGamepad = () => <svg width="16" height="16" fill="none" stroke={C.ice} strokeWidth="2" viewBox="0 0 24 24"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15" cy="13" r="1" fill={C.ice}/><circle cx="17" cy="11" r="1" fill={C.ice}/><rect x="2" y="6" width="20" height="12" rx="4"/></svg>;

// ─── DATA ─────────────────────────────────────────────────────────────────────
const FRIENDS = [
  { id: 1, initials: "KZ", name: "Kazu", bg: C.purple, status: "gaming" },
  { id: 2, initials: "MR", name: "Maya", bg: C.sapphire, status: "online" },
  { id: 3, initials: "NX", name: "Nexo", bg: "#2a1a3a", status: "gaming" },
  { id: 4, initials: "TR", name: "Trex", bg: "#0d3358", status: "idle" },
  { id: 5, initials: "VR", name: "Vera", bg: "#1a1a35", status: "online" },
  { id: 6, initials: "DP", name: "Dope", bg: "#1a2a1a", status: "online" },
];

const STATUS_COLOR = { gaming: C.purpleLight, online: "#4ade80", idle: "#facc15" };
const STATUS_LABEL = { gaming: "Em jogo", online: "Online", idle: "Ausente" };

const SESSIONS = [
  { id: 1, badge: "AO VIVO", badgeColor: C.purple, badgeText: C.purpleLight, dotColor: "#4ade80", title: "Ranked · Noite dos Brutos", meta: "Valorant  ·  Ascent  ·  Rodada 11", players: ["KZ", "MR", "NX"], extra: 2, btnLabel: "Assistir", btnBg: C.purple, accentGrad: `${C.purpleLight}, ${C.sapphire}`, cardBg: "#1c1a35" },
  { id: 2, badge: "ABERTO", badgeColor: C.sapphire, badgeText: C.sapphireLight, dotColor: "#60a5fa", title: "Casual · Quinta da Zueira", meta: "Minecraft  ·  Survival  ·  4 vagas", players: ["TR", "VR"], extra: 0, btnLabel: "Entrar", btnBg: C.sapphire, accentGrad: `${C.sapphireLight}, ${C.purple}`, cardBg: "#0d1e35" },
  { id: 3, badge: "AO VIVO", badgeColor: C.purple, badgeText: C.purpleLight, dotColor: "#4ade80", title: "Draft · Liga Amadora", meta: "LoL  ·  Summoner's Rift  ·  Ban phase", players: ["DP", "KZ", "VR"], extra: 2, btnLabel: "Assistir", btnBg: C.purple, accentGrad: `${C.purpleLight}, ${C.purpleLight}`, cardBg: "#1c1a35" },
];

const MESSAGES = [
  { id: 1, initials: "KZ", bg: C.purple, name: "Kazu", time: "agora", text: "ei você tá on? vem jogar um ranked", unread: 3 },
  { id: 2, initials: "NX", bg: "#2a1a3a", name: "Nexo", time: "14min", text: "squad completa pra amanhã confirmado", unread: 0 },
  { id: 3, initials: "MR", bg: C.sapphire, name: "Maya", time: "1h", text: "gg wp aquela partida foi insana 🔥", unread: 1 },
  { id: 4, initials: "DP", bg: "#1a2a1a", name: "Dope", time: "3h", text: "tmrw we run it back?", unread: 0 },
];

const SQUADS = [
  { id: 1, name: "Noite dos Brutos", tag: "NDB", bg: C.purple, members: 12, active: 5, game: "Valorant", rank: "Platinum", owned: true },
  { id: 2, name: "Quinta da Zueira", tag: "QDZ", bg: C.sapphire, members: 8, active: 3, game: "Minecraft", rank: "—", owned: false },
  { id: 3, name: "Liga Amadora", tag: "LGA", bg: "#1a2a1a", members: 20, active: 7, game: "LoL", rank: "Gold", owned: false },
];

const CHAT_DATA = {
  1: { name: "X9", initials: "X9", bg: C.purple, game: "Valorant", messages: [
    { from: "them", text: "ei, c tá on?" },
    { from: "them", text: "vem jogar um ranked cmg rapidin" },
    { from: "me", text: "sim ja vou, 5min e tô colando" },
    { from: "them", text: "boa! pega o agente de suporte tá?" },
    { from: "me", text: "blz, vou de Sage" },
    { from: "them", text: "👌 te mando o invite" },
  ]},
  3: { name: "José", initials: "Js", bg: C.sapphire, game: "em jogo", messages: [
    { from: "them", text: "gg wp aquela partida foi insana 🔥" },
    { from: "me", text: "dms! aquele clutch no final 😂" },
    { from: "them", text: "precisei rezar kkkk" },
  ]},
  2: { name: "Cleiton", initials: "Cl", bg: "#2a1a3a", game: "offline", messages: [
    { from: "them", text: "squad completa pra amanhã confirmado" },
    { from: "me", text: "boa! horário certo é 21h né?" },
    { from: "them", text: "isso, combinado" },
  ]},
  4: { name: "BotOnline", initials: "BO", bg: "#1a2a1a", game: "online", messages: [
    { from: "them", text: "tmrw we run it back?" },
    { from: "me", text: "100%, same time?" },
  ]},
};

// ─── SCREENS ─────────────────────────────────────────────────────────────────

function HomeScreen({ goTo }) {
  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
      {/* Quick match */}
      <div onClick={() => goTo("find")} style={{ background: `linear-gradient(135deg, ${C.purple} 0%, #26215C 100%)`, border: `1px solid rgba(127,119,221,0.3)`, borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
        <div>
          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "1px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", marginBottom: 4 }}>Ação rápida</div>
          <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 20, fontWeight: 700, color: C.white }}>BUSCAR SQUAD</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>3 jogadores online agora</div>
        </div>
        <div style={{ width: 44, height: 44, borderRadius: 10, background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}><IcoPlay /></div>
      </div>

      {/* Friends */}
      <div>
        <SectionLabel>Online agora</SectionLabel>
        <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 6 }}>
          {FRIENDS.map(f => (
            <div 
              key={f.id} 
              onClick={() => goTo("chat", f.id)} 
              style={{ 
                display: "flex", 
                flexDirection: "column", 
                alignItems: "center", 
                gap: 5, 
                width: 54,        // Largura máxima fixa definida para o container
                minWidth: 54,     // Evita o encolhimento no scroll lateral
                cursor: "pointer" 
              }}
            >
              <div style={{ position: "relative" }}>
                <Av initials={f.initials} bg={f.bg} size={44} radius={12} />
                <div style={{ position: "absolute", inset: -2, borderRadius: 13, border: `2px solid ${STATUS_COLOR[f.status]}` }} />
                <div style={{ position: "absolute", bottom: -2, right: -2, width: 10, height: 10, borderRadius: 3, background: STATUS_COLOR[f.status], border: `2px solid ${C.void}` }} />
              </div>
              <div style={{ 
                fontSize: 10, 
                color: C.ice, 
                opacity: 0.7, 
                textAlign: "center",
                width: "100%",            // Ocupa a largura total do container
                whiteSpace: "nowrap",     // Não deixa o texto quebrar linha
                overflow: "hidden",       // Esconde o excesso
                textOverflow: "ellipsis"  // Coloca as reticências (...) caso passe do limite
              }}>
                {f.name}
              </div>
            </div>
          ))}
        </div>
      </div>

      <GearSep label="SESSÕES ATIVAS" />

      {SESSIONS.map(s => (
        <div key={s.id} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, overflow: "hidden", position: "relative" }}>
          <div style={{ position: "absolute", right: 0, top: 0, width: 3, height: "100%", background: `linear-gradient(180deg, ${s.accentGrad})` }} />
          <div style={{ padding: "12px 14px 10px", background: `linear-gradient(135deg, ${C.surface} 60%, ${s.cardBg})` }}>
            <Badge color={s.badgeColor} textColor={s.badgeText}><Dot color={s.dotColor} />{s.badge}</Badge>
            <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 17, fontWeight: 700, color: C.white, marginTop: 6, marginBottom: 3 }}>{s.title}</div>
            <div style={{ fontSize: 11, color: C.ice, opacity: 0.65 }}>{s.meta}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", borderTop: `1px solid ${C.border}` }}>
            <div style={{ display: "flex" }}>
              {s.players.map((p, i) => {
                const f = FRIENDS.find(x => x.initials === p);
                return <div key={i} style={{ width: 26, height: 26, borderRadius: 6, background: f?.bg || C.surface2, marginLeft: i === 0 ? 0 : -7, border: `1.5px solid ${C.void}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: 10, color: C.white }}>{p}</div>;
              })}
              {s.extra > 0 && <div style={{ width: 26, height: 26, borderRadius: 6, background: C.surface2, marginLeft: -7, border: `1.5px solid ${C.void}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: C.ice }}>+{s.extra}</div>}
            </div>
            <Btn onClick={() => goTo("session", s.id)} bg={s.btnBg}>{s.btnLabel}</Btn>
          </div>
        </div>
      ))}
      <div style={{ height: 8 }} />
    </div>
  );
}

function SquadsScreen({ goTo }) {
  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
      <Btn bg={C.purple} style={{ width: "100%", padding: "10px", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }} onClick={() => {}}>
        <IcoPlus /> Criar novo Squad
      </Btn>
      <GearSep label="MEUS SQUADS" />
      {SQUADS.map(sq => (
        <div key={sq.id} onClick={() => goTo("squad", sq.id)} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: "14px 16px", cursor: "pointer", display: "flex", gap: 14, alignItems: "center" }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: sq.bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: 14, color: C.white, flexShrink: 0 }}>{sq.tag}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
              <div style={{ fontWeight: 500, fontSize: 14, color: C.white }}>{sq.name}</div>
              {sq.owned && <div style={{ display: "flex", gap: 2 }}><IcoShield /></div>}
            </div>
            <div style={{ fontSize: 11, color: C.ice, opacity: 0.6 }}>{sq.game}  ·  {sq.members} membros</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 4, justifyContent: "flex-end", marginBottom: 4 }}>
              <Dot color="#4ade80" />
              <span style={{ fontSize: 11, color: "#4ade80", fontWeight: 600 }}>{sq.active}</span>
            </div>
            <div style={{ fontSize: 10, color: C.ice, opacity: 0.45 }}>{sq.rank}</div>
          </div>
        </div>
      ))}
      <GearSep label="EXPLORAR" />
      {[
        { tag: "BR5", name: "BR5 Competitivo", game: "CS2", members: 42, active: 15, bg: "#1a1a2a" },
        { tag: "APX", name: "Apex Hunters", game: "Apex", members: 31, active: 8, bg: "#1a1218" },
      ].map((sq, i) => (
        <div key={i} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: "14px 16px", cursor: "pointer", display: "flex", gap: 14, alignItems: "center" }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: sq.bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: 14, color: C.white, flexShrink: 0 }}>{sq.tag}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 500, fontSize: 14, color: C.white, marginBottom: 3 }}>{sq.name}</div>
            <div style={{ fontSize: 11, color: C.ice, opacity: 0.6 }}>{sq.game}  ·  {sq.members} membros</div>
          </div>
          <Btn bg={C.surface2} style={{ border: `1px solid ${C.border}`, fontSize: 11, padding: "5px 12px" }}>Entrar</Btn>
        </div>
      ))}
      <div style={{ height: 8 }} />
    </div>
  );
}

function CommsScreen({ goTo }) {
  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
      <SectionLabel>Conversas recentes</SectionLabel>
      {MESSAGES.map(m => (
        <div key={m.id} onClick={() => goTo("chat", m.id)} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: "11px 13px", display: "flex", gap: 11, alignItems: "flex-start", cursor: "pointer" }}>
          <Av initials={m.initials} bg={m.bg} size={40} radius={10} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 3 }}>
              <span style={{ fontSize: 13, fontWeight: 500, color: C.white }}>{m.name}</span>
              <span style={{ fontSize: 10, color: C.ice, opacity: 0.5 }}>{m.time}</span>
            </div>
            <div style={{ fontSize: 12, color: C.ice, opacity: 0.65, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.text}</div>
          </div>
          {m.unread > 0 && (
            <div style={{ minWidth: 18, height: 18, borderRadius: 5, background: C.purple, fontSize: 10, fontWeight: 700, color: C.white, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 4px", alignSelf: "center" }}>{m.unread}</div>
          )}
        </div>
      ))}
      <div style={{ height: 8 }} />
    </div>
  );
}

function ProfileScreen() {
  const [stars, setStars] = useState(4);
  const stats = [
    { label: "Partidas", value: "347" }, { label: "Vitórias", value: "198" },
    { label: "Win Rate", value: "57%" }, { label: "Ranking", value: "#124" },
  ];
  const badges = [
    { label: "Clutch King", color: C.purple }, { label: "Night Owl", color: "#1a1a35" },
    { label: "Squad Leader", color: C.sapphire }, { label: "500 Wins", color: "#1a2a1a" },
  ];
  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ position: "relative" }}>
          <Av initials="EU" bg={C.purple} size={64} radius={16} />
          <div style={{ position: "absolute", inset: -2, borderRadius: 17, border: `2px solid ${C.purpleLight}` }} />
          <div style={{ position: "absolute", bottom: -2, right: -2, width: 12, height: 12, borderRadius: 4, background: "#4ade80", border: `2px solid ${C.void}` }} />
        </div>
        <div>
          <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 22, fontWeight: 700, color: C.white }}>SeuNick</div>
          <div style={{ fontSize: 11, color: C.ice, opacity: 0.6, marginBottom: 6 }}>Platina II  ·  Ativo agora</div>
          <div style={{ display: "flex", gap: 2 }}>
            {[1, 2, 3, 4, 5].map(i => <span key={i} onClick={() => setStars(i)} style={{ cursor: "pointer" }}><IcoStar filled={i <= stars} /></span>)}
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {stats.map(s => (
          <div key={s.label} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 12px" }}>
            <div style={{ fontSize: 10, color: C.ice, opacity: 0.5, textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 22, fontWeight: 700, color: C.white }}>{s.value}</div>
          </div>
        ))}
      </div>

      <GearSep label="CONQUISTAS" />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {badges.map(b => (
          <div key={b.label} style={{ background: b.color, border: `1px solid ${C.border}`, borderRadius: 8, padding: "5px 12px", fontSize: 11, fontWeight: 600, color: C.white }}>{b.label}</div>
        ))}
      </div>

      <GearSep label="JOGOS FAVORITOS" />
      {["Valorant", "Minecraft", "League of Legends"].map(g => (
        <div key={g} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 30, height: 30, borderRadius: 7, background: C.surface2, display: "flex", alignItems: "center", justifyContent: "center" }}><IcoGamepad /></div>
          <span style={{ fontSize: 13, color: C.ice }}>{g}</span>
        </div>
      ))}
      <div style={{ height: 8 }} />
    </div>
  );
}

function ChatScreen({ userId, goBack }) {
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState(CHAT_DATA[userId]?.messages || []);
  const data = CHAT_DATA[userId];
  if (!data) return null;
  const friend = FRIENDS.find(f => f.id === userId);
  const statusColor = STATUS_COLOR[friend?.status] || C.ice;

  const send = () => {
    if (!input.trim()) return;
    setMsgs([...msgs, { from: "me", text: input }]);
    setInput("");
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: "10px 0 16px" }}>
          <div style={{ position: "relative" }}>
            <Av initials={data.initials} bg={data.bg} size={56} radius={14} />
            <div style={{ position: "absolute", inset: -2, borderRadius: 15, border: `2px solid ${statusColor}` }} />
          </div>
          <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 18, fontWeight: 700, color: C.white }}>{data.name}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: C.ice, opacity: 0.6 }}>
            <Dot color={statusColor} /> {data.game}
          </div>
        </div>
        {msgs.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.from === "me" ? "flex-end" : "flex-start" }}>
            <div style={{
              maxWidth: "72%", padding: "8px 12px", borderRadius: m.from === "me" ? "12px 12px 4px 12px" : "12px 12px 12px 4px",
              background: m.from === "me" ? C.purple : C.surface2,
              border: `1px solid ${m.from === "me" ? "rgba(127,119,221,0.3)" : C.border}`,
              fontSize: 13, color: C.white, lineHeight: 1.5,
            }}>{m.text}</div>
          </div>
        ))}
        <div style={{ height: 4 }} />
      </div>
      <div style={{ padding: "10px 16px 14px", borderTop: `1px solid ${C.border}`, display: "flex", gap: 8 }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Mensagem..." style={{ flex: 1, background: C.surface2, border: `1px solid ${C.border}`, borderRadius: 10, padding: "9px 13px", fontSize: 13, color: C.white, outline: "none", fontFamily: "'DM Sans',sans-serif" }} />
        <div onClick={send} style={{ width: 38, height: 38, borderRadius: 10, background: C.purple, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <svg width="16" height="16" fill="none" stroke={C.white} strokeWidth="2.2" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        </div>
      </div>
    </div>
  );
}

function SessionScreen({ sessionId, goBack }) {
  const s = SESSIONS.find(x => x.id === sessionId) || SESSIONS[0];
  const [micOn, setMic] = useState(true);
  const [headOn, setHead] = useState(true);
  const sessionFriends = FRIENDS.slice(0, s.players.length + s.extra).map((f, i) => ({ ...f, speaking: i === 0 }));
  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ background: `linear-gradient(135deg, ${C.surface} 30%, ${s.cardBg})`, border: `1px solid ${C.border}`, borderRadius: 14, padding: "16px" }}>
        <Badge color={s.badgeColor} textColor={s.badgeText}><Dot color={s.dotColor} />{s.badge}</Badge>
        <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 22, fontWeight: 700, color: C.white, marginTop: 8 }}>{s.title}</div>
        <div style={{ fontSize: 12, color: C.ice, opacity: 0.65, marginTop: 4 }}>{s.meta}</div>
      </div>

      <GearSep label="JOGADORES" />
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {sessionFriends.map((f, i) => (
          <div key={f.id} style={{ background: f.speaking ? `${C.purple}22` : C.surface, border: `1px solid ${f.speaking ? C.purpleLight + "55" : C.border}`, borderRadius: 12, padding: "10px 14px", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ position: "relative" }}>
              <Av initials={f.initials} bg={f.bg} size={38} radius={9} />
              {f.speaking && <div style={{ position: "absolute", inset: -2, borderRadius: 10, border: `2px solid ${C.purpleLight}` }} />}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: C.white }}>{f.name}</div>
              <div style={{ fontSize: 11, color: C.ice, opacity: 0.55, marginTop: 1 }}>{f.speaking ? "falando agora..." : STATUS_LABEL[f.status]}</div>
            </div>
            {f.speaking && <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.purpleLight }} />}
          </div>
        ))}
      </div>

      <GearSep label="CONTROLES DE VOZ" />
      <div style={{ display: "flex", gap: 10 }}>
        <div onClick={() => setMic(!micOn)} style={{ flex: 1, background: micOn ? `${C.purple}33` : C.surface, border: `1px solid ${micOn ? C.purpleLight + "55" : C.border}`, borderRadius: 12, padding: "14px", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: "pointer" }}>
          <IcoMic on={micOn} />
          <span style={{ fontSize: 11, color: micOn ? C.purpleLight : C.ice, opacity: micOn ? 1 : 0.5 }}>{micOn ? "Mic ligado" : "Mic mudo"}</span>
        </div>
        <div onClick={() => setHead(!headOn)} style={{ flex: 1, background: headOn ? `#4ade8022` : C.surface, border: `1px solid ${headOn ? "#4ade8055" : C.border}`, borderRadius: 12, padding: "14px", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: "pointer" }}>
          <IcoHead on={headOn} />
          <span style={{ fontSize: 11, color: headOn ? "#4ade80" : C.ice, opacity: headOn ? 1 : 0.5 }}>{headOn ? "Áudio on" : "Áudio off"}</span>
        </div>
      </div>

      <Btn bg={C.sapphire} style={{ width: "100%", padding: 12, fontSize: 13 }} onClick={goBack}>Entrar na sessão</Btn>
      <div style={{ height: 8 }} />
    </div>
  );
}

function SquadDetailScreen({ squadId, goBack }) {
  const sq = SQUADS.find(s => s.id === squadId) || SQUADS[0];
  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: "8px 0 12px" }}>
        <div style={{ width: 64, height: 64, borderRadius: 16, background: sq.bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: 22, color: C.white }}>{sq.tag}</div>
        <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 22, fontWeight: 700, color: C.white }}>{sq.name}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Badge color={sq.bg} textColor={C.ice}>{sq.game}</Badge>
          {sq.rank !== "—" && <Badge color={C.surface2} textColor={C.purpleLight}>{sq.rank}</Badge>}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {[{ label: "Membros", val: sq.members }, { label: "Online", val: sq.active }, { label: "Partidas", val: "89" }, { label: "Win Rate", val: "62%" }].map(s => (
          <div key={s.label} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 12px" }}>
            <div style={{ fontSize: 10, color: C.ice, opacity: 0.5, textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 22, fontWeight: 700, color: C.white }}>{s.val}</div>
          </div>
        ))}
      </div>

      <GearSep label="MEMBROS ONLINE" />
      {FRIENDS.slice(0, sq.active).map(f => (
        <div key={f.id} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 11, padding: "9px 13px", display: "flex", alignItems: "center", gap: 11 }}>
          <Av initials={f.initials} bg={f.bg} size={34} radius={8} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: C.white }}>{f.name}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: STATUS_COLOR[f.status] }}><Dot color={STATUS_COLOR[f.status]} />{STATUS_LABEL[f.status]}</div>
        </div>
      ))}

      {!sq.owned && <Btn bg={C.purple} style={{ width: "100%", padding: 12, fontSize: 13 }} onClick={goBack}>Solicitar entrada</Btn>}
      <div style={{ height: 8 }} />
    </div>
  );
}

function FindScreen({ goBack }) {
  const [step, setStep] = useState(0);
  const games = ["Valorant", "CS2", "Minecraft", "LoL", "Apex", "Fortnite"];
  const [sel, setSel] = useState(null);
  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 14 }}>
      {step === 0 && <>
        <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 20, fontWeight: 700, color: C.white }}>Qual jogo?</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {games.map(g => (
            <div key={g} onClick={() => { setSel(g); setStep(1); }} style={{ background: sel === g ? `${C.purple}44` : C.surface, border: `1px solid ${sel === g ? C.purpleLight : C.border}`, borderRadius: 12, padding: "14px 12px", cursor: "pointer", display: "flex", flexDirection: "column", gap: 6, alignItems: "center" }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: C.surface2, display: "flex", alignItems: "center", justifyContent: "center" }}><IcoGamepad /></div>
              <span style={{ fontSize: 13, fontWeight: 500, color: C.white, textAlign: "center" }}>{g}</span>
            </div>
          ))}
        </div>
      </>}
      {step === 1 && <>
        <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 20, fontWeight: 700, color: C.white }}>Tipo de partida?</div>
        <div style={{ fontSize: 13, color: C.ice, opacity: 0.6 }}>{sel}</div>
        {["Ranked", "Casual", "Treino", "Torneio"].map(t => (
          <div key={t} onClick={() => setStep(2)} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: "14px 16px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 14, fontWeight: 500, color: C.white }}>{t}</span>
            <svg width="16" height="16" fill="none" stroke={C.ice} strokeWidth="2" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
          </div>
        ))}
      </>}
      {step === 2 && <>
        <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 20, fontWeight: 700, color: C.white }}>Buscando squad...</div>
        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: "20px", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <div style={{ width: 60, height: 60, borderRadius: 16, background: `${C.purple}33`, border: `2px solid ${C.purpleLight}55`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <IcoSquad color={C.purpleLight} />
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 14, fontWeight: 500, color: C.white, marginBottom: 4 }}>3 squads compatíveis</div>
            <div style={{ fontSize: 12, color: C.ice, opacity: 0.55 }}>{sel} · Ranked</div>
          </div>
          {SESSIONS.slice(0, 2).map(s => (
            <div key={s.id} style={{ width: "100%", background: C.surface2, border: `1px solid ${C.border}`, borderRadius: 10, padding: "11px 13px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: C.white, marginBottom: 2 }}>{s.players.join(", ")}</div>
                <div style={{ fontSize: 11, color: C.ice, opacity: 0.55 }}>{s.meta.split("·")[0].trim()}</div>
              </div>
              <Btn bg={C.sapphire} style={{ fontSize: 11, padding: "5px 12px" }}>Entrar</Btn>
            </div>
          ))}
        </div>
      </>}
    </div>
  );
}

// ─── TOP BAR per screen ───────────────────────────────────────────────────────
const TOP_BARS = {
  home: { title: <><span style={{ color: C.white }}>AR</span><span style={{ color: C.purpleLight }}>ENA</span></>, right: "icons" },
  squads: { title: "SQUADS", right: null },
  comms: { title: "COMMS", right: null },
  profile: { title: "PERFIL", right: null },
  chat: { back: true, right: "voice" },
  session: { back: true, right: null },
  squad: { back: true, right: null },
  find: { back: true, title: "BUSCAR SQUAD", right: null },
};

const NAV_TABS = [
  { id: "home", Icon: IcoHome, label: "Início" },
  { id: "squads", Icon: IcoSquad, label: "Squads" },
  { id: "comms", Icon: IcoMsg, label: "Comms" },
  { id: "profile", Icon: IcoUser, label: "Perfil" },
];

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("home");
  const [overlay, setOverlay] = useState(null); // { screen, id }

  const goTo = (screen, id) => setOverlay({ screen, id });
  const goBack = () => setOverlay(null);

  const activeScreen = overlay?.screen || tab;
  const barCfg = TOP_BARS[activeScreen] || TOP_BARS.home;

  const getScreenTitle = () => {
    if (activeScreen === "chat") {
      const f = FRIENDS.find(f => f.id === overlay?.id);
      return f ? <>{f.initials} <span style={{ color: C.ice, opacity: 0.6, fontSize: 14 }}>{f.name}</span></> : "CHAT";
    }
    if (activeScreen === "squad") {
      const sq = SQUADS.find(s => s.id === overlay?.id);
      return sq ? sq.tag : "SQUAD";
    }
    if (activeScreen === "session") {
      const s = SESSIONS.find(s => s.id === overlay?.id);
      return s ? "SESSÃO" : "SESSÃO";
    }
    return barCfg.title || activeScreen.toUpperCase();
  };

  return (
    <>
      <style>{fonts}</style>
      <style>{`* { margin:0; padding:0; box-sizing:border-box; } body { background:transparent; font-family:'DM Sans',sans-serif; display:flex; justify-content:center; padding:1rem 0; } ::-webkit-scrollbar { display:none; } input::placeholder { color: ${C.ice}55; } input { caret-color: ${C.purpleLight}; }`}</style>
      <div style={{ width: 340, background: C.void, borderRadius: 36, border: `1.5px solid ${C.border}`, overflow: "hidden", height: 680, display: "flex", flexDirection: "column", position: "relative" }}>
        {/* notch */}
        <div style={{ width: 80, height: 22, background: C.void, borderRadius: "0 0 14px 14px", border: `1.5px solid ${C.border}`, borderTop: "none", position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", zIndex: 10 }} />

        {/* status bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 20px 6px", fontSize: 11, color: C.ice, fontWeight: 500 }}>
          <span>21:42</span>
          <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M1 6s4-4 11-4 11 4 11 4M5 10s3-3 7-3 7 3 7 3m-4 4s1-1 3-1 3 1 3 1m-6 4h.01"/></svg>
            <svg width="20" height="10" viewBox="0 0 20 10" fill="currentColor"><rect x=".5" y=".5" width="16" height="9" rx="2.5" stroke="currentColor" strokeOpacity=".35" fill="none"/><rect x="1.5" y="1.5" width="12" height="7" rx="2" fill="currentColor" opacity=".9"/><path d="M18 3.5v3a1.5 1.5 0 0 0 0-3z" opacity=".5"/></svg>
          </div>
        </div>

        {/* top bar */}
        <div style={{ padding: "10px 20px 10px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${C.border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {barCfg.back && <div onClick={goBack} style={{ cursor: "pointer", display: "flex", alignItems: "center" }}><IcoBack /></div>}
            <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 20, fontWeight: 700, color: C.white, letterSpacing: 1 }}>{getScreenTitle()}</div>
          </div>
          <div style={{ display: "flex", gap: 7 }}>
            {barCfg.right === "icons" && <>
              <IconBtn><IcoSearch /></IconBtn>
              <IconBtn badge><IcoBell /></IconBtn>
            </>}
          </div>
        </div>

        {/* screen */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {activeScreen === "home" && <HomeScreen goTo={goTo} />}
          {activeScreen === "squads" && <SquadsScreen goTo={goTo} />}
          {activeScreen === "comms" && <CommsScreen goTo={goTo} />}
          {activeScreen === "profile" && <ProfileScreen />}
          {activeScreen === "chat" && <ChatScreen userId={overlay?.id} goBack={goBack} />}
          {activeScreen === "session" && <SessionScreen sessionId={overlay?.id} goBack={goBack} />}
          {activeScreen === "squad" && <SquadDetailScreen squadId={overlay?.id} goBack={goBack} />}
          {activeScreen === "find" && <FindScreen goBack={goBack} />}
        </div>

        {/* bottom nav — hide on overlay screens */}
        {!overlay && (
          <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", padding: "10px 8px 16px", borderTop: `1px solid ${C.border}`, background: C.void }}>
            {NAV_TABS.map(({ id, Icon, label }, i) => {
              const active = tab === id;
              const hasPip = (id === "squads" || id === "comms");
              if (i === 1) return (
                <div key="center-wrap" style={{ display: "contents" }}>
                  <NavItem id={id} Icon={Icon} label={label} active={active} hasPip={hasPip} onClick={() => setTab(id)} />
                  <div onClick={() => goTo("find")} style={{ width: 46, height: 46, borderRadius: 12, background: C.purple, display: "flex", alignItems: "center", justifyContent: "center", marginTop: -8, border: `2px solid rgba(127,119,221,0.3)`, cursor: "pointer" }}><IcoPlus /></div>
                </div>
              );
              return <NavItem key={id} id={id} Icon={Icon} label={label} active={active} hasPip={hasPip} onClick={() => setTab(id)} />;
            })}
          </div>
        )}
      </div>
    </>
  );
}

function NavItem({ id, Icon, label, active, hasPip, onClick }) {
  return (
    <div onClick={onClick} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, cursor: "pointer", padding: "4px 10px", borderRadius: 8, position: "relative" }}>
      <Icon color={active ? C.purpleLight : C.ice} />
      <span style={{ fontSize: 9, fontWeight: 600, letterSpacing: "0.5px", color: active ? C.purpleLight : C.ice, opacity: active ? 1 : 0.45, textTransform: "uppercase" }}>{label}</span>
      {hasPip && !active && <div style={{ position: "absolute", top: 2, right: 6, width: 5, height: 5, borderRadius: "50%", background: C.purpleLight }} />}
    </div>
  );
}