"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import FestivalMark from "./FestivalMark";
import styles from "./Highlights.module.css";

const shots = [
  { file: "ces-hp", title: "HP at CES", place: "Las Vegas", target: "role-hp", at: 90, angle: -7 },
  { file: "un-security-council", title: "Pakistan at the UN", place: "New York", target: "role-un", at: 460, angle: 6 },
  { file: "24h-film-fest", title: "Acting", place: "San Francisco", target: "acting", at: 840, angle: -2 },
  { file: "dosti-responsible-innovation", title: "Responsible Innovation", place: "Stanford", target: "dosti", at: 2010, angle: -4 },
  { file: "dosti-scaling", title: "Scaling Dosti Beyond Indo-Pak", place: "Stanford", target: "dosti", at: 2400, angle: 4 },
  { file: "shark-tank-ces", title: "Shark Tank at CES", place: "Las Vegas", target: "role-miq", at: 3510, angle: -6 },
  { file: "speaking", title: "StarcAI at SF Tech Week", place: "San Francisco", target: "role-starcai", at: 3880, angle: 4 },
];
const finish = 4930;
const duration = finish + 700;
const ease = "cubic-bezier(.22, .73, .16, 1)";
const settle = "cubic-bezier(.64, 0, .2, 1)";

// All layers share a timeline so pause, skip and replay never leave an old timer running.
function animateReel(stage: HTMLDialogElement) {
  const animations: Animation[] = [];
  function play(el: Element, frames: Keyframe[], delay: number, ms: number, easing = ease) {
    const animation = el.animate(frames, { duration: ms, delay, easing, fill: "both" });
    animations.push(animation);
    return animation;
  }
  const find = (css: string) => stage.querySelector<HTMLElement>("." + css)!;
  const map = find(styles.map);
  const name = find(styles.name);
  const prints = stage.querySelectorAll<HTMLElement>("article");
  const hero = document.querySelector<HTMLElement>("#hero-name")!;
  const portrait = document.querySelector<HTMLElement>("#top > section:first-child figure img")!;
  const targetMap = document.getElementById("atlas-art")!;
  const still = { transform: "none", opacity: 1 };
  const vanish = { opacity: 0 };
  const front = stage.getBoundingClientRect();
  const small = front.width < 768;
  const canLand = window.scrollY < 8 && portrait.getBoundingClientRect().top < front.height;

  // Finish on the exact live page geometry, including the different portrait crop on a phone.
  function land(from: Element, to: Element, uniform = false) {
    const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
    const sx = b.width / a.width;
    const dx = b.left - a.left + (b.width - a.width) / 2;
    const dy = b.top - a.top + (b.height - a.height) / 2;
    return `translate(${dx}px,${dy}px) scale(${sx},${uniform ? sx : b.height / a.height})`;
  }
  const mapEnd = land(map, targetMap, true);
  const titleEnd = land(name, hero, true);
  const finalPhoto = prints[prints.length - 1].querySelector("img")!;
  const photoEnd = land(finalPhoto, portrait, true);
  const travel = (end: string) => canLand ? end : "scale(.93)";
  play(find(styles.paper), [{ opacity: 1 }, vanish], finish + 20, 510, settle);
  play(find(styles.details), [{ opacity: 1 }, vanish], finish - 100, 320);
  play(find(styles.route), [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], 0, 4050, "linear");
  play(find(styles.route), [{ opacity: 1 }, vanish], finish - 150, 300);
  play(map, [
    { transform: "scale(1.18)", opacity: .4, easing: "ease-out" },
    { transform: "scale(1)", opacity: .77, offset: finish / duration, easing: settle },
    { transform: travel(mapEnd), opacity: canLand ? 1 : 0 },
  ], 0, duration, "linear");
  play(find(styles.controls), [{ opacity: 1 }, vanish], finish + 70, 340);
  play(name, [
    { opacity: 0, transform: "translateY(14px)", easing: ease },
    { ...still, offset: .08 },
    { ...still, offset: finish / duration, easing: settle },
    { transform: travel(titleEnd), opacity: canLand ? 1 : 0 },
  ], 0, duration, "linear");

  prints.forEach((card, i) => {
    const { at, angle } = shots[i];
    const last = i === shots.length - 1;
    const exit = [1750, 1810, 1870, 3220, 3330, 4740, finish][i];
    const end = last ? duration : exit + 390;
    const tilt = (scale: number, a = angle) => `rotate(${a}deg) scale(${scale})`;
    const position = (ms: number) => ms / (end - at);
    const entry = i % 2 === 0 ? -1 : 1;
    // A slight overshoot and counter-rotation suggest the weight of a print landing on paper.
    play(card, [
      { opacity: 0, transform: `translate(${entry * 8}%,18%) ${tilt(.58, angle + entry * 11)}`, easing: ease },
      { opacity: 1, transform: tilt(1.035, angle - entry * 1.3), offset: position(285), easing: "ease-in-out" },
      { opacity: 1, transform: tilt(1), offset: position(490) },
      { opacity: 1, transform: tilt(1.012, angle * .88), offset: position(exit - at), easing: settle },
      last
        ? { opacity: 1, transform: travel(photoEnd) }
        : { opacity: 0, transform: `translate(${entry * 9}%,${small ? 18 : 24}%) ${tilt(.83, angle * 1.7)}` },
    ], at, end - at, "linear");
    play(card, [{ pointerEvents: "auto" }, { pointerEvents: "auto" }], at + 110, exit - at - 110)
      .effect!.updateTiming({ fill: "none" });
    play(card.querySelector("footer")!, [
      { opacity: 0, transform: "translateY(6px)" }, still,
    ], at + 100, 250);
    if (last) {
      play(card.querySelector("footer")!, [{ opacity: 1 }, vanish], finish, 240).effect!.updateTiming({ fill: "forwards" });
      play(card, [{ opacity: 1 }, vanish], finish + (small ? 160 : 460), small ? 270 : 240)
        .effect!.updateTiming({ fill: "forwards" });
    }
  });
  const clock = play(find(styles.progress), [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], 0, duration, "linear");
  return { animations, clock };
}

