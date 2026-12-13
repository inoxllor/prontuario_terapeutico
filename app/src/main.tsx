import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "@fontsource-variable/inter/wght.css"; // Inter local (funciona offline; sem pedidos a terceiros)
import "./index.css";

createRoot(document.getElementById("raiz")!).render(<StrictMode><App /></StrictMode>);

// PWA: funcionamento offline da v2 (âmbito /v2/). Não regista em desenvolvimento.
if ("serviceWorker" in navigator && import.meta.env.PROD) navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {});
