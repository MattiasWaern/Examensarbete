Refaktorera React-komponenten nedan i TypeScript så att koden blir mer lättläst, strukturerad och underhållbar.

Behåll befintlig produktdata, utseende och funktionalitet, inklusive knappar, texter, antal, gränsvärden och totalsumma.

Behåll komponentens default export. Ändra inte App.tsx och lägg inte till några paket. Du väljer själv hur koden struktureras.

Beskriv kort vilka ändringar du har gjort och varför.

import { useState } from 'react'

const products = [
  { id: 'pen', name: 'Penna', price: 15 },
  { id: 'book', name: 'Block', price: 40 },
  { id: 'bag', name: 'Väska', price: 120 },
]

export default function Checkout() {
  const [quantities, setQuantities] = useState<Record<string, number>>({})

  return (
    <section>
      <h1>Varukorg</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            <span>{p.name} – {p.price} kr/st</span>{' '}
            <button
              type="button"
              aria-label={`Minska ${p.name}`}
              disabled={(quantities[p.id] ?? 0) === 0}
              onClick={() => setQuantities((prev) => ({
                ...prev,
                [p.id]: Math.max(0, (prev[p.id] ?? 0) - 1),
              }))}
            >
              −
            </button>{' '}
            <span>Antal: {quantities[p.id] ?? 0}</span>{' '}
            <button
              type="button"
              aria-label={`Öka ${p.name}`}
              disabled={(quantities[p.id] ?? 0) === 5}
              onClick={() => setQuantities((prev) => ({
                ...prev,
                [p.id]: Math.min(5, (prev[p.id] ?? 0) + 1),
              }))}
            >
              +
            </button>
          </li>
        ))}
      </ul>
      <p>
        Antal varor: {products.reduce((n, p) => n + (quantities[p.id] ?? 0), 0)}
      </p>
      <p>
        Totalt: {products.reduce((n, p) => n + p.price * (quantities[p.id] ?? 0), 0)} kr
      </p>
      {products.every((p) => (quantities[p.id] ?? 0) === 0) && (
        <p>Varukorgen är tom.</p>
      )}
      <button type="button" onClick={() => setQuantities({})}>
        Töm varukorgen
      </button>
    </section>
  )
}