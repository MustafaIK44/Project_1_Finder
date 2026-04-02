import { state } from "../state.js";
import { drawRadius }  from "../map.js";
import * as turf from "../turf.js";

export function createRadiusAnalysis(param){
    const geoJson = turf.radiusGeoJSON(param.start, param.value, param.unit || 'm');
    const [layer, marker] = drawRadius(geoJson, param.start);

    state.addAnalysis({
        id: crypto.randomUUID(),
        type: 'radius',
        params: param,
        geojson: geoJson,
        layer: layer,
        marker: marker,
        visible: true
    });
}