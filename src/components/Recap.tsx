"use client";

import { useRef, useState } from "react";
import { EVENT } from "@/content";
import Icon from "./Icon";
import { Reveal, SectionHead } from "./Reveal";
import TrackedLink from "./TrackedLink";

/** Как прошёл первый интенсив: ролик с отзывами (public/video/recap.mp4 + обложка recap.webp). */
export default function Recap() {
  const [play, setPlay] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const start = () => {
    setPlay(true);
    requestAnimationFrame(() => ref.current?.play());
  };
  return (
    <section className="section recap" id="recap">
      <div className="container recap__grid">
        <div className="recap__text">
          <SectionHead
            label="Как это было"
            title={`Первый интенсив, ${EVENT.pastDateLabel}`}
            lead="Атмосфера дня, практики и отзывы участников. Следующая встреча — в январе: новая тема, те же ведущие и тот же формат."
          />
          <Reveal>
            <TrackedLink goal="signup_click" href="#signup" className="btn btn--primary">
              Оставить предзапись <Icon name="arrow" size={18} />
            </TrackedLink>
          </Reveal>
        </div>
        <Reveal className="video video--vertical recap__video">
          <div className="video__frame">
            <video ref={ref} src="/video/recap.mp4" poster="/video/recap.webp" preload="none" playsInline controls={play} />
            {!play && (
              <button className="video__cover" onClick={start} aria-label="Смотреть: как прошёл первый интенсив">
                <img src="/video/recap.webp" alt="" loading="lazy" />
                <span className="video__play">
                  <Icon name="play" size={26} />
                </span>
                <span className="video__time">3:20</span>
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
