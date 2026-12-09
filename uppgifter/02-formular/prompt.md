Utgå från startkoden nedan och skapa ett formulär med validering och felmeddelanden. Projektet använder React och TypeScript. Om du använder en separat CSS-fil, importera den från komponenten. Du väljer själv hur valideringen implementeras och hur formuläret ser ut. 

Startkod 

export default function ContactForm() {
  return (
    <form noValidate>
      <div>
        <label htmlFor="name">Namn</label>
        <input id="name" name="name" type="text" />
      </div>

      <div>
        <label htmlFor="email">E-post</label>
        <input id="email" name="email" type="email" />
      </div>

      <button type="submit">Skicka</button>
    </form>
  )
}