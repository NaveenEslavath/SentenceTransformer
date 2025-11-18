const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Split words but keep dots (like Node.js) and original casing
const getWords = (sentence) => {
  return sentence
    .trim()
    .split(/\s+/)
    .map(word => word.replace(/[^a-zA-Z0-9.]/g, ''))  // keep letters, numbers, and dot
    .filter(word => word.length > 0);
};

app.post("/api/transform", (req, res) => {
  try {
    const { sentence } = req.body;

    if (!sentence || typeof sentence !== "string") {
      return res.status(400).json({
        error: "Bad Request",
        message: 'Please provide a valid "sentence" string'
      });
    }

    const originalWords = getWords(sentence);
    const lowerWords = originalWords.map(w => w.toLowerCase());
    const uniqueWords = [...new Set(lowerWords)];

    const reversedOriginal = [...originalWords].reverse();
    const reversedSentence = reversedOriginal
      .join(" ")
      .replace(/^\w/, c => c.toUpperCase());

    res.json({
      word_count: originalWords.length,
      unique_words: uniqueWords,
      reversed_sentence: reversedSentence
    });

  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  
});