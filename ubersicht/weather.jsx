import { css } from "uebersicht";

export const command = `curl -s --max-time 7 "wttr.in/?format=%t|%C|%l"`;
export const refreshFrequency = 1800000;

export const className = `
  top: 55px; left: 45px; width: 210px;
  font-family: 'JetBrainsMono Nerd Font','SF Mono',Menlo,monospace;
  color: #cdd6f4;
`;

export const render = ({ output }) => {
  const p = (output || "").trim().split("|");
  const temp = (p[0] || "--").trim();
  const cond = (p[1] || "").trim();
  const loc = (p[2] || "WEATHER").trim();
  return (
    <div className={css`
      background: rgba(24,24,37,0.45);
      border: 1px solid rgba(205,214,244,0.08);
      border-radius: 18px; padding: 16px 20px;
      backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
      animation: fadeUp 0.7s ease both;
      @keyframes fadeUp { from {opacity:0; transform:translateY(12px);} to {opacity:1; transform:none;} }
    `}>
      <div style={{ fontSize: "11px", color: "#7f849c", letterSpacing: "1px" }}>{loc}</div>
      <div style={{ fontSize: "32px", fontWeight: 400, color: "#d9dce3", marginTop: "4px" }}>{temp}</div>
      <div style={{ fontSize: "12px", color: "#9399b2", marginTop: "2px" }}>{cond}</div>
    </div>
  );
};
