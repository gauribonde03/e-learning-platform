import { NavLink } from "react-router-dom";

function Navbar({ theme, setTheme, enrolledCount, resetAll }) {
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <nav className={theme}>
      <h2>LearnHub</h2>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/courses">
          Courses
          {enrolledCount > 0 && <span className="badge">{enrolledCount}</span>}
        </NavLink>
        <NavLink to="/about">About</NavLink>
      </div>

      <div className="nav-controls">
        <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle Theme">
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
        <button className="reset-btn" onClick={resetAll} aria-label="Reset App State">
          🔄 Reset
        </button>
      </div>
    </nav>
  );
}

export default Navbar;