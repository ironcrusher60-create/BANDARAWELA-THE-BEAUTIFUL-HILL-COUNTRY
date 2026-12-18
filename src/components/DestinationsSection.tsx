import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';
import { DESTINATIONS, type DestinationCategory } from '../data/bandarawelaData';
import { formatCoordinates } from '../utils/bandarawelaDataUtils';

interface DestinationsSectionProps {
  onSelectLandmarkOnMap: (landmarkId: string) => void;
}

const DESTINATION_TO_MAP_ID: Record<string, string> = {
  porawagala: 'porawagala-pin',
  'dowa-temple': 'dowa-pin',
  'tea-plantations': 'liptons-seat-pin',
  'bandarawela-town': 'bandarawela-center',
  'nearby-attractions': 'demodara-pin',
};

const FILTER_OPTIONS: Array<{ id: 'all' | DestinationCategory; label: string }> = [
  { id: 'all', label: 'All Destinations' },
  { id: 'viewpoint', label: 'Viewpoints' },
  { id: 'heritage', label: 'Rock Temples' },
  { id: 'plantation', label: 'Tea Plantations' },
  { id: 'town', label: 'Town & Rail' },
  { id: 'nearby', label: 'Nearby Circuit' },
];

export function DestinationsSection({ onSelectLandmarkOnMap }: DestinationsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | DestinationCategory>('all');

  const visibleDestinations =
    activeFilter === 'all'
      ? DESTINATIONS
      : DESTINATIONS.filter((item) => item.category === activeFilter);

  return (
    <section id="destinations" className="bg-sage-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-emerald-700">
              02. Tourism Destinations
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-forest-950 text-balance sm:text-4xl">
              Landmarks, Rock Sanctuaries & Tea Ridges
            </h2>
            <p className="mt-3 text-base text-emerald-950/80">
              From sunrise ridge panoramas at Porawagala to two-thousand-year-old carvings at Dowa
              Rock Temple and surrounding Uva hill-country landmarks.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter tourism destinations"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-emerald-950/10 bg-white p-1"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = activeFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActiveFilter(opt.id)}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                    active
                      ? 'bg-forest-900 text-white'
                      : 'text-emerald-900/80 hover:bg-sage-50 hover:text-forest-950'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 space-y-10">
          {visibleDestinations.map((dest, index) => {
            const imageLeft = index % 2 === 0;
            const mapPinId = DESTINATION_TO_MAP_ID[dest.id] || 'bandarawela-center';

            return (
              <motion.article
                key={dest.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden rounded-2xl border border-emerald-950/10 bg-white"
              >
                <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                  <div
                    className={`relative min-h-[280px] bg-forest-900 lg:col-span-5 ${
                      imageLeft ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <img
                      src={dest.image}
                      alt={dest.imageAlt}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover lg:absolute lg:inset-0 ${
                        dest.imageFocus === 'top' ? 'object-[center_14%]' : 'object-center'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-forest-950/85 to-transparent"
                    />
                    <div className="absolute bottom-3 left-4 right-4 text-xs text-white/90">
                      {dest.isPlaceholderPhoto ? (
                        <span>
                          Placeholder regional photo · {dest.imageAttribution}
                        </span>
                      ) : (
                        <span>Photo: {dest.imageAttribution}</span>
                      )}
                    </div>
                  </div>

                  <div
                    className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 ${
                      imageLeft ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-emerald-800/80">
                        <span>{dest.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{dest.distanceFromTown}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{dest.elevation}</span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-bold text-forest-950 sm:text-3xl">
                        {dest.name}
                      </h3>

                      <p className="mt-1 text-sm text-emerald-800/85">{dest.locationNote}</p>

                      <p className="mt-4 text-base leading-relaxed text-emerald-950/85">
                        {dest.summary}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-emerald-950/10 pt-5 text-sm text-emerald-950/80">
                        {dest.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-col gap-4 border-t border-emerald-950/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="text-xs leading-relaxed text-emerald-900/75 sm:max-w-md">
                        <span className="font-semibold text-forest-950">Visitor Note: </span>
                        {dest.visitorGuidance}
                      </div>

                      <div className="flex shrink-0 items-center gap-4">
                        <span className="hidden font-mono text-xs text-emerald-900/70 tabular-nums xl:inline">
                          {formatCoordinates(dest.coordinates.lat, dest.coordinates.lng)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onSelectLandmarkOnMap(mapPinId)}
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                        >
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          Locate on Map
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
