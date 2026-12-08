// import './Navigation.css' tog bort så jag inte får errors

export default function Navigation() {
  return (
    <>
      <nav className="navigation">
        <a href="#hem" className="logo">Min Webbplats</a>

        <div className="nav-links">
          <a href="#hem">Hem</a>
          <a href="#projekt">Projekt</a>
          <a href="#kontakt">Kontakt</a>
        </div>
      </nav>

      <main>
        <section id="hem" className="section home">
          <h1>Hem</h1>
          <p>Välkommen till min webbplats!</p>
        </section>

        <section id="projekt" className="section projects">
          <h2>Projekt</h2>
          <p>Här hittar du mina senaste projekt.</p>
        </section>

        <section id="kontakt" className="section contact">
          <h2>Kontakt</h2>
          <p>Kontakta mig gärna!</p>
        </section>
      </main>
    </>
  )
}
