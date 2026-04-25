import { useEffect, useMemo, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ReaderPage from "./pages/ReaderPage";
import AdminPage from "./pages/AdminPage";
import EditorPage from "./pages/EditorPage";
import { getAllBlocks, getNextId, loadAppData, saveAppData } from "./data";

function App() {
  const [appData, setAppData] = useState(() => loadAppData());

  useEffect(() => {
    saveAppData(appData);
  }, [appData]);

  const sections = appData.sections;
  const allBlocks = useMemo(() => getAllBlocks(sections), [sections]);

  const addSection = (title) => {
    setAppData((prev) => {
      const newSection = {
        id: getNextId(prev.sections),
        title,
        blocks: [],
      };
      return { ...prev, sections: [...prev.sections, newSection] };
    });
  };

  const deleteSection = (sectionId) => {
    setAppData((prev) => ({
      ...prev,
      sections: prev.sections.filter((section) => section.id !== sectionId),
    }));
  };

  const addBlock = (sectionId, blockTitle) => {
    setAppData((prev) => {
      const nextBlockId = getNextId(getAllBlocks(prev.sections));
      const sectionsUpdated = prev.sections.map((section) => {
        if (section.id !== sectionId) return section;
        return {
          ...section,
          blocks: [
            ...section.blocks,
            {
              id: nextBlockId,
              title: blockTitle,
              text: "Write your English text here...",
            },
          ],
        };
      });
      return { ...prev, sections: sectionsUpdated };
    });
  };

  const deleteBlock = (sectionId, blockId) => {
    setAppData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              blocks: section.blocks.filter((block) => block.id !== blockId),
            }
          : section
      ),
    }));
  };

  const updateBlock = (sectionId, blockId, updates) => {
    setAppData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) => {
        if (section.id !== sectionId) return section;
        return {
          ...section,
          blocks: section.blocks.map((block) =>
            block.id === blockId ? { ...block, ...updates } : block
          ),
        };
      }),
    }));
  };

  return (
    <div className="app-shell">
      <nav className="top-nav">
        <Link to="/">Home</Link>
        <Link to="/admin">Admin</Link>
        <span className="count-chip">{allBlocks.length} blocks</span>
      </nav>

      <main className="content">
        <Routes>
          <Route path="/" element={<HomePage sections={sections} />} />
          <Route path="/read/:id" element={<ReaderPage sections={sections} />} />
          <Route
            path="/admin"
            element={
              <AdminPage
                sections={sections}
                onAddSection={addSection}
                onDeleteSection={deleteSection}
                onAddBlock={addBlock}
                onDeleteBlock={deleteBlock}
              />
            }
          />
          <Route
            path="/edit/:id"
            element={
              <EditorPage
                sections={sections}
                onUpdateBlock={updateBlock}
                onDeleteBlock={deleteBlock}
              />
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
