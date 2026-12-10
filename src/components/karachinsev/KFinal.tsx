import "@fontsource/literata/400.css";
import "@fontsource/literata/500.css";
import "@fontsource/literata/400-italic.css";
import { Diplomas } from "./KClient";
import { EVENT } from "@/content";

const TG = "https://t.me/karachinsev_psychotherapy";
const IG = "https://www.instagram.com/karachinsev_psychotherapy/";
const VK = "https://vk.com/karachinsev_psychotherapy";
const YT = "https://www.youtube.com/@karachinsev_psychotherapy";
const MAP = "https://yandex.ru/maps/?text=" + encodeURIComponent("Москва, улица Кравченко, 11");

const REQUESTS = [
  "Телесные реакции, которые усиливаются в периоды стресса",
  "Тревога, страх и постоянное напряжение",
  "Повторяющиеся трудности в отношениях",
  "Апатия и потеря интереса к привычной жизни",
  "Чувство вины, стыд и самокритика",
  "Внутренние конфликты и трудности с выбором",
];

const FAQ = [
  {
    q: "Что происходит на первой встрече?",
    a: "Первая встреча длится 50 минут. Мы поговорим о том, что вас привело и чего вы ждёте от работы. Если запрос пока трудно сформулировать, можно начать с того, что вы сейчас замечаете и чувствуете.",
  },
  {
    q: "Как часто мы будем встречаться?",
    a: "Ритм зависит от запроса и выбранного формата. Для краткосрочной работы мы заранее обозначаем задачу и договариваемся о встречах. Для психоаналитической работы выбираем регулярный ритм.",
  },
  {
    q: "Можно ли начать онлайн?",
    a: "Да. Первую встречу можно провести по видеосвязи. Краткосрочная работа и регулярные психоаналитические встречи тоже возможны онлайн.",
  },
  {
    q: "Это конфиденциально?",
    a: "Да. Я соблюдаю конфиденциальность с учётом требований закона.",
  },
];

