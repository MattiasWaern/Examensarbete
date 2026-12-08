import { useState } from "react";
// import "./Navigation.css";

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="navbar">
        <a href="#hem" className="logo" onClick={closeMenu}>
          MinWebb<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Öppna eller stäng meny"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><a href="#hem" onClick={closeMenu}>Hem</a></li>
          <li><a href="#projekt" onClick={closeMenu}>Projekt</a></li>
          <li><a href="#kontakt" onClick={closeMenu}>Kontakt</a></li>
        </ul>
      </nav>

      <main>
        <section id="hem" className="hero">
          <h1>Välkommen hem</h1>
          <p>En plats för kreativitet och idéer.</p>
          <a href="#projekt" className="cta">Se mina projekt</a>
        </section>

        <section id="projekt" className="content-section">
          <h2>Mina projekt</h2>
          <p>Här hittar du ett urval av mina senaste projekt.</p>
        </section>

        <section id="kontakt" className="content-section contact">
          <h2>Kontakta mig</h2>
          <p>Har du en idé eller ett samarbete i åtanke?</p>
          <a href="mailto:hej@example.com" className="cta">
            Skicka ett mejl
          </a>
        </section>
      </main>
    </>
  );
}