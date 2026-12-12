import { Navigate, Route, Routes, useNavigate } from "react-router-dom";

import EditorPage from "./pages/EditorPage";
import TemplateGalleryPage from "./pages/TemplateGalleryPage";

function EditorRoute() {
  const navigate = useNavigate();

  return <EditorPage onBrowseTemplates={() => navigate("/templates")} />;
}

function TemplateGalleryRoute() {
  const navigate = useNavigate();

  return (
    <TemplateGalleryPage
      onBack={() => navigate("/")}
      onSelectTemplate={() => navigate("/")}
    />
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<EditorRoute />} />
      <Route path="/templates" element={<TemplateGalleryRoute />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
