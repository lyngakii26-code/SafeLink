import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, Download, Maximize2 } from 'lucide-react';
import { docs } from '../../data/company';

const SLIDE_COUNT = 26;
const slides = Array.from({ length: SLIDE_COUNT }, (_, i) => `/slides/slide-${String(i + 1).padStart(2, '0')}.jpg`);

export default function SlideViewer() {
  const [index, setIndex] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLOListElement>(null);

  const go = useCallback((next: number) => {
    setIndex((next + SLIDE_COUNT) % SLIDE_COUNT);
  }, []);

  useEffect(() => {
    const thumb = thumbsRef.current?.children[index] as HTMLElement | undefined;
    thumb?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  }, [index]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(index - 1);
    }
  };

  const fullscreen = () => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void el.requestFullscreen?.();
  };

  return (
    <div className="card overflow-hidden">
      <div
        ref={stageRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="FixMyHood presentation slides. Use the left and right arrow keys to change slide."
        onKeyDown={onKeyDown}
        className="group relative bg-navy-900 outline-none focus-visible:ring-4 focus-visible:ring-accent-300 [&:fullscreen]:flex [&:fullscreen]:items-center"
      >
        <img
          src={slides[index]}
          alt={`Presentation slide ${index + 1} of ${SLIDE_COUNT}`}
          width={1920}
          height={1080}
          className="aspect-video w-full object-contain"
        />
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-500"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-500"
        >
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-5 py-3">
        <p className="text-sm font-semibold text-navy-900" aria-live="polite">
          Slide {index + 1} of {SLIDE_COUNT}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fullscreen}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-3 py-1.5 text-sm font-semibold text-navy-900 transition hover:border-accent-700 hover:text-accent-800"
          >
            <Maximize2 className="h-4 w-4" aria-hidden /> Full screen
          </button>
          <a
            href={docs.presentation}
            download="FixMyHood_Presentation.pptx"
            className="inline-flex items-center gap-1.5 rounded-full border border-accent-700 px-3 py-1.5 text-sm font-semibold text-accent-800 transition hover:bg-accent-700 hover:text-white"
          >
            <Download className="h-4 w-4" aria-hidden /> Download .pptx
          </a>
        </div>
      </div>

      <ol ref={thumbsRef} className="flex gap-2 overflow-x-auto border-t border-slate-200 bg-mist p-3" aria-label="Slide thumbnails">
        {slides.map((src, i) => (
          <li key={src} className="shrink-0">
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index ? 'true' : undefined}
              className={`block overflow-hidden rounded-md border-2 transition ${
                i === index ? 'border-accent-700' : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              <img src={src} alt="" loading="lazy" width={128} height={72} className="aspect-video w-28 object-cover sm:w-32" />
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
