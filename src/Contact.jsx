import { SocialLinks } from './Controls.jsx'

export default function Contact() {
  return (
    <section id="contact" tabIndex={-1}>
      <div className="wrap">
        <div className="sec-head center">
          <h2>Провожу очные (офлайн) и&nbsp;онлайн консультации</h2>
          <p>Время приёма — по договорённости</p>
        </div>

        <div className="contact-cols">
          <div className="contact-left">
              <div className="contact-info-row">
                <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                <div>
                  <h3 className="contact-heading">Офлайн консультации проходят по адресу:</h3>
                  <a href="https://2gis.ru/vladivostok/inside/3519072864049179/firm/70000001066005904?immersive=on" target="_blank" rel="noopener noreferrer">
                    г. Владивосток, ул. Всеволода Сибирцева, д. 15
                  </a>
                </div>
            </div>

            <div className="contact-map-frame">
              <iframe src="https://yandex.ru/map-widget/v1/?mode=search&amp;oid=135590936399&amp;ol=biz&amp;z=16" title="Яндекс Карты — Психолог Елена Смирнова, Владивосток, ул. Всеволода Сибирцева, 15" loading="lazy" allowFullScreen></iframe>
            </div>
          </div>

          <div className="contact-right">
            <h3 className="contact-heading">Связаться со мной:</h3>
            <ol className="contact-steps">
              <li className="contact-step-item">
                <span className="contact-step-num" aria-hidden="true">1</span>
                <span>Выберите удобный для вас способ связи</span>
              </li>
              <li className="contact-step-item">
                <span className="contact-step-num" aria-hidden="true">2</span>
                <span>В сообщении укажите формат встречи (очно/онлайн, консультация или встреча-знакомство)</span>
              </li>
              <li className="contact-step-item">
                <span className="contact-step-num" aria-hidden="true">3</span>
                <span>Отправьте сообщение. Отвечаю лично, обычно в течение трёх часов</span>
              </li>
            </ol>

            <div className="contact-actions">
              <SocialLinks />
              <a className="btn btn-primary contact-call-btn" href="tel:+79147078435">
                <i className="fa-solid fa-phone" aria-hidden="true"></i>
                <span>Позвонить</span>
              </a>
            </div>
          </div>
        </div>

        <div className="contact-bottom-note">Изменения начинаются с <em>первого шага</em>!</div>
      </div>
    </section>
  )
}
