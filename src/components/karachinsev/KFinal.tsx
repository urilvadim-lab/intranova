import "@fontsource/literata/400.css";
import Icon from "@/components/Icon";
import Logo from "@/components/Logo";
import { EVENT } from "@/content";
import { Diplomas } from "./KClient";
import "./practice.css";

const TG = "https://t.me/karachinsev_psychotherapy";
const IG = "https://www.instagram.com/karachinsev_psychotherapy/";
const VK = "https://vk.com/karachinsev_psychotherapy";
const YT = "https://www.youtube.com/@karachinsev_psychotherapy";
const MAP = "https://yandex.ru/maps/?text=" + encodeURIComponent("Москва, улица Кравченко, 11");

const SHORT_REQUESTS = [
  "Психосоматические заболевания и симптомы, от которых хочется избавиться",
  "Сексуальные расстройства",
  "Обучение методам саморегуляции и работе с особыми состояниями сознания",
  "Моделирование нужного состояния под конкретную цель в спорте и других сферах",
];

const FAQ = [
  {
    q: "Как проходит психоаналитическая встреча?",
    a: "Можно говорить о том, что сейчас занимает ваши мысли, а также о чувствах, воспоминаниях и ассоциациях, которые возникают в разговоре. Вместе мы замечаем связи между тем, что происходит сейчас, и вашим прежним опытом.",
  },
  {
    q: "Можно ли обратиться, если трудно сформулировать запрос?",
    a: "Да. Можно начать с ситуации или чувства, которое возвращается и которому пока трудно найти объяснение. Вопрос, с которым мы будем работать, может проясниться уже в разговоре.",
  },
  {
    q: "Обязательно ли лежать на кушетке?",
    a: "Можно разговаривать сидя, лицом к лицу. Если вам интересно попробовать работу на кушетке, мы можем это обсудить.",
  },
  {
    q: "Возможен ли психоанализ онлайн?",
    a: "Да. Для встреч по видеосвязи важно подобрать место, где можно говорить свободно и уединённо.",
  },
];

function Contacts() {
  return (
    <p className="kf-contacts">
      <a href={TG} target="_blank" rel="noopener noreferrer">Telegram</a>
      <a href={IG} target="_blank" rel="noopener noreferrer">Instagram</a>
      <a href={VK} target="_blank" rel="noopener noreferrer">ВКонтакте</a>
    </p>
  );
}

function Head({ title }: { title: string }) {
  return (
    <div className="kf-head">
      <h2 className="kf-h2">{title}</h2>
    </div>
  );
}

