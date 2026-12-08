"use client";

import { motion, useReducedMotion } from "motion/react";
import { track } from "@/analytics";
import { EVENT, PRICES, SPEAKERS } from "@/content";
import dynamic from "next/dynamic";
import Icon from "./Icon";
import NeuroCanvas from "./NeuroCanvas";

// тяжёлые WebGL-образы грузим только в браузере и только там, где они нужны
const NeuroFace = dynamic(() => import("./neuro/NeuroFace"), { ssr: false });
const NeuroDance = dynamic(() => import("./neuro/NeuroDance"), { ssr: false });
const NeuroDancer = dynamic(() => import("./neuro/NeuroDancer"), { ssr: false });
const NeuroSwarm = dynamic(() => import("./neuro/NeuroSwarm"), { ssr: false });

export type HeroVisual = "network" | "face" | "dance" | "dancer" | "swarm";

export default function Hero({ visual = "network" }: { visual?: HeroVisual }) {
  const reduce = useReducedMotion();
  const early = PRICES[0];
  const full = PRICES[1];
  const fade = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const } };

  return (
    <section className={`hero${visual === "network" ? "" : " hero--deep"}`} id="top">
      {visual === "network" && (
        <>
          <div className="hero__aura" aria-hidden="true" />
          <NeuroCanvas className="hero__canvas" />
        </>
      )}
      {visual === "face" && <NeuroFace className="hero__canvas" />}
      {visual === "dance" && <NeuroDance className="hero__canvas" />}
      {visual === "dancer" && <NeuroDancer className="hero__canvas" />}
      {visual === "swarm" && <NeuroSwarm className="hero__canvas" />}
      {visual !== "network" && <div className="nh-vignette" aria-hidden="true" />}

      <div className="container hero__inner">
        <div className="hero__content">
          <motion.p className="chip" {...fade(0.05)}>
            <span className="chip__dot" /> Открыта предзапись · январь 2027
          </motion.p>

          <motion.h1 className="h1 hero__title" {...fade(0.12)}>
            <span className="hero__line">Следующий интенсив</span>
            <span className="hero__line">
              <span className="grad">INTRANOVA</span>
            </span>
            <span className="hero__title-2">новая тема&nbsp;— скоро объявим</span>
          </motion.h1>

          <motion.p className="hero__lead" {...fade(0.2)}>
            Первый интенсив прошёл {EVENT.pastDateLabel}. Следующий — в январе: те же ведущие и тот же формат, 6 часов
            практики в небольшой группе.
            <span className="hero__lead-2">
              Современные психологические, телесные и гипнотические методы.
            </span>
          </motion.p>

          <motion.ul className="hero__facts" {...fade(0.28)}>
            <li>
              <Icon name="calendar" />
              <span>
                <b>{EVENT.dateLabel}</b>
                {EVENT.weekday}
              </span>
            </li>
            <li>
              <Icon name="clock" />
              <span>
                <b>{EVENT.time}</b>{EVENT.duration}
              </span>
            </li>
            <li>
              <Icon name="pin" />
              <span>
                <b>{EVENT.city}</b>{EVENT.metro}
              </span>
            </li>
          </motion.ul>

          <motion.div className="hero__group" {...fade(0.32)}>
            <p className="hero__seats">
              <span className="hero__seats-dot" aria-hidden="true" />
              {EVENT.seats ? `Всего ${EVENT.seats} мест. ` : "Количество мест ограничено. "}
              Часть мест уже занята по предзаписи
            </p>
            <p className="hero__group-title">Небольшая группа — внимание каждому участнику</p>
          </motion.div>

          <motion.div className="hero__actions" {...fade(0.36)}>
            <a href="#signup" className="btn btn--primary" onClick={() => track("signup_click")}>
              Оставить предзапись <Icon name="arrow" size={18} />
            </a>
            <a href="#recap" className="btn btn--outline-light">
              Как это было
            </a>
          </motion.div>

          <motion.a href="#speakers" className="hero__speakers" {...fade(0.44)}>
            <span className="avatars">
              {SPEAKERS.map((s) => (
                <img key={s.id} src={`/speakers/${s.id}-avatar.webp`} alt="" width={48} height={48} />
              ))}
            </span>
            <span className="hero__speakers-text">
              <b>3 спикера</b>
              Алина Комиссарова, Александр Карачинцев, Марк Орлов
            </span>
          </motion.a>
        </div>

        {/* вместо таймера (точной даты пока нет) — цена предзаписи */}
        <motion.a href="#price" className="countdown preprice" {...fade(0.5)}>
          <p className="countdown__label">Цена по предзаписи</p>
          <p className="preprice__value">{early.price}</p>
          <p className="preprice__term">
            {early.term.toLowerCase()} · затем {full.price}
          </p>
        </motion.a>
      </div>
    </section>
  );
}
