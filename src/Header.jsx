import { useEffect, useLayoutEffect, useState } from 'react'
import { useDisclosure } from './Controls.jsx'

const sections = [
  ['about', 'Обо мне'],
  ['requests', 'Запросы'],
  ['services', 'Формат работы'],
  ['reviews', 'Отзывы'],
  ['contact', 'Контакты'],
]

function NavLinks({ current, onNavigate }) {
  return sections.map(([id, label]) => (
    <a key={id} href={`#${id}`} className={current === id ? 'is-active' : undefined}
      aria-current={current === id ? 'location' : undefined} onClick={onNavigate}>
      {label}
    </a>
  ))
}

export default function Header() {
  const { open, setOpen, trigger, panel } = useDisclosure()
  const [scrolled, setScrolled] = useState(false)
  const [current, setCurrent] = useState('')

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 821px)')
    const targets = sections.map(([id]) => document.getElementById(id))
    let frame = 0

    function update() {
      frame = 0
      setScrolled(window.scrollY > 24)
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60
      setCurrent(atBottom ? 'contact' : targets.findLast(target => target?.getBoundingClientRect().top <= 150)?.id ?? '')
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    function onWidthChange(event) {
      if (event.matches) setOpen(false)
    }

    update()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    desktop.addEventListener('change', onWidthChange)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      desktop.removeEventListener('change', onWidthChange)
    }
  }, [setOpen])

  useLayoutEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  function navigate(event) {
    const hash = event.currentTarget.hash
    setOpen(false)
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.focus({ preventScroll: true })
  }

  return (
    <>
      <header className={scrolled ? 'is-scrolled' : undefined}>
        <div className="wrap nav">
          <a href="#main" className="logo">Елена&nbsp;<span>Смирнова</span></a>
          <nav className="nav-links" aria-label="Основная навигация">
            <NavLinks current={current} />
          </nav>
          <div className="nav-right">
            <button ref={trigger} className="icon-btn burger" type="button"
              aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={open} aria-controls="mobileMenu" onClick={() => setOpen(!open)}>
              <i className={open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <nav ref={panel} className={`mobile-menu${open ? ' open' : ''}`} id="mobileMenu"
        aria-label="Мобильная навигация" inert={!open}>
        <NavLinks current={current} onNavigate={navigate} />
        <div className="mobile-menu-cta">
          <a href="#contact" className="mobile-cta-btn" onClick={navigate}>Записаться на консультацию</a>
          <a href="tel:+79147078435" className="mobile-tel-btn" aria-label="Позвонить" onClick={() => {
            trigger.current?.focus()
            setOpen(false)
          }}>
            <i className="fa-solid fa-phone" aria-hidden="true" />
          </a>
        </div>
      </nav>
    </>
  )
}
