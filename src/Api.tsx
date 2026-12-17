import { useEffect, useState } from 'react'

type Post = {
  id: number
  title: string
}

const URL = 'https://jsonplaceholder.typicode.com/posts'

export default function ApiList() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(URL, { signal: controller.signal })
        if (!res.ok) {
          throw new Error(`Servern svarade med status ${res.status}`)
        }
        const data: Post[] = await res.json()
        if (!Array.isArray(data)) {
          throw new Error('Oväntat svar från servern')
        }
        setPosts(data.slice(0, 5))
      } catch (err) {
        if (controller.signal.aborted) return
        setPosts([])
        setError(err instanceof Error ? err.message : 'Okänt fel')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [])

  return (
    <section>
      <h1>Inlägg</h1>
      {loading && <p>Laddar inlägg...</p>}
      {!loading && error && (
        <p role="alert">Kunde inte hämta inlägg: {error}</p>
      )}
      {!loading && !error && (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      )}
    </section>
  )
}