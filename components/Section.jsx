import BlockCard from "./BlockCard";

function Section({ title, blocks, onBlockClick, actionSlot }) {
  return (
    <section className="section">
      <div className="section-header">
        <h2>{title}</h2>
        {actionSlot}
      </div>
      <div className="block-grid">
        {blocks.map((block) => (
          <BlockCard key={block.id} block={block} onClick={() => onBlockClick(block.id)} />
        ))}
      </div>
    </section>
  );
}

export default Section;
