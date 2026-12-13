import React from 'react';
import PlaceImage from './PlaceImage.jsx';

export default function DestinationCard({ place, favorite, onToggleFavorite, onSelectPlace }) {
  const placePhoto = place.photoUrl || place.photo || place.image;

  return (
    <article className="destination-card">
      <button className="card-image-button" type="button" onClick={() => onSelectPlace(place)} aria-label={`Explore ${place.name}`}>
        <PlaceImage key={placePhoto} src={placePhoto} alt={`${place.name} place photo`} fallbackLabel={`${place.name} · ${place.region}`} loading="lazy" />
        <span className="card-tag">{place.tag}</span>
      </button>
      <button className={`favorite-button ${favorite ? 'is-favorite' : ''}`} type="button" onClick={() => onToggleFavorite(place.id)} aria-label={favorite ? `Remove ${place.name} from saved places` : `Save ${place.name}`} aria-pressed={favorite}>{favorite ? '♥' : '♡'}</button>
      <div className="card-content">
        <div className="card-meta"><span>{place.region}</span><span className="rating">★ {place.rating}</span></div>
        <h3>{place.name}</h3>
        <p>{place.description}</p>
        <button className="text-link card-link" type="button" onClick={() => onSelectPlace(place)}>Explore this place <span>↗</span></button>
      </div>
    </article>
  );
}
