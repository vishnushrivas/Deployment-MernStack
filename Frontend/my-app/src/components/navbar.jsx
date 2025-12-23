function Navbar({ setSection }) {
  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <h3 className="navbar-brand">Week-2 Project</h3>

      <div className="d-flex gap-3">
        <button className="btn btn-outline-light" onClick={() => setSection("home")}>Home</button>
        <button className="btn btn-outline-light" onClick={() => setSection("about")}>About</button>
        <button className="btn btn-outline-light" onClick={() => setSection("project")}>Project</button>
      </div>
    </nav>
  );
}

export default Navbar;
