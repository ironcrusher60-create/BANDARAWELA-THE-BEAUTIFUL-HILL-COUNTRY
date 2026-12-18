import type { GalleryCategory, GalleryPhoto, MapLandmark } from '../data/bandarawelaData';

export function filterGalleryPhotos(
  photos: GalleryPhoto[],
  category: GalleryCategory
): GalleryPhoto[] {
  if (category === 'all') return photos;
  return photos.filter((photo) => photo.category === category);
}

export function getNextGalleryIndex(currentIndex: number, total: number): number {
  if (total <= 0) return -1;
  return (currentIndex + 1) % total;
}

export function getPrevGalleryIndex(currentIndex: number, total: number): number {
  if (total <= 0) return -1;
  return (currentIndex - 1 + total) % total;
}

export function filterLandmarksByCategory(
  landmarks: MapLandmark[],
  category: 'all' | MapLandmark['category']
): MapLandmark[] {
  if (category === 'all') return landmarks;
  return landmarks.filter((item) => item.category === category);
}

export function sortMarkersForZIndex(landmarks: MapLandmark[]): Array<MapLandmark & { zIndex: number }> {
  return [...landmarks]
    .sort((a, b) => b.position.lat - a.position.lat)
    .map((item, idx) => ({
      ...item,
      zIndex: idx + 1,
    }));
}

export function formatCoordinates(lat: number, lng: number): string {
  const latHem = lat >= 0 ? 'N' : 'S';
  const lngHem = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}° ${latHem}, ${Math.abs(lng).toFixed(4)}° ${lngHem}`;
}
