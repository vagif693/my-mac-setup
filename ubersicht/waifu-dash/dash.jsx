import { css } from "uebersicht";

export const command = `bash "$HOME/Library/Application Support/Übersicht/widgets/waifu-dash/stats.sh"`;
export const refreshFrequency = 2000;

export const className = `
  top: 55px; right: 45px; width: 300px;
  font-family: 'JetBrainsMono Nerd Font','SF Mono',Menlo,monospace;
  color: #cdd6f4;
`;

const MUTED = "#9399b2";
const DIM = "#7f849c";

const card = css`
  background: rgba(24,24,37,0.45);
  border: 1px solid rgba(205,214,244,0.08);
  border-radius: 18px;
  padding: 2px 20px;
  backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
  animation: fadeUp 0.7s ease both;
  @keyframes fadeUp { from { opacity:0; transform: translateY(12px);} to { opacity:1; transform:none;} }
`;

const sec = { padding: "16px 0", borderBottom: "1px solid rgba(205,214,244,0.07)" };

const Ring = ({ label, value }) => {
  const r = 27, circ = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(100, value || 0));
  const off = circ * (1 - v / 100);
  return (
    <div style={{ textAlign: "center", flex: 1 }}>
      <svg width="66" height="66" viewBox="0 0 70 70">
        <circle cx="35" cy="35" r={r} fill="none" stroke="rgba(205,214,244,0.06)" strokeWidth="5" />
        <circle cx="35" cy="35" r={r} fill="none" stroke={MUTED} strokeWidth="5"
          strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={off}
          transform="rotate(-90 35 35)" style={{ transition: "stroke-dashoffset 0.7s ease" }} />
        <text x="35" y="40" textAnchor="middle" fill="#cdd6f4" fontSize="13">{v}%</text>
      </svg>
      <div style={{ fontSize: "10px", color: DIM, letterSpacing: "1.5px" }}>{label}</div>
    </div>
  );
};

export const render = ({ output }) => {
  let d = {};
  try { d = JSON.parse(output); } catch (e) {}
  const now = new Date();
  const h = now.getHours();
  const greet = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  const hh = String(h).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const date = now.toISOString().slice(0, 10);
  const batt = d.batt || 0;

  return (
    <div className={card}>
      <div style={{ ...sec, display: "flex", alignItems: "center", gap: "12px" }}>
        <img src="./avatar.png" onError={(e) => (e.target.style.display = "none")}
          style={{ width: "42px", height: "42px", borderRadius: "50%", objectFit: "cover", border: "1px solid rgba(205,214,244,0.2)" }} />
        <div>
          <div style={{ fontSize: "11px", color: DIM }}>{greet},</div>
          <div style={{ fontSize: "17px", fontWeight: 600, color: "#cdd6f4" }}>vagif</div>
        </div>
      </div>

      <div style={{ ...sec, textAlign: "center" }}>
        <div style={{ fontSize: "50px", fontWeight: 400, letterSpacing: "5px", color: "#d9dce3", lineHeight: "1" }}>{hh}:{mm}</div>
        <div style={{ fontSize: "11px", color: DIM, marginTop: "8px", letterSpacing: "1px" }}>{date} · up {d.up || "--"}</div>
      </div>

      <div style={{ ...sec, display: "flex", justifyContent: "space-between", gap: "4px" }}>
        <Ring label="CPU" value={d.cpu} />
        <Ring label="RAM" value={d.ram} />
        <Ring label="DISK" value={d.disk} />
      </div>

      <div style={{ padding: "16px 0", display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{ fontSize: "11px", color: DIM, width: "42px", letterSpacing: "1px" }}>BATT</div>
        <div style={{ flex: 1, height: "7px", borderRadius: "5px", background: "rgba(205,214,244,0.06)" }}>
          <div style={{ height: "7px", borderRadius: "5px", width: batt + "%", background: MUTED, transition: "width 0.7s ease" }} />
        </div>
        <div style={{ fontSize: "12px", color: "#cdd6f4", width: "38px", textAlign: "right" }}>{batt}%</div>
      </div>
    </div>
  );
};
