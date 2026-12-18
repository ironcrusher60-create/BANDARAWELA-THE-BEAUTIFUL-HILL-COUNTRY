import { useState } from 'react';
import { motion } from 'motion/react';
import { HERITAGE_CHAPTERS } from '../data/bandarawelaData';

export function HeritageSection() {
  const [activeId, setActiveId] = useState(HERITAGE_CHAPTERS[0].id);
  const current = HERITAGE_CHAPTERS.find((c) => c.id === activeId) ?? HERITAGE_CHAPTERS[0];

  return (
    <section id="heritage" className="bg-forest-950 py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-emerald-300">
            03. History & Heritage
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            From Royal Highland Sanctuary to Ceylon Tea Crossroads
          </h2>
          <p className="mt-3 text-base leading-relaxed text-emerald-100/80">
            Bandarawela’s story spans two millennia of Buddhist rock shrines, Uva Province’s highland
            heritage, 19th-century railway engineering, and living agricultural traditions.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Bandarawela historical chapters"
          className="mt-10 grid grid-cols-1 gap-2 border-b border-white/15 pb-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {HERITAGE_CHAPTERS.map((chapter, idx) => {
            const selected = chapter.id === activeId;
            return (
              <button
                key={chapter.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(chapter.id)}
                className={`flex min-h-[64px] flex-col items-start justify-center rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                  selected
                    ? 'border-emerald-500/60 bg-forest-800 text-white'
                    : 'border-white/10 bg-forest-900/50 text-emerald-100/75 hover:border-white/25 hover:text-white'
                }`}
              >
                <span className="text-xs font-medium text-emerald-300/90">
                  0{idx + 1}. {chapter.era}
                </span>
                <span className="mt-1 text-sm font-semibold text-white">{chapter.title}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-forest-900 p-6 sm:p-8 lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-wide text-emerald-300">{current.era}</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-1 text-sm text-emerald-100/75">{current.subtitle}</p>
              <p className="mt-5 text-base leading-relaxed text-emerald-50/90">
                {current.narrative}
              </p>
            </div>

            <div className="mt-8 border-t border-white/15 pt-6">
              <p className="text-xs font-semibold tracking-wide text-emerald-300">
                Historical Highlights
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-emerald-50/85">
                {current.keyFacts.map((fact) => (
                  <li key={fact} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                    />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <figure className="flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-forest-900 lg:col-span-5">
            <div className="relative flex-1 min-h-[300px] bg-forest-950">
              <img
                src={current.image}
                alt={current.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover lg:absolute lg:inset-0"
              />
            </div>
            <figcaption className="border-t border-white/15 px-5 py-3.5 text-xs text-emerald-100/80">
              <span className="font-medium text-white">{current.subtitle}</span>
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span>{current.imageAttribution}</span>
            </figcaption>
          </figure>
        </motion.div>
      </div>
    </section>
  );
}
