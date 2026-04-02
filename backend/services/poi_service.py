from clients.osm_client import get_POI_around


def build_poi(lat, lon, radius, amenity):
    return get_POI_around(lat, lon, radius, amenity)
