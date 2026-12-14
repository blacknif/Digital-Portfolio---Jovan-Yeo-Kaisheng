"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { IconButton } from "@once-ui-system/core";
import styles from "./ProjectCarousel.module.scss";

interface ProjectCarouselProps {
  images: string[];
  alt: string;
  sizes?: string;
  /** Load the first image straight away (for the first card on a page). */
  preload?: boolean;
}

/**
 * Image slider for project cards.
 *
 * Every card uses the same 16:9 frame, so the page never changes height when
 * an image loads or the slide changes. Photos of other shapes sit inside the
 * frame (nothing is cropped) over a blurred copy of themselves.
 *
 * All slides are stacked on top of each other and cross-fade, and the slider
 * only moves to a slide once its image has finished loading, so the fade
 * always ends on the new picture.
 */
export function ProjectCarousel({
  images,
  alt,
  sizes = "(max-width: 960px) 100vw, 960px",
  preload = false,
}: ProjectCarouselProps) {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set());
  const pending = useRef<number | null>(null);
  const touchX = useRef<number | null>(null);

  const goTo = useCallback(
    (index: number) => {
      const next = (index + images.length) % images.length;
      if (next === active) return;
      if (loaded.has(next)) {
        pending.current = null;
        setActive(next);
      } else {
        // Wait for the image, then switch (see onLoad below).
        pending.current = next;
      }
    },
    [active, images.length, loaded],
  );

  const handleLoad = (index: number) => {
    setLoaded((prev) => {
      if (prev.has(index)) return prev;
      const copy = new Set(prev);
      copy.add(index);
      return copy;
    });
    if (pending.current === index) {
      pending.current = null;
      setActive(index);
    }
  };

  if (images.length === 0) return null;
  const multiple = images.length > 1;

  return (
    <div className={styles.root}>
      <div
        className={styles.frame}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const diff = touchX.current - e.changedTouches[0].clientX;
          if (multiple && Math.abs(diff) > 50) goTo(active + (diff > 0 ? 1 : -1));
          touchX.current = null;
        }}
        onKeyDown={(e) => {
          if (!multiple) return;
          if (e.key === "ArrowRight") goTo(active + 1);
          if (e.key === "ArrowLeft") goTo(active - 1);
        }}
        role={multiple ? "region" : undefined}
        aria-roledescription={multiple ? "carousel" : undefined}
        aria-label={multiple ? `${alt} images` : undefined}
      >
        {images.map((src, index) => (
          <div
            key={src}
            className={`${styles.slide} ${index === active ? styles.visible : ""}`}
            aria-hidden={index !== active}
          >
            <Image
              src={src}
              alt=""
              aria-hidden
              fill
              sizes={sizes}
              className={styles.backdrop}
              preload={preload && index === 0}
            />
            <Image
              src={src}
              alt={index === 0 ? alt : `${alt} (image ${index + 1})`}
              fill
              sizes={sizes}
              className={styles.image}
              preload={preload && index === 0}
              onLoad={() => handleLoad(index)}
            />
          </div>
        ))}

        {multiple && (
          <>
            <div className={`${styles.control} ${styles.left}`}>
              <IconButton
                icon="chevronLeft"
                variant="secondary"
                aria-label="Previous image"
                onClick={() => goTo(active - 1)}
              />
            </div>
            <div className={`${styles.control} ${styles.right}`}>
              <IconButton
                icon="chevronRight"
                variant="secondary"
                aria-label="Next image"
                onClick={() => goTo(active + 1)}
              />
            </div>
          </>
        )}
      </div>

      {multiple && (
        <div className={styles.indicators}>
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              className={styles.indicator}
              aria-label={`Show image ${index + 1} of ${images.length}`}
              aria-current={index === active}
              onClick={() => goTo(index)}
            >
              <span className={index === active ? styles.activeBar : styles.bar} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
