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