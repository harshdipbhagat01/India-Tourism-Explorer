import React from 'react';
import DestinationCard from './DestinationList.jsx';

export default function DestinationGrid({ destinations, favorites, onToggleFavorite, onSelectPlace, onReset }) {
  if (!destinations.length) return (
    <div className="empty-state" role="status"><span>✳</span><h3>No places found just yet.</h3><p>Try another search or clear your filters to find your next adventure.</p><button className="text-link" type="button" onClick={onReset}>Show all destinations <span>↗</span></button></div>
  );
  return <div className="destination-grid">{destinations.map((place) => <DestinationCard key={place.id} place={place} favorite={favorites.includes(place.id)} onToggleFavorite={onToggleFavorite} onSelectPlace={onSelectPlace} />)}</div>;
}
