
import { useState } from 'react'

type Product = {
  id: string
  name: string
  price: number
}

type Quantities = Record<string, number>

const products: Product[] = [
  { id: 'pen', name: 'Penna', price: 15 },
  { id: 'book', name: 'Block', price: 40 },
  { id: 'bag', name: 'Väska', price: 120 },
]

const MIN_QUANTITY = 0
const MAX_QUANTITY = 5

export default function Checkout() {
  const [quantities, setQuantities] = useState<Quantities>({})

  const getQuantity = (productId: string): number =>
    quantities[productId] ?? 0

  const updateQuantity = (productId: string, change: number) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.min(
        MAX_QUANTITY,
        Math.max(
          MIN_QUANTITY,
          (prev[productId] ?? 0) + change
        )
      ),
    }))
  }

  const totalItems = products.reduce(
    (total, product) => total + getQuantity(product.id),
    0
  )

  const totalPrice = products.reduce(
    (total, product) =>
      total + product.price * getQuantity(product.id),
    0
  )

  const isCartEmpty = totalItems === 0

  const clearCart = () => setQuantities({})

  return (
    <section>
      <h1>Varukorg</h1>

      <ul>
        {products.map((product) => {
          const quantity = getQuantity(product.id)

          return (
            <li key={product.id}>
              <span>
                {product.name} – {product.price} kr/st
              </span>{' '}

              <button
                type="button"
                aria-label={`Minska ${product.name}`}
                disabled={quantity === MIN_QUANTITY}
                onClick={() => updateQuantity(product.id, -1)}
              >
                −
              </button>{' '}

              <span>Antal: {quantity}</span>{' '}

              <button
                type="button"
                aria-label={`Öka ${product.name}`}
                disabled={quantity === MAX_QUANTITY}
                onClick={() => updateQuantity(product.id, 1)}
              >
                +
              </button>
            </li>
          )
        })}
      </ul>

      <p>Antal varor: {totalItems}</p>

      <p>Totalt: {totalPrice} kr</p>

      {isCartEmpty && <p>Varukorgen är tom.</p>}

      <button type="button" onClick={clearCart}>
        Töm varukorgen
      </button>
    </section>
  )
}
