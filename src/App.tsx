import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { DestinationsSection } from './components/DestinationsSection';
import { HeritageSection } from './components/HeritageSection';
import { GallerySection } from './components/GallerySection';
import { CityInfoSection } from './components/CityInfoSection';
import { TravelGuideSection } from './components/TravelGuideSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string>('bandarawela-center');
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const handleLocateOnMap = useCallback((landmarkId: string) => {
    setSelectedLandmarkId(landmarkId);
    const mapSection = document.getElementById('travel-guide');
    if (mapSection) {
      mapSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-emerald-950">
        {quotaExceeded && (
          <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-amber-950 underline hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />
          <DestinationsSection onSelectLandmarkOnMap={handleLocateOnMap} />
          <HeritageSection />
          <GallerySection />
          <CityInfoSection />
          <TravelGuideSection
            selectedLandmarkId={selectedLandmarkId}
            onSelectLandmark={setSelectedLandmarkId}
            quotaExceeded={quotaExceeded}
          />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
