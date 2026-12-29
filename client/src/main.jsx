import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// Frame the face at tab-icon size. The original photo remains the fallback.
const portrait = new Image();
portrait.onload = () => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.beginPath();
  ctx.arc(32, 32, 32, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(portrait, 172, 37, 256, 256, 0, 0, 64, 64);
  const icon = document.querySelector('link[rel="icon"]');
  if (icon) {
    icon.type = "image/png";
    icon.href = canvas.toDataURL();
  }
};
portrait.src = "/img/portrait.jpg";

createRoot(document.getElementById("root")).render(<App />);