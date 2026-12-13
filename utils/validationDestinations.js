export function validateDestinations(destinations) {
  const ids = new Set();
  const errors = [];
  destinations.forEach((place, index) => {
    if (!place?.id || ids.has(place.id)) errors.push(`Destination ${index + 1} has a missing or duplicate id.`);
    if (place?.id) ids.add(place.id);
    for (const field of ['name', 'region', 'category', 'description']) {
      if (!String(place?.[field] || '').trim()) errors.push(`Destination ${place?.id || index + 1} is missing ${field}.`);
    }
    if (!Array.isArray(place?.highlights)) errors.push(`Destination ${place?.id || index + 1} has invalid highlights.`);
  });
  return errors;
}
