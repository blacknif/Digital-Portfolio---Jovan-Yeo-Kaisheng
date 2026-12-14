"use client";

import { useEffect, useRef } from "react";
import styles from "./CustomCursor.module.scss";

// Flaming sword cursor. The image is a 4-frame sprite sheet in /public/cursor.
// Its click point is the blade tip, at (4, 47) in the 128px frame.
const SIZE = 48; // shown size in px
const HOT_X = Math.round((4 * SIZE) / 128);
const HOT_Y = Math.round((47 * SIZE) / 128);

// Things that count as "clickable": the sword glows over these.
const INTERACTIVE = "a, button, [role='button'], summary, label, select, video, [data-cursor='hover']";
// Text fields keep the normal text cursor.
const TEXT = "input, textarea, [contenteditable='true']";

export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only on devices with a real mouse.
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const el = ref.current;
    if (!el) return;

    const root = document.documentElement;
    root.classList.add(styles.active);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      el.style.transform = `translate3d(${e.clientX - HOT_X}px, ${e.clientY - HOT_Y}px, 0)`;
      el.style.opacity = "1";

      const target = e.target as Element | null;
      const overText = !!target?.closest(TEXT);
      el.classList.toggle(styles.hidden, overText);
      el.classList.toggle(styles.hover, !overText && !!target?.closest(INTERACTIVE));
    };
    const onDown = () => el.classList.add(styles.pressed);
    const onUp = () => el.classList.remove(styles.pressed);
    const onLeave = () => (el.style.opacity = "0");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      root.classList.remove(styles.active);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={styles.cursor}
      aria-hidden="true"
      style={
        {
          "--size": `${SIZE}px`,
          "--hot-x": `${HOT_X}px`,
          "--hot-y": `${HOT_Y}px`,
        } as React.CSSProperties
      }
    >
      <div className={styles.sword} />
    </div>
  );
}