export default function KFinal() {
  return (
    <div className="kf">
      <header className="kf-top">
        <div className="kf-wrap kf-top__bar">
          <a href="/" aria-label="На главную Intranova"><Logo /></a>
          <nav className="kf-top__nav" aria-label="Разделы">
            <a href="#formats">Психоанализ</a>
            <a href="#requests">Краткосрочная работа</a>
            <a href="#about">Обо мне</a>
            <a href="#faq">Вопросы</a>
          </nav>
          <a className="kf-top__contact" href="#contact">Связаться <Icon name="arrow" size={16} /></a>
        </div>
      </header>

      <main>
        <section className="kf-hero" id="top">
          <picture className="kf-hero__portrait">
            <source media="(min-width: 761px)" srcSet="/karachinsev/alexander-wide.webp" />
            <img
              src="/karachinsev/alexander.webp"
              srcSet="/karachinsev/alexander-sm.webp 520w, /karachinsev/alexander.webp 960w"
              sizes="100vw"
              width={960}
              height={1200}
              fetchPriority="high"
              alt="Александр Карачинцев"
            />
          </picture>
          <div className="kf-wrap kf-hero__grid">
            <div className="kf-hero__text">
              <p className="kf-kicker">Психоаналитик · клинический психолог</p>
              <h1 className="kf-h1">Александр <span>Карачинцев</span></h1>
              <p className="kf-lead">
                Психоанализ и краткосрочная работа с конкретными запросами.
              </p>
              <p className="kf-hero__place"><Icon name="pin" size={18} /> Очно в Москве и онлайн</p>
              <div className="kf-hero__actions">
                <a className="btn btn--primary" href="#contact">Договориться о встрече <Icon name="arrow" size={18} /></a>
                <a className="btn btn--outline-light" href="#formats">О психоанализе</a>
              </div>
            </div>
          </div>
        </section>

        <section className="kf-sec" id="formats">
          <div className="kf-wrap kf-cols">
            <Head title="Психоанализ" />
            <div className="kf-prose">
              <p className="kf-lead2">
                Психоанализ — особый вид отношений, в которых можно пересматривать свой опыт. В разговоре
                можно проследить логику собственного желания, заметить роль фантазии и увидеть, как удовольствие
                и страдание связаны с тем, что повторяется в жизни и отношениях.
              </p>
              <p>Индивидуальные встречи очно в Москве и онлайн.</p>
            </div>
            <div className="kf-next-step kf-full-row">
              <h3>Как начать психоанализ</h3>
              <div className="kf-copy-grid kf-copy-grid--three">
                <p>
                  В первом сообщении напишите, что хотите начать психоанализ и сколько сессий в неделю вам было бы удобно.
                </p>
                <p>
                  Стоимость психоаналитической сессии определяется индивидуально. Предложите сумму за одну встречу,
                  которая была бы для вас ощутимой, но не обременительной. От этой суммы оттолкнёмся, когда будем
                  обсуждать стоимость в ходе работы.
                </p>
                <p>
                  На первой встрече можно обсудить, что привело вас к психоанализу. Если решите продолжить,
                  встречи проходят регулярно, обычно от одного до трёх раз в неделю.
                </p>
              </div>
              <a className="kf-section-link" href="#contact">Перейти к контактам <Icon name="arrow" size={17} /></a>
            </div>
          </div>
        </section>

        <section className="kf-sec kf-sec--alt" id="requests">
          <div className="kf-wrap kf-flow">
            <Head title="Краткосрочная работа" />
            <p className="kf-lead2">Индивидуальные встречи очно в Москве и онлайн.</p>
            <ul className="kf-list" aria-label="Запросы для краткосрочной работы">
              {SHORT_REQUESTS.map((request) => (
                <li key={request}><Icon name="check" size={17} />{request}</li>
              ))}
            </ul>
            <div className="kf-next-step">
              <h3>Как начать краткосрочную работу</h3>
              <div className="kf-copy-grid">
                <p>Напишите мне, что хотите начать краткосрочную работу, и коротко опишите ваш запрос.</p>
                <p>
                  На первой встрече уточним задачу и обсудим, что вы хотели бы изменить.
                  Длительность работы определяется индивидуально с учётом запроса и вашей ситуации.
                </p>
              </div>
              <a className="kf-section-link" href="#contact">Перейти к контактам <Icon name="arrow" size={17} /></a>
            </div>
          </div>
        </section>

        <section className="kf-sec" id="about">
          <div className="kf-wrap kf-flow">
            <Head title="Обо мне" />
            <div className="kf-copy-grid kf-copy-grid--three kf-bio">
              <p className="kf-lead2">
                Я клинический психолог и психоаналитик. Практикую с 2018 года.
                Работал в семейном психологическом центре, где в том числе занимался психосоматикой.
              </p>
              <p>
                В работе с конкретным запросом я опираюсь на опыт в психосоматике, гипнотерапии и других
                психотерапевтических подходах. В регулярной работе мне близок психоанализ и его внимание
                к личной истории, бессознательным процессам и тому, что повторяется в отношениях.
              </p>
              <p>
                Я отец двоих детей, и вопросы родительства знакомы мне и по работе, и по личному опыту.
              </p>
            </div>
          </div>
        </section>

        <section className="kf-sec kf-sec--education" id="education">
          <div className="kf-wrap kf-flow">
            <Head title="Образование" />
            <dl className="kf-edu">
              <div>
                <dt>2018</dt>
                <dd><b>Бакалавриат, психология</b> КФУ им. В. И. Вернадского, кафедра глубинной психологии и психотерапии</dd>
              </div>
              <div>
                <dt>2020</dt>
                <dd><b>Магистратура, психология</b> КФУ им. В. И. Вернадского, кафедра глубинной психологии и психотерапии</dd>
              </div>
              <div>
                <dt>2020</dt>
                <dd><b>Клиническая психология</b> Профессиональная переподготовка, КФУ им. В. И. Вернадского, 828 часов</dd>
              </div>
              <div>
                <dt>2022</dt>
                <dd><b>Психоанализ Фрейда–Лакана</b></dd>
              </div>
            </dl>
            <p className="kf-note">Также: гипнотерапия, сенсомоторный психосинтез, когнитивно-поведенческая терапия, психосоматика.</p>
            <Diplomas />
            <div className="kf-beyond kf-copy-grid">
              <h3>Профессиональная практика</h3>
              <p>
                Прохожу личный анализ, регулярно участвую в супервизиях, интервизиях и чтениях.
                Веду супервизии для коллег и читаю лекции о гипнотерапии и психосоматике в Академии им. Бехтерева.
              </p>
            </div>
          </div>
        </section>

        <section className="kf-sec kf-sec--alt" id="faq">
          <div className="kf-wrap kf-flow">
            <Head title="Вопросы о психоанализе" />
            <div className="kf-faq">
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="kf-sec kf-sec--contact" id="contact">
          <div className="kf-wrap kf-flow">
            <Head title="Как договориться о встрече" />
            <div className="kf-copy-grid">
              <div className="kf-prose">
                <p className="kf-lead2">
                  Напишите мне, чтобы договориться о встрече. Можно коротко рассказать, что вас беспокоит.
                  Индивидуальные встречи для взрослых и подростков.
                </p>
                <Contacts />
                <p>На первой встрече поговорим о том, что привело вас и чего вы ждёте от работы. Встреча длится 50 минут.</p>
              </div>
              <ul className="kf-info">
                <li>
                  <b>Очно</b> — Москва, ул. Кравченко, 11, м. Проспект Вернадского.{" "}
                  <a href={MAP} target="_blank" rel="noopener noreferrer">Посмотреть на карте</a>
                </li>
                <li><b>Онлайн</b> — по видеосвязи</li>
                <li><b>Коллегам</b> — супервизия онлайн по личной договорённости</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="kf-foot">
        <div className="kf-wrap kf-foot__grid">
          <p>© 2026 Александр Карачинцев</p>
          <p className="kf-foot__links">
            <a href={TG} target="_blank" rel="noopener noreferrer">Telegram</a>
            <a href={IG} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={VK} target="_blank" rel="noopener noreferrer">ВКонтакте</a>
            <a href={YT} target="_blank" rel="noopener noreferrer">YouTube</a>
          </p>
          <p>
            <a href="/">{EVENT.title} — {EVENT.dateLabel}</a>
          </p>
        </div>
      </footer>

      <nav className="kf-dock" aria-label="Написать">
        <a href={TG} target="_blank" rel="noopener noreferrer">Telegram</a>
        <a href={IG} target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href={VK} target="_blank" rel="noopener noreferrer">ВКонтакте</a>
      </nav>
    </div>
  );
}
