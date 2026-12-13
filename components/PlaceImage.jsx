import React, { useState } from 'react';

function fallbackImage(label) {
  const safeLabel = String(label || 'Explore India')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><defs><linearGradient id="bg" x2="0" y2="1"><stop stop-color="#b8c6b2"/><stop offset="1" stop-color="#e5c49d"/></linearGradient></defs><rect width="1200" height="800" fill="url(#bg)"/><circle cx="920" cy="190" r="90" fill="#f4dfb1" opacity=".9"/><path d="M0 570 280 300l220 270 220-340 480 360v210H0Z" fill="#758b75"/><path d="m0 650 300-190 250 190 260-210 390 240v120H0Z" fill="#405c4b"/><rect y="680" width="1200" height="120" fill="#314b3c" opacity=".88"/><text x="60" y="742" fill="#fff" font-family="Georgia,serif" font-size="42">${safeLabel}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function makeFallbackImage(label) {
  return fallbackImage(label);
}

export default function PlaceImage({ src, alt, fallbackLabel, ...props }) {
  const [failed, setFailed] = useState(false);
  const label = fallbackLabel || alt || 'Explore India';

  return (
    <img
      {...props}
      src={failed ? fallbackImage(label) : src}
      alt={alt || label}
      onError={() => setFailed(true)}
    />
  );
}
