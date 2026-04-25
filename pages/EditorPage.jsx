import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditorPage({ sections, onUpdateBlock, onDeleteBlock }) {
  const { id } = useParams();
  const blockId = Number(id);
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  const match = useMemo(() => {
    for (const section of sections) {
      const block = section.blocks.find((item) => item.id === blockId);
      if (block) return { sectionId: section.id, block };
    }
    return null;
  }, [sections, blockId]);

  useEffect(() => {
    if (match) {
      setTitle(match.block.title);
      setText(match.block.text);
    }
  }, [match]);

  if (!match) {
    return (
      <div className="page">
        <h1>Editor</h1>
        <p className="empty-message">Block not found.</p>
      </div>
    );
  }

  const handleSave = (event) => {
    event.preventDefault();
    if (!title.trim()) return;
    onUpdateBlock(match.sectionId, blockId, { title: title.trim(), text });
  };

  const handleDelete = () => {
    onDeleteBlock(match.sectionId, blockId);
    navigate("/admin");
  };

  return (
    <div className="page">
      <header className="page-header">
        <h1>Edit Block</h1>
      </header>

      <form className="editor-form" onSubmit={handleSave}>
        <label htmlFor="block-title">Title</label>
        <input
          id="block-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <label htmlFor="block-text">Text</label>
        <textarea
          id="block-text"
          rows={10}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />

        <div className="editor-actions">
          <button type="submit">Save Changes</button>
          <button type="button" className="danger-btn" onClick={handleDelete}>
            Delete Block
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditorPage;
