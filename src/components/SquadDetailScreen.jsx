import React from "react";
import { C, SQUADS, FRIENDS, STATUS_COLOR, STATUS_LABEL } from "../constants";
import { Badge, GearSep, Av, Btn, Dot } from "./Helpers";

export function SquadDetailScreen({ squadId, goBack }) {
  const sq = SQUADS.find(s => s.id === squadId) || SQUADS[0];
  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: "8px 0 12px" }}>
        <div style={{ width: 64, height: 64, borderRadius: 16, background: sq.bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: 22, color: C.white }}>{sq.tag}</div>
        <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 22, fontWeight: 700, color: C.white }}>{sq.name}</div>
      </div>

      <GearSep label="MEMBROS ONLINE" />
      {FRIENDS.slice(0, sq.active).map(f => (
        <div key={f.id} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 11, padding: "9px 13px", display: "flex", alignItems: "center", gap: 11 }}>
          <Av initials={f.initials} bg={f.bg} size={34} radius={8} />
          <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 500, color: C.white }}>{f.name}</div></div>
          <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: STATUS_COLOR[f.status] }}><Dot color={STATUS_COLOR[f.status]} />{STATUS_LABEL[f.status]}</div>
        </div>
      ))}
    </div>
  );
}
