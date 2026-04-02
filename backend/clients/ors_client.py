import os
import requests
import polyline
from config import Config
from utils.distance_bounds import compute_distance_bounds


def get_isochrone_time(lat, lon, time, profile):
    url = f"{Config.ORS_BASE}/v2/isochrones/{profile}"

    api_key = os.getenv("ORS_API_KEY")
    print(f"API Key loaded: {api_key[:10] if api_key else 'None'}...")  # Debug print

    headers = {
        "Authorization": api_key,
        "Content-Type": "application/json",
    }

    # double check this
    body = {
        "locations": [[lon, lat]],
        "range": [
            (time + Config.ERR_MARGIN_TIME) * 60,
            (time - Config.ERR_MARGIN_TIME) * 60,
        ],
        "range_type": "time",
    }

    response = requests.post(url, json=body, headers=headers)
    response.raise_for_status()

    return response.json()


def get_isochrone_distance(lat, lon, max_distance_m, profile="driving-car"):
    url = f"{Config.ORS_BASE}/v2/isochrones/{profile}"
    headers = {
        "Authorization": os.getenv("ORS_API_KEY"),
        "Content-Type": "application/json",
    }

    min_d, max_d = compute_distance_bounds(max_distance_m, Config.DISTANCE_BOUNDS)

    body = {
        "locations": [[lon, lat]],
        "range": [int(max_d), int(min_d)],
        "range_type": "distance",
        "smoothing": 0,
    }

    response = requests.post(url, json=body, headers=headers)
    response.raise_for_status()

    return response.json()


def get_route(start_lat, start_lon, end_lat, end_lon, profile):
    url = f"{Config.ORS_BASE}/v2/directions/{profile}"
    headers = {
        "Authorization": os.getenv("ORS_API_KEY"),
        "Content-Type": "application/json",
    }

    body = {
        "coordinates": [[start_lon, start_lat], [end_lon, end_lat]],
        "geometry": "true",
    }

    response = requests.post(url, json=body, headers=headers)
    response.raise_for_status()

    data = response.json()
    route = data["routes"][0]

    encodedGeo = route["geometry"]
    coords = polyline.decode(encodedGeo)

    print(coords)

    geojson = {
        "type": "Feature",
        "geometry": {
            "type": "LineString",
            "coordinates": [[lon, lat] for lat, lon in coords],
        },
        "properties": {
            "distance": route["summary"]["distance"],
            "duration": route["summary"]["duration"],
        },
    }

    print(geojson)
    return geojson
