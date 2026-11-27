
from flask import Flask, render_template, jsonify, request
import sqlite3
import heapq
import os

app = Flask(__name__)

DB_PATH = os.path.join(os.path.dirname(__file__), "navigo.db")


# DATABASE CONNECTION
def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


# CREATE HOSPITAL DATABASE
def initialize_database():
    conn = get_db()
    cur = conn.cursor()

    cur.execute("""
        CREATE TABLE IF NOT EXISTS locations (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            floor TEXT NOT NULL,
            category TEXT NOT NULL,
            x INTEGER,
            y INTEGER
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS connections (
            start TEXT,
            end TEXT,
            distance REAL,
            PRIMARY KEY (start, end)
        )
    """)

    locations = [
        ("entrance", "Main Entrance", "G", "Entry", 50, 50),
        ("reception", "Reception", "G", "Facility", 150, 50),
        ("emergency", "Emergency Ward", "G", "Emergency", 50, 150),
        ("pharmacy", "Pharmacy", "G", "Facility", 250, 50),
        ("billing", "Billing Counter", "G", "Facility", 250, 150),
        ("lift_g", "Ground Floor Lift", "G", "Lift", 150, 150),

        ("cardiology", "Cardiology", "F1", "Department", 50, 50),
        ("neurology", "Neurology", "F1", "Department", 250, 50),
        ("opd1", "OPD 1", "F1", "Department", 50, 150),
        ("opd2", "OPD 2", "F1", "Department", 250, 150),
        ("lift_1", "First Floor Lift", "F1", "Lift", 150, 100),

        ("radiology", "Radiology", "F2", "Department", 50, 50),
        ("xray", "X-Ray Room", "F2", "Department", 250, 50),
        ("mri", "MRI Room", "F2", "Department", 50, 150),
        ("pathology", "Pathology Lab", "F2", "Department", 250, 150),
        ("lift_2", "Second Floor Lift", "F2", "Lift", 150, 100),

        ("icu", "ICU", "F3", "Department", 50, 50),
        ("general", "General Ward", "F3", "Department", 250, 50),
        ("private", "Private Rooms", "F3", "Department", 50, 150),
        ("ot", "Operation Theatre", "F3", "Department", 250, 150),
        ("lift_3", "Third Floor Lift", "F3", "Lift", 150, 100)
    ]

    cur.executemany(
        "INSERT OR IGNORE INTO locations VALUES (?, ?, ?, ?, ?, ?)",
        locations
    )

    connections = []

    floor_nodes = {
        "G": ["entrance", "reception", "emergency", "pharmacy", "billing"],
        "F1": ["cardiology", "neurology", "opd1", "opd2"],
        "F2": ["radiology", "xray", "mri", "pathology"],
        "F3": ["icu", "general", "private", "ot"]
    }

    lifts = {
        "G": "lift_g",
        "F1": "lift_1",
        "F2": "lift_2",
        "F3": "lift_3"
    }

    # Connect departments to their floor's lift
    for floor, nodes in floor_nodes.items():
        lift = lifts[floor]

        for node in nodes:
            connections.append((node, lift, 10))
            connections.append((lift, node, 10))

    # Connect lifts between floors
    lift_order = ["lift_g", "lift_1", "lift_2", "lift_3"]

    for i in range(len(lift_order) - 1):
        a = lift_order[i]
        b = lift_order[i + 1]

        connections.extend([
            (a, b, 15),
            (b, a, 15)
        ])

    cur.executemany(
        "INSERT OR IGNORE INTO connections VALUES (?, ?, ?)",
        connections
    )

    conn.commit()
    conn.close()


# DIJKSTRA SHORTEST PATH ALGORITHM
def find_route(start, destination):
    conn = get_db()

    rows = conn.execute(
        "SELECT * FROM connections"
    ).fetchall()

    conn.close()

    graph = {}

    for row in rows:
        graph.setdefault(row["start"], []).append(
            (row["end"], row["distance"])
        )

    queue = [(0, start, [start])]
    visited = set()

    while queue:
        distance, current, path = heapq.heappop(queue)

        if current in visited:
            continue

        visited.add(current)

        if current == destination:
            return distance, path

        for neighbour, weight in graph.get(current, []):
            if neighbour not in visited:
                heapq.heappush(
                    queue,
                    (distance + weight, neighbour, path + [neighbour])
                )

    return None, []


# HOMEPAGE
@app.route("/")
def home():
    return render_template("index.html")


# GET ALL HOSPITAL LOCATIONS
@app.route("/api/locations")
def locations():
    conn = get_db()

    rows = conn.execute(
        "SELECT * FROM locations ORDER BY floor, name"
    ).fetchall()

    conn.close()

    return jsonify([dict(row) for row in rows])


# CALCULATE NAVIGATION ROUTE
@app.route("/api/route")
def route():
    start = request.args.get("start", "entrance")
    destination = request.args.get("destination")

    if not destination:
        return jsonify({"error": "Select a destination"}), 400

    conn = get_db()

    valid = conn.execute(
        "SELECT id FROM locations WHERE id IN (?, ?)",
        (start, destination)
    ).fetchall()

    conn.close()

    if len(valid) != 2:
        return jsonify({"error": "Invalid location"}), 404

    distance, path = find_route(start, destination)

    if not path:
        return jsonify({"error": "No route available"}), 404

    conn = get_db()

    placeholders = ",".join("?" for _ in path)

    rows = conn.execute(
        f"SELECT * FROM locations WHERE id IN ({placeholders})",
        path
    ).fetchall()

    conn.close()

    location_map = {row["id"]: dict(row) for row in rows}

    ordered_path = [location_map[node] for node in path]

    return jsonify({
        "distance_units": distance,
        "path": ordered_path
    })


if __name__ == "__main__":
    initialize_database()
    app.run(debug=True)
