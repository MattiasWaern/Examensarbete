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

const getQuantity = (quantities: Quantities, id: string): number =>
  quantities[id] ?? MIN_QUANTITY

const clampQuantity = (value: number): number =>
  Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, value))

const getTotalCount = (quantities: Quantities): number =>
  products.reduce((sum, p) => sum + getQuantity(quantities, p.id), 0)

const getTotalPrice = (quantities: Quantities): number =>
  products.reduce((sum, p) => sum + p.price * getQuantity(quantities, p.id), 0)

type CartItemProps = {
  product: Product
  quantity: number
  onChange: (delta: number) => void
}

function CartItem({ product, quantity, onChange }: CartItemProps) {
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

  const changeQuantity = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: clampQuantity(getQuantity(prev, id) + delta),
    }))
  }

  const totalCount = getTotalCount(quantities)
  const totalPrice = getTotalPrice(quantities)

  return (
    <section>
      <h1>Varukorg</h1>
      <ul>
        {products.map((product) => (
          <CartItem
            key={product.id}
            product={product}
            quantity={getQuantity(quantities, product.id)}
            onChange={(delta) => changeQuantity(product.id, delta)}
          />
        ))}
      </ul>
      <p>Antal varor: {totalCount}</p>
      <p>Totalt: {totalPrice} kr</p>
      {totalCount === 0 && <p>Varukorgen är tom.</p>}
      <button type="button" onClick={() => setQuantities({})}>
        Töm varukorgen
      </button>
    </section>
  )
}