import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { HERO_MEDIA } from '../data/bandarawelaData';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-forest-950 text-white"
    >
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <img
          src={HERO_MEDIA.image}
          alt={HERO_MEDIA.alt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="animate-mist-drift pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(231,241,234,0.22),transparent_60%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-forest-950/70 via-forest-950/45 to-forest-950/85"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 pt-20 pb-16 text-center sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm font-medium tracking-wide text-emerald-100/95 sm:text-base"
        >
          Bandarawela – The Beautiful Hill Country · Uva Province, Sri Lanka
        </motion.p>

        <div className="hero-3d-stage mt-5">
          <motion.h1
            initial={{ opacity: 0, y: 26, rotateX: 16 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="hero-3d-text font-display text-4xl font-bold tracking-tight text-white text-balance sm:text-6xl lg:text-7xl"
          >
            DISCOVER BANDARAWELA
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-emerald-50/90 sm:text-lg"
        >
          Nestled 1,226 meters above sea level in Sri Lanka’s southern central highlands, Bandarawela
          welcomes visitors with pine-scented mountain air, ancient rock sanctuaries, terraced tea
          valleys, and welcoming civic traditions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-6"
        >
          <a
            href="#destinations"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-colors duration-150 hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Explore Bandarawela
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#about"
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-white/90 underline underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Read City Overview
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-5 left-0 right-0 z-10 mx-auto flex max-w-7xl items-center justify-between px-4 text-xs text-white/75 sm:px-6 lg:px-8">
        <span className="font-mono tabular-nums">6.8259° N, 80.9982° E · 1,226 m ASL</span>
        <span className="hidden sm:inline">Photo: {HERO_MEDIA.attribution}</span>
      </div>
    </section>
  );
}
