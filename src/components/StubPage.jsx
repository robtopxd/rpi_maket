const texts = {
  about: 'Раздел о проекте. Здесь будет описание студии.',
  services: 'Раздел услуг. Список направлений работы.',
  portfolio: 'Раздел портфолио. Примеры проектов.',
  blog: 'Раздел блога. Статьи и заметки.',
  contacts: 'Раздел контактов. Форма связи.',
}

const titles = {
  about: 'О проекте',
  services: 'Услуги',
  portfolio: 'Портфолио',
  blog: 'Блог',
  contacts: 'Контакты',
}

function StubPage({ page }) {
  return (
    <div className="stub">
      <h1>{titles[page]}</h1>
      <p>{texts[page]}</p>
    </div>
  )
}

export default StubPage
