/// <reference types="google.maps" />
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { MAP_LANDMARKS, type MapLandmark } from '../data/bandarawelaData';
import { formatCoordinates, sortMarkersForZIndex } from '../utils/bandarawelaDataUtils';

interface BandarawelaMapProps {
  selectedLandmarkId: string;
  onSelectLandmark: (id: string) => void;
  quotaExceeded: boolean;
}

interface LandmarkMarkerProps {
  landmark: MapLandmark & { zIndex: number };
  isSelected: boolean;
  onSelect: (landmark: MapLandmark, marker: google.maps.marker.AdvancedMarkerElement | null) => void;
}

function LandmarkMarker({ landmark, isSelected, onSelect }: LandmarkMarkerProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  useEffect(() => {
    if (isSelected && marker) {
      onSelect(landmark, marker);
    }
  }, [isSelected, marker, landmark, onSelect]);

  return (
    <AdvancedMarker
      ref={markerRef}
      position={landmark.position}
      zIndex={isSelected ? 1000 : landmark.zIndex}
      title={landmark.name}
      onClick={() => onSelect(landmark, marker)}
    >
      <Pin
        background={isSelected ? '#059669' : '#0d2818'}
        borderColor={isSelected ? '#ffffff' : '#6ee7b7'}
        glyphColor="#ffffff"
      />
    </AdvancedMarker>
  );
}

interface MapCanvasProps {
  landmarks: Array<MapLandmark & { zIndex: number }>;
  selectedLandmarkId: string;
  onSelectLandmark: (id: string) => void;
}

