import { TRAVEL_MODES, VISITOR_TIPS } from '../data/bandarawelaData';
import { BandarawelaMap } from './BandarawelaMap';

interface TravelGuideSectionProps {
  selectedLandmarkId: string;
  onSelectLandmark: (id: string) => void;
  quotaExceeded: boolean;
}

export function TravelGuideSection({
  selectedLandmarkId,
  onSelectLandmark,
  quotaExceeded,
}: TravelGuideSectionProps) {
  return (
    <section id="travel-guide" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-emerald-700">
            06. Travel Guide & Interactive Map
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-forest-950 text-balance sm:text-4xl">
            Reaching Bandarawela & Navigating Uva Province
          </h2>
          <p className="mt-3 text-base text-emerald-950/80">
            Scenic rail schedules, mountain highway routes, nearby highland stops, and an
            interactive map centered on Bandarawela.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {TRAVEL_MODES.map((mode) => (
            <article
              key={mode.title}
              className="flex flex-col justify-between rounded-2xl border border-emerald-950/10 bg-sage-50 p-6 sm:p-8"
            >
              <div>
                <h3 className="font-display text-2xl font-bold text-forest-950">{mode.title}</h3>
                <p className="mt-1.5 font-mono text-xs text-emerald-800">{mode.route}</p>
                <p className="mt-4 text-sm leading-relaxed text-emerald-950/85">{mode.summary}</p>
              </div>
              <ul className="mt-6 space-y-2 border-t border-emerald-950/10 pt-5 text-sm text-emerald-950/80">
                {mode.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <BandarawelaMap
            selectedLandmarkId={selectedLandmarkId}
            onSelectLandmark={onSelectLandmark}
            quotaExceeded={quotaExceeded}
          />
        </div>

        <div className="mt-10 grid grid-cols-1 divide-y divide-emerald-950/10 rounded-2xl border border-emerald-950/10 bg-sage-50 md:grid-cols-3 md:divide-x md:divide-y-0">
          {VISITOR_TIPS.map((tip) => (
            <div key={tip.label} className="p-6">
              <h3 className="font-display text-lg font-bold text-forest-950">{tip.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-950/80">{tip.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
