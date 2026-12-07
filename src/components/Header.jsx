const links = [
  { id: 'home', label: 'Главная' },
  { id: 'about', label: 'О проекте' },
  { id: 'services', label: 'Услуги' },
  { id: 'portfolio', label: 'Портфолио' },
  { id: 'blog', label: 'Блог' },
  { id: 'contacts', label: 'Контакты' },
]

function Header({ page, onNavigate }) {
  return (
    <header className="header">
      <div className="logo" onClick={() => onNavigate('home')}>
        NORTH / FORM
      </div>
      <nav className="nav">
        {links.map((link) => (
          <button
            key={link.id}
            className={page === link.id ? 'active' : ''}
            onClick={() => onNavigate(link.id)}
          >
            {link.label}
          </button>
        ))}
      </nav>
      <button className="btn" onClick={() => onNavigate('contacts')}>
        Связаться
      </button>
    </header>
  )
}

export default Header
