import React from "react";
import { C, SQUADS } from "../constants";
import { GearSep, Btn, Dot } from "./Helpers";
import { IcoPlus, IcoShield, IcoGamepad } from "./Icons";

export function SquadsScreen({ goTo }) {
  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
      <Btn bg={C.purple} style={{ width: "100%", padding: "10px", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
        <IcoPlus /> Criar novo Squad
      </Btn>
      <GearSep label="MEUS SQUADS" />
      {SQUADS.map(sq => (
        <div key={sq.id} onClick={() => goTo("squad", sq.id)} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: "14px 16px", cursor: "pointer", display: "flex", gap: 14, alignItems: "center" }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: sq.bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: 14, color: C.white, flexShrink: 0 }}>{sq.tag}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
              <div style={{ fontWeight: 500, fontSize: 14, color: C.white }}>{sq.name}</div>
              {sq.owned && <IcoShield />}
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
    </div>
  );
}
