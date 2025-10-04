import React from "react";

const DisplayScripture = ({ scripture, onVerseClick, exportRef }) => {
  if (!scripture) {
    return (
      <section className="p-6 bg-gray-100 rounded-xl shadow-sm text-center">
        <p className="text-gray-500 text-base">No scripture found. Try searching!</p>
      </section>
    );
  }

  return (
    <section
      ref={exportRef}
      className="p-6 bg-white rounded-xl shadow-md max-h-[600px] overflow-y-auto"
    >
      {/* Translation Info */}
      <header className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-blue-700 text-balance">
          {scripture.translation?.name
            ? `${scripture.translation.name} Bible`
            : "Bible"}
        </h2>
        <p className="text-sm text-gray-600">
          Language: {scripture.translation?.language} (
          {scripture.translation?.language_code
            ? scripture.translation.language_code.toUpperCase()
            : "ENGLISH"}
          )
        </p>
        <p className="text-xs text-gray-400 mt-1">
          Translation: {scripture.translation?.name || "WORLD ENGLISH BIBLE"}
        </p>
      </header>

      {/* Display Verse or Verses */}
      {scripture.reference ? (
        <article className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-lg shadow-sm">
          <p className="text-lg text-gray-900 italic leading-relaxed">
            {scripture.text}
          </p>
          <footer className="text-right text-sm text-gray-600 mt-3">
            — {scripture.reference}
          </footer>
        </article>
      ) : scripture.verses ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {scripture.verses.map((verse, index) => (
            <button
              key={index}
              onClick={() =>
                onVerseClick?.({
                  book: verse.book,
                  chapter: verse.chapter,
                  verse: verse.verse,
                  text: verse.text,
                })
              }
              className="text-left bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg shadow-sm hover:bg-blue-100 transition-all group"
            >
              <p className="text-gray-800 text-base leading-snug group-hover:font-medium">
                {verse.text}
              </p>
              <footer className="text-sm text-gray-500 mt-2 group-hover:text-blue-700">
                {verse.book} {verse.chapter}:{verse.verse}
              </footer>
            </button>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-base text-center">
          No content available.
        </p>
      )}
    </section>
  );
};

export default DisplayScripture;