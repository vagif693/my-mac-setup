// Add your own animated GIF as girl.gif in this folder.
// (Not included in the repo — use whatever character you like.)
export const command = "";
export const refreshFrequency = false;

export const className = `
  bottom: 40px; left: 45px;
`;

export const render = () => (
  <img src="./girl.gif" onError={(e) => (e.target.style.display = "none")}
    style={{
      width: "300px",
      borderRadius: "14px",
      filter: "grayscale(0.35) contrast(1.05) drop-shadow(0 12px 34px rgba(0,0,0,0.5))",
      opacity: 0.95
    }} />
);
