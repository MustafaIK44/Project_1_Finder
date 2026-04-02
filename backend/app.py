from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from config import Config
from routes import route_bp, isochrone_bp, distance_bp, poi_bp

load_dotenv()

app = Flask(__name__)
CORS(app)

app.register_blueprint(route_bp, url_prefix="/api")
app.register_blueprint(isochrone_bp, url_prefix="/api")
app.register_blueprint(distance_bp, url_prefix="/api")
app.register_blueprint(poi_bp, url_prefix="/api")


@app.route("/")
def home():
    return jsonify(
        {
            "message": "Road Reachability API running",
            "endpoints": ["/api/route", "/api/isochrone", "/api/distance"],
        }
    )


if __name__ == "__main__":
    app.run(debug=Config.DEBUG, host=Config.HOST, port=Config.PORT)
