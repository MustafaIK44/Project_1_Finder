import { state } from "./state.js";
import * as mapFunctions from "./map.js";
import { createRadiusAnalysis } from "./controllers/radiusController.js";
import { createIsochroneAnalysis } from "./controllers/isochroneController.js";
import { createDistanceAnalysis } from "./controllers/distanceController.js";
import { createRouteAnalysis } from "./controllers/routeController.js";
import { removeAnalysis, toggleAnalysis, clearAllAnalysis} from "./controllers/analysisController.js";
import { createFilter } from "./controllers/filterController.js";
import { createPOIAnalysis } from "./controllers/poiController.js";

document.addEventListener('DOMContentLoaded', (event) =>{
    
    const buttons = document.querySelectorAll('#selection-option-btn button');
    const sections = {
        'Isochrone': document.getElementById('isochrone-option'),
        'Distance': document.getElementById('distance-option'),
        'Radius': document.getElementById('radius-option'),
        'Route': document.getElementById('route-option'),
        'POI': document.getElementById('poi-option')
    };

    buttons[0].classList.add('active');
    
    let currentActive = buttons[0];
    let currentDoc = sections['Isochrone'];

    state.mode = buttons[0].value;
    sections['Isochrone'].classList.add('active');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            currentActive.classList.remove('active');
            Object.values(sections).forEach(section => {
                if (section) section.classList.remove('active');
            });
            
            button.classList.add('active');
            const sectionName = button.textContent;
            if (sections[sectionName]) {
                currentDoc = sections[sectionName];
                sections[sectionName].classList.add('active');
                
                const inputs = currentDoc.querySelectorAll('input');
                inputs.forEach(input => input.value = '');
                const selects = currentDoc.querySelectorAll('select');
                selects.forEach(select => select.selectedIndex = 0);
            }
            state.mode = button.value;
            currentActive = button;
        });
    });

    var startPoint = null;

    mapFunctions.setMapClickHandler((latlng) => {
        console.log('Map clicked:', latlng);
        startPoint = latlng;
    });

    document.addEventListener('click', async (e) => {
        if (e.target.classList.contains('run-btn')) {
            const mode = e.target.dataset.mode;

            console.log(state)
            
            if(mode === "isochrone"){
                const section = e.target.closest('.option-section');
                
                const params = {};
                
                const startInput = section.querySelector('#start');
                if (startInput && startInput.value) {
                    params.start = await mapFunctions.geocodeAddress(startInput.value);
                    if (!params.start) return;
                } else if (startPoint) {
                    params.start = startPoint;
                }
                
                const profileSelect = section.querySelector('#profile');
                if (profileSelect) {
                    params.profile = profileSelect.value;
                }
                
                const valInput = section.querySelector('#val');
                if (valInput) {
                    params.time = valInput.value;
                }
                
                const rawModeCheckbox = section.querySelector('#raw-mode');
                params.rawMode = rawModeCheckbox ? rawModeCheckbox.checked : false;
                
                params.lat = params.start.lat;
                params.lon = params.start.lng || params.start.lon;
                
                createIsochroneAnalysis(params);
            }
            else if(mode === "distance"){
                const section = e.target.closest('.option-section');
                
                const params = {};
                
                const startInput = section.querySelector('#start');
                if (startInput && startInput.value) {
                    params.start = await mapFunctions.geocodeAddress(startInput.value);
                    if (!params.start) return;
                } else if (startPoint) {
                    params.start = startPoint;
                }
                
                const profileSelect = section.querySelector('#profile');
                if (profileSelect) {
                    params.profile = profileSelect.value;
                }
                
                const valInput = section.querySelector('#val');
                if (valInput) {
                    params.distance = valInput.value;
                }
                
                const unitSelect = section.querySelector('#unit');
                if (unitSelect) {
                    params.unit = unitSelect.value;
                }
                
                const rawModeCheckbox = section.querySelector('#raw-mode');
                params.rawMode = rawModeCheckbox ? rawModeCheckbox.checked : false;
                
                createDistanceAnalysis(params);
            }
            else if(mode === "route"){
                const section = e.target.closest('.option-section');
                
                const params = {};
                
                const startInput = section.querySelector('#start');
                if (startInput && startInput.value) {
                    params.start = await mapFunctions.geocodeAddress(startInput.value);
                    if (!params.start) return;
                } else if (startPoint) {
                    params.start = startPoint;
                }
                
                const endInput = section.querySelector('#end');
                if (endInput && endInput.value) {
                    params.end = await mapFunctions.geocodeAddress(endInput.value);
                    if (!params.end) return;
                }
                
                const profileSelect = section.querySelector('#profile');
                if (profileSelect) {
                    params.profile = profileSelect.value;
                }
                
                createRouteAnalysis(params);
            }
            else if(mode === "poi"){
                const section = e.target.closest('.option-section');
                const params = {};

                const startInput = section.querySelector('#start');
                if (startInput && startInput.value) {
                    params.start = await mapFunctions.geocodeAddress(startInput.value);
                    if (!params.start) return;
                } else if (startPoint) {
                    params.start = startPoint;
                }

                const valInput = section.querySelector('#val');
                if (valInput) params.radius = valInput.value;

                const amenityInput = section.querySelector('#amenity');
                if (amenityInput) params.amenity = amenityInput.value;

                createPOIAnalysis(params);
            }
            else if(mode === "radius"){
                const section = e.target.closest('.option-section');
                
                const params = {};
                
                const startInput = section.querySelector('#start');
                if (startInput && startInput.value) {
                    params.start = await mapFunctions.geocodeAddress(startInput.value);
                    if (!params.start) return;
                } else if (startPoint) {
                    params.start = startPoint;
                }
                
                const valInput = section.querySelector('#val');
                if (valInput) {
                    params.value = valInput.value;
                }
                
                const unitSelect = section.querySelector('#unit');
                if (unitSelect) {
                    params.unit = unitSelect.value;
                }
                
                createRadiusAnalysis(params);
            }
        }
    });

    const list = document.getElementById("layer-list");
    const filterList = document.getElementById("filter-list");

    state.subscribe(renderLayerList);
    state.subscribe(renderFilterList);

    function renderLayerList(analyses) {
        list.innerHTML = "";

        // Show only non-filter analyses
        analyses.filter(a => a.type !== 'filter').forEach(a => {
            const li = document.createElement("li");

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = a.visible;
            checkbox.onchange = () =>
            toggleAnalysis(a.id, checkbox.checked);

            const label = document.createElement("span");
            
            // Build detailed label based on type
            let details = `${a.type}`;
            if (a.type === 'isochrone' && a.params.time) {
                details += ` (${a.params.time}min, ${a.params.profile})`;
            } else if (a.type === 'distance' && a.params.distance) {
                details += ` (${a.params.distance}${a.params.unit || 'm'}, ${a.params.profile})`;
            } else if (a.type === 'radius' && a.params.value) {
                details += ` (${a.params.value}${a.params.unit || 'm'})`;
            } else if (a.type === 'poi') {
                details += ` (${a.params.amenity}, ${a.params.radius}m)`;
            } else if (a.type === 'route') {
                details += ` (${a.params.profile || 'car'})`;
            }
            
            label.textContent = details;

            const removeBtn = document.createElement("button");
            removeBtn.textContent = "✕";
            removeBtn.onclick = () =>
            removeAnalysis(a.id);

            li.append(checkbox, label, removeBtn);
            list.appendChild(li);
        });
    }

    function renderFilterList(analyses) {
        filterList.innerHTML = "";

        // Show only filter analyses
        analyses.filter(a => a.type === 'filter').forEach(f => {
            const li = document.createElement("li");

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = f.visible;
            checkbox.onchange = () => {
                toggleAnalysis(f.id, checkbox.checked);
            };

            const label = document.createElement("span");
            
            // Show filter mode and count of source layers
            const sourceCount = f.sourceIds ? f.sourceIds.length : 0;
            label.textContent = `${f.params.mode} (${sourceCount} layers)`;

            const removeBtn = document.createElement("button");
            removeBtn.textContent = "✕";
            removeBtn.onclick = () => {
                removeAnalysis(f.id);
            };

            li.append(checkbox, label, removeBtn);
            filterList.appendChild(li);
        });
    }

    const clearBtn = document.getElementById("clear-all-btn");
    clearBtn.onclick = () => {
        clearAllAnalysis();
    };

    const filterBtn = document.getElementById("filter-visible-btn");
    filterBtn.onclick = () => {
        createFilter("intersection")
    }

    const clearFilterBtn = document.getElementById("clear-filter-btn");
    clearFilterBtn.onclick = () => {
        // Clear only filter type analyses
        const filterIds = state.analysis.filter(a => a.type === 'filter').map(a => a.id);
        filterIds.forEach(id => removeAnalysis(id));
    };


});

