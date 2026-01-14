import { state } from "../state.js";
import {drawIsochrone}  from "../map.js";
import {requestIsochrone} from "../api.js";

export async function createIsochroneAnalysis(param) {
    const geoJson = await requestIsochrone(param);
    
    if (param.rawMode) {
        // Raw mode: create separate layers for each feature
        geoJson.features.forEach((feature, index) => {
            const singleFeatureGeoJson = {
                type: 'FeatureCollection',
                features: [feature]
            };
            
            const [layer, marker] = drawIsochrone(singleFeatureGeoJson, param.start);
            
            state.addAnalysis({
                id: crypto.randomUUID(),
                type: 'isochrone',
                params: { ...param, range: index },
                geojson: singleFeatureGeoJson,
                layer: layer,
                marker: index === 0 ? marker : null,
                visible: true
            });
        });
    } else if (geoJson.features.length >= 2) {
        // Ring mode: create difference between larger and smaller
        const sortedFeatures = geoJson.features.sort((a, b) => 
            window.turf.area(b) - window.turf.area(a)
        );
        
        const difference = window.turf.difference(sortedFeatures[0], sortedFeatures[1]);
        
        const differenceGeoJson = {
            type: 'FeatureCollection',
            features: [difference]
        };
        
        const [layer, marker] = drawIsochrone(differenceGeoJson, param.start);
        
        state.addAnalysis({
            id: crypto.randomUUID(),
            type: 'isochrone',
            params: param,
            geojson: differenceGeoJson,
            layer: layer,
            marker: marker,
            visible: true
        });
    }
}