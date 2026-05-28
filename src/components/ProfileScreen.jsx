import React, { useState } from "react";
import { C } from "../constants";
import { Av, GearSep } from "./Helpers";
import { IcoStar, IcoGamepad } from "./Icons";

export function ProfileScreen() {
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
    </div>
  );
}
