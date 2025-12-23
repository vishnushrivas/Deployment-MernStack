import { useEffect, useState } from "react";
import { getMovies, addMovie, updateMovie, deleteMovie } from "./api";

export default function App() {
  const [page, setPage] = useState("home");
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    const data = await getMovies();
    setMovies(data);
  };

  const handleAdd = async () => {
    if (!title) return alert("Title required");
    await addMovie(title);
    setTitle("");
    setMessage("Added successfully ✅");
    fetchMovies();
  };

  const handleUpdate = async (id) => {
    const newTitle = prompt("Enter new title");
    if (!newTitle) return;
    await updateMovie(id, newTitle);
    setMessage("Updated ✨");
    fetchMovies();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    await deleteMovie(id);
    setMessage("Deleted ❌");
    fetchMovies();
  };

  return (
    <div style={{ fontFamily: "Arial" }}>
      {/* 🔹 NAVBAR */}
      <nav style={navStyle}>
        <h3>🎬 MovieAnime</h3>
        <div>
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("about")}>About</button>
          <button onClick={() => setPage("project")}>Project</button>
        </div>
      </nav>

      <div style={{ padding: 20 }}>
        {/* 🔹 HOME */}
        {page === "home" && (
          <>
            <h1>Welcome 👋</h1>
            <p>This is my MERN CRUD project with full integration.</p>
          </>
        )}

        {/* 🔹 ABOUT */}
        {page === "about" && (
          <>
            <h1>About</h1>
            <p>
              Built using React + Node + Express.  
              Features full CRUD, dynamic UI updates and API testing.
            </p>
          </>
        )}

        {/* 🔹 PROJECT (CRUD) */}
        {page === "project" && (
          <>
            <h1>Movie / Anime Catalog</h1>

            {message && <p style={{ color: "green" }}>{message}</p>}

            <input
              placeholder="Enter title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <button onClick={handleAdd}>Add</button>

            <ul>
              {movies.map((m) => (
                <li key={m.id}>
                  {m.title}
                  <button onClick={() => handleUpdate(m.id)}>Edit</button>
                  <button onClick={() => handleDelete(m.id)}>Delete</button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  padding: "10px 20px",
  background: "#222",
  color: "#fff"
};
