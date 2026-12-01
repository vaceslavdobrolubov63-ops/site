export default function Requests() {
  return (
    <section id="requests" tabIndex={-1}>
      <div className="wrap">
        <div className="sec-head">
          <h2>С чем могу помочь</h2>
          <p>Работаю очно во Владивостоке и онлайн со взрослыми от 18 лет. Разбираем ситуации бережно, без оценок и готовых шаблонов.</p>
        </div>

        <div className="req-pro-grid" aria-label="Направления работы">
          <article className="req-pro-card">
            <div className="req-pro-head">
              <div className="req-pro-icon" aria-hidden="true"><i className="fa-solid fa-cloud-rain" aria-hidden="true"></i></div>
              <span className="req-pro-badge">Состояние и кризисы</span>
            </div>
            <h3>Эмоциональное состояние</h3>
            <p className="req-pro-lead">Когда тревога, усталость или тяжёлые переживания не отпускают и мешают жить спокойно.</p>
            <ul className="req-pro-list">
              <li>
                <b>Тревожность, страхи и стресс</b>
                <span>Постоянное внутреннее напряжение, навязчивые мысли, паника и невозможность по-настоящему расслабиться.</span>
              </li>
              <li>
                <b>Выгорание и упадок сил</b>
                <span>Хроническая усталость, апатия, депрессивное состояние и потеря интереса к привычным делам.</span>
              </li>
              <li>
                <b>Кризисы и сложные перемены</b>
                <span>Развод, переезд, смена работы, утрата привычных ориентиров и поиск устойчивости в новом этапе.</span>
              </li>
              <li>
                <b>Чувство вины, стыда и обиды</b>
                <span>Жёсткая самокритика, подавленная злость и застревание в болезненных прошлых ситуациях.</span>
              </li>
            </ul>
          </article>

          <article className="req-pro-card">
            <div className="req-pro-head">
              <div className="req-pro-icon" aria-hidden="true"><i className="fa-solid fa-heart" aria-hidden="true"></i></div>
              <span className="req-pro-badge">Близость и диалог</span>
            </div>
            <h3>Отношения и коммуникация</h3>
            <p className="req-pro-lead">Когда в общении с близкими повторяются одни и те же конфликты, а доверие и контакт теряются.</p>
            <ul className="req-pro-list">
              <li>
                <b>Сложности в паре и семье</b>
                <span>Частые ссоры, недопонимание, ревность, эмоциональная дистанция и поиск общего языка.</span>
              </li>
              <li>
                <b>Повторяющиеся сценарии</b>
                <span>Созависимость, выбор неподходящих партнёров, страх близости или болезненное чувство одиночества.</span>
              </li>
              <li>
                <b>Личные границы</b>
                <span>Трудности в том, чтобы говорить «нет», отстаивать свою позицию без чувства вины и не растворяться в других.</span>
              </li>
              <li>
                <b>Сепарация и отношения с родителями</b>
                <span>Давление семейных ожиданий, зависимость от одобрения близких и выстраивание взрослой автономии.</span>
              </li>
            </ul>
          </article>

          <article className="req-pro-card">
            <div className="req-pro-head">
              <div className="req-pro-icon" aria-hidden="true"><i className="fa-solid fa-compass" aria-hidden="true"></i></div>
              <span className="req-pro-badge">Опоры и выбор</span>
            </div>
            <h3>Самооценка и поиск себя</h3>
            <p className="req-pro-lead">Когда важно лучше понять собственные мотивы, укрепить внутреннюю опору и принимать решения осознанно.</p>
            <ul className="req-pro-list">
              <li>
                <b>Самооценка и уверенность</b>
                <span>Сомнения в своей ценности, синдром самозванца и зависимость настроения от чужой оценки.</span>
              </li>
              <li>
                <b>Непонимание, чего хочу</b>
                <span>Растерянность, потеря вкуса к жизни, ощущение чужого сценария и сомнения в выборе пути.</span>
              </li>
              <li>
                <b>Запросы студентов и молодых взрослых</b>
                <span>Учебная перегрузка, тревога перед будущим, адаптация и поиск своего места во взрослой жизни.</span>
              </li>
              <li>
                <b>Скрытые мотивы и привычные реакции</b>
                <span>Осознание неочевидных паттернов поведения, чтобы превратить болезненный опыт в опору и ресурс.</span>
              </li>
            </ul>
          </article>
        </div>

        <div className="req-note">
          <div className="req-note-copy">
            <i className="fa-solid fa-seedling" aria-hidden="true"></i>
            <p><b>Не обязательно формулировать запрос идеально.</b> Можно прийти просто с ощущением, что «Сейчас тяжело и хочется по-другому» или «Не могу сформулировать тему, но чувствую, что что-то не так».</p>
          </div>
          <div className="req-note-tags">
            <span className="req-note-tag">Конфиденциально</span>
            <span className="req-note-tag">Безопасно</span>
            <span className="req-note-tag">Очно и онлайн</span>
          </div>
        </div>
      </div>
    </section>
  )
}
