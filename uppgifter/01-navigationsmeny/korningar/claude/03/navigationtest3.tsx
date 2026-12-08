import { useEffect, useState } from 'react'
// import './Navigation.css'

const LINKS = [
  { id: 'hem', label: 'Hem' },
  { id: 'projekt', label: 'Projekt' },
  { id: 'kontakt', label: 'Kontakt' },
]

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('hem')

  // Markera den sektion som just nu syns i fönstret
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (section): section is HTMLElement => section !== null
    )
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  // Stäng mobilmenyn med Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className="nav">
        <div className="nav__inner">
          <a className="nav__brand" href="#hem" onClick={() => setOpen(false)}>
            Min portfolio
          </a>

          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label={open ? 'Stäng meny' : 'Öppna meny'}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="nav__bars" aria-hidden="true" />
          </button>

          <nav aria-label="Huvudmeny">
            <ul id="nav-menu" className={`nav__list${open ? ' nav__list--open' : ''}`}>
              {LINKS.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={`nav__link${active === id ? ' nav__link--active' : ''}`}
                    aria-current={active === id ? 'true' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section id="hem"><h1>Hem</h1></section>
        <section id="projekt"><h2>Projekt</h2></section>
        <section id="kontakt"><h2>Kontakt</h2></section>
      </main>
    </>
  )
}