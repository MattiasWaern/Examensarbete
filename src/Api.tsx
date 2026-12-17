import { useEffect, useState } from 'react'

type Post = {
  id: number
  title: string
}

type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; posts: Post[] }

const URL = 'https://jsonplaceholder.typicode.com/posts'

export default function ApiList() {
  const [state, setState] = useState<State>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      setState({ status: 'loading' })
      try {
        const response = await fetch(URL, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`Servern svarade med status ${response.status}`)
        }
        const data: unknown = await response.json()
        if (!Array.isArray(data)) {
          throw new Error('Oväntat svar från servern')
        }
        setState({ status: 'success', posts: (data as Post[]).slice(0, 5) })
      } catch (error) {
        if (controller.signal.aborted) return
        const detail = error instanceof Error ? ` (${error.message})` : ''
        setState({
          status: 'error',
          message: `Det gick inte att hämta inläggen${detail}.`,
        })
      }
    }

    load()
    return () => controller.abort()
  }, [])

  return (
    <section>
      <h1>Inlägg</h1>
      {state.status === 'loading' && <p role="status">Laddar inlägg…</p>}
      {state.status === 'error' && <p role="alert">{state.message}</p>}
      {state.status === 'success' && (
        <ul>
          {state.posts.map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      )}
    </section>
  )
}