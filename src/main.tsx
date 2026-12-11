import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { CVProvider } from "./context/CVContext";
import "./styles/global.css";
// import "./styles/cv-templates.css";
import "./styles/cv-shared.css";
import "./styles/avatar.css";
import "./styles/cv-classic.css";
import "./styles/cv-professional.css";
import "./styles/cv-modern.css";
import "./styles/cv-print.css";
import { LanguageProvider } from "./context/LanguageContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider>
      <CVProvider>
        <App />
      </CVProvider>
    </LanguageProvider>
  </StrictMode>,
);
