const API_BASE = "http://127.0.0.1:5000/api";


export async function requestIsochrone({ lat, lon, time, profile }){
    const res = await fetch(`${API_BASE}/isochrone`,{
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lat, lon, time, profile })
    });
    
    return res.json()
}

export async function requestRoute({ start, end, profile }){
    const res = await fetch("http://127.0.0.1:5000/api/route", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ start, end, profile })
    })
    return res.json();
}

export async function requestDistance({start, distance, unit, profile}){
    const res = await fetch(`${API_BASE}/distance`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ start, distance, unit, profile })
    })
    return res.json();
}

export async function requestPOI({start, radius, amenity}){
    const res = await fetch(`${API_BASE}/poi`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({start, radius, amenity})
    })
    return res.json();
}