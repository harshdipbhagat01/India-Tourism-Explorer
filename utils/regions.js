export const REGION_GROUPS = {
  North: ['Delhi', 'Himachal Pradesh', 'Jammu and Kashmir', 'Ladakh', 'Punjab', 'Uttarakhand', 'Uttar Pradesh', 'Chandigarh'],
  South: ['Andhra Pradesh', 'Karnataka', 'Kerala', 'Tamil Nadu', 'Telangana', 'Puducherry'],
  East: ['Bihar', 'Jharkhand', 'Odisha', 'West Bengal'],
  West: ['Goa', 'Gujarat', 'Maharashtra', 'Rajasthan'],
  Northeast: ['Arunachal Pradesh', 'Assam', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Sikkim', 'Tripura'],
  Central: ['Madhya Pradesh', 'Chhattisgarh'],
};

export function getRegionForState(state) {
  return Object.entries(REGION_GROUPS).find(([, states]) => states.includes(state))?.[0] || 'Other';
}
