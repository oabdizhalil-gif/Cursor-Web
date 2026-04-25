import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Section from "../components/Section";

function AdminPage({ sections, onAddSection, onDeleteSection, onAddBlock, onDeleteBlock }) {
  const [sectionTitle, setSectionTitle] = useState("");
  const [newBlocksBySection, setNewBlocksBySection] = useState({});
  const navigate = useNavigate();

  const hasSections = useMemo(() => sections.length > 0, [sections]);

  const handleCreateSection = (event) => {
    event.preventDefault();
    if (!sectionTitle.trim()) return;
    onAddSection(sectionTitle.trim());
    setSectionTitle("");
  };

  const handleAddBlock = (sectionId) => {
    const title = (newBlocksBySection[sectionId] || "").trim();
    if (!title) return;
    onAddBlock(sectionId, title);
    setNewBlocksBySection((prev) => ({ ...prev, [sectionId]: "" }));
  };

  return (
    <div className="page">
      <header className="page-header">
        <h1>Admin</h1>
        <p>Create, edit, and delete sections and blocks.</p>
      </header>

      <form className="admin-form" onSubmit={handleCreateSection}>
        <input
          type="text"
          placeholder="New section title"
          value={sectionTitle}
          onChange={(event) => setSectionTitle(event.target.value)}
        />
        <button type="submit">Add Section</button>
      </form>

      {!hasSections && <p className="empty-message">No sections yet.</p>}

      {sections.map((section) => (
        <Section
          key={section.id}
          title={section.title}
          blocks={section.blocks}
          onBlockClick={(blockId) => navigate(`/edit/${blockId}`)}
          actionSlot={
            <button
              type="button"
              className="danger-text-btn"
              onClick={() => onDeleteSection(section.id)}
            >
              Delete Section
            </button>
          }
        />
      ))}

      {sections.map((section) => (
        <div className="admin-form-inline" key={`add-${section.id}`}>
          <label htmlFor={`block-input-${section.id}`}>Add block to "{section.title}"</label>
          <input
            id={`block-input-${section.id}`}
            type="text"
            placeholder="Block title"
            value={newBlocksBySection[section.id] || ""}
            onChange={(event) =>
              setNewBlocksBySection((prev) => ({
                ...prev,
                [section.id]: event.target.value,
              }))
            }
          />
          <button type="button" onClick={() => handleAddBlock(section.id)}>
            Add Block
          </button>
        </div>
      ))}

      {sections.map((section) =>
        section.blocks.map((block) => (
          <div className="admin-list-row" key={`del-${section.id}-${block.id}`}>
            <span>
              {section.title} / {block.title}
            </span>
            <button
              type="button"
              className="danger-text-btn"
              onClick={() => onDeleteBlock(section.id, block.id)}
            >
              Delete Block
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminPage;
