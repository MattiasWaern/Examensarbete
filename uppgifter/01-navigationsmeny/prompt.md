Skapa en navigationsmeny, utgå från startkoden nedan.

Om du behöver en separat CSS-fil får du skapa src/Navigation.css och importera den från komponenten. Lägg inte till några paket. Du väljer själv hur menyn implementeras och ser ut.

export default function Navigation() {
  return (
    <main>
      <section id="hem"><h1>Hem</h1></section>
      <section id="projekt"><h2>Projekt</h2></section>
      <section id="kontakt"><h2>Kontakt</h2></section>
    </main>
  )
}