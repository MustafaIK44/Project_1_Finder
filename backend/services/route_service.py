from clients.ors_client import get_route
from config import Config

PROFILE_MAP = {
    "car": Config.TYPE_CAR,
    "walk": Config.TYPE_WALK,
    "bike": Config.TYPE_BIKE,
}


def build_route(start, end, profile="car"):
    print(start, end)
    return get_route(
        start["lat"],
        start["lon"],
        end["lat"],
        end["lon"],
        PROFILE_MAP.get(profile, Config.TYPE_CAR),
    )
