import React from 'react';
import DestinationGrid from './DestinationsCard.jsx';
import RegionHighlights from './RegionHighlights.jsx';
import SearchAndFilterBar from './SearchAndFilterBar.jsx';
import { filterDestinations, sortDestinations } from '../utils/filterDestinations.js';

export default function DestinationList({
  destinations, filters, activeFilter, onFilterChange, query, onQueryChange,
  favorites, onToggleFavorite, showFavorites, onToggleShowFavorites, onSelectPlace, onReset,
  activeRegion, onRegionChange, stateFilter, onStateChange, sortBy, onSortChange,
}) {
  const visible = sortDestinations(filterDestinations(destinations, {
    query, category: activeFilter, state: stateFilter, region: activeRegion, favorites, showFavorites,
  }), sortBy);

  return (
    <section className="destinations-section" id="destinations">
      <div className="section-wrap">
        <div className="section-heading">
          <div><p className="eyebrow"><span className="eyebrow-line" />THE PLACES THAT STAY WITH YOU</p><h2>India, <em>your way.</em></h2></div>
          <p className="section-description">Big-name wonders and quieter corners. Start anywhere—the best journeys have a way of unfolding.</p>
        </div>
        <RegionHighlights activeRegion={activeRegion} onSelect={onRegionChange} />
        <SearchAndFilterBar destinations={destinations} filters={filters} activeFilter={activeFilter} onFilterChange={onFilterChange} stateFilter={stateFilter} onStateChange={onStateChange} sortBy={sortBy} onSortChange={onSortChange} query={query} onQueryChange={onQueryChange} favorites={favorites} showFavorites={showFavorites} onToggleShowFavorites={onToggleShowFavorites} />
        <DestinationGrid destinations={visible} favorites={favorites} onToggleFavorite={onToggleFavorite} onSelectPlace={onSelectPlace} onReset={onReset} />
      </div>
    </section>
  );
}
