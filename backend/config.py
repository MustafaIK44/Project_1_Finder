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
        "percent": 0.03,
        "min_floor_m": 100,
        "max_cap_m": None,
        "system_overcalc": 0.06,
        "asymmetric": {"enabled": True, "min_percent": 0.025, "max_percent": 0.06},
    }

    DISTANCE_UNITS = {
        "m": 1,  # meters (base unit)
        "km": 1000,  # kilometers to meters
        "mi": 1609.34,  # miles to meters
    }
