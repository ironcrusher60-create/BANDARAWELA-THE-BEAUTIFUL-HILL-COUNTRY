import { useState } from 'react';
import { CITY_INFO_CATEGORIES } from '../data/bandarawelaData';

export function CityInfoSection() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(CITY_INFO_CATEGORIES[0].id);

  const selectedCategory =
    CITY_INFO_CATEGORIES.find((cat) => cat.id === selectedCategoryId) ?? CITY_INFO_CATEGORIES[0];

  return (
    <section id="city-info" className="bg-sage-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-emerald-700">
            05. City Information Portal
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-forest-950 text-balance sm:text-4xl">
            Civic Institutions, Education, Healthcare & Economy
          </h2>
          <p className="mt-3 text-base text-emerald-950/80">
            Essential civic and public-service overview for Bandarawela Municipal Council and the
            Bandarawela Divisional Secretariat area.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div
              role="tablist"
              aria-label="City information sectors"
              className="flex flex-col gap-1.5 rounded-2xl border border-emerald-950/10 bg-white p-2"
            >
              {CITY_INFO_CATEGORIES.map((category, idx) => {
                const isSelected = category.id === selectedCategoryId;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategoryId(category.id)}
                    className={`flex min-h-[48px] items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                      isSelected
                        ? 'bg-forest-900 text-white'
                        : 'text-emerald-950/80 hover:bg-sage-50 hover:text-forest-950'
                    }`}
                  >
                    <span>
                      0{idx + 1}. {category.title}
                    </span>
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isSelected ? 'text-emerald-200' : 'text-emerald-800/60'
                      }`}
                    >
                      {category.entries.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            aria-label={selectedCategory.title}
            className="rounded-2xl border border-emerald-950/10 bg-white p-6 sm:p-8 lg:col-span-8"
          >
            <div className="border-b border-emerald-950/10 pb-5">
              <h3 className="font-display text-2xl font-bold text-forest-950">
                {selectedCategory.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-emerald-950/80">
                {selectedCategory.overview}
              </p>
            </div>

            <div className="mt-6 divide-y divide-emerald-950/10">
              {selectedCategory.entries.map((entry) => (
                <div key={entry.name} className="py-5 first:pt-0 last:pb-0">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h4 className="text-base font-bold text-forest-950">{entry.name}</h4>
                    <span className="text-xs font-medium text-emerald-700">{entry.role}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-emerald-950/80">
                    {entry.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
