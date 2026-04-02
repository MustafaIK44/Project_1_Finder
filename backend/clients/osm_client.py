import requests
from config import Config


def get_POI_around(lat, lon, radius, amenity):

    url = "https://overpass-api.de/api/interpreter"

    headers = {"User-Agent": "MallFinder"}

    body = f'[out:json][timeout:25];node["shop"="{amenity}"](around:{radius},{lat},{lon});out;'

    response = requests.post(url=url, data=body, headers=headers)
    print(response)

    return response.json()
