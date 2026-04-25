import { useNavigate } from "react-router-dom";
import Section from "../components/Section";

function HomePage({ sections }) {
  const navigate = useNavigate();

  return (
    <div className="page">
      <header className="page-header">
        <h1>English Reading Platform</h1>
        <p>Click a reading card and start learning with instant Kyrgyz translations.</p>
      </header>

      {sections.length === 0 ? (
        <p className="empty-message">No sections yet. Add content from the Admin page.</p>
      ) : (
        sections.map((section) => (
          <Section
            key={section.id}
            title={section.title}
            blocks={section.blocks}
            onBlockClick={(blockId) => navigate(`/read/${blockId}`)}
          />
        ))
      )}
    </div>
  );
}

export default HomePage;
