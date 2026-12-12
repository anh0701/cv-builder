import AppHeader from "../components/app/AppHeader";
import EditorPanel from "../components/app/EditorPanel";
import PreviewPanel from "../components/app/PreviewPanel";

import CVEditorLayout from "../components/CVEditorLayout";

interface Props {
  onBrowseTemplates: () => void;
}

export default function EditorPage({ onBrowseTemplates }: Props) {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-800">
      <AppHeader onBrowseTemplates={onBrowseTemplates} />

      <div className="mx-auto grid min-h-[calc(100dvh-76px)] grid-cols-1 gap-5 p-3 sm:p-7 min-[1001px]:h-[calc(100dvh-76px)] min-[1001px]:min-h-0 min-[1001px]:grid-cols-[minmax(340px,440px)_minmax(0,1fr)] min-[1001px]:overflow-hidden">
        <CVEditorLayout>
          <EditorPanel />
        </CVEditorLayout>

        <PreviewPanel />
      </div>
    </main>
  );
}
