import test from 'node:test';
import assert from 'node:assert/strict';
import { GALLERY_PHOTOS, MAP_LANDMARKS } from '../data/bandarawelaData';
import {
  filterGalleryPhotos,
  filterLandmarksByCategory,
  formatCoordinates,
  getNextGalleryIndex,
  getPrevGalleryIndex,
  sortMarkersForZIndex,
} from './bandarawelaDataUtils';

test('gallery includes at least 18 verified authentic photographs', () => {
  assert.ok(GALLERY_PHOTOS.length >= 18, `Expected >= 18 photos, got ${GALLERY_PHOTOS.length}`);
  for (const photo of GALLERY_PHOTOS) {
    assert.ok(photo.src.startsWith('/images/'));
    assert.ok(photo.license.length > 0);
    assert.ok(photo.photographer.length > 0);
  }
});

test('filterGalleryPhotos filters accurately by category', () => {
  const all = filterGalleryPhotos(GALLERY_PHOTOS, 'all');
  assert.equal(all.length, GALLERY_PHOTOS.length);

  const heritage = filterGalleryPhotos(GALLERY_PHOTOS, 'heritage');
  assert.ok(heritage.length > 0);
  assert.ok(heritage.every((p) => p.category === 'heritage'));

  const tea = filterGalleryPhotos(GALLERY_PHOTOS, 'tea');
  assert.ok(tea.length > 0);
  assert.ok(tea.every((p) => p.category === 'tea'));
});

test('lightbox index wrap-around works cleanly', () => {
  assert.equal(getNextGalleryIndex(0, 5), 1);
  assert.equal(getNextGalleryIndex(4, 5), 0);
  assert.equal(getPrevGalleryIndex(0, 5), 4);
  assert.equal(getPrevGalleryIndex(3, 5), 2);
  assert.equal(getNextGalleryIndex(0, 0), -1);
});

test('sortMarkersForZIndex sorts northern markers earlier and southern markers higher', () => {
  const sorted = sortMarkersForZIndex(MAP_LANDMARKS);
  assert.equal(sorted.length, MAP_LANDMARKS.length);
  for (let i = 1; i < sorted.length; i++) {
    assert.ok(sorted[i - 1].position.lat >= sorted[i].position.lat);
    assert.equal(sorted[i].zIndex, i + 1);
  }
});

test('filterLandmarksByCategory filters cleanly and formatCoordinates formats Sri Lankan lat/lng', () => {
  const temples = filterLandmarksByCategory(MAP_LANDMARKS, 'temple');
  assert.ok(temples.length >= 1);
  assert.ok(temples.every((t) => t.category === 'temple'));
  assert.equal(formatCoordinates(6.8259, 80.9982), '6.8259° N, 80.9982° E');
});
