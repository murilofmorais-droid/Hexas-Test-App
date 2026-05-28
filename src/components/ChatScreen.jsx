import React, { useState } from "react";
import { C, CHAT_DATA, FRIENDS, STATUS_COLOR } from "../constants";
import { Av, Dot } from "./Helpers";

export function ChatScreen({ userId }) {
  const data = CHAT_DATA[userId];
  if (!data) return null;
  
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState(data.messages || []);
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
          <Av initials={data.initials} bg={data.bg} size={56} radius={14} />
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
      </div>
      <div style={{ padding: "10px 16px 14px", borderTop: `1px solid ${C.border}`, display: "flex", gap: 8 }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Mensagem..." style={{ flex: 1, background: C.surface2, border: `1px solid ${C.border}`, borderRadius: 10, padding: "9px 13px", fontSize: 13, color: C.white, outline: "none" }} />
        <div onClick={send} style={{ width: 38, height: 38, borderRadius: 10, background: C.purple, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <svg width="16" height="16" fill="none" stroke={C.white} strokeWidth="2.2" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        </div>
      </div>
    </div>
  );
}
