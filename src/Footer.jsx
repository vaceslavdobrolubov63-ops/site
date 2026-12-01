export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">

        <div className="footer-main">
          <div className="footer-brand">
            <a href="#main" className="footer-logo">Елена <span>Смирнова</span><i className="fa-solid fa-seedling" aria-hidden="true"></i></a>
            <p className="footer-description">Бережное пространство для разговора о важном — без оценок и спешки.</p>
          </div>

          <nav className="footer-nav" aria-label="Навигация в подвале">
            <h3>Разделы сайта</h3>
            <a href="#about">Обо мне</a>
            <a href="#requests">С чем я работаю</a>
            <a href="#services">Формат работы</a>
            <a href="#reviews">Отзывы</a>
            <a href="#contact">Контакты</a>
          </nav>

          <div className="footer-contact">
            <h3>Связаться</h3>
            <a className="footer-phone" href="tel:+79147078435"><i className="fa-solid fa-phone" aria-hidden="true"></i><span>+7 914 707-84-35</span></a>
            <a className="footer-messenger" href="https://wa.me/79147078435" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-whatsapp" aria-hidden="true"></i><span>Написать в WhatsApp</span><i className="fa-solid fa-arrow-up-right-from-square footer-external" aria-hidden="true"></i></a>
            <div className="footer-address"><i className="fa-solid fa-location-dot" aria-hidden="true"></i><span>Владивосток,<br />ул. Всеволода Сибирцева, 15</span></div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Елена Смирнова</span>
          <span className="footer-bottom-note">Консультации очно и онлайн</span>
          <a href="#main" className="footer-to-top">Наверх <i className="fa-solid fa-arrow-up" aria-hidden="true"></i></a>
        </div>
      </div>
    </footer>
  )
}
