const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

let movies = [
  { id: 1, title: "Naruto" },
  { id: 2, title: "Attack on Titan" }
];

// GET
app.get("/api/movies", (req, res) => {
  res.json(movies);
});

// POST
app.post("/api/movies", (req, res) => {
  const newMovie = {
    id: Date.now(),
    title: req.body.title
  };
  movies.push(newMovie);
  res.status(201).json(newMovie);
});

// PUT
app.put("/api/movies/:id", (req, res) => {
  const id = Number(req.params.id);
  movies = movies.map(movie =>
    movie.id === id ? { ...movie, title: req.body.title } : movie
  );
  res.json({ message: "Updated successfully" });
});

// DELETE
app.delete("/api/movies/:id", (req, res) => {
  const id = Number(req.params.id);
  movies = movies.filter(movie => movie.id !== id);
  res.json({ message: "Deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
