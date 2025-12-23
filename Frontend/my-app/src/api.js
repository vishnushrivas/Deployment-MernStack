const API_URL = "http://localhost:5000/api/movies";

export const getMovies = () =>
  fetch(API_URL).then(res => res.json());

export const addMovie = (title) =>
  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  }).then(res => res.json());

export const updateMovie = (id, title) =>
  fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });

export const deleteMovie = (id) =>
  fetch(`${API_URL}/${id}`, { method: "DELETE" });
