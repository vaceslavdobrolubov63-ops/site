import { useId, useRef, useState } from 'react'
import platforms from './reviews.json'
import './reviews.css'

const avatars = import.meta.glob('../avatars/*', { eager: true, query: '?url', import: 'default' })

function Avatar({ item }) {
  const [failed, setFailed] = useState(false)
  const url = avatars[`../${item.avatar}`]
  const initials = item.author.replace(/\(.*?\)/g, ' ').trim().split(/[\s-]+/)
    .slice(0, 2).map(part => part.charAt(0)).join('').toUpperCase()

  return (
    <span className="review-avatar" aria-hidden="true">
      {url && !failed
        ? <img src={url} alt="" draggable={false} loading="lazy" decoding="async" onError={() => setFailed(true)} />
        : item.badge?.text || initials}
    </span>
  )
}

function ReviewAuthor({ item, source }) {
  return (
    <div className="review-author">
      <Avatar item={item} />
      <div><b>{item.author}</b><span>{source}</span></div>
    </div>
  )
}

function excerpt(text) {
  if (text.length <= 256) return text
  const stop = text.lastIndexOf(' ', 252)
  return `${text.slice(0, stop > 180 ? stop : 252).trimEnd()}…`
}

function ReviewCarousel({ platform }) {
  const [active, setActive] = useState(0)
  const [drag, setDrag] = useState(0)
  const [fullReview, setFullReview] = useState(null)
  const gesture = useRef(null)
  const ignoreClick = useRef(false)
  const dialog = useRef(null)
  const stageId = useId()
  const dialogTitle = useId()
  const { items, name, score, count } = platform

  function go(delta) {
    setActive(index => (index + delta + items.length) % items.length)
  }

  function onPointerDown(event) {
    if (!event.isPrimary || event.button !== 0 || event.target.closest('button')) return
    ignoreClick.current = false
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false }
  }

  function onPointerMove(event) {
    const start = gesture.current
    if (start?.id !== event.pointerId) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (!start.dragging && Math.max(Math.abs(dx), Math.abs(dy)) < 10) return
    if (!start.dragging && Math.abs(dx) <= Math.abs(dy)) {
      gesture.current = null
      return
    }
    if (!start.dragging) {
      event.currentTarget.setPointerCapture(event.pointerId)
      start.dragging = true
    }
    setDrag(Math.max(-150, Math.min(150, dx)))
  }

  function release(event) {
    const start = gesture.current
    if (start?.id !== event.pointerId) return
    gesture.current = null
    setDrag(0)
    if (!start.dragging) return
    ignoreClick.current = true
    const dx = event.clientX - start.x
    if (event.type === 'pointerup' && Math.abs(dx) > 38) go(dx < 0 ? 1 : -1)
  }

  function onKeyDown(event) {
    if (dialog.current?.open || event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    if (event.target.closest('.review-card')) event.currentTarget.querySelector('.review-prev').focus()
    go(event.key === 'ArrowLeft' ? -1 : 1)
  }

  function openReview(item) {
    setFullReview(item)
    dialog.current.showModal()
  }

  return (
    <div className="review-carousel" role="group" aria-roledescription="карусель" aria-label={`Отзывы на ${name}`}
      onKeyDown={onKeyDown}>
      <div className="rev-row-head wrap">
        <div className="rev-platform-meta">
          <h3 className="rev-platform-badge"><i className={platform.icon} aria-hidden="true" /> {name}</h3>
          <div className="rev-platform-score">
            <strong aria-label={`Оценка ${score} из 5`}>{score}</strong>
            <span className="review-stars" aria-hidden="true">★★★★★</span>
            <span>{count}</span>
          </div>
        </div>
      <div className="review-controls">
        <button type="button" className="review-arrow review-prev" aria-controls={stageId}
          aria-label="Предыдущий отзыв" onClick={() => go(-1)}><i className="fa-solid fa-arrow-left" aria-hidden="true" /></button>
        <span className="review-index" aria-hidden="true"><b>{String(active + 1).padStart(2, '0')}</b> / {String(items.length).padStart(2, '0')}</span>
        <button type="button" className="review-arrow" aria-controls={stageId}
          aria-label="Следующий отзыв" onClick={() => go(1)}><i className="fa-solid fa-arrow-right" aria-hidden="true" /></button>
      </div>
      </div>
      <div id={stageId} className={`review-stage${drag ? ' is-dragging' : ''}`}
        style={{ '--tilt': `${drag * 0.1}deg`, '--drag': `${drag}px` }} onPointerDown={onPointerDown} onPointerMove={onPointerMove}
        onPointerUp={release} onPointerCancel={release} onLostPointerCapture={event => {
          if (event.target === event.currentTarget) release(event)
        }} onPointerLeave={event => {
          if (!gesture.current?.dragging) release(event)
        }}>
        {items.map((item, index) => {
          const forward = (index - active + items.length) % items.length
          const offset = forward > items.length / 2 ? forward - items.length : forward
          const distance = Math.abs(offset)
          if (distance > 2) return null
          const selected = offset === 0
          const shortText = excerpt(item.text)
          return (
            <article key={index} className="review-card" data-offset={offset} data-distance={distance}
              aria-hidden={selected ? undefined : true}
              style={{
                '--position': offset, '--depth': `${-112 * distance}px`,
                '--angle': `${-22 * offset}deg`, zIndex: 5 - distance,
              }}
              onClick={() => {
                if (!selected && !ignoreClick.current) go(offset)
              }}>
              <div className="review-card-top"><span className="review-quote-mark" aria-hidden="true">“</span>
                <span className="review-stars" aria-hidden="true">★★★★★</span></div>
              <blockquote>{shortText}</blockquote>
              <div className="review-card-bottom">
                <ReviewAuthor item={item} source={name} />
                {selected && shortText !== item.text && (
                  <button type="button" className="review-more"
                    onClick={() => openReview(item)}>Читать полностью</button>
                )}
              </div>
            </article>
          )
        })}
      </div>
      <span className="visually-hidden" role="status">{`Отзыв ${active + 1} из ${items.length}. ${items[active].author}`}</span>
      <dialog ref={dialog} className="review-dialog" aria-labelledby={dialogTitle}>
        <form method="dialog">
          <button type="submit" className="icon-btn" aria-label="Закрыть отзыв"><i className="fa-solid fa-xmark" aria-hidden="true" /></button>
        </form>
        {fullReview && <>
          <h3 id={dialogTitle}>Отзыв на {name}</h3>
          <blockquote>{fullReview.text}</blockquote>
          <ReviewAuthor item={fullReview} source={name} />
        </>}
      </dialog>
    </div>
  )
}

export default function Reviews() {
  return (
    <div className="review-widget">
      {platforms.filter(platform => platform.items.length).map(platform => (
        <ReviewCarousel key={platform.name} platform={platform} />
      ))}
    </div>
  )
}
