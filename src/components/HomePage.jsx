function HomePage() {
  return (
    <>
      <div className="hero">
        <div>
          <p className="small">Цифровая среда</p>
          <h1>
            Создаём пространство
            <br />
            для ваших идей
          </h1>
          <p className="desc">
            Продуманный подход, ясная навигация и решения, которые
            помогают двигаться вперёд.
          </p>
          <button className="btn">Изучить</button>
        </div>
        <div className="visual">
          <div className="circles">
            <div className="c1" />
            <div className="c2" />
          </div>
          <div className="tag">ФОРМА • ЦВЕТ • СМЫСЛ</div>
        </div>
      </div>
      <div className="cards">
        <div className="card"><span>01</span> Идея</div>
        <div className="card"><span>02</span> Подход</div>
        <div className="card"><span>03</span> Результат</div>
      </div>
    </>
  )
}

export default HomePage
