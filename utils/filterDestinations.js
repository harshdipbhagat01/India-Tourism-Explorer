import { getRegionForState } from './regions.js';

export function filterDestinations(destinations, { query = '', category = 'All places', state = 'All states', region = 'All regions', favorites = [], showFavorites = false } = {}) {
  const term = query.trim().toLocaleLowerCase();
  return destinations.filter((place) => {
    const searchable = [place.name, place.region, place.category, place.tag, place.description, ...(place.highlights || [])]
      .filter(Boolean).join(' ').toLocaleLowerCase();
    return (category === 'All places' || place.category === category)
      && (state === 'All states' || place.region === state)
      && (region === 'All regions' || getRegionForState(place.region) === region)
      && (!term || searchable.includes(term))
      && (!showFavorites || favorites.includes(place.id));
  });
}

export function sortDestinations(destinations, sortBy = 'recommended') {
  if (sortBy === 'name') return [...destinations].sort((a, b) => a.name.localeCompare(b.name));
  if (sortBy === 'rating') return [...destinations].sort((a, b) => Number(b.rating) - Number(a.rating));
  return destinations;
}
