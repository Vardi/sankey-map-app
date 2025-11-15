import type { Location } from '../types';

// Geographic coordinates for Northern Norway cities and hospitals
export const locations: Location[] = [
  // Cities
  { name: 'Alta', lat: 69.9689, lng: 23.2717, type: 'city' },
  { name: 'Harstad', lat: 68.7984, lng: 16.5410, type: 'city' },
  { name: 'Tromsø', lat: 69.6492, lng: 18.9553, type: 'city' },
  { name: 'Narvik', lat: 68.4385, lng: 17.4272, type: 'city' },
  { name: 'Bodø', lat: 67.2804, lng: 14.4049, type: 'city' },
  { name: 'Hammerfest', lat: 70.6634, lng: 23.6821, type: 'city' },
  { name: 'Kirkenes', lat: 69.7262, lng: 30.0450, type: 'city' },
  { name: 'Mo i Rana', lat: 66.3128, lng: 14.1428, type: 'city' },
  { name: 'Finnsnes', lat: 69.2304, lng: 17.9817, type: 'city' },
  { name: 'Sortland', lat: 68.6977, lng: 15.4128, type: 'city' },
  
  // Hospitals
  { name: 'UNN', lat: 69.6828, lng: 18.9717, type: 'hospital' }, // Universitetssykehuset Nord-Norge (Tromsø)
  { name: 'Bodø Sykehus', lat: 67.2897, lng: 14.3686, type: 'hospital' },
  { name: 'Nordlandssykehuset', lat: 67.2897, lng: 14.3686, type: 'hospital' }, // Bodø
  { name: 'Hammerfest Sykehus', lat: 70.6596, lng: 23.6929, type: 'hospital' },
  { name: 'Kirkenes Sykehus', lat: 69.7273, lng: 30.0389, type: 'hospital' },
  { name: 'Narvik Sykehus', lat: 68.4270, lng: 17.4150, type: 'hospital' },
];

export const getLocationByName = (name: string): Location | undefined => {
  return locations.find(loc => loc.name === name);
};
