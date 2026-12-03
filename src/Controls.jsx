import { useEffect, useId, useRef, useState } from 'react'
import maxIcon from './max-icon.png'

const contacts = [
  { name: 'WhatsApp', url: 'https://wa.me/79147078435', icon: 'fa-brands fa-whatsapp' },
  { name: 'Telegram', url: 'https://t.me/ElenaSm_VL', icon: 'fa-brands fa-telegram' },
  { name: 'MAX', url: 'https://max.ru/u/f9LHodD0cOLwQr4nrjHFjn_bSwwecjCOdJMrrUvCmy8fXV8OV-OolJVXdfo' },
]

export function useDisclosure() {
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)
  const panel = useRef(null)

  useEffect(() => {
    if (!open) return

    function closeOutside(event) {
      if (!trigger.current?.contains(event.target) && !panel.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }

    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('click', closeOutside)
    document.addEventListener('focusin', closeOutside)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('click', closeOutside)
      document.removeEventListener('focusin', closeOutside)
    }
  }, [open])

  return { open, setOpen, trigger, panel }
}

function ContactLinks({ floating, onSelect }) {
  return contacts.map(({ name, url, icon }) => (
    <a key={name} className={floating ? 'contact-fab fab-option' : 'cta-social'} href={url}
      target="_blank" rel="noopener noreferrer" aria-label={`Написать в ${name}`} onClick={onSelect}>
      {icon
        ? <i className={icon} aria-hidden="true" />
        : <img className="max-icon" src={maxIcon} alt="" />}
      {!floating && <span>{name}</span>}
    </a>
  ))
}

export function SocialLinks({ onSelect }) {
  return <div className="cta-socials"><ContactLinks onSelect={onSelect} /></div>
}

export function Booking({ className = '', buttonClass = '' }) {
  const id = useId()
  const { open, setOpen, trigger, panel } = useDisclosure()

  function select() {
    trigger.current?.focus()
    setOpen(false)
  }

  return (
    <div className={`cta-menu-wrap ${className}${open ? ' is-open' : ''}`.trim()}>
      <button ref={trigger} type="button" className={`btn btn-primary cta-trigger ${buttonClass}`.trim()}
        aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <i className="fa-regular fa-comments" aria-hidden="true" />
        <span>Записаться на консультацию</span>
      </button>
      <div ref={panel} id={id} className="cta-socials-collapse" inert={!open}>
        <SocialLinks onSelect={select} />
      </div>
    </div>
  )
}

export function FloatingContacts() {
  const { open, setOpen, trigger, panel } = useDisclosure()

  function select() {
    trigger.current?.focus()
    setOpen(false)
  }

  return (
    <div className={`fab-stack${open ? ' is-open' : ''}`}>
      <button ref={trigger} className="contact-fab fab-toggle" type="button"
        aria-label={open ? 'Закрыть способы связи' : 'Открыть способы связи'}
        aria-expanded={open} aria-controls="fabOptions" onClick={() => setOpen(!open)}>
        <i className={open ? 'fa-solid fa-xmark' : 'fa-solid fa-comment-dots'} aria-hidden="true" />
      </button>
      <div ref={panel} className="fab-options" id="fabOptions" inert={!open}>
        <ContactLinks floating onSelect={select} />
      </div>
    </div>
  )
}

export function Stars({ className, count }) {
  return (
    <div className={className} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span key={index} className="star" style={{
          left: `${(index * 47 + 13) % 101}%`,
          top: `${(index * 71 + 23) % 101}%`,
          animationDelay: `${(index * 0.53) % 4}s`,
          animationDuration: `${3 + (index * 0.81) % 3}s`,
        }} />
      ))}
    </div>
  )
}
