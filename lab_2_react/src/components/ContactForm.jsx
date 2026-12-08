import { useEffect, useState } from 'react'

const field = 'mb-2 block w-full rounded border border-slate-400 p-2'

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem('formClosed')) return
    const timer = setTimeout(() => setIsOpen(true), 60000)
    return () => clearTimeout(timer)
  }, [])

  const close = () => {
    sessionStorage.setItem('formClosed', 'true')
    setIsOpen(false)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 p-4">
      <form action="https://formspree.io/f/xeakowzq" method="POST" className="w-full max-w-md rounded-xl bg-white p-6 text-slate-800">
        <h2 className="mb-3 text-xl font-bold">Зворотний зв'язок</h2>
        <input className={field} name="name" placeholder="Ім'я" required />
        <input className={field} type="email" name="email" placeholder="Email" required />
        <input className={field} type="tel" name="phone" placeholder="Номер телефону" required />
        <textarea className={field} name="message" rows="4" placeholder="Повідомлення" required />
        <button type="submit" className="mr-2 rounded bg-blue-700 px-4 py-2 text-white">Надіслати</button>
        <button type="button" onClick={close} className="rounded border border-slate-400 px-4 py-2">Закрити</button>
      </form>
    </div>
  )
}

export default ContactForm
