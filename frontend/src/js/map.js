let map, isochroneLayer, routeLayer, marker, currentStart, radiusLayer;

let mapClickCallback = null;

function initMap() {
    map = L.map('map').setView([38.8315, -77.3117], 15);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    isochroneLayer = null;
    routeLayer = null;
    radiusLayer = null;
    marker = null;
    currentStart = null;
    

    map.on("click", function (e) {
        if (marker) map.removeLayer(marker)
        currentStart = e.latlng;
        if (mapClickCallback) mapClickCallback(e.latlng);
        
        // Create red marker for active location
        marker = L.marker(e.latlng, {
            icon: L.icon({
                iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
                shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
                iconSize: [25, 41],
                iconAnchor: [12, 41],
                popupAnchor: [1, -34],
                shadowSize: [41, 41]
            })
        }).addTo(map);
    });
}

function drawIsochrone(geojson, start){ 

    if (!geojson || !geojson.features) {
        console.error('Invalid GeoJSON data:', geojson);
        return null;
    }
    const marker = L.marker([start.lat, (start.lng || start.lon)]).addTo(getMap());
    const layer = L.geoJSON(geojson, {
        style: {
            color: "blue",
            fillOpacity: 0.4
        }
    }).addTo(getMap());
    
    return [layer, marker];
}

function drawRoute(routeData){
    console.log('Drawing route with data:', routeData);
    
    if (!routeData || !routeData.geometry || !routeData.geometry.coordinates) {
        console.error('Invalid route data:', routeData);
        return null;
    }

    const layer = L.geoJSON(routeData, {
        style: { color: "red", weight: 5 }
    }).addTo(getMap());
    
    return layer;
}

function drawRadius(geoJson, start) {
    const lon = start.lon || start.lng;
    const lat = start.lat;
    
    const marker = L.marker([lat, lon]).addTo(getMap());

    const radiusLayer = L.geoJSON(geoJson, { 
        color: "green",
        fillOpacity: 0.2,
        weight: 2
    }).addTo(getMap());

    return [radiusLayer, marker];
}


const ALLOWED_SEARCH_HOST = new URL(config.SEARCH_BASE_URL).host;

async function geocodeAddress(address){
    const url = new URL(`${config.SEARCH_BASE_URL}/search`);
    url.searchParams.set("format", "json");
    url.searchParams.set("q", address);

    if (url.host !== ALLOWED_SEARCH_HOST) throw new Error("Blocked request to untrusted host");

    const res = await fetch(url.toString());
    const data = await res.json();

    if (!data.length) { console.error("Address not found"); return null; }

    const lat = parseFloat(data[0].lat);
    const lon = parseFloat(data[0].lon);

    if (marker) getMap().removeLayer(marker);

    marker = L.marker([lat, lon], {
        icon: L.icon({
            iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
            shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
            iconSize: [25, 41],
            iconAnchor: [12, 41],
            popupAnchor: [1, -34],
            shadowSize: [41, 41]
        })
    }).addTo(getMap());
    getMap().setView([lat, lon], 16);

    return { lat, lon };
}

function getCurrentStart() {
    return currentStart;
}

function setMapClickHandler(callback) {
  mapClickCallback = callback;
}

function mapRenderDerived(geojson){
    if (!geojson || !geojson.features) {
        console.error('Invalid GeoJSON data:', geojson);
        return null;
    }

    const layer = L.geoJSON(geojson, {
        style: {
            color: "red",
            fillOpacity: 0.4
        }
    }).addTo(getMap());

    return layer;
}

document.addEventListener('DOMContentLoaded', initMap);

function getMap() {
    return map;
}

function drawPOI(elements, start) {
    const group = L.layerGroup();
    elements.forEach(el => {
        if (el.lat && el.lon) {
            const m = L.circleMarker([el.lat, el.lon], { radius: 10, color: 'purple', fillOpacity: 0.8 });
            if (el.tags && el.tags.name) m.bindPopup(el.tags.name);
            m.addTo(group);
        }
    });
    group.addTo(getMap());
    return group;
}

export {drawIsochrone, drawRoute, geocodeAddress, getCurrentStart, setMapClickHandler, drawRadius, getMap, mapRenderDerived, drawPOI};