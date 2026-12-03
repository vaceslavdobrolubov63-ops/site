import { Booking } from './Controls.jsx'
import pic5 from '../pic5.jpg'

export default function Outcomes() {
  return (
    <section id="outcomes" className="success-section">
      <div className="wrap">
        <div className="success-grid">
          <div className="success-media">
            <div className="success-photo">
              <img src={pic5} alt="Офлайн и онлайн консультации" loading="lazy" decoding="async" />
              <div className="hero-badge success-badge">
                <div className="hero-badge-blob">
                  <div className="hero-badge-copy"><b>Офлайн и онлайн</b><span>консультации</span></div>
                </div>
              </div>
            </div>
          </div>

          <div className="success-copy">
            <h2>Запросы, с которыми я&nbsp;работаю:</h2>
            <ul className="success-list">
              <li>Снизить тревожность, страхи, самокритику,<br />зависимость от мнения других людей</li>
              <li>Справиться с потоком навязчивых мыслей</li>
              <li>Справиться с трудными эмоциями (злость, обида,<br />вина, стыд, печаль, ревность)</li>
              <li>Гармонизировать эмоциональное состояние</li>
              <li>Укрепить самооценку, почувствовать опору на себя</li>
              <li>Наладить отношения</li>
              <li>Выйти из прокрастинации</li>
              <li>Определиться с выбором и принять решение</li>
            </ul>
            <div className="success-actions">
              <Booking className="success-cta" />
              <a href="#services" className="btn btn-ghost success-nav-btn">Формат работы</a>
              <a href="#reviews" className="btn btn-ghost success-nav-btn">Отзывы</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
