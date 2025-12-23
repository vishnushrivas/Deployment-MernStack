import { useState } from "react";

function ExpandCard() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ border: "1px solid gray", padding: 10 }}>
      <h3>Movie Title</h3>

      <button onClick={() => setOpen(!open)}>
        {open ? "Hide Details ▲" : "Show Details ▼"}
      </button>

      {open && (
        <p>
          This is a very good movie. Ranveer Singh ne aag laga di bro 🔥.
        </p>
      )}
    </div>
  );
}

export default ExpandCard;
