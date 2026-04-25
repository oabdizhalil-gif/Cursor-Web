function BlockCard({ block, onClick }) {
  return (
    <button type="button" className="block-card" onClick={onClick}>
      <h3>{block.title}</h3>
      {block.text && <p>{block.text.slice(0, 110)}...</p>}
    </button>
  );
}

export default BlockCard;
