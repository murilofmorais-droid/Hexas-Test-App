import React from "react";
import { C } from "../constants";

export const Av = ({ initials, bg = C.purple, size = 38, radius = 9, style = {} }) => (
  <div style={{
    width: size, height: size, borderRadius: radius, background: bg, flexShrink: 0,
    fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: size * 0.37,
    display: "flex", alignItems: "center", justifyContent: "center", color: C.white,
    ...style,
  }}>{initials}</div>
);

export const Badge = ({ children, color = C.purple, textColor = C.purpleLight }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 5,
    background: `${color}55`, border: `1px solid ${textColor}66`,
    borderRadius: 4, padding: "2px 8px", fontSize: 10,
    color: textColor, fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase",
  }}>{children}</span>
);

export const Dot = ({ color }) => (
  <div style={{ width: 6, height: 6, borderRadius: "50%", background: color, boxShadow: `0 0 5px ${color}` }} />
);

export const SectionLabel = ({ children }) => (
  <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "1.2px", color: C.ice, opacity: 0.45, textTransform: "uppercase", marginBottom: 8, padding: "0 2px" }}>{children}</div>
);

export const GearSep = ({ label }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 10, color: C.ice, opacity: 0.3, fontWeight: 600, letterSpacing: ".8px", textTransform: "uppercase" }}>
    <div style={{ flex: 1, height: 1, background: C.border }} />
    {label}
    <div style={{ flex: 1, height: 1, background: C.border }} />
  </div>
);

export const Btn = ({ children, onClick, bg = C.purple, style = {} }) => (
  <button onClick={onClick} style={{
    background: bg, border: "none", borderRadius: 7, padding: "6px 14px",
    fontSize: 12, fontWeight: 600, color: C.white, cursor: "pointer",
    fontFamily: "'DM Sans',sans-serif", letterSpacing: "0.3px", ...style,
  }}>{children}</button>
);

export const IconBtn = ({ children, onClick, badge = false }) => (
  <div onClick={onClick} style={{
    width: 34, height: 34, borderRadius: 8, background: C.surface2,
    border: `1px solid ${C.border}`, display: "flex", alignItems: "center",
    justifyContent: "center", cursor: "pointer", position: "relative",
  }}>
    {children}
    {badge && <div style={{ position: "absolute", top: 4, right: 4, width: 6, height: 6, borderRadius: "50%", background: C.purpleLight, border: `1.5px solid ${C.void}` }} />}
  </div>
);
