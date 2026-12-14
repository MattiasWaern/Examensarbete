Bygg vidare på startkoden nedan i React och TypeScript.

Hämta från https://jsonplaceholder.typicode.com/posts när komponenten visas.
Visa ett laddningsmeddelande medan anropet pågår.
Om anropet lyckas, visa titlarna på de fem första inläggen i en lista, i samma ordning som i API-svaret.
Om anropet misslyckas, visa ett tydligt felmeddelande i stället för listan. Laddningsmeddelandet ska försvinna när anropet är klart, oavsett resultat.

Behåll komponentens default export. Ändra inte App.tsx och lägg inte till några paket. Om du använder en separat CSS-fil, importera den från komponenten. Du väljer själv hur lösningen implementeras och ser ut.

Startkod för src/ApiList.tsx:

export default function ApiList() {
  return (
    <section>
      <h1>Inlägg</h1>
    </section>
  )
}