import { state } from "../state.js";
import { mapRenderDerived } from "../map.js";
import * as turf from "../turf.js";

export function createFilter(mode, sourceIds = null){

    if(!sourceIds){
        sourceIds = state.analysis
            .filter(analysis => analysis.visible)
            .map(analysis => analysis.id);
    }

    const features = sourceIds.map(id => {
        const analysis = state.analysis.find(a => a.id === id);
        if (!analysis || !analysis.geojson) return null;
        
        // Handle different GeoJSON structures
        let feature;
        if (analysis.geojson.type === 'FeatureCollection') {
            feature = analysis.geojson.features[0];
        } else if (analysis.geojson.type === 'Feature') {
            feature = analysis.geojson;
        } else {
            return null;
        }
        
        // Convert non-polygon geometries for intersection
        if (feature.geometry.type === 'Point') {
            // Convert Point to Polygon using buffer (for radius analysis)
            const radius = analysis.params?.value || 1; // km
            return window.turf.buffer(feature, radius, { units: 'kilometers' });
        } else if (feature.geometry.type === 'LineString') {
            // Convert LineString to Polygon using buffer (for route analysis)
            return window.turf.buffer(feature, 0.1, { units: 'kilometers' });
        } else if (feature.geometry.type === 'Polygon' || feature.geometry.type === 'MultiPolygon') {
            return feature;
        }
        
        return null;
    }).filter(Boolean); 

    let result;

    if(mode === 'intersection') result = turf.intersectFeatures(features);
    else if(mode === 'difference') result = turf.differenceFeatures(features);

    if(!result) return;

    const analysis = {
        id: crypto.randomUUID(),
        type: 'filter',
        sourceIds,
        params: { mode },
        geojson: result,
        layer: mapRenderDerived({
            type: 'FeatureCollection',
            features: [result]
        }),
        visible: true
    };
    
    state.addAnalysis(analysis);
} 