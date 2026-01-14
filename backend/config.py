class Config:
    DEBUG = True
    HOST = "0.0.0.0"
    PORT = 5000

    ORS_BASE = "https://api.openrouteservice.org"

    TYPE_CAR = "driving-car"
    TYPE_WALK = "foot-walking"
    TYPE_BIKE = "cycling-regular"

    ERR_MARGIN_TIME = 1

    DISTANCE_BOUNDS = {
        "percent": 0.02,
        "min_floor_m": 100,
        "max_cap_m": None,
        "system_overcalc": 0.06,
        "asymmetric": {"enabled": False, "min_percent": 0.015, "max_percent": 0.025},
    }
