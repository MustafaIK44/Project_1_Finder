from clients.ors_client import get_isochrone_distance
from config import Config

PROFILE_MAP = {
    "car": Config.TYPE_CAR,
    "walk": Config.TYPE_WALK,
    "bike": Config.TYPE_BIKE,
}


def reachable_area(start_lat, start_lon, max_distance_m, profile="car"):
    ors_profile = PROFILE_MAP.get(profile, Config.TYPE_CAR)

    return get_isochrone_distance(start_lat, start_lon, max_distance_m, ors_profile)
