"use client";

import { useEffect, useRef } from "react";
import styles from "./CustomCursor.module.scss";

// Things that count as "clickable": the ring grows over these.
const INTERACTIVE = "a, button, [role='button'], summary, label, select, video, [data-cursor='hover']";
// Text fields keep the normal text cursor.
const TEXT = "input, textarea, [contenteditable='true']";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only on devices with a real mouse, and not for people who asked for less motion.
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const root = document.documentElement;
    root.classList.add(styles.active);

    let x = -100;
    let y = -100;
    let rx = x;
    let ry = y;
    let frame = 0;
    let visible = false;

    const show = (on: boolean) => {
      visible = on;
      dot.style.opacity = on ? "1" : "0";
      ring.style.opacity = on ? "1" : "0";
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        rx = x;
        ry = y;
        show(true);
      }
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      const target = e.target as Element | null;
      const overText = !!target?.closest(TEXT);
      const overLink = !overText && !!target?.closest(INTERACTIVE);
      ring.classList.toggle(styles.hover, overLink);
      dot.classList.toggle(styles.hidden, overText);
      ring.classList.toggle(styles.hidden, overText);
    };

    const loop = () => {
      // The ring eases toward the mouse so it trails slightly behind.
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    const onDown = () => ring.classList.add(styles.pressed);
    const onUp = () => ring.classList.remove(styles.pressed);
    const onLeave = () => show(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      root.classList.remove(styles.active);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className={styles.ring} aria-hidden="true" />
      <div ref={dotRef} className={styles.dot} aria-hidden="true" />
    </>
  );
}