function MapCanvas({ landmarks, selectedLandmarkId, onSelectLandmark }: MapCanvasProps) {
  const map = useMap();
  const loadingStatus = useApiLoadingStatus();
  const [activeLandmark, setActiveLandmark] = useState<MapLandmark | null>(
    () => landmarks.find((l) => l.id === selectedLandmarkId) ?? landmarks[0] ?? null
  );
  const [activeMarker, setActiveMarker] =
    useState<google.maps.marker.AdvancedMarkerElement | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);

  const handleSelect = useCallback(
    (landmark: MapLandmark, marker: google.maps.marker.AdvancedMarkerElement | null) => {
      setActiveLandmark(landmark);
      if (marker) {
        setActiveMarker(marker);
        setInfoOpen(true);
      }
    },
    []
  );

  useEffect(() => {
    const target = landmarks.find((item) => item.id === selectedLandmarkId);
    if (!target) return;
    setActiveLandmark(target);
    setInfoOpen(true);
    if (map) {
      map.panTo(target.position);
    }
  }, [selectedLandmarkId, landmarks, map]);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    const current = landmarks.find((l) => l.id === selectedLandmarkId) ?? landmarks[0];
    return (
      <div className="flex h-[460px] flex-col items-center justify-center bg-sage-50 p-6 text-center sm:h-[540px]">
        <MapPin className="h-8 w-8 text-emerald-700" aria-hidden="true" />
        <h4 className="mt-3 font-display text-xl font-bold text-forest-950">
          Interactive Map Unavailable
        </h4>
        <p className="mt-2 max-w-md text-sm text-emerald-950/75">
          The map viewport could not initialize right now. You can still inspect coordinates below
          or open {current.name} directly in Google Maps.
        </p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${current.position.lat},${current.position.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
        >
          Open {current.name} in Google Maps
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={{ lat: 6.8259, lng: 80.9982 }}
      defaultZoom={12}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="h-[460px] w-full sm:h-[540px]"
    >
      {landmarks.map((landmark) => (
        <LandmarkMarker
          key={landmark.id}
          landmark={landmark}
          isSelected={landmark.id === selectedLandmarkId}
          onSelect={(item, marker) => {
            handleSelect(item, marker);
            if (item.id !== selectedLandmarkId) {
              onSelectLandmark(item.id);
            }
          }}
        />
      ))}

      {infoOpen && activeMarker && activeLandmark && (
        <InfoWindow
          anchor={activeMarker}
          pixelOffset={[0, -6]}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="max-w-[240px] p-1 text-forest-950">
            <p className="text-[11px] font-semibold text-emerald-700">
              {activeLandmark.categoryLabel} · {activeLandmark.distanceFromCenter}
            </p>
            <p className="mt-0.5 text-sm font-bold text-forest-950">{activeLandmark.name}</p>
            <p className="mt-1 text-xs leading-relaxed text-emerald-950/80">
              {activeLandmark.description}
            </p>
            <p className="mt-1.5 font-mono text-[11px] text-emerald-900/75 tabular-nums">
              {formatCoordinates(activeLandmark.position.lat, activeLandmark.position.lng)}
            </p>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function BandarawelaMap({
  selectedLandmarkId,
  onSelectLandmark,
  quotaExceeded,
}: BandarawelaMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const sortedLandmarks = useMemo(() => sortMarkersForZIndex(MAP_LANDMARKS), []);
  const selectedLandmark =
    sortedLandmarks.find((l) => l.id === selectedLandmarkId) ?? sortedLandmarks[0];

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-emerald-950/15 bg-white lg:grid-cols-12">
      <div className="flex flex-col border-b border-emerald-950/10 bg-sage-50 lg:col-span-4 lg:border-r lg:border-b-0">
        <div className="border-b border-emerald-950/10 p-5">
          <p className="text-xs font-semibold tracking-wide text-emerald-700">
            Highland Waypoints
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-forest-950">
            Explore Bandarawela & Uva Landmarks
          </h3>
          <p className="mt-1 text-xs text-emerald-950/75">
            Select a landmark to center the map and inspect route distances from town center.
          </p>
        </div>

        <div className="max-h-[380px] divide-y divide-emerald-950/10 overflow-y-auto lg:max-h-[430px]">
          {sortedLandmarks.map((landmark) => {
            const active = landmark.id === selectedLandmarkId;
            return (
              <button
                key={landmark.id}
                type="button"
                onClick={() => onSelectLandmark(landmark.id)}
                className={`flex w-full flex-col items-start px-5 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-700 ${
                  active ? 'bg-forest-900 text-white' : 'hover:bg-white text-forest-950'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-sm font-semibold">{landmark.name}</span>
                  <span
                    className={`font-mono text-[11px] whitespace-nowrap shrink-0 tabular-nums ${
                      active ? 'text-emerald-200' : 'text-emerald-800/75'
                    }`}
                  >
                    {landmark.distanceFromCenter}
                  </span>
                </div>
                <span
                  className={`mt-1 text-xs ${
                    active ? 'text-emerald-100/80' : 'text-emerald-950/70'
                  }`}
                >
                  {landmark.categoryLabel} · {landmark.travelTime}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative lg:col-span-8">
        {apiKey && !quotaExceeded ? (
          <APIProvider apiKey={apiKey} libraries={['marker']} language="en" region="LK">
            <MapCanvas
              landmarks={sortedLandmarks}
              selectedLandmarkId={selectedLandmarkId}
              onSelectLandmark={onSelectLandmark}
            />
          </APIProvider>
        ) : (
          <div className="flex h-[460px] flex-col items-center justify-center bg-sage-50 p-8 text-center sm:h-[540px]">
            <MapPin className="h-9 w-9 text-emerald-700" aria-hidden="true" />
            <h4 className="mt-3 font-display text-2xl font-bold text-forest-950">
              {selectedLandmark.name}
            </h4>
            <p className="mt-1 font-mono text-xs text-emerald-800 tabular-nums">
              {formatCoordinates(selectedLandmark.position.lat, selectedLandmark.position.lng)} ·{' '}
              {selectedLandmark.distanceFromCenter}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-emerald-950/80">
              {selectedLandmark.description}
            </p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${selectedLandmark.position.lat},${selectedLandmark.position.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              Open in Google Maps
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
