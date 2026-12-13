import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
import App from "./App.tsx";

import { CVProvider } from "./context/CVContext";
import { LanguageProvider } from "./context/LanguageContext.tsx";

import "./styles/global.css";
// import "./styles/cv-templates.css";
import "./styles/cv-shared.css";
import "./styles/avatar.css";
import "./styles/cv-classic.css";
import "./styles/cv-professional.css";
import "./styles/cv-modern.css";
import "./styles/cv-print.css";
import "./styles/cv-burgundy.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <LanguageProvider>
        <CVProvider>
          <App />
        </CVProvider>
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
);
