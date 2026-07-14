import { Map } from 'maplibre-gl';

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

const data = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "Name": "Jakarta"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [106.7955472, -6.2212858]
      }
    }
  ]
};

map.on('load', () => {

  map.addSource('kota', {
    type: 'geojson',
    data: data
  });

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

});