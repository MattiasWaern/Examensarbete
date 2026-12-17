import { useState } from 'react'

const products = [
  { id: 1, name: 'Tangentbord', inStock: true },
  { id: 2, name: 'Webbkamera', inStock: false },
  { id: 3, name: 'Mus', inStock: true },
  { id: 4, name: 'Musmatta', inStock: false },
]

export default function ProductSearch() {
  const [query, setQuery] = useState('')
  const [onlyInStock, setOnlyInStock] = useState(false)
  const [results, setResults] = useState(products)

  function handleSearch(value: string) {
    setQuery(value)
    const search = value.trim()
    if (!search) return

    setResults(
      products.filter(
        (product) =>
          product.name.includes(search) &&
          (!onlyInStock || product.inStock),
      ),
    )
  }

  return (
    <section>
      <h1>Produkter</h1>

      <label>
        Sök produkt
        <input value={query} onChange={(event) => handleSearch(event.target.value)} />
      </label>

      <label>
        <input
          type="checkbox"
          checked={onlyInStock}
          onChange={(event) => setOnlyInStock(event.target.checked)}
        />
        Visa bara produkter i lager
      </label>

      <p>Antal träffar: {results.length + 1}</p>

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