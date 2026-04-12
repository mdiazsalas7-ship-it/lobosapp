import React from 'react';

export const LOGO_SRC = "https://i.postimg.cc/YCQvV93C/image.png";

// Colores Institucionales Lobos de Ribas
const SOLID_BLUE = "#1e3a5f";
const GOLD = "#c4a35a";
const DEEP_BLUE = "#0f172a"; 
// El degradado metálico del header
const METAL_BLUE_GRADIENT = "linear-gradient(135deg, #1e3a5f 0%, #0f172a 100%)";

export function WolfLogo({ size = 48 }) {
  return <img src={LOGO_SRC} alt="Lobos de Ribas" style={{ width: size, height: size, objectFit: "contain" }} />;
}

export function Avatar({ src, name, size = 48 }) {
  if (src) return <img src={src} alt={name} style={{ width: size, height: size, borderRadius: "50%", objectFit: "cover", border: `2px solid ${GOLD}` }} />;
  const initials = (name || "?").split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: "#f8f9fa", display: "flex", alignItems: "center", justifyContent: "center", color: GOLD, fontWeight: 700, fontSize: size * 0.38, border: `2px solid ${GOLD}` }}>
      {initials}
    </div>
  );
}

export function StatCard({ label, value, icon, color = GOLD, onClick }) {
  return (
    <div 
      onClick={onClick} 
      style={{ 
        background: "#ffffff", borderRadius: 20, padding: "20px", flex: "1 1 200px", minWidth: 180, 
        border: `2px solid ${GOLD}`, boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
        cursor: onClick ? "pointer" : "default", transition: "all 0.3s ease",
        display: "flex", alignItems: "center", gap: 16, position: "relative", overflow: "hidden"
      }}
    >
      <div style={{
        width: 54, height: 54, borderRadius: 16, background: `${color}15`, 
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 26, border: `1px solid ${GOLD}`, flexShrink: 0
      }}>
        {icon}
      </div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: 11, color: "#666", textTransform: "uppercase", fontWeight: 800, letterSpacing: 0.5, marginBottom: 4 }}>{label}</div>
        <div style={{ fontSize: 34, fontWeight: 900, color: SOLID_BLUE, fontFamily: "'Bebas Neue', sans-serif", letterSpacing: 1, lineHeight: 1 }}>{value}</div>
      </div>
    </div>
  );
}

export function Input({ label, ...props }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ display: "block", fontSize: 12, color: SOLID_BLUE, marginBottom: 4, textTransform: "uppercase", fontWeight: 700 }}>{label}</label>}
      <input {...props} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `2px solid ${GOLD}`, background: "#ffffff", color: "#333", fontSize: 15, outline: "none", boxSizing: "border-box" }} />
    </div>
  );
}

export function Select({ label, options, ...props }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ display: "block", fontSize: 12, color: SOLID_BLUE, marginBottom: 4, textTransform: "uppercase", fontWeight: 700 }}>{label}</label>}
      <select {...props} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `2px solid ${GOLD}`, background: "#ffffff", color: "#333", fontSize: 15, outline: "none" }}>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

export function Btn({ children, variant = "primary", ...props }) {
  let btnBg = METAL_BLUE_GRADIENT; // Azul metálico por defecto
  let btnColor = "#ffffff";
  let btnBorder = "none";

  if (variant === "danger") {
    btnBg = "linear-gradient(135deg, #aa3344 0%, #771122 100%)";
  } else if (variant === "ghost") {
    btnBg = "transparent";
    btnColor = SOLID_BLUE;
    btnBorder = `2px solid ${GOLD}`;
  }

  return (
    <button 
      {...props} 
      style={{ 
        // Usamos background para que el degradado funcione
        background: btnBg, 
        color: btnColor,
        border: btnBorder,
        padding: "12px 24px", 
        borderRadius: 12, 
        fontWeight: "700", 
        fontSize: "14px", 
        cursor: "pointer", 
        letterSpacing: "0.5px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: variant !== "ghost" ? "0 4px 10px rgba(0,0,0,0.2)" : "none",
        transition: "all 0.2s ease",
        // Estas líneas fuerzan a que no se apliquen estilos de navegador
        WebkitAppearance: "none",
        appearance: "none",
        ...(props.style || {}) 
      }}
    >
      {children}
    </button>
  );
}

export function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(15, 23, 42, 0.7)", backdropFilter: "blur(4px)", padding: "20px" }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#ffffff", borderRadius: 20, padding: 28, maxWidth: 520, width: "100%", maxHeight: "85vh", overflow: "auto", border: `3px solid ${GOLD}`, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18, borderBottom: "1px solid #eee", paddingBottom: 10 }}>
          <h3 style={{ margin: 0, color: SOLID_BLUE, fontFamily: "'Bebas Neue', sans-serif", fontSize: 24, letterSpacing: 1 }}>{title}</h3>
          <span onClick={onClose} style={{ cursor: "pointer", fontSize: 22, color: "#94a3b8" }}>✕</span>
        </div>
        {children}
      </div>
    </div>
  );
}