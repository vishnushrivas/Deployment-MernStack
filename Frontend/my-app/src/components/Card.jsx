import { useState } from "react";

function Card({ title, description, category }) {
  const [liked, setLiked] = useState(false);
  const [done, setDone] = useState(false);
  const [open, setOpen] = useState(false);
  const [qty, setQty] = useState(1);

  return (
    <div
      style={{
        width: "220px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        margin: "10px",
        background: "#fff",
      }}
    >
      {/* Title + Done */}
      <h2 style={{ textDecoration: done ? "line-through" : "none" }}>
        {title}
      </h2>

      {/* Expand/Collapse */}
      <button
        onClick={() => setOpen(!open)}
        style={{ marginBottom: "10px" }}
      >
        {open ? "Hide Details ▲" : "Show Details ▼"}
      </button>

      {open && (
        <>
          <p>{description}</p>
          <p>
            <strong>Category:</strong> {category}
          </p>
        </>
      )}

      <hr />

      {/* Like Button */}
      <button
        onClick={() => setLiked(!liked)}
        style={{ marginRight: "10px" }}
      >
        {liked ? "❤️ Liked" : "🤍 Like"}
      </button>

      {/* Done Button */}
      <button onClick={() => setDone(!done)}>
        {done ? "Undo" : "Mark Done ✔"}
      </button>

      <hr />

      {/* Quantity Counter */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <button disabled={qty <= 1} onClick={() => setQty(qty - 1)}>
          -
        </button>
        <span>{qty}</span>
        <button onClick={() => setQty(qty + 1)}>+</button>
      </div>
    </div>
  );
}

export default Card;
