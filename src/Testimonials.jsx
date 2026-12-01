import Reviews from './Reviews.jsx'

export default function Testimonials() {
  return (
    <section id="reviews" tabIndex={-1} className="trust">
      <div className="wrap">
        <div className="sec-head">
          <h2>Что говорят мои клиенты</h2>
          <p>Реальные оценки и отзывы клиентов на 2ГИС, Яндекс Картах, Профи.ру.</p>
        </div>
      </div>
      <Reviews />
    </section>
  )
}
