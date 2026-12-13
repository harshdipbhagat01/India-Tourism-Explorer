import React from 'react';

export default function SearchAndFilterBar({ destinations, filters, activeFilter, onFilterChange, stateFilter, onStateChange, sortBy, onSortChange, query, onQueryChange, favorites, showFavorites, onToggleShowFavorites }) {
  const states = [...new Set(destinations.map((place) => place.region))].sort((a, b) => a.localeCompare(b));
  return (
    <div className="discovery-tools">
      <div className="filter-list" aria-label="Filter destinations">
        {filters.map((filter) => <button key={filter} type="button" className={`filter-chip ${activeFilter === filter ? 'active' : ''}`} aria-pressed={activeFilter === filter} onClick={() => onFilterChange(filter)}>{filter}</button>)}
        <button type="button" className={`filter-chip favorite-filter ${showFavorites ? 'active' : ''}`} onClick={onToggleShowFavorites} aria-pressed={showFavorites}>♡ Saved{favorites.length > 0 && <span className="saved-count">{favorites.length}</span>}</button>
      </div>
      <div className="discovery-secondary">
        <label className="select-control">State / UT<select value={stateFilter} onChange={(event) => onStateChange(event.target.value)}><option>All states</option>{states.map((state) => <option key={state}>{state}</option>)}</select></label>
        <label className="select-control">Sort by<select value={sortBy} onChange={(event) => onSortChange(event.target.value)}><option value="recommended">Recommended</option><option value="rating">Top rated</option><option value="name">Name A–Z</option></select></label>
        <label className="search-box"><span aria-hidden="true">⌕</span><input type="search" placeholder="Find a place..." value={query} onChange={(event) => onQueryChange(event.target.value)} aria-label="Search destinations" /></label>
      </div>
    </div>
  );
}
