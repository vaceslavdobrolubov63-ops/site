import { useEffect, useRef } from 'react'
import Header from './Header.jsx'
import Hero from './Hero.jsx'
import ComeWith from './ComeWith.jsx'
import About from './About.jsx'
import Requests from './Requests.jsx'
import Services from './Services.jsx'
import Outcomes from './Outcomes.jsx'
import Testimonials from './Testimonials.jsx'
import Contact from './Contact.jsx'
import Footer from './Footer.jsx'
import { FloatingContacts, Stars } from './Controls.jsx'

export default function App() {
  const main = useRef(null)

  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        target.animate(
          [{ opacity: 0.72, transform: 'translateY(17px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 580, easing: 'cubic-bezier(.2,.72,.24,1)' },
        )
        observer.unobserve(target)
      }
    }, { threshold: 0.18 })

    main.current.querySelectorAll('.sec-head, .about-media, .success-media, .come-card, .req-pro-card, .svc-card, .contact-left, .contact-right')
      .forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div className="ambient-cosmos" aria-hidden="true">
        <div className="ambient-nebula" />
        <Stars className="stars ambient-stars" count={28} />
      </div>
      <a className="skip-link" href="#main">Перейти к содержимому</a>
      <Header />
      <main id="main" ref={main} tabIndex={-1}>
        <Hero />
        <Outcomes />
        <About />
        <ComeWith />
        <Requests />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingContacts />
    </>
  )
}
