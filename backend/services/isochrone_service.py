from clients.ors_client import get_isochrone_time
from config import Config

PROFILE_MAP = {
    "car": Config.TYPE_CAR,
    "walk": Config.TYPE_WALK,
    "bike": Config.TYPE_BIKE,
}


def build_isochrone(lat, lon, time_minutes, profile):
    ors_profile = PROFILE_MAP.get(profile, Config.TYPE_CAR)

    return get_isochrone_time(lat, lon, time_minutes, ors_profile)
