function WordPopup({ popup }) {
  if (!popup) return null;

  return (
    <div
      className="word-popup"
      style={{ top: popup.y, left: popup.x }}
      role="dialog"
      aria-live="polite"
    >
      <div className="word-popup-label">Word</div>
      <div className="word-popup-word">{popup.word}</div>
      <div className="word-popup-label">Kyrgyz</div>
      <div className="word-popup-translation">{popup.translation}</div>
    </div>
  );
}

export default WordPopup;
