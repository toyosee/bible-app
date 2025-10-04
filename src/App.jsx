import { useEffect, useRef, useState } from "react";
import { fetchScripture, greetUser } from "./api";
import DisplayScripture from "./components/DisplayScripture";
import { toPng } from "html-to-image";

const App = () => {
  const [query, setQuery] = useState("");
  const [scripture, setScripture] = useState(null);
  const [searchType, setSearchType] = useState("verse");
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [greeting, setGreeting] = useState("");

  const chapterCardRef = useRef();

  const getScripture = async () => {
    if (!query.trim()) return;
    const data = await fetchScripture(query, searchType);
    setScripture(data);
    setSelectedChapter(null);
  };

  const getChapterContent = async (chapterUrl) => {
    const response = await fetch(chapterUrl);
    const data = await response.json();
    setSelectedChapter(data);
  };

  const exportChapterCards = () => {
    if (!chapterCardRef.current) return;
    toPng(chapterCardRef.current, {
      cacheBust: true,
      backgroundColor: "#f9fafb",
    })
      .then((dataUrl) => {
        const link = document.createElement("a");
        link.download = "bible-chapters.png";
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => console.error("Export failed", err));
  };

  useEffect(() => {
    setGreeting(greetUser());
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 text-gray-800">
      <div className="container mx-auto px-4 py-8 flex flex-col items-center">
        <h1 className="text-4xl font-extrabold text-blue-700 mb-4 text-center text-balance">
          Bible Finder 📖
        </h1>

        {greeting && (
          <p className="mb-6 text-lg text-blue-600 font-medium text-center">
            {greeting}
          </p>
        )}

        {/* Info Panel */}
        <section className="w-full max-w-xl bg-yellow-50 border-l-4 border-yellow-400 text-yellow-900 p-5 rounded-lg shadow-sm mb-8">
          <h2 className="text-lg font-semibold mb-2">Search Tips 📘</h2>
          <ul className="list-disc list-inside space-y-2 text-sm">
            <li>For a <strong>verse</strong>, type like: <code>John 3:16</code></li>
            <li>For a <strong>book</strong>, use abbreviations like <code>GEN</code>, <code>JHN</code></li>
            <li><strong>Include spaces</strong> (e.g. <code>1 John 4:8</code> not <code>1John4:8</code>)</li>
            <li>Uses the <strong>World English Bible</strong> (WEB) translation</li>
          </ul>
        </section>

        {/* Search Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
          <label className="text-base font-medium">Search for:</label>
          <div className="flex gap-2">
            {["verse", "book"].map((type) => (
              <button
                key={type}
                onClick={() => setSearchType(type)}
                className={`px-4 py-2 rounded-full transition-all duration-200 ${
                  searchType === type
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Search Input */}
        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xl mb-6">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder={
              searchType === "verse"
                ? "Enter book + chapter:verse"
                : "Enter book name"
            }
          />
          <button
            onClick={getScripture}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Search
          </button>
        </div>

        {/* Display Chapters */}
        {scripture?.chapters && (
          <section className="w-full max-w-xl bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-700 mb-2">{scripture.book}</h2>
            <p className="text-sm text-gray-500 mb-4">Select a chapter:</p>

            <div
              ref={chapterCardRef}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-lg"
            >
              {scripture.chapters.map((ch) => (
                <button
                  key={ch.chapter}
                  onClick={() => getChapterContent(ch.url)}
                  className="w-full h-full text-left group bg-gradient-to-br from-blue-100 to-blue-300 hover:from-blue-200 hover:to-blue-400 text-blue-900 font-semibold py-4 px-6 rounded-xl shadow-md transform hover:scale-105 transition-all duration-300 ease-in-out"
                >
                  <div className="text-lg">📘 Chapter {ch.chapter}</div>
                  <div className="text-xs text-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Tap to explore
                  </div>
                </button>
              ))}
            </div>

            <button
              onClick={exportChapterCards}
              className="mt-6 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
            >
              📤 Export Chapters as Image
            </button>
          </section>
        )}

        {/* Display Verse or Chapter */}
        {(scripture && !scripture.chapters) && (
          <DisplayScripture
            scripture={scripture}
            exportRef={chapterCardRef}
            onVerseClick={(verse) => console.log("Verse clicked:", verse)}
          />
        )}

        {selectedChapter && (
          <section className="w-full max-w-xl bg-white rounded-xl shadow-md p-6 mt-6">
            <DisplayScripture
              scripture={selectedChapter}
              exportRef={chapterCardRef}
              onVerseClick={(verse) => console.log("Verse clicked:", verse)}
            />
          </section>
        )}
      </div>
    </main>
  );
};

export default App;