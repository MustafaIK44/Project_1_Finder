import { state } from "../state.js";
import { drawPOI } from "../map.js";
import { requestPOI } from "../api.js";

export async function createPOIAnalysis(params) {
    const start = params.start;
    const data = await requestPOI({
        start: [start.lat, start.lon || start.lng],
        radius: params.radius,
        amenity: params.amenity
    });

    const layer = drawPOI(data.elements, start);

    state.addAnalysis({
        id: crypto.randomUUID(),
        type: 'poi',
        params,
        layer,
        marker: null,
        visible: true
    });
}
