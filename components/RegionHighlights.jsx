import React from 'react';
import { REGION_GROUPS } from '../utils/regions.js';

export default function RegionHighlights({ activeRegion, onSelect }) {
  return (
    <nav className="region-highlights" aria-label="Browse destinations by region">
      <span className="region-label">Explore by region</span>
      <button type="button" className={activeRegion === 'All regions' ? 'active' : ''} onClick={() => onSelect('All regions')}>All India</button>
      {Object.keys(REGION_GROUPS).map((region) => (
        <button key={region} type="button" className={activeRegion === region ? 'active' : ''} aria-pressed={activeRegion === region} onClick={() => onSelect(region)}>{region}</button>
      ))}
    </nav>
  );
}
