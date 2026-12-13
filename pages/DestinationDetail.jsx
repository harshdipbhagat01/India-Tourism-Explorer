import React from 'react';
import PlaceImage from '../components/PlaceImage.jsx';
import TripPlanner from '../components/TripPlanner.jsx';

export default function DestinationDetail({ place, destinations = [], onSelectPlace, onBack, onPlan, whiteBackground = false, onToggleBackground }) {
  if (!place) return null;
  const placePhoto = place.photoUrl || place.photo || place.image;

  return (
    <main className={`detail-page${whiteBackground ? ' theme-white' : ' theme-dark'}`}>
      <header className="detail-topbar">
        <a className="brand" href="#home" onClick={onBack} aria-label="Roam India home">
          <span className="brand-mark">r.</span><span>roam<span className="brand-light">india</span></span>
        </a>
        <div className="detail-header-actions">
          <button className="theme-toggle" type="button" onClick={onToggleBackground} aria-pressed={whiteBackground} aria-label={`Switch to ${whiteBackground ? 'dark' : 'white'} background`}>{whiteBackground ? '◐ Dark' : '◯ White'}</button>
          <button className="text-link" type="button" onClick={onBack}>← Back to destinations</button>
        </div>
      </header>
      <article className="detail-layout">
        <div className="detail-photo-wrap">
          <a className="detail-photo-link" href={placePhoto} target="_blank" rel="noreferrer" aria-label={`Open the ${place.name} image in a new browser tab`}>
            <PlaceImage className="detail-photo" key={placePhoto} src={placePhoto} alt={`${place.name} place photo`} fallbackLabel={`${place.name} · ${place.region}`} />
            <span className="photo-open-hint">Open image ↗</span>
          </a>
        </div>
        <div className="detail-copy">
          <p className="eyebrow"><span className="eyebrow-line" />{place.region} · {place.category}</p>
          <h1>{place.name}</h1>
          <p className="detail-tagline">{place.tag}</p>
          <p className="detail-description">{place.description}</p>
          <div className="visit-facts">
            <div><span>BEST TIME TO VISIT</span><strong>{place.bestTime}</strong></div>
            <div><span>RECOMMENDED STAY</span><strong>{place.duration}</strong></div>
            <div><span>TRAVELER RATING</span><strong>★ {place.rating} / 5</strong></div>
          </div>
          <h2>What you can see and do</h2>
          <ul className="detail-highlights">
            {place.highlights.map((highlight) => <li key={highlight}><span aria-hidden="true">↗</span>{highlight}</li>)}
          </ul>
          <TripPlanner place={place} />
          {destinations.filter((item) => item.id !== place.id && item.region === place.region).slice(0, 3).length > 0 && <aside className="related-places"><h2>More to explore in {place.region}</h2><div>{destinations.filter((item) => item.id !== place.id && item.region === place.region).slice(0, 3).map((item) => <button type="button" key={item.id} onClick={() => onSelectPlace?.(item)}>{item.name}<span>↗</span></button>)}</div></aside>}
        </div>
      </article>
    </main>
  );
}
