import { useState } from 'react'

type Product = {
  id: number
  name: string
  inStock: boolean
}

const products: Product[] = [
  { id: 1, name: 'Tangentbord', inStock: true },
  { id: 2, name: 'Webbkamera', inStock: false },
  { id: 3, name: 'Mus', inStock: true },
  { id: 4, name: 'Musmatta', inStock: false },
]

export default function ProductSearch() {
  const [query, setQuery] = useState('')
  const [onlyInStock, setOnlyInStock] = useState(false)

  // Härlett värde: räknas om vid varje rendering, så listan är alltid synkad
  // med både sökfältet och kryssrutan.
  const search = query.trim().toLocaleLowerCase('sv-SE')
  const results = products.filter(
    (product) =>
      product.name.toLocaleLowerCase('sv-SE').includes(search) &&
      (!onlyInStock || product.inStock),
  )

  return (
    <section>
      <h1>Produkter</h1>

      <label>
        Sök produkt
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>

      <label>
        <input
          type="checkbox"
          checked={onlyInStock}
          onChange={(event) => setOnlyInStock(event.target.checked)}
        />
        Visa bara produkter i lager
      </label>

      <p>Antal träffar: {results.length}</p>

      {results.length === 0 ? (
        <p>Inga produkter hittades.</p>
      ) : (
        <ul>
          {results.map((product) => (
            <li key={product.id}>{product.name}</li>
          ))}
        </ul>
      )}
    </section>
  )
}