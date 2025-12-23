import { useState } from "react";

function QtyCounter() {
  const [qty, setQty] = useState(1);

  return (
    <div>
      <button onClick={() => setQty(qty - 1)} disabled={qty <= 1}>-</button>

      <span style={{ margin: "0 8px" }}>{qty}</span>

      <button onClick={() => setQty(qty + 1)}>+</button>
    </div>
  );
}

export default QtyCounter;
