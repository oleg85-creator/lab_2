function Header({ theme, onToggle }) {
  return (
    <header className="flex flex-col items-center bg-linear-to-r from-emerald-700 to-teal-600 px-4 py-10 text-white shadow-lg">
      <h1 className="mb-2 text-4xl font-bold tracking-wide">Паук Олег</h1>
      <p className="text-xl opacity-90">Веброзробник та розробник Telegram-ботів</p>
      <button type="button" onClick={onToggle} className="mt-4 rounded-lg border border-white px-4 py-2">
        {theme === 'light' ? 'Нічна тема' : 'Денна тема'}
      </button>
    </header>
  )
}

export default Header
