import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { CVProvider } from "./context/CVContext";
import "./styles/global.css";
import "./styles/cv-templates.css";
import "./styles/cv-print.css";
import "./styles/avatar.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CVProvider>
      <App />
    </CVProvider>
  </StrictMode>,
);
