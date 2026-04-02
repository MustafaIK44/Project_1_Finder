# Project 1 Finder

A web app for finding nearby points of interest (POIs) and calculating routes/reachability using OpenRouteService and OpenStreetMap (Overpass API).

## Features

- Route calculation (car, walking, cycling)
- Isochrone generation by time or distance
- POI search around a location
- Interactive map via Leaflet

## Tech Stack

- **Backend**: Python / Flask
- **Frontend**: Vanilla JS + Vite + Leaflet
- **APIs**: OpenRouteService, Overpass (OSM)

## Prerequisites

- Python 3.9+
- Node.js 18+
- An [OpenRouteService API key](https://openrouteservice.org/dev/#/signup)

## Setup

### 1. Clone the repo

```bash
git clone <repo-url>
cd Project_1_Finder
```

### 2. Configure environment

Create a `.env` file in the project root:

```
ORS_API_KEY="your_api_key_here"
```

### 3. Backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

Backend runs on `http://localhost:5000`

### 4. Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs on `http://localhost:5173`

### 5. Quick start (Windows)

```bash
start.bat
```

Launches both servers and opens the browser automatically.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/route` | Get route between two points |
| GET | `/api/isochrone` | Get reachability polygon |
| GET | `/api/distance` | Get distance between points |
| GET | `/api/poi` | Find POIs around a location |
