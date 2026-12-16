import Leaflet from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { popupTemplate } from './components/popup.js';

console.log(Leaflet);

// There is often an issue with bundlers finding the default marker icon, so we + create a new one pointing to a web URL
const markerIcon = Leaflet.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconAnchor: [10, 20],
});

const CENTERCOORDINATES = [51.080919, 6.426082]; // center coordinates
const map = Leaflet.map('map').setView(CENTERCOORDINATES, 13); // create a map object with a center and zoom level

const myLocations = [
  {
    name: "Cologne Cathedral",
    location: [50.941349, 6.957835],
    description: "monumental Gothic cathedral and UNESCO World Heritage site",
    image: "/img/cologne-cathedral.jpeg"
  },
  {
    name: "Church of Kleingladbach",
    location: [51.076172, 6.222253],
    description: "A church in a small village",
    image: "/img/church-kleingladbach.jpeg",
  },
  {
    name: "Lookout Jackerath Garzweiler Skywalk",
    location: [51.046123, 6.461498],
    description: "A huge hole from diggin coal in the past",
    image: "/img/garzweiler.jpeg",
  },
  {
    name: "El Greco Mönchengladbach",
    location: [51.204190, 6.473632],
    description: "A greek restaurant.",
    image: "/img/greek-tavern.jpeg",
  },{
    name: "Heritage Preservation",
    location: [50.939493, 6.183991],
    description: "Protected english oak, between 100 and 200 years old.",
    image: "/img/old-oak.jpeg",
  },
];

myLocations.forEach((location) => {
  Leaflet.marker(location.location, {title: location.name, icon: markerIcon })
    //.bindPopup(`<b>${location.name}</b><hr/><p>${location.description}</p>`)
    .bindPopup(popupTemplate(location))
    .addTo(map);
});

// Set the view to the bounds of all markers
const bounds = Leaflet.latLngBounds(
  myLocations.map((location) => location.location),
);
map.fitBounds(bounds);

// add a tile layer to the map, the tiles are those images that make up the map
Leaflet.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://google.com" target="_blank">Google</a>',
}).addTo(map);