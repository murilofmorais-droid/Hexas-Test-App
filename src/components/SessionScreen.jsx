import React, { useState } from "react";
import { C, SESSIONS, FRIENDS, STATUS_LABEL, STATUS_COLOR } from "../constants";
import { Badge, Dot, GearSep, Av, Btn } from "./Helpers";
import { IcoMic, IcoHead } from "./Icons";

export function SessionScreen({ sessionId, goBack }) {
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
        {sessionFriends.map((f) => (
          <div key={f.id} style={{ background: f.speaking ? `${C.purple}22` : C.surface, border: `1px solid ${f.speaking ? C.purpleLight + "55" : C.border}`, borderRadius: 12, padding: "10px 14px", display: "flex", alignItems: "center", gap: 12 }}>
            <Av initials={f.initials} bg={f.bg} size={38} radius={9} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: C.white }}>{f.name}</div>
              <div style={{ fontSize: 11, color: C.ice, opacity: 0.55, marginTop: 1 }}>{f.speaking ? "falando agora..." : STATUS_LABEL[f.status]}</div>
            </div>
          </div>
        ))}
      </div>

      <GearSep label="CONTROLES DE VOZ" />
      <div style={{ display: "flex", gap: 10 }}>
        <div onClick={() => setMic(!micOn)} style={{ flex: 1, background: micOn ? `${C.purple}33` : C.surface, border: `1px solid ${micOn ? C.purpleLight + "55" : C.border}`, borderRadius: 12, padding: "14px", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: "pointer" }}>
          <IcoMic on={micOn} />
          <span style={{ fontSize: 11, color: micOn ? C.purpleLight : C.ice }}>{micOn ? "Mic ligado" : "Mic mudo"}</span>
        </div>
        <div onClick={() => setHead(!headOn)} style={{ flex: 1, background: headOn ? `#4ade8022` : C.surface, border: `1px solid ${headOn ? "#4ade8055" : C.border}`, borderRadius: 12, padding: "14px", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: "pointer" }}>
          <IcoHead on={headOn} />
          <span style={{ fontSize: 11, color: headOn ? "#4ade80" : C.ice }}>{headOn ? "Áudio on" : "Áudio off"}</span>
        </div>
      </div>
      <Btn bg={C.sapphire} style={{ width: "100%", padding: 12, fontSize: 13 }} onClick={goBack}>Entrar na sessão</Btn>
    </div>
  );
}
