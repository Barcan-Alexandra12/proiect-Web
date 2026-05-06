const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
// Render setează process.env.PORT automat
const PORT = process.env.PORT || 3001;

app.use(cors({
  // Permitem cereri din domeniul Vercel și din localhost (dezvoltare)
  origin: [
    "http://localhost:5173", // Portul standard Vite pentru dezvoltare locală
    "https://Numele_Aplicatiei_Tale.vercel.app" // ÎNLOCUIEȘTE ASTA LÂND AI LINK-UL DE LA VERCEL
  ]
}));

// --- RUTA PENTRU FLICKR (Existentă) ---
app.get("/photos", async (req, res) => {
  const tag = req.query.tag || "nature";
  const url = `https://api.flickr.com/services/feeds/photos_public.gne?tags=${tag}&format=json&nojsoncallback=1`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Eroare la preluarea fotografiilor" });
  }
});

// --- RUTA PENTRU TWITTER (Nou adăugată) ---
app.get("/api/tweets", async (req, res) => {
  const searchTerm = req.query.q || "nature";
  
  // Generăm o listă de tweet-uri simulate (câte unul pentru fiecare poză posibilă)
  const mockTweets = Array.from({ length: 20 }).map((_, index) => ({
    id: `${index}`,
    text: `Un tweet generat automat despre "${searchTerm}". 🌍 Părere #${index + 1}`
  }));

  // Trimitem datele înapoi către React
  res.json({ data: mockTweets });
});

app.listen(PORT, () => {
  console.log(`Serverul rulează cu succes pe http://localhost:${PORT}`);
});