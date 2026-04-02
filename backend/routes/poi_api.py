from flask import Blueprint, request, jsonify
from services.poi_service import build_poi


poi_bp = Blueprint("poi", __name__)


@poi_bp.route("/poi", methods=["POST"])
def poi():
    data = request.json

    lat, lon = data.get("start")

    geojson = build_poi(lat, lon, data["radius"], data["amenity"])

    return jsonify(geojson)
