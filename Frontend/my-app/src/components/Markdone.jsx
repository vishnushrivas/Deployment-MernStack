import { useState } from "react";

function MarkDone() {
  const [done, setDone] = useState(false);

  return (
    <div>
      <p style={{ textDecoration: done ? "line-through" : "none" }}>
        Task: Watch Dhurandhar Movie
      </p>

      <button onClick={() => setDone(!done)}>
        {done ? "Undo" : "Mark as Done ✅"}
      </button>
    </div>
  );
}

export default MarkDone;
