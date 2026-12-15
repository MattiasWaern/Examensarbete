
import { useEffect, useState } from 'react'

interface Post {
  id: number
  title: string
}

export default function ApiList() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/posts'
        )

        if (!response.ok) {
          throw new Error('Kunde inte hämta inläggen.')
        }

        const data: Post[] = await response.json()
        setPosts(data.slice(0, 5))
      } catch {
        setError('Ett fel uppstod vid hämtning av inlägg.')
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  return (
    <section>
      <h1>Inlägg</h1>

      {loading && <p>Laddar inlägg...</p>}

      {!loading && error && (
        <p role="alert">{error}</p>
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
