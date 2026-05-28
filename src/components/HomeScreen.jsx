import React from "react";
import { C, FRIENDS, SESSIONS } from "../constants";
import { Av, Badge, Dot, SectionLabel, GearSep, Btn } from "./Helpers";
import { IcoPlay, IcoPlus } from "./Icons";

export function HomeScreen({ goTo }) {
  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
      <div onClick={() => goTo("find")} style={{ background: `linear-gradient(135deg, ${C.purple} 0%, #26215C 100%)`, border: `1px solid rgba(127,119,221,0.3)`, borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
        <div>
          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "1px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", marginBottom: 4 }}>Ação rápida</div>
          <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 20, fontWeight: 700, color: C.white }}>BUSCAR SQUAD</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>3 jogadores online agora</div>
        </div>
        <div style={{ width: 44, height: 44, borderRadius: 10, background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}><IcoPlay /></div>
      </div>

      <div>
        <SectionLabel>Online agora</SectionLabel>
        <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 2 }}>
          {FRIENDS.map(f => (
            <div key={f.id} onClick={() => goTo("chat", f.id)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5, minWidth: 52, cursor: "pointer" }}>
              <div style={{ position: "relative" }}>
                <Av initials={f.initials} bg={f.bg} size={44} radius={12} />
                <div style={{ position: "absolute", inset: -2, borderRadius: 13, border: `2px solid ${f.status === "gaming" ? C.purpleLight : f.status === "online" ? "#4ade80" : "#facc15"}` }} />
                <div style={{ position: "absolute", bottom: -2, right: -2, width: 10, height: 10, borderRadius: 3, background: f.status === "gaming" ? C.purpleLight : f.status === "online" ? "#4ade80" : "#facc15", border: `2px solid ${C.void}` }} />
              </div>
              <div style={{ fontSize: 10, color: C.ice, opacity: 0.7, textAlign: "center" }}>{f.name}</div>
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
    </div>
  );
}
