import { motion } from 'motion/react';
import { GEOGRAPHY_FACTS } from '../data/bandarawelaData';

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold tracking-wide text-emerald-700">
            01. About Bandarawela
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-forest-950 text-balance sm:text-4xl">
            A Temperate Highland Town in the Heart of Uva Province
          </h2>
          <p className="mt-4 text-base leading-relaxed text-emerald-950/80">
            Positioned roughly 200 kilometers east of Colombo and 125 kilometers southeast of Kandy,
            Bandarawela is the second-largest commercial and administrative town in Sri Lanka’s Badulla
            District. Surrounded by rolling tea slopes and stepped vegetable terraces, it balances
            productive rural life with enduring highland serenity.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 divide-y divide-emerald-950/10 border-y border-emerald-950/10 bg-sage-50 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {GEOGRAPHY_FACTS.map((fact) => (
            <div key={fact.label} className="p-6">
              <p className="text-xs font-medium text-emerald-800/75">{fact.label}</p>
              <p className="mt-1.5 font-mono text-sm font-medium text-forest-950 tabular-nums">
                {fact.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-xl font-semibold text-forest-950">
                  Geography & Mountain Topography
                </h3>
                <p className="mt-2 text-base leading-relaxed text-emerald-950/80">
                  Bandarawela sits on the southern rim of Sri Lanka’s central highlands at an average
                  town-center elevation of 1,226 meters (4,022 feet). Surrounding terrain rises from
                  sheltered river valleys near 950 meters up to rugged cloud-forest ridges such as
                  Nayabedda Peak at 1,943 meters, forming a dramatic amphitheater of granite outcrops,
                  pine plantations, and terraced hills.
                </p>
              </div>

              <div className="border-t border-emerald-950/10 pt-6">
                <h3 className="font-display text-xl font-semibold text-forest-950">
                  Climate & Natural Environment
                </h3>
                <p className="mt-2 text-base leading-relaxed text-emerald-950/80">
                  Because of its altitude and sheltered valley position, Bandarawela enjoys one of the
                  mildest climates in Sri Lanka. Daytime temperatures typically range between 16 °C and
                  26 °C with crisp, cool nights and noticeably lower humidity than the coastal plains.
                  Seasonal winds sweep across the Uva hills from June to September, keeping mornings
                  bright and evenings refreshing.
                </p>
              </div>

              <div className="border-t border-emerald-950/10 pt-6">
                <h3 className="font-display text-xl font-semibold text-forest-950">
                  Local Lifestyle & Community
                </h3>
                <p className="mt-2 text-base leading-relaxed text-emerald-950/80">
                  Daily life moves at a welcoming upland pace. Early mornings begin at the wholesale
                  vegetable markets and railway platform, while families from Sinhala, Up-country Tamil,
                  and Muslim communities share neighborhoods built around national schools, Buddhist
                  temples, Hindu kovils, churches, and hillside tea estates.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="flex h-full flex-col overflow-hidden rounded-2xl border border-emerald-950/10 bg-sage-50">
              <div className="relative flex-1 min-h-[320px] overflow-hidden bg-forest-900">
                <img
                  src="/images/bandarawela-vista.jpg"
                  alt="Grevillea blossom framing misty mountain ridges in Bandarawela, Sri Lanka"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-emerald-950/10 px-5 py-3.5 text-xs text-emerald-900/80">
                <span className="font-medium text-forest-950">Morning ridge over Bandarawela</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>Photo by Danny r a98 · CC BY-SA 4.0</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
