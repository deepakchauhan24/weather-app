import { useState } from "react";
import "./Header.css";
function Header({ city, onSearch }) {
  const [search, setSearch] = useState("");
  function handleSubmit(event) {
    event.preventDefault();

    if (search.trim()) {
      onSearch(search.trim());
      setSearch("");
    }
  }

  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-icon">☀</span>
        <span>SkyCast</span>
      </div>

      <div className="location">📍 {city}</div>

      <form className="search-box" onSubmit={handleSubmit}>
        <span>⌕</span>
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search location..."
        />
        <button type="submit">⌖</button>
      </form>

      <button className="theme-button">☀ Light</button>
      <button className="icon-button">♧</button>
      <button className="icon-button">⚙</button>

      <div className="profile">
        <span className="avatar">JD</span>
        <span>John Doe</span>
        <span>⌄</span>
      </div>
    </header>
  );
}

export default Header;