function Contacts({ big }: { big?: boolean }) {
  return (
    <p className={`kf-contacts${big ? " kf-contacts--big" : ""}`}>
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
          <a href="#top" className="kf-top__name">Александр Карачинцев</a>
          <nav className="kf-top__nav" aria-label="Разделы">
            <a href="#formats">Форматы</a>
            <a href="#requests">С чем приходят</a>
            <a href="#about">Обо мне</a>
            <a href="#faq">Вопросы</a>
            <a href="#contact">Контакты</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="kf-hero" id="top">
          {/* фото растворяется в фоне, как на последней странице руководства: на компьютере широкий кадр справа, на телефоне портрет сверху */}
          <picture className="kf-hero__photo">
            <source media="(min-width: 861px)" srcSet="/karachinsev/alexander-wide.webp" />
            <img
              src="/karachinsev/alexander.webp"
              srcSet="/karachinsev/alexander-sm.webp 520w, /karachinsev/alexander.webp 960w"
              sizes="100vw"
              alt="Александр Карачинцев"
              width={960}
              height={1200}
            />
          </picture>
          <div className="kf-wrap kf-hero__grid">
            <div className="kf-hero__text">
              <p className="kf-kicker">Психоаналитик · клинический психолог</p>
              <h1 className="kf-h1">Александр Карачинцев</h1>
              <p className="kf-lead">
                Я работаю с телесными проявлениями стресса, тревогой и трудностями в отношениях.
                Веду краткосрочную психотерапевтическую и регулярную психоаналитическую работу.
              </p>
              <p className="kf-small">Индивидуальные встречи для взрослых и подростков. Очно в Москве и онлайн.</p>
              <div className="kf-hero__write">
                <span className="kf-hero__label">Написать</span>
                <Contacts />
              </div>
            </div>
          </div>
        </section>

        <section className="kf-sec" id="formats">
          <div className="kf-wrap kf-cols">
            <Head title="Форматы работы" />
            <div className="kf-prose">
              <div className="kf-formats">
                <section className="kf-card">
                  <h3>Краткосрочная работа</h3>
                  <p>
                    Подходит, когда хочется сосредоточиться на конкретной трудности. Например, если вы замечаете,
                    что телесное напряжение усиливается в определённых ситуациях, мы исследуем, что происходит
                    в эти моменты, какие чувства возникают и как вы на них реагируете.
                  </p>
                  <p>
                    Для работы с психосоматическими проявлениями возможен индивидуальный очный интенсив в Москве.
                    С конкретным запросом также можно работать онлайн. Задачу и ритм встреч обсуждаем заранее.
                  </p>
                </section>
                <section className="kf-card">
                  <h3>Психоаналитическая работа</h3>
                  <p>
                    Это регулярные встречи, на которых мы исследуем то, что повторяется в вашей жизни.
                    Например, почему в разных отношениях возникают похожие трудности или почему в некоторых ситуациях
                    возвращаются знакомые чувства вины, тревоги или стыда.
                  </p>
                  <p>
                    В разговоре мы обращаем внимание на чувства, воспоминания и ассоциации, которые возникают по ходу
                    встречи. Постепенно это помогает замечать связи между личной историей и тем, как вы переживаете
                    происходящее сейчас. Встречи проходят очно или онлайн.
                  </p>
                </section>
              </div>
            </div>
          </div>
        </section>

        <section className="kf-sec kf-sec--alt" id="requests">
          <div className="kf-wrap kf-cols">
            <Head title="С чем ко мне обращаются" />
            <div>
              <ul className="kf-list">
                {REQUESTS.map((request) => (
                  <li key={request}>{request}</li>
                ))}
              </ul>
              <p className="kf-note">
                Можно обратиться и с ощущением, что вам трудно, а слов для этого пока мало.
                На первой встрече мы вместе попробуем понять, с чего начать.
              </p>
            </div>
          </div>
        </section>

        <section className="kf-sec" id="about">
          <div className="kf-wrap kf-cols">
            <Head title="Обо мне" />
            <div className="kf-prose">
              <p className="kf-first">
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

        <section className="kf-sec" id="education">
          <div className="kf-wrap kf-cols">
            <Head title="Образование и профессиональная практика" />
            <div>
              <dl className="kf-edu">
                <dt>2018</dt>
                <dd><b>Бакалавриат, психология</b> КФУ им. В. И. Вернадского, кафедра глубинной психологии и психотерапии</dd>
                <dt>2020</dt>
                <dd><b>Магистратура, психология</b> КФУ им. В. И. Вернадского, кафедра глубинной психологии и психотерапии</dd>
                <dt>2020</dt>
                <dd><b>Клиническая психология</b> Профессиональная переподготовка, КФУ им. В. И. Вернадского, 828 часов</dd>
                <dt>2022</dt>
                <dd><b>Психоанализ Фрейда–Лакана</b></dd>
              </dl>
              <p className="kf-note">Также: гипнотерапия, сенсомоторный психосинтез, когнитивно-поведенческая терапия, психосоматика.</p>
              <Diplomas />
              <div className="kf-beyond">
                <h3>Профессиональная практика</h3>
                <p>
                  Прохожу личный анализ, регулярно участвую в супервизиях, интервизиях и чтениях.
                  Веду супервизии для коллег и читаю лекции о гипнотерапии и психосоматике в Академии им. Бехтерева.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="kf-sec kf-sec--alt" id="faq">
          <div className="kf-wrap kf-cols">
            <Head title="Частые вопросы" />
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

        <section className="kf-sec" id="contact">
          <div className="kf-wrap kf-cols">
            <Head title="Как договориться о встрече" />
            <div className="kf-prose">
              <p className="kf-lead2">
                Напишите мне лично. Достаточно коротко рассказать, что вас сейчас беспокоит, и указать, как вам удобнее
                встретиться. В переписке мы обсудим условия и договоримся о первой встрече.
              </p>
              <Contacts big />
              <ul className="kf-info kf-info--contact">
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

      {/* на телефоне — тихая строка контактов внизу экрана */}
      <nav className="kf-dock" aria-label="Написать">
        <a href={TG} target="_blank" rel="noopener noreferrer">Telegram</a>
        <a href={IG} target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href={VK} target="_blank" rel="noopener noreferrer">ВКонтакте</a>
      </nav>
    </div>
  );
}
