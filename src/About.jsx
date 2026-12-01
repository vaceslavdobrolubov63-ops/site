import AnimatedDetails from './AnimatedDetails.jsx'
import { Booking } from './Controls.jsx'
import pic4 from '../pic4.png'

export default function About() {
  return (
    <section id="about" tabIndex={-1} className="about-section">
      <div className="wrap about-grid">

        <div className="about-media">
          <div className="about-photo">
            <img src={pic4} alt="Елена Смирнова — практический психолог" loading="lazy" decoding="async" />
          </div>
        </div>

        <div className="about-text"><h2 className="visually-hidden">Обо мне</h2>

          <p className="about-intro">
            Я — Елена. Практический психолог и гештальт-консультант.
            Живу во Владивостоке, работаю очно и онлайн
            со взрослыми от 18 лет.
          </p>

          <p>
            Помогаю разобраться с тревогой, самооценкой,
            отношениями, сложными эмоциями и непростыми решениями.
          </p>

          <p>
            15 лет работала в мужском коллективе —
            легко нахожу общий язык с мужчинами
            и умею выстраивать комфортное общение.
          </p>

          <p>
            Моя работа похожа на тонкую дипломатию: помогаю находить баланс там, где сейчас царит хаос,
            и выстраивать союзы — прежде всего союз с собой. При этом не сглаживаю острые углы ради спокойствия:
            если нужно, мы смотрим в самые неудобные места, потому что именно там спрятаны настоящие причины повторяющихся проблем.
          </p>

          <p>
            Я умею видеть скрытые мотивы и привычные реакции, которые управляют решениями,
            и помогаю превратить болезненный опыт не в клеймо, а в ресурс — чтобы из «пепла» кризиса вырастало что-то новое и сильное.
          </p>

          <div className="about-highlights">

            <div className="about-highlight">
              <strong>2700+</strong>
              <span>часов профессионального обучения</span>
            </div>

            <div className="about-highlight">
              <strong>с 2019</strong>
              <span>года частная практика</span>
            </div>

          </div>

          <div className="about-disclosures">

            <AnimatedDetails className="about-details">
              <summary>
                <span>
                  <b>Образование и обучение</b>
                  <small>Подготовка и повышение квалификации</small>
                </span>
                <i className="fa-solid fa-chevron-down" aria-hidden="true"></i>
              </summary>

              <div className="edu-groups">

                <AnimatedDetails className="edu-subdetails">
                  <summary>
                    <span>
                      <b>Институты</b>
                      <small>4 программы</small>
                    </span>
                    <i className="fa-solid fa-chevron-down" aria-hidden="true"></i>
                  </summary>
                  <ol className="education-list">
                    <li>
                      <b>Санкт-Петербургский институт Гештальта</b>
                      <span>Гештальт-консультант</span>
                      <time>2018–2021</time>
                    </li>
                    <li>
                      <b>Дальневосточный федеральный университет</b>
                      <span>Основы психологического консультирования в КПТ</span>
                      <time>2022</time>
                    </li>
                    <li>
                      <b>МУИЦ</b>
                      <span>Холистическая целостная практическая психология</span>
                      <time>2024–2025</time>
                    </li>
                    <li>
                      <b>Московский Международный Университет</b>
                      <span>Консультативная и клиническая психология</span>
                      <time>2025~</time>
                    </li>
                  </ol>
                </AnimatedDetails>

                <AnimatedDetails className="edu-subdetails">
                  <summary>
                    <span>
                      <b>Дополнительное образование</b>
                      <small>4 программы</small>
                    </span>
                    <i className="fa-solid fa-chevron-down" aria-hidden="true"></i>
                  </summary>
                  <ol className="education-list">
                    <li>
                      <b>Институт ДПО гештальт-терапии и практической психологии</b>
                      <span>«Осознавая эмоции»</span>
                      <time>2021</time>
                    </li>
                    <li>
                      <b>Академия экспоненциального коучинга</b>
                      <span>Метод реактивной трансформации</span>
                      <time>2022</time>
                    </li>
                    <li>
                      <b>Академия дополнительного профессионального образования и развития современных компетенций</b>
                      <span>Метод групповой неизбежности результата, групповой коучинг</span>
                      <time>2023</time>
                    </li>
                    <li>
                      <b>Международная академия практического коучинга, менторинга и педагогики DEVO</b>
                      <span>Метод групповой неизбежности результата</span>
                      <time>2023</time>
                    </li>
                  </ol>
                </AnimatedDetails>

                <AnimatedDetails className="edu-subdetails">
                  <summary>
                    <span>
                      <b>Курсы, семинары и конференции</b>
                      <small>6 программ</small>
                    </span>
                    <i className="fa-solid fa-chevron-down" aria-hidden="true"></i>
                  </summary>
                  <ol className="education-list">
                    <li>
                      <b>Санкт-Петербургский институт Гештальта</b>
                      <span>Семинар «Формула любви. LEVEL 1»</span>
                      <time>2021</time>
                    </li>
                    <li>
                      <b>Санкт-Петербургский институт Гештальта</b>
                      <span>Семинар «Формула любви. Эротический интеллект»</span>
                      <time>2021</time>
                    </li>
                    <li>
                      <b>Школа развития эмоций</b>
                      <span>Конференция «Семейные конфликты. Как психологу с ними работать»</span>
                      <time>2022</time>
                    </li>
                    <li>
                      <b>Санкт-Петербургский институт Гештальта</b>
                      <span>Семинар «6 способов работы со страхом»</span>
                      <time>2023</time>
                    </li>
                    <li>
                      <b>Санкт-Петербургский институт Гештальта</b>
                      <span>Семинар «Парадоксы созависимости»</span>
                      <time>2024</time>
                    </li>
                    <li>
                      <b>Санкт-Петербургский институт Гештальта</b>
                      <span>Семинар «Власть и подчинение в паре»</span>
                      <time>2024</time>
                    </li>
                  </ol>
                </AnimatedDetails>

              </div>
            </AnimatedDetails>

            <AnimatedDetails className="about-details">
              <summary>
                <span>
                  <b>Опыт работы</b>
                  <small>Практика и профессиональная деятельность</small>
                </span>
                <i className="fa-solid fa-chevron-down" aria-hidden="true"></i>
              </summary>

              <div className="experience-list">

                <div>
                  <span className="experience-dot"></span>
                  <section>
                    <b>Частная практика</b>
                    <small>с 2019 года</small>
                  </section>
                </div>

                <div>
                  <span className="experience-dot"></span>
                  <section>
                    <b>Работа онлайн на агрегаторах</b>
                    <small>с июня 2023 года</small>
                  </section>
                </div>

                <div>
                  <span className="experience-dot"></span>
                  <section>
                    <b>Работа в общественной организации социальной поддержки «Живая надежда»</b>
                    <small>с июля 2026 года</small>
                  </section>
                </div>

              </div>
            </AnimatedDetails>

          </div>

          <Booking className="cta-menu-about" buttonClass="about-cta" />

        </div>
      </div>
    </section>
  )
}
