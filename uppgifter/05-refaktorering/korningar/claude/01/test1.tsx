import { useState } from 'react'

type Product = {
  id: string
  name: string
  price: number
}

type Quantities = Record<string, number>

const MIN_QUANTITY = 0
const MAX_QUANTITY = 5

const products: Product[] = [
  { id: 'pen', name: 'Penna', price: 15 },
  { id: 'book', name: 'Block', price: 40 },
  { id: 'bag', name: 'Väska', price: 120 },
]

function clampQuantity(value: number): number {
  return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, value))
}

function getQuantity(quantities: Quantities, productId: string): number {
  return quantities[productId] ?? MIN_QUANTITY
}

type ProductRowProps = {
  product: Product
  quantity: number
  onChange: (delta: number) => void
}

function ProductRow({ product, quantity, onChange }: ProductRowProps) {
  return (
    <li>
      <span>{product.name} – {product.price} kr/st</span>{' '}
      <button
        type="button"
        aria-label={`Minska ${product.name}`}
        disabled={quantity === MIN_QUANTITY}
        onClick={() => onChange(-1)}
      >
        −
      </button>{' '}
      <span>Antal: {quantity}</span>{' '}
      <button
        type="button"
        aria-label={`Öka ${product.name}`}
        disabled={quantity === MAX_QUANTITY}
        onClick={() => onChange(1)}
      >
        +
      </button>
    </li>
  )
}

export default function Checkout() {
  const [quantities, setQuantities] = useState<Quantities>({})

  const changeQuantity = (productId: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: clampQuantity(getQuantity(prev, productId) + delta),
    }))
  }

  const clearCart = () => setQuantities({})

  const itemCount = products.reduce(
    (sum, p) => sum + getQuantity(quantities, p.id),
    0,
  )
  const totalPrice = products.reduce(
    (sum, p) => sum + p.price * getQuantity(quantities, p.id),
    0,
  )
  const isEmpty = itemCount === 0

  return (
    <section>
      <h1>Varukorg</h1>
      <ul>
        {products.map((p) => (
          <ProductRow
            key={p.id}
            product={p}
            quantity={getQuantity(quantities, p.id)}
            onChange={(delta) => changeQuantity(p.id, delta)}
          />
        ))}
      </ul>
      <p>Antal varor: {itemCount}</p>
      <p>Totalt: {totalPrice} kr</p>
      {isEmpty && <p>Varukorgen är tom.</p>}
      <button type="button" onClick={clearCart}>
        Töm varukorgen
      </button>
    </section>
  )
}