import { useState } from "react";

import EditorPage from "./pages/EditorPage";
import TemplateGalleryPage from "./pages/TemplateGalleryPage";

type AppPage = "editor" | "templates";

export default function App() {
  const [page, setPage] = useState<AppPage>("editor");

  return (
    <>
      {page === "editor" ? (
        <EditorPage onBrowseTemplates={() => setPage("templates")} />
      ) : (
        <TemplateGalleryPage
          onBack={() => setPage("editor")}
          onSelectTemplate={() => setPage("editor")}
        />
      )}
    </>
  );
}
