import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "@fontsource-variable/inter/wght.css"; // Inter local (funciona offline; sem pedidos a terceiros)
import "./index.css";

createRoot(document.getElementById("raiz")!).render(<StrictMode><App /></StrictMode>);

// PWA: funcionamento offline da v2 (âmbito /v2/). Não regista em desenvolvimento.
// Só depois de as fichas chegarem (ou ao fim de 20 s): a instalação volta a descarregar tudo e atrasava a primeira visita.
if ("serviceWorker" in navigator && import.meta.env.PROD) {
  let feito = false;
  const registar = () => { if (feito) return; feito = true; navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {}); };
  addEventListener("prontuario-dados", registar, { once: true });
  setTimeout(registar, 20000);
}
