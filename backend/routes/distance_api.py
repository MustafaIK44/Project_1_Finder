from flask import Blueprint, request, jsonify
from services.distance_service import reachable_area

distance_bp = Blueprint("distance", __name__)


@distance_bp.route("/distance", methods=["POST"])
def distance():
    data = request.json

    start = data.get("start")
    max_distance = data.get("distance")
    unit = data.get("unit", "m")
    profile = data.get("profile", "car")

    if not start or max_distance is None:
        return jsonify({"error": "start and distance are required"}), 400

    # Handle both coordinate formats
    if isinstance(start, dict) and "lat" in start:
        lat, lon = start["lat"], start.get("lng") or start.get("lon")
    else:
        return jsonify({"error": "Invalid start format"}), 400

    geojson = reachable_area(lat, lon, max_distance, unit, profile)
    return jsonify(geojson)
