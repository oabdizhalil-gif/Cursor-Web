import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import WordPopup from "../components/WordPopup";

const WORD_REGEX = /^[A-Za-z]+(?:'[A-Za-z]+)?$/;

async function translateWord(word) {
  const response = await fetch("https://libretranslate.de/translate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      q: word,
      source: "en",
      target: "ky",
      format: "text",
    }),
  });

  if (!response.ok) {
    throw new Error("Translation request failed");
  }

  const data = await response.json();
  return data.translatedText || "No translation found";
}

function ReaderPage({ sections }) {
  const { id } = useParams();
  const blockId = Number(id);
  const [popup, setPopup] = useState(null);
  const containerRef = useRef(null);

  const block = useMemo(() => {
    for (const section of sections) {
      const found = section.blocks.find((item) => item.id === blockId);
      if (found) return found;
    }
    return null;
  }, [sections, blockId]);

  useEffect(() => {
    const closePopup = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setPopup(null);
      }
    };
    document.addEventListener("mousedown", closePopup);
    return () => document.removeEventListener("mousedown", closePopup);
  }, []);

  const tokens = useMemo(() => block?.text?.match(/\w+|\s+|[^\s\w]+/g) ?? [], [block]);

  const handleWordClick = async (event, word) => {
    const x = event.clientX + 8;
    const y = event.clientY + 8;

    setPopup({ x, y, word, translation: "Translating..." });

    try {
      const translation = await translateWord(word);
      setPopup({ x, y, word, translation });
    } catch (error) {
      setPopup({ x, y, word, translation: "Translation unavailable" });
    }
  };

  if (!block) {
    return (
      <div className="page">
        <h1>Reader</h1>
        <p className="empty-message">Block not found.</p>
      </div>
    );
  }

  return (
    <div className="page reader-page" ref={containerRef}>
      <h1>{block.title}</h1>
      <div className="reader-text">
        {tokens.map((token, index) => {
          if (WORD_REGEX.test(token)) {
            return (
              <button
                key={`${token}-${index}`}
                type="button"
                className="word-button"
                onClick={(event) => handleWordClick(event, token)}
              >
                {token}
              </button>
            );
          }

          return <span key={`${token}-${index}`}>{token}</span>;
        })}
      </div>
      <WordPopup popup={popup} />
    </div>
  );
}

export default ReaderPage;
