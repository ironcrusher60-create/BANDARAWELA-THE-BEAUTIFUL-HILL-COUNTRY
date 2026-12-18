export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-forest-950 py-14 text-emerald-100/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-bold text-white">
              BANDARAWELA – THE BEAUTIFUL HILL COUNTRY
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-emerald-100/75">
              Tourism guide and civic information portal for Bandarawela in Badulla District, Uva
              Province, Sri Lanka.
            </p>
            <p className="mt-4 font-mono text-xs text-emerald-300/80 tabular-nums">
              6.8259° N, 80.9982° E · Elevation 1,226 m ASL
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wide text-emerald-300">
              Sections
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-white">
                  About Bandarawela
                </a>
              </li>
              <li>
                <a href="#destinations" className="hover:text-white">
                  Tourism Destinations
                </a>
              </li>
              <li>
                <a href="#heritage" className="hover:text-white">
                  History & Heritage
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white">
                  Photo Gallery
                </a>
              </li>
              <li>
                <a href="#city-info" className="hover:text-white">
                  City Information
                </a>
              </li>
              <li>
                <a href="#travel-guide" className="hover:text-white">
                  Travel Guide & Map
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wide text-emerald-300">
              Photography & Map Attribution
            </p>
            <p className="mt-3 text-xs leading-relaxed text-emerald-100/75">
              All destination and gallery photographs are verified Wikimedia Commons works licensed
              under Creative Commons (CC BY / CC BY-SA), Free Art License, or Public Domain, with
              full photographer credits shown in captions and the lightbox viewer.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-emerald-100/75">
              Interactive mapping powered by Google Maps Platform.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-emerald-100/60 sm:flex-row sm:items-center">
          <span>Bandarawela Tourism & Civic Information Portal · Sri Lanka</span>
          <a href="#top" className="font-medium text-emerald-200 hover:text-white">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
