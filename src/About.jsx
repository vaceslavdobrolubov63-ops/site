import AnimatedDetails from './AnimatedDetails.jsx'
import { Booking, Stars } from './Controls.jsx'
import pic4 from '../pic4.png'

export default function About() {
  return (
    <section id="about" tabIndex={-1} className="about-section">
      <Stars className="about-stars" count={52} />
      <div className="wrap about-grid">


        <div className="about-text"><h2 className="visually-hidden">Обо мне</h2>

          <p className="about-intro">
            Я — Елена Смирнова. Психолог, гештальт-консультант, игропрактик. Живу во Владивостоке, работаю очно и онлайн со взрослыми (18+). Провожу индивидуальные и семейные консультации.
          </p>

          <p>
            В работе использую гештальт‑подход, КПТ, применяю техники коучинга, краткосрочного консультирования, эмоционально‑ориентированной и телесно‑ориентированной терапии, АСТ (терапии принятия ответственности).
          </p>

          <p>
            В моём пространстве можно быть собой, таким как есть - настоящим: не сильным, не держать лицо и не соответствовать чужим ожиданиям. Прийти и просто сказать: «Мне плохо, и я не знаю, что с этим делать».
          </p>

          <p>
            Цель моей работы — помочь вам «пересобраться»: понять себя, исследовать свой опыт, вернуть гармоничное состояние, осмысленность и право на выбор.
          </p>

          <p>
            Я помогаю превратить хаос и непонимание, то, что пугает и забирает силы, в ясную картину и понятные слова, а потом научиться эмоциональной стабильности, чёткому пониманию своих потребностей, желаний и целей, честному диалогу и умению действовать.
          </p>

          <p className="about-result">
            <strong>Результат:</strong> страх и боль уходят. Опора, уверенность и энергия возвращаются.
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
                    <small>6 программ</small>
                  </span>
                  <i className="fa-solid fa-chevron-down" aria-hidden="true"></i>
                </summary>
                <ol className="education-list">
                  <li>
                    <b>Дальневосточный Федеральный Университет (ДВФУ)</b>
                    <span>Основы психологического консультирования в когнитивно-поведенческом подходе</span>
                    <time>2022</time>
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
                  <li>
                    <b>Школа Энергетического Интелекта</b>
                    <span>Обучение на ведущего игры «Формула Исцеления»</span>
                    <time>2025</time>
                  </li>
                  <li>
                    <b>Международная школа игропрактики</b>
                    <span>Профессиональный игропрактик</span>
                    <time>2026</time>
                  </li>
                </ol>
              </AnimatedDetails>

              <AnimatedDetails className="edu-subdetails">
                <summary>
                  <span>
                    <b>Курсы, семинары и конференции</b>
                    <small>16 программ</small>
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
                  <li>
                    <b>Академия Экспоненциального Коучинга (АЭК)</b>
                    <span>Тренинг по методике экспоненциального коучинга</span>
                    <time>2022</time>
                  </li>
                  <li>
                    <b>LIFE PRACTIC</b>
                    <span>Курс «Симптомы современности: Тревога, нарциссизм, зависимости, панические атаки. Диагностика и инструменты гештальт терапии»</span>
                    <time>2022</time>
                  </li>
                  <li>
                    <b>Санкт-Петербургский Институт Гештальта (СПбИГ)</b>
                    <span>Семинар «5 ловушек общения»</span>
                    <time>2023</time>
                  </li>
                  <li>
                    <b>Санкт-Петербургский Институт Гештальта (СПбИГ)</b>
                    <span>Дидактический семинар «Белый клык 3.0» Здоровая агрессия</span>
                    <time>2023</time>
                  </li>
                  <li>
                    <b>Академия Экспоненциального Коучинга (АЭК)</b>
                    <span>Программа «Экспоненциальная уверенность»</span>
                    <time>2023</time>
                  </li>
                  <li>
                    <b>PsyPractic, СПбИГ</b>
                    <span>Курс «Созависимость по полочкам»</span>
                    <time>2023</time>
                  </li>
                  <li>
                    <b>PsyPractic</b>
                    <span>Курс «Ресурсы злости. Терапия подавленного гнева»</span>
                    <time>2023</time>
                  </li>
                  <li>
                    <b>PsyPractic, Московский Гештальт Институт (МГИ)</b>
                    <span>Курс «Тревога: мучительная и необходимая. Понимание тревоги в гештальт терапии»</span>
                    <time>2025</time>
                  </li>
                  <li>
                    <b>PsyPractic</b>
                    <span>Курс «Неверность. Как психологу работать с изменой»</span>
                    <time>2026</time>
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

        <div className="about-media">
          <div className="about-photo">
            <img src={pic4} alt="Елена Смирнова — практический психолог" loading="lazy" decoding="async" />
          </div>
          <Booking className="cta-menu-about" buttonClass="about-cta" />
        </div>
      </div>
    </section>
  )
}
