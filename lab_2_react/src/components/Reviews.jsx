import { useEffect, useState } from 'react'

const VARIANT = 19 // номер у журналі групи

function Reviews() {
  const [comments, setComments] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`)
      .then((response) => {
        if (!response.ok) throw new Error(response.status)
        return response.json()
      })
      .then(setComments)
      .catch(() => setError('Не вдалося завантажити відгуки. Оновіть сторінку.'))
  }, [])

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-md md:col-span-2">
      <h2 className="mb-3 text-2xl font-bold text-blue-900">Відгуки роботодавців</h2>
      {error && <p>{error}</p>}
      {comments.map((c) => (
        <article key={c.id} className="mb-4 border-l-4 border-blue-500 pl-4">
          <h3 className="font-semibold">{c.name}</h3>
          <p className="text-sm text-slate-500">{c.email}</p>
          <p>{c.body}</p>
        </article>
      ))}
    </section>
  )
}

export default Reviews
