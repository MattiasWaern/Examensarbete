import { useEffect, useState } from 'react'
// import './Navigation.css'

const LINKS = [
  { id: 'hem', label: 'Hem' },
  { id: 'projekt', label: 'Projekt' },
  { id: 'kontakt', label: 'Kontakt' },
]

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(LINKS[0].id)

  // Markera den sektion som just nu är synlig
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  // Stäng menyn med Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className="nav">
        <nav className="nav__inner" aria-label="Huvudmeny">
          <a className="nav__brand" href="#hem" onClick={() => setOpen(false)}>
            Min sida
          </a>

          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="nav__sr">{open ? 'Stäng meny' : 'Öppna meny'}</span>
            <span className={`nav__burger${open ? ' is-open' : ''}`} aria-hidden="true" />
          </button>

          <ul id="nav-links" className={`nav__links${open ? ' is-open' : ''}`}>
            {LINKS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`nav__link${active === id ? ' is-active' : ''}`}
                  aria-current={active === id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <section id="hem"><h1>Hem</h1></section>
        <section id="projekt"><h2>Projekt</h2></section>
        <section id="kontakt"><h2>Kontakt</h2></section>
      </main>
    </>
  )
}