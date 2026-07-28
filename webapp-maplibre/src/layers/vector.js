import naturalearthdata from "../data/ne.geojson?url";
import areaData from "../data/area.geojson?url"

 export function addKotaLayer(map){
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
  });}

    //   Polygon
  export function addPulauLayer(map){  // layer vector area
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

}
