import { useEffect, useRef } from "react";
import { useLanguage, type TranslationKey } from "@/i18n";
import { ScheduleItem } from "@/sections/ScheduleSection/components/ScheduleItem";
import flowerImg from "@/assets/flower.png";

const keys = ["katb", "party1", "buffet", "party2"] as const;

export const ScheduleTimeline = () => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const flowerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
    let target = 0;
    let current = 0;
    let frame = 0;
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const getSpan = () => {
      const container = containerRef.current;
      if (!container) return { startTop: 0, maxOffset: 0 };
      const dots = container.querySelectorAll<HTMLElement>("[data-timeline-dot]");
      if (dots.length < 2) return { startTop: 0, maxOffset: 0 };
      const first = dots[0];
      const last = dots[dots.length - 1];
      const cRect = container.getBoundingClientRect();
      const firstCenter = first.getBoundingClientRect().top - cRect.top + first.offsetHeight / 2;
      const lastCenter = last.getBoundingClientRect().top - cRect.top + last.offsetHeight / 2;
      return {
        startTop: firstCenter,
        maxOffset: Math.max(0, lastCenter - firstCenter),
      };
    };

    const readTarget = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const { maxOffset } = getSpan();
      const triggerLine = window.innerHeight * 0.52;
      const progress = clamp((triggerLine - rect.top) / Math.max(rect.height * 0.78, 1), 0, 1);
      target = progress * maxOffset;
    };

    const applyPosition = (y: number, startTop: number) => {
      const flower = flowerRef.current;
      if (!flower) return;
      flower.style.top = `${startTop.toFixed(1)}px`;
      flower.style.transform = `translate(-50%, -50%) translateY(${y.toFixed(2)}px)`;
    };

    const tick = () => {
      const { startTop } = getSpan();
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.05) current = target;
      applyPosition(current, startTop);
      frame = window.requestAnimationFrame(tick);
    };

    readTarget();
    current = target;
    applyPosition(current, getSpan().startTop);

    if (!reducedMotion) {
      frame = window.requestAnimationFrame(tick);
    }

    const onScroll = () => {
      readTarget();
      if (reducedMotion) {
        current = target;
        applyPosition(current, getSpan().startTop);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="px-4 pb-20 md:pb-28">
      <div ref={containerRef} className="relative mx-auto max-w-xl">
        {/* Continuous central vertical hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 bottom-4 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#9e4440]/40 to-transparent"
        ></div>

        <ul className="relative flex flex-col gap-10 md:gap-12">
          {keys.map((key, index) => (
            <ScheduleItem
              key={key}
              delay={Math.min(index * 0.08, 0.35)}
              time={t(`sch.${key}Time` as TranslationKey)}
              title={t(`sch.${key}` as TranslationKey)}
              description={t(`sch.${key}Desc` as TranslationKey)}
            />
          ))}
        </ul>

        {/* Scroll-following royal rose along the center timeline */}
        <div
          ref={flowerRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 z-10 w-24 -translate-x-1/2 -translate-y-1/2 will-change-transform md:w-32"
        >
          <img src={flowerImg} alt="" className="w-full drop-shadow-sm" />
        </div>
      </div>
    </div>
  );
};
