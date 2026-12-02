import { Booking } from './Controls.jsx'

export default function Services() {
  return (
    <section id="services" tabIndex={-1} style={{"paddingTop": "0"}}>
      <div className="wrap">
        <div className="sec-head">
          <h2>Формат работы</h2>
          <p>Консультации проходят в онлайн и офлайн формате</p>
        </div>
        <div className="svc-grid">
          <div className="svc-card">
            <i className="fa-solid fa-mug-hot" aria-hidden="true"></i>
            <h3>Встреча-знакомство</h3>
            <p>Цель встречи понять, комфортно ли общение, есть ли взаимопонимание и базовое доверие. Разобрать ваш запрос, наметить пути решения.<br />
              Результат встречи - принять решение (да/нет) о дальнейшей работе.</p>
            <div className="svc-price">3 000 ₽<small>50 минут</small></div>
          </div>
          <div className="svc-card svc-card-individual">
            <i className="fa-solid fa-user" aria-hidden="true"></i>
            <h3>Индивидуальная консультация</h3>
            <p>Для тех, кто хочет лучше понять себя, наладить более гармоничные отношения, снизить тревогу, страхи, укрепить опоры.</p>
            <div className="svc-price">5 000 ₽<small>1 час 15 минут</small></div>
          </div>
          <div className="svc-card">
            <span className="svc-icon-pair" aria-hidden="true"><i className="fa-solid fa-heart" aria-hidden="true"></i><i className="fa-solid fa-heart" aria-hidden="true"></i></span>
            <h3>Парная консультация</h3>
            <p>Подходит для тех, кто хочет укрепить свои отношения, достичь большей близости, доверия и понимания. Парной терапией могут воспользоваться все пары, независимо от гендера.</p>
            <div className="svc-price">7 000 ₽<small>1 час 45 минут</small></div>
          </div>
          <div className="svc-card svc-card-featured">
            <i className="fa-solid fa-puzzle-piece" aria-hidden="true"></i>
            <h3>«Пересборка» — сопровождение в кризисе.</h3>
            <p>
              Консультации + поддерживающие контакты между ними.<br />
              Когда «мир рухнул, и земля ушла из-под ног».<br />
              Для тех, кому необходимо справиться с эмоциями, «пересобраться / восстановиться», вернуть устойчивость, найти опоры, смыслы, ориентиры, начать действовать.
            </p>
            <div className="svc-price">
              48 000 ₽ / месяц
              <small>8 часов личных встреч + 30 дней поддержки + план действий</small>
            </div>
          </div>
        </div>

        <div className="svc-outcome">
          <div className="svc-outcome-copy">
            <h3>Со мной вы сможете:</h3>
            <ul className="svc-outcome-list">
              <li>восстановиться, «пересобраться»</li>
              <li>научиться видеть, думать и действовать по-другому</li>
              <li>гармонизировать состояние и начать менять свою жизнь</li>
            </ul>
          </div>
          <Booking className="svc-outcome-cta" />
        </div>
      </div>
    </section>
  )
}
