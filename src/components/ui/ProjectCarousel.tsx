'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play } from 'lucide-react';
import type { ProjectScreen } from '@/types/portfolio';
import { cn } from '@/lib/utils';
import PhotoLightbox from './PhotoLightbox';

const AUTOPLAY_MS = 5000;

interface ProjectCarouselProps {
  screens: ProjectScreen[];
  locale: 'en' | 'pt';
  label: string;
  badge: string;
  sizes: string;
}

/**
 * Screenshot carousel: autoplays every 5 s while visible, pauses on hover, focus or any manual control,
 * never autoplays with prefers-reduced-motion, and opens slides in the accessible lightbox.
 */
export default function ProjectCarousel({ screens, locale, label, badge, sizes }: ProjectCarouselProps) {
  const pt = locale === 'pt';
  const count = screens.length;
  const rootRef = useRef<HTMLElement>(null);
  const touchStart = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const many = count > 1;
  const autoplay = many && !paused && !reducedMotion;
  const running = autoplay && visible && !hovered && !focused && lightbox === null;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setIndex(current => (current + 1) % count), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [running, count]);

  // Any manual navigation stops autoplay; the play button resumes it.
  const goTo = (next: number) => { setPaused(true); setIndex((next + count) % count); };
  const current = screens[index];

  return (
    <section
      ref={rootRef}
      aria-roledescription={pt ? 'carrossel' : 'carousel'}
      aria-label={label}
      className="flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false); }}
      onKeyDown={e => {
        if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index - 1); }
      }}
    >
      <div
        className="relative aspect-video overflow-hidden bg-bg-secondary"
        onTouchStart={e => { touchStart.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          if (touchStart.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStart.current;
          touchStart.current = null;
          if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1));
        }}
      >
        {screens.map((screen, i) => (
          <div
            key={screen.src}
            role="group"
            aria-roledescription={pt ? 'slide' : 'slide'}
            aria-label={`${i + 1} / ${count}: ${screen.title[locale]}`}
            aria-hidden={i !== index}
            className={cn('absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none', i === index ? 'opacity-100' : 'pointer-events-none opacity-0')}
          >
            {/* The current and next slides load eagerly so a transition never shows an empty frame. */}
            <Image src={screen.src} alt={screen.alt[locale]} fill sizes={sizes} quality={90} loading={i === index || i === (index + 1) % count ? 'eager' : 'lazy'} className="object-contain" />
          </div>
        ))}

        <button
          type="button"
          onClick={() => { setPaused(true); setLightbox(index); }}
          aria-haspopup="dialog"
          aria-label={`${pt ? 'Ampliar captura' : 'Enlarge screenshot'}: ${current.title[locale]}`}
          className="absolute inset-0 cursor-zoom-in focus-visible:outline-offset-[-4px]"
        />

        <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-md border border-white/15 bg-black/70 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-sm">{badge}</span>
        <span aria-hidden="true" className="pointer-events-none absolute right-2.5 top-2.5 inline-flex size-7 items-center justify-center rounded-md bg-black/60 text-white/90"><Maximize2 className="size-3.5" /></span>

        {many && <>
        <button type="button" onClick={() => goTo(index - 1)} aria-label={pt ? 'Captura anterior' : 'Previous screenshot'}
          className="absolute left-2 top-1/2 inline-flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80">
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
        <button type="button" onClick={() => goTo(index + 1)} aria-label={pt ? 'Próxima captura' : 'Next screenshot'}
          className="absolute right-2 top-1/2 inline-flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80">
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>

        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center rounded-full bg-black/60 px-1.5 backdrop-blur-sm">
          {screens.map((screen, i) => (
            <button
              key={screen.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`${pt ? 'Ir para a captura' : 'Go to screenshot'} ${i + 1}: ${screen.title[locale]}`}
              aria-current={i === index ? 'true' : undefined}
              className="inline-flex size-6 cursor-pointer items-center justify-center"
            >
              <span aria-hidden="true" className={cn('block rounded-full transition-all', i === index ? 'h-1.5 w-4 bg-white' : 'size-1.5 bg-white/50')} />
            </button>
          ))}
        </div>
        </>}
      </div>

      <div className="flex items-center gap-2 border-t border-border-custom px-2 py-1.5 text-xs text-text-secondary">
        {many && !reducedMotion && (
          <button
            type="button"
            onClick={() => setPaused(p => !p)}
            aria-label={autoplay ? (pt ? 'Pausar rotação automática' : 'Pause automatic rotation') : (pt ? 'Retomar rotação automática' : 'Resume automatic rotation')}
            className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-bg-primary hover:text-text-primary"
          >
            {autoplay ? <Pause aria-hidden="true" className="size-3.5" /> : <Play aria-hidden="true" className="size-3.5" />}
          </button>
        )}
        <p aria-live={running ? 'off' : 'polite'} className="min-w-0 flex-1 truncate">
          <span className="font-medium text-text-primary">{current.title[locale]}</span>
        </p>
        {many && <span className="shrink-0 pr-1 tabular-nums">{index + 1} / {count}</span>}
      </div>

      <PhotoLightbox
        photos={screens.map(screen => ({ ...screen, alt: { en: `${screen.title.en}: ${screen.alt.en}`, pt: `${screen.title.pt}: ${screen.alt.pt}` } }))}
        index={lightbox}
        locale={locale}
        label={label}
        onIndexChange={setLightbox}
        onClose={() => setLightbox(null)}
      />
    </section>
  );
}
