import { useEffect, useRef } from 'react'

export default function AnimatedDetails({ className, children }) {
  const running = useRef(null)

  useEffect(() => () => running.current?.animation.cancel(), [])

  function toggle(event) {
    const details = event.currentTarget
    const summary = event.target.closest('summary')
    if (summary?.parentElement !== details || !details.animate) return

    const opening = !(running.current?.opening ?? details.open)
    const previous = running.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (!previous) return
      event.preventDefault()
      previous.animation.cancel()
      running.current = null
      details.open = opening
      details.classList.remove('is-closing')
      return
    }

    event.preventDefault()
    const start = details.getBoundingClientRect().height
    previous?.animation.cancel()
    details.open = true
    details.classList.toggle('is-closing', !opening)

    const box = getComputedStyle(details)
    const end = opening ? details.getBoundingClientRect().height
      : summary.getBoundingClientRect().height + parseFloat(box.borderTopWidth) + parseFloat(box.borderBottomWidth)

    const animation = details.animate(
      { height: [`${start}px`, `${end}px`] },
      { duration: opening ? 330 : 270, fill: 'both', easing: 'cubic-bezier(.22, 1, .36, 1)' },
    )
    running.current = { animation, opening }
    animation.onfinish = () => {
      if (running.current?.animation !== animation) return
      details.open = opening
      details.classList.remove('is-closing')
      running.current = null
      animation.cancel()
    }
  }

  return <details className={className} onClick={toggle}>{children}</details>
}
