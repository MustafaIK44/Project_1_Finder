import { state } from "../state.js";
import {drawRoute}  from "../map.js";
import {requestRoute} from "../api.js";

export async function createRouteAnalysis(param){
    const routeData = await requestRoute(param);
    const layer = drawRoute(routeData);

    state.addAnalysis({
        id: crypto.randomUUID(),
        type: 'route',
        params: param,
        layer: layer,
        visible: true
    });
}