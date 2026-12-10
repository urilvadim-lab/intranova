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
    q: "Что происходит на встрече с психоаналитиком?",
    a: "Можно говорить о том, что приходит в голову: о событиях, воспоминаниях, снах, отношениях и чувствах, возникающих во время самой встречи. Не нужно заранее готовить правильный рассказ. Мы прислушиваемся к тому, что обнаруживается в разговоре.",
  },
  {
    q: "Нужно ли заранее понимать свой запрос?",
    a: "Нет. Можно начать с того, что сейчас занимает или беспокоит вас. Иногда вопрос, с которым человек хочет работать, становится яснее уже в разговоре.",
  },
  {
    q: "Как понять, какой формат мне подходит?",
    a: "Можно написать о том, с чем вы хотите обратиться, даже если пока не знаете, какой формат выбрать. Если речь о конкретном симптоме или задаче, работа с ними начинается уже на первой встрече. Если вас интересует психоанализ, обсудим, как может быть устроена регулярная работа.",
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
          <a className="kf-top__contact" href="#contact">Способы связи <Icon name="arrow" size={16} /></a>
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
              <p className="kf-kicker"><span>Александр Карачинцев</span><span>Психоаналитик · клинический психолог</span></p>
              <h1 className="kf-h1 kf-h1--idea">У того, что с нами происходит, <span>есть своя история</span></h1>
              <p className="kf-lead">
                Иногда она проявляется в симптоме, иногда — в решениях, отношениях или ощущении,
                что жизнь идёт не так, как хотелось бы.
              </p>
              <p className="kf-hero__place"><Icon name="pin" size={18} /> Очно в Москве и онлайн</p>
              <div className="kf-hero__actions">
                <a className="btn btn--primary" href="#contact">Написать мне <Icon name="arrow" size={18} /></a>
                <a className="btn btn--outline-light" href="#recognition">Узнать о работе</a>
              </div>
            </div>
          </div>
        </section>

        <section className="kf-sec kf-sec--recognition" id="recognition">
          <div className="kf-wrap kf-flow">
            <Head title="Когда привычное перестаёт устраивать" />
            <div className="kf-recognition">
              <p>Можно менять города, работу, окружение — и обнаруживать, что прежние вопросы остаются.</p>
              <p>Можно добиться того, к чему долго шёл, и не почувствовать радости.</p>
              <p>Можно возвращаться в отношения, которые причиняют боль, хотя каждый раз решаешь больше этого не делать.</p>
              <p>Можно думать одно, а делать совершенно другое. Хотеть действовать — и снова оставаться на месте.</p>
              <p>Можно хотеть быть счастливым и при этом всё время страдать.</p>
            </div>
            <p className="kf-recognition__after">
              У таких ситуаций есть своя история и внутренняя логика. Пока она остаётся незаметной,
              человек может снова сталкиваться с похожими переживаниями, не понимая почему.
            </p>
          </div>
        </section>

        <section className="kf-sec" id="formats">
          <div className="kf-wrap kf-cols">
            <Head title="Психоанализ" />
            <div className="kf-prose">
              <p className="kf-lead2">
                К психоаналитику можно прийти с тем, что причиняет страдание, или с вопросом,
                который пока трудно сформулировать. Психоанализ начинается с разговора.
              </p>
              <p>
                В нём находят место события жизни, воспоминания, сны, фантазии, чувства к другим людям
                и то, что происходит между человеком и аналитиком. Постепенно можно заметить связи,
                которых раньше не было видно: почему определённые ситуации так задевают, какое место
                в них занимают собственные желания, что удерживает привычный порядок вещей.
              </p>
              <p>
                Интерес к своей внутренней жизни может выйти далеко за пределы вопроса, с которого всё началось.
                Психоанализ начинают тогда, когда хотят заниматься этим исследованием.
              </p>
              <p>Индивидуальные встречи очно в Москве и онлайн.</p>
            </div>
            <div className="kf-next-step kf-full-row">
              <h3>Как начать психоанализ</h3>
              <div className="kf-start-grid">
                <div>
                  <h4>Первое сообщение</h4>
                  <p>Напишите, что хотите начать психоанализ и сколько сессий в неделю вам было бы удобно.</p>
                </div>
                <div>
                  <h4>Первая встреча</h4>
                  <p>
                    Мы познакомимся и обсудим, что привело вас к психоанализу и почему вы решили обратиться.
                    Если решите продолжить, встречи будут проходить регулярно, обычно от одного до трёх раз в неделю.
                  </p>
                </div>
                <div className="kf-start-grid__fee">
                  <h4>Стоимость</h4>
                  <p>
                    Стоимость психоаналитической сессии определяется индивидуально. Предложите сумму за одну встречу,
                    которая была бы для вас ощутимой, но не обременительной. От этой суммы оттолкнёмся, когда будем
                    обсуждать стоимость в ходе работы.
                  </p>
                </div>
              </div>
              <a className="kf-section-link" href="#contact">Способы связи <Icon name="arrow" size={17} /></a>
            </div>
          </div>
        </section>

        <section className="kf-sec kf-sec--alt" id="requests">
          <div className="kf-wrap kf-flow">
            <Head title="Краткосрочная работа" />
            <div className="kf-prose">
              <p className="kf-lead2">Индивидуальная работа вокруг определённой задачи. Очно в Москве и онлайн.</p>
              <p>Работа с симптомом или задачей начинается уже на первой встрече. Формат и длительность определяются индивидуально.</p>
            </div>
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
                  На первой встрече начинаем работать с симптомом или конкретной задачей.
                  По ходу работы определяем, сколько встреч потребуется.
                </p>
              </div>
              <a className="kf-section-link" href="#contact">Способы связи <Icon name="arrow" size={17} /></a>
            </div>
          </div>
        </section>

        <section className="kf-sec" id="about">
          <div className="kf-wrap kf-flow">
            <Head title="Обо мне" />
            <div className="kf-bio">
              <p className="kf-lead2">
                Я клинический психолог и психоаналитик. Практикую с 2018 года.
                Работал в семейном психологическом центре, где в том числе занимался психосоматикой.
              </p>
              <p>
                В работе с конкретным запросом я опираюсь на опыт в психосоматике, гипнотерапии и других
                психотерапевтических подходах. В психоанализе для меня важно исследовать вместе с человеком
                внутреннюю логику его переживаний и пробуждать интерес к собственной психике.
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
                  Напишите, если хотите начать психоанализ или обратиться с конкретной задачей.
                  Можно коротко рассказать, что вас беспокоит; если вопрос пока трудно сформулировать, так и напишите.
                  Индивидуальные встречи для взрослых и подростков.
                </p>
                <Contacts />
                <p>На первой встрече поговорим о том, что привело вас и чего вы ждёте от работы. Встреча длится 50 минут.</p>
                <p className="kf-contact__closing">Буду рад знакомству.</p>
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
