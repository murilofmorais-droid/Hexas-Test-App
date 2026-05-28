import React from "react";
import { C, MESSAGES } from "../constants";
import { SectionLabel, Av } from "./Helpers";

export function CommsScreen({ goTo }) {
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
    </div>
  );
}
