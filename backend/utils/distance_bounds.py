def compute_distance_bounds(distance_m, config):
    percent = config["percent"]
    floor = config["min_floor_m"]
    cap = config.get("max_cap_m")

    epsilon = max(distance_m * percent, floor)

    if cap:
        epsilon = min(epsilon, cap)

    if config.get("asymmetric", {}).get("enabled"):
        min_d = distance_m * (1 - config["asymmetric"]["min_percent"])
        max_d = distance_m * (1 + config["asymmetric"]["max_percent"])
    else:
        min_d = distance_m - epsilon
        max_d = distance_m + epsilon  # changing here

    max_d = max_d - (distance_m * config["system_overcalc"])
    min_d = min_d - (distance_m * config["system_overcalc"])

    return max(min_d, 0), max_d
