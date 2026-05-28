import React, { useState } from "react";
import { C, fonts, FRIENDS, SQUADS, SESSIONS } from "./constants";
import { IconBtn } from "./components/Helpers";
import { IcoHome, IcoSquad, IcoMsg, IcoUser, IcoPlus, IcoSearch, IcoBell, IcoBack } from "./components/Icons";

// Importando as telas separadas
import { HomeScreen } from "./components/HomeScreen";
import { SquadsScreen } from "./components/SquadsScreen";
import { CommsScreen } from "./components/CommsScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { ChatScreen } from "./components/ChatScreen";
import { SessionScreen } from "./components/SessionScreen";
import { SquadDetailScreen } from "./components/SquadDetailScreen";
import { FindScreen } from "./components/FindScreen";

const TOP_BARS = {
  home: { title: "ARENA", right: "icons" },
  squads: { title: "SQUADS", right: null },
  comms: { title: "COMMS", right: null },
  profile: { title: "PERFIL", right: null },
  chat: { back: true, right: null },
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

export default function App() {
  const [tab, setTab] = useState("home");
  const [overlay, setOverlay] = useState(null);

  const goTo = (screen, id) => setOverlay({ screen, id });
  const goBack = () => setOverlay(null);

  const activeScreen = overlay?.screen || tab;
  const barCfg = TOP_BARS[activeScreen] || TOP_BARS.home;

  const getScreenTitle = () => {
    if (activeScreen === "chat") {
      const f = FRIENDS.find(x => x.id === overlay?.id);
      return f ? f.name : "CHAT";
    }
    if (activeScreen === "squad") {
      const sq = SQUADS.find(x => x.id === overlay?.id);
      return sq ? sq.tag : "SQUAD";
    }
    return barCfg.title || activeScreen.toUpperCase();
  };

  return (
    <>
      <style>{fonts}</style>
      <div style={{ width: 340, background: C.void, borderRadius: 36, border: `1.5px solid ${C.border}`, overflow: "hidden", height: 680, display: "flex", flexDirection: "column", position: "relative" }}>
        
        {/* Barra de Status (Bateria/Hora) */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 20px 6px", fontSize: 11, color: C.ice, fontWeight: 500 }}>
          <span>21:42</span>
          <div style={{ display: "flex", gap: 5 }}>🔋</div>
        </div>

        {/* Top Bar dinâmica */}
        <div style={{ padding: "10px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${C.border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {barCfg.back && <div onClick={goBack} style={{ cursor: "pointer" }}><IcoBack /></div>}
            <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 20, fontWeight: 700, color: C.white }}>{getScreenTitle()}</div>
          </div>
          {barCfg.right === "icons" && (
            <div style={{ display: "flex", gap: 7 }}>
              <IconBtn><IcoSearch /></IconBtn>
              <IconBtn badge><IcoBell /></IconBtn>
            </div>
          )}
        </div>

        {/* Renderização condicional das Telas Modulares */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {activeScreen === "home" && <HomeScreen goTo={goTo} />}
          {activeScreen === "squads" && <SquadsScreen goTo={goTo} />}
          {activeScreen === "comms" && <CommsScreen goTo={goTo} />}
          {activeScreen === "profile" && <ProfileScreen />}
          {activeScreen === "chat" && <ChatScreen userId={overlay?.id} />}
          {activeScreen === "session" && <SessionScreen sessionId={overlay?.id} goBack={goBack} />}
          {activeScreen === "squad" && <SquadDetailScreen squadId={overlay?.id} goBack={goBack} />}
          {activeScreen === "find" && <FindScreen goBack={goBack} />}
        </div>

        {/* Menu de navegação inferior */}
        {!overlay && (
          <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", padding: "10px 8px 16px", borderTop: `1px solid ${C.border}` }}>
            {NAV_TABS.map(({ id, Icon, label }, i) => {
              const active = tab === id;
              if (i === 1) return (
                <React.Fragment key="center">
                  <div onClick={() => setTab(id)} style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer" }}>
                    <Icon color={active ? C.purpleLight : C.ice} />
                  </div>
                  <div onClick={() => goTo("find")} style={{ width: 46, height: 46, borderRadius: 12, background: C.purple, display: "flex", alignItems: "center", justifyContent: "center", marginTop: -8, cursor: "pointer" }}><IcoPlus /></div>
                </React.Fragment>
              );
              return (
                <div key={id} onClick={() => setTab(id)} style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer" }}>
                  <Icon color={active ? C.purpleLight : C.ice} />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