export default function Highlights() {
  const dialog = useRef<HTMLDialogElement>(null);
  const current = useRef<ReturnType<typeof animateReel> | null>(null);
  const token = useRef(0);
  const [paused, setPaused] = useState(false);
  const [request, setRequest] = useState<{ id: number; manual: boolean; reduced: boolean }>();
  const gallery = request?.reduced;
  const close = useCallback(() => {
    token.current++;
    if (current.current) {
      current.current.clock.onfinish = null;
      current.current.animations.forEach(a => a.cancel());
      current.current = null;
    }
    dialog.current?.close();
    setPaused(false);
  }, []);

  const open = useCallback((manual: boolean) => {
    const stage = dialog.current;
    if (!stage || stage.open) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!manual && (reduced || location.hash || scrollY > 5 || document.hidden ||
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData)) return;

    setRequest({ id: ++token.current, manual, reduced });
  }, []);

  // React may defer the first render. Only measure the photos after they are in the dialog.
  useEffect(() => {
    if (!request) return;
    const stage = dialog.current!;
    const { id, manual, reduced } = request;
    const start = () => {
      if (id !== token.current || stage.open || document.hidden) return;
      if (!manual && (location.hash || scrollY > 5)) return;
      stage.showModal();
      stage.scrollTop = 0;
      if (reduced) return;
      try {
        current.current = animateReel(stage);
        current.current.clock.onfinish = close;
      } catch {
        close();
      }
    };
    // The first print is the only blocking asset. The other six load in parallel.
    const first = stage.querySelector("img")!;
    const timer = window.setTimeout(() => {
      if (manual) start();
      else if (!stage.open && token.current === id) token.current++;
    }, manual ? 450 : 1400);
    if (reduced || (first.complete && first.naturalWidth)) start();
    else first.decode().then(start, () => { if (manual) start(); });
    return () => clearTimeout(timer);
  }, [request, close]);

  useEffect(() => {
    const stage = dialog.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const interrupt = () => {
      if (!stage.open) token.current++;
    };
    const scroll = () => { if (current.current) close(); else interrupt(); };
    const leave = () => { if (document.hidden) close(); };
    open(false);
    window.addEventListener("pointerdown", interrupt);
    window.addEventListener("keydown", interrupt);
    window.addEventListener("wheel", scroll, { passive: true });
    window.addEventListener("touchmove", scroll, { passive: true });
    window.addEventListener("hashchange", close);
    motion.addEventListener("change", close);
    document.addEventListener("visibilitychange", leave);
    return () => {
      window.removeEventListener("pointerdown", interrupt);
      window.removeEventListener("keydown", interrupt);
      window.removeEventListener("wheel", scroll);
      window.removeEventListener("touchmove", scroll);
      window.removeEventListener("hashchange", close);
      motion.removeEventListener("change", close);
      document.removeEventListener("visibilitychange", leave);
      close();
    };
  }, [open, close]);

  function toggle() {
    current.current?.animations.forEach(a => {
      if (!paused && a.playState === "running") a.pause();
      else if (paused && a.playState === "paused") a.play();
    });
    setPaused(!paused);
  }

  return (
    <>
      <button className={styles.play} onClick={() => open(true)} aria-haspopup="dialog">
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="11" stroke="currentColor" />
          <path d="M10 7.8 16.5 12 10 16.2Z" fill="currentColor" />
        </svg>
        <span>View highlights</span>
      </button>
      <dialog
        ref={dialog}
        aria-label="Haider Gillani in seven photos"
        className={`${styles.stage} ${gallery ? styles.gallery : ""}`}
        onCancel={close}
        onKeyDown={e => { if (["PageDown", "ArrowDown", "End"].includes(e.key) && !gallery) close(); }}
      >
        <div className={styles.paper} />
        <svg className={styles.map} viewBox="0 0 1000 467" aria-hidden="true">
          <use href="#atlas-art" width="1000" height="467" />
          <path className={styles.route} pathLength="1"
            d="M689 163 Q523 41 286 146 Q231 95 206 159 Q566 405 824 151 Q849 210 822 191"
            stroke="#967241" strokeWidth=".9" strokeDasharray="1" fill="none" />
        </svg>
        <div className={styles.name}>Haider Gillani</div>
        <div className={styles.details}>
          <span aria-hidden="true" className={styles.compass}>
            <svg width="38" height="38" viewBox="-20 -20 40 40" fill="none" stroke="currentColor" strokeWidth=".8">
              <circle r="14" /><circle r="12" strokeDasharray="1 3.71" />
              <path d="M0 -19 3 -3 19 0 3 3 0 19 -3 3 -19 0 -3 -3Z" fill="#fffaf0"/>
              <path d="M0 0V-19L3 -3ZM0 0H19L3 3ZM0 0V19L-3 3ZM0 0H-19L-3 -3Z" fill="currentColor" />
            </svg>
          </span>
          <span className={styles.byline}>AI Engineer &amp; Product Lead, HP &nbsp;·&nbsp; Founder, miQ</span>
        </div>
        {request && shots.map((shot, i) => (
          <article key={shot.file} className={styles.print}>
            <a href={"#" + shot.target} onClick={close} tabIndex={gallery ? 0 : -1}>
              <div className={styles.photo}>
                <Image src={`/photos/reel-${shot.file}.jpg`} alt="" unoptimized loading="eager" fetchPriority={i < 2 ? "high" : "auto"} fill />
                {shot.target === "acting" && <FestivalMark />}
              </div>
              <footer>
                <div>{shot.title}</div>
                <p>{shot.place}<span aria-hidden="true">0{i + 1}</span></p>
              </footer>
            </a>
          </article>
        ))}
        <div className={styles.controls}>
          <button onClick={close}>{gallery ? "Close" : "Skip intro"} <span aria-hidden="true">↗</span></button>
          {!gallery && <>
            <div className={styles.track}><div className={styles.progress} /></div>
            <button onClick={toggle}>{paused ? "Play" : "Pause"}</button>
          </>}
        </div>
      </dialog>
    </>
  );
}
