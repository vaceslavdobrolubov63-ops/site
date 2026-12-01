import { Booking } from './Controls.jsx'

export default function Services() {
  return (
    <section id="services" tabIndex={-1} style={{"paddingTop": "0"}}>
      <div className="wrap">
        <div className="sec-head">
          <h2>Формат работы</h2>
          <p>Очно во Владивостоке и онлайн.</p>
        </div>
        <div className="svc-grid">
          <div className="svc-card">
            <i className="fa-solid fa-mug-hot" aria-hidden="true"></i>
            <h3>Встреча-знакомство</h3>
            <p>Цель такой консультации понять, комфортно ли общение, попадает ли ваш запрос в сферу моей компетенции. Результат встречи — принять решение (да/нет) о дальнейшей работе.</p>
            <div className="svc-price">3 000 ₽<small>50 минут</small></div>
          </div>
          <div className="svc-card">
            <i className="fa-solid fa-user" aria-hidden="true"></i>
            <h3>Индивидуальная консультация</h3>
            <p>Для тех, кто хочет лучше понять себя, наладить более гармоничные отношения, снизить тревогу, страхи, укрепить опоры.</p>
            <div className="svc-price">5 000 ₽<small>1 час 15 минут</small></div>
          </div>
          <div className="svc-card">
            <span className="svc-icon-pair" aria-hidden="true"><i className="fa-solid fa-heart" aria-hidden="true"></i><i className="fa-solid fa-heart" aria-hidden="true"></i></span>
            <h3>Парная консультация</h3>
            <p>Подходит для тех, кто хочет укрепить свои отношения, достичь большей близости, доверия и понимания. Парная терапия может быть использована для всех пар, независимо от гендера.</p>
            <div className="svc-price">7 000 ₽<small>1 час 45 минут</small></div>
          </div>
          <div className="svc-card">
            <i className="fa-solid fa-dice-d20" aria-hidden="true"></i>
            <h3>Трансформационные игры</h3>
            <p>«Формула Исцеления», «Лабиринты Сознания». Игры в индивидуальном формате и в группах по 2–3 человека. Мягкий способ найти ответы и пути решения.</p>
            <div className="svc-price">3 500 ₽<small>1,5–2,5 часа</small></div>
          </div>
        </div>

        <div className="svc-outcome">
          <div className="svc-outcome-copy">
            <h3>Со мной вы сможете:</h3>
            <ul className="svc-outcome-list">
              <li>восстановиться, «пересобраться»</li>
              <li>научиться видеть, думать и действовать по-другому</li>
              <li>начать менять свою жизнь</li>
            </ul>
          </div>
          <Booking className="svc-outcome-cta" />
        </div>
      </div>
    </section>
  )
}
