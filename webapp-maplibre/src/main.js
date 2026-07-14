import { Map } from 'maplibre-gl';
import naturalearthdata from "./data/ne.geojson?url";
import areaData from "./data/area.geojson?url"

const mapElement = document.createElement('div');
mapElement.id = 'map';
mapElement.style.height = '500px';
document.body.appendChild(mapElement);

const map = new Map({
  container: 'map',
  style: 'https://demotiles.maplibre.org/globe.json',
  center: [106.8456, -6.2088],
  zoom: 2
});

// const data = {
//   "type": "FeatureCollection",
//   "features": [
//     {
//       "type": "Feature",
//       "properties": {
//         "Name": "Jakarta"
//       },
//       "geometry": {
//         "type": "Point",
//         "coordinates": [
//           106.7955472,
//           -6.2212858
//         ]
//       }
//     },
//     {
//       "type": "Feature",
//       "properties": {
//         "Name": "Jakarta-Surabaya"
//       },
//       "geometry": {
//         "type": "LineString",
//         "coordinates": [
//           [
//             106.7788199,
//             -6.2227175
//           ],
//           [
//             107.2105961,
//             -6.3354937
//           ],
//           [
//             107.4434393,
//             -6.3981097
//           ],
//           [
//             108.8653795,
//             -6.9364207
//           ],
//           [
//             109.3639865,
//             -6.9899719
//           ],
//           [
//             110.8413414,
//             -7.0032366
//           ],
//           [
//             111.4671109,
//             -6.98255
//           ],
//           [
//             111.7110618,
//             -6.9813386
//           ],
//           [
//             112.249804,
//             -7.0268373
//           ],
//           [
//             112.4662113,
//             -7.0812093
//           ],
//           [
//             112.6196139,
//             -7.1953695
//           ],
//           [
//             112.7072726,
//             -7.2551562
//           ],
//           [
//             112.7319266,
//             -7.2660257
//           ]
//         ]
//       }
//     }
//   ]
// }

map.on('load', () => {

  map.addSource('kota', {
    type: 'geojson',
    data: naturalearthdata
  });

  // Titik
  map.addLayer({
    id: 'titik-kota',
    type: 'circle',
    source: 'kota',
    paint: {
      'circle-radius': 10,
      'circle-color': '#FF0000',
      'circle-stroke-width': 2,
      'circle-stroke-color': '#FFFFFF'
    }
  });

  // Garis
  map.addLayer({
    id: 'jalur-jakarta-surabaya',
    type: 'line',
    source: 'kota',
    paint: {
      'line-color': '#ef0a47',
      'line-width': 4
    }
  });

  // layer vector area
  map.addSource('pulau', {
    type: 'geojson',
    data: areaData
  });

  // layer fill area
  map.addLayer({
    id: 'pulau-indonesia',
    type: 'fill',
    source: 'pulau',
    paint: {
      'fill-color': '#0cb36d',
      'fill-opacity': 0.5,
      'fill-outline-color': '#000000'
    }
  });

  // layer raster
  map.addSource('gambar', {
    type: 'image',
    url: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Peta_indonesia.jpg',
    coordinates: [
      // top-left, top-right, bottom-right, bottom-left
      [95.0, 6.0], // top-left
      [141.0, 6.0], // top-right
      [141.0, -11.0], // bottom-right
      [95.0, -11.0] // bottom-left
    ]
  });
  
  map.addLayer({
    id: 'peta-indonesia',
    type: 'raster',
    source: 'gambar'
  });

})