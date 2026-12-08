import { EVENT, INCLUDED, PRICES } from "@/content";
import Icon from "./Icon";
import { Reveal, SectionHead } from "./Reveal";
import TrackedLink from "./TrackedLink";

export default function Prices() {
  return (
    <section className="section section--tint prices-section" id="price">
      <div className="container">
        <SectionHead
          label="Стоимость"
          title="Стоимость участия"
          lead="Формат участия одинаковый — по предзаписи дешевле."
        />
        <div className="prices">
          {PRICES.map((p, i) => (
            <Reveal as="article" className={`card price${p.featured ? " price--featured" : ""}`} key={p.name} delay={i * 0.08}>
              {p.featured && <span className="price__badge">Выгоднее</span>}
              <h3 className="h3">{p.name}</h3>
              <p className="price__value">{p.price}</p>
              <p className="price__early">{p.term}</p>
              <ul className="price__list">
                {INCLUDED.map((f) => (
                  <li key={f}>
                    <Icon name="check" size={18} />
                    {f}
                  </li>
                ))}
              </ul>
              <TrackedLink goal="signup_click" href="#signup" className={`btn ${p.featured ? "btn--primary" : "btn--outline"} btn--wide`}>
                {p.featured ? "Оставить предзапись" : "Забронировать"}
              </TrackedLink>
            </Reveal>
          ))}
          <Reveal className="price-info" delay={0.16}>
            <p className="h3">Что важно знать</p>
            <ul>
              <li>
                <b>{EVENT.dateLabel}</b> — точную дату и тему сообщим записавшимся первыми
              </li>
              <li>
                <b>{EVENT.time}</b> практики, те же ведущие и формат
              </li>
              <li>
                <b>{EVENT.city}, {EVENT.metro}</b> — {EVENT.place.toLowerCase()}
              </li>
              <li>Оплата после подтверждения заявки</li>
              <li>Можно оплатить для другого человека в подарок</li>
            </ul>
          </Reveal>
        </div>
        <Reveal className="prices__note">
          <span className="hero__seats-dot" aria-hidden="true" />
          Количество мест ограничено, часть мест уже занята по предзаписи.
        </Reveal>
      </div>
    </section>
  );
}
