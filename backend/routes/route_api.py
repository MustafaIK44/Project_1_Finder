from flask import Blueprint, request, jsonify
from services.route_service import build_route

route_bp = Blueprint("route", __name__)


@route_bp.route("/route", methods=["POST"])
def route():
    data = request.json

    start = data["start"]  # {lat, lon}
    end = data["end"]

    return jsonify(build_route(start, end, data.get("profile", "car")))
