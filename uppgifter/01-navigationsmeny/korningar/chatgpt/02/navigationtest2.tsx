// import './Navigation.css'

export default function Navigation() {
  return (
    <>
      <nav className="navigation">
        <a href="#hem" className="logo">MinWebb</a>

        <div className="nav-links">
          <a href="#hem">Hem</a>
          <a href="#projekt">Projekt</a>
          <a href="#kontakt" className="contact-link">
            Kontakt
          </a>
        </div>
      </nav>

      <main>
        <section id="hem" className="hero-section">
          <span className="eyebrow">Välkommen</span>
          <h1>Hem</h1>
          <p>Välkommen till min personliga webbplats.</p>
          <a href="#projekt" className="cta-button">
            Se mina projekt ↓
          </a>
        </section>

        <section id="projekt" className="content-section">
          <span className="eyebrow">Vad jag gör</span>
          <h2>Projekt</h2>
          <p>Här kan du utforska mina projekt och kreativa idéer.</p>
        </section>

        <section id="kontakt" className="content-section contact-section">
          <span className="eyebrow">Hör av dig</span>
          <h2>Kontakt</h2>
          <p>Har du frågor eller vill samarbeta? Kontakta mig gärna!</p>
          <a href="mailto:hej@example.com" className="cta-button">
            Skicka e-post →
          </a>
        </section>
      </main>
    </>
  )
}
