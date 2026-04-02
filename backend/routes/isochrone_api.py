from flask import Blueprint, request, jsonify
from services.isochrone_service import build_isochrone


isochrone_bp = Blueprint("isochrone", __name__)


@isochrone_bp.route("/isochrone", methods=["POST"])
def isochrone():
    data = request.json

    profile = data.get("profile", "car")

    geojson = build_isochrone(data["lat"], data["lon"], int(float(data["time"])), profile)

    return jsonify(geojson)
