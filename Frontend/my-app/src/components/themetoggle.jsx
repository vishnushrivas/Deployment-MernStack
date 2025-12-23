import { useState } from "react";

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  const styles = {
    background: dark ? "#222" : "#fff",
    color: dark ? "#fff" : "#000",
    padding: 20,
  };

  return (
    <div style={styles}>
      <h3>Theme Example</h3>
      <button onClick={() => setDark(!dark)}>
        {dark ? "Switch to Light 🌞" : "Switch to Dark 🌙"}
      </button>
    </div>
  );
}

export default ThemeToggle;
