import React, { useState } from "react";
import { C, SESSIONS } from "../constants";
import { Btn } from "./Helpers";
import { IcoGamepad, IcoSquad } from "./Icons";

export function FindScreen({ goBack }) {
  const [step, setStep] = useState(0);
  const games = ["Valorant", "CS2", "Minecraft", "LoL"];
  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 14 }}>
      {step === 0 && (
        <>
          <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 20, fontWeight: 700, color: C.white }}>Qual jogo?</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {games.map(g => (
              <div key={g} onClick={() => setStep(1)} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: "14px 12px", cursor: "pointer", display: "flex", flexDirection: "column", gap: 6, alignItems: "center" }}>
                <IcoGamepad />
                <span style={{ fontSize: 13, fontWeight: 500, color: C.white }}>{g}</span>
              </div>
            ))}
          </div>
        </>
      )}
      {step === 1 && (
        <div style={{ textAlign: "center", padding: "20px" }}>
          <IcoSquad color={C.purpleLight} />
          <div style={{ color: C.white, marginTop: 10 }}>Buscando o melhor Squad para você...</div>
        </div>
      )}
    </div>
  );
}
