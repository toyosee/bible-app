const CORE_URL = "https://bible-api.com/";
const BASE_URL = `${CORE_URL}data/web/`;

const fetchScripture = async (query, type, chapter = 1) => {
  try {
    let formattedQuery = query.trim().toUpperCase();

    if (type === "verse") {
      const response = await fetch(`${CORE_URL}${formattedQuery}`);
      if (!response.ok) throw new Error("Verse not found.");
      return await response.json();
    } else {
      // Fetch book metadata to get chapter list
      const bookResponse = await fetch(`${BASE_URL}${formattedQuery}`);
      if (!bookResponse.ok) throw new Error("Book not found.");
      const bookData = await bookResponse.json();
      console.log(bookData)

      if (!bookData.chapters || bookData.chapters.length === 0) {
        throw new Error("Book content not available.");
      }

      // Fetch the first chapter initially (or allow user to select chapter)
      const chapterUrl = bookData.chapters.find(ch => ch.chapter === chapter)?.url;
      if (!chapterUrl) throw new Error("Chapter not found.");

      const chapterResponse = await fetch(chapterUrl);
      if (!chapterResponse.ok) throw new Error("Chapter content not available.");

      return await chapterResponse.json();
    }
  } catch (error) {
    console.error("Error fetching scripture:", error.message);
    return { error: error.message };
  }
};

const greetUser = () => {
  const greetings = [
    "Hello! Ready to explore the Bible?",
    "Greetings! Let's find some scripture.",
    "Hi there! What verse or book are you looking for?",
    "Welcome! How can I assist you with the Bible today?"
  ];
  return greetings[Math.floor(Math.random() * greetings.length)];
};

export { fetchScripture, greetUser };