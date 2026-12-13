from typing import TypedDict


class BusStopData(TypedDict):
    id: str
    name: str
    shortName: str
    area: str
    coords: list[float]


class BusRouteData(TypedDict):
    id: str
    busNumber: str
    name: str
    category: str
    operator: str
    fareInr: int
    stopIds: list[str]
    initialProgress: float
    speedPerTick: float
    occupancy: str
    occupancyPercent: int
    baseEtaMinutes: int
    nextHeadwayMinutes: int
    vehicleReg: str


KOLKATA_STOPS: list[BusStopData] = [
    {
        "id": "howrah",
        "name": "Howrah Station",
        "shortName": "Howrah",
        "area": "Central Rail Terminal",
        "coords": [22.5839, 88.3426],
    },
    {
        "id": "esplanade",
        "name": "Esplanade (Dharmatala)",
        "shortName": "Esplanade",
        "area": "Central Metro & Bus Hub",
        "coords": [22.5649, 88.3516],
    },
    {
        "id": "park-street",
        "name": "Park Street Crossing",
        "shortName": "Park Street",
        "area": "Central Business District",
        "coords": [22.5551, 88.3517],
    },
    {
        "id": "rabindra-sadan",
        "name": "Rabindra Sadan",
        "shortName": "Rabindra Sadan",
        "area": "Cultural & Metro Corridor",
        "coords": [22.5416, 88.3474],
    },
    {
        "id": "hazra",
        "name": "Hazra More",
        "shortName": "Hazra",
        "area": "South Kolkata Junction",
        "coords": [22.5245, 88.3461],
    },
    {
        "id": "rashbehari",
        "name": "Rashbehari Avenue",
        "shortName": "Rashbehari",
        "area": "Kalighat / Lake Market",
        "coords": [22.5174, 88.3468],
    },
    {
        "id": "gariahat",
        "name": "Gariahat Crossing",
        "shortName": "Gariahat",
        "area": "South Commercial Hub",
        "coords": [22.5194, 88.3653],
    },
    {
        "id": "jadavpur",
        "name": "Jadavpur 8B Bus Stand",
        "shortName": "Jadavpur 8B",
        "area": "University & South Terminal",
        "coords": [22.4955, 88.3698],
    },
    {
        "id": "sealdah",
        "name": "Sealdah Station",
        "shortName": "Sealdah",
        "area": "Eastern Rail Terminal",
        "coords": [22.5677, 88.3705],
    },
    {
        "id": "ultadanga",
        "name": "Ultadanga Hudco More",
        "shortName": "Ultadanga",
        "area": "VIP Road Gateway",
        "coords": [22.5936, 88.3886],
    },
    {
        "id": "sector-v",
        "name": "Salt Lake Sector V (Wipro)",
        "shortName": "Sector V",
        "area": "IT & Tech Park",
        "coords": [22.5735, 88.4331],
    },
    {
        "id": "biswa-bangla",
        "name": "Biswa Bangla Gate",
        "shortName": "New Town",
        "area": "Smart City Corridor",
        "coords": [22.5799, 88.4599],
    },
    {
        "id": "ruby",
        "name": "Ruby Hospital Crossing",
        "shortName": "Ruby Crossing",
        "area": "EM Bypass Junction",
        "coords": [22.5137, 88.4018],
    },
    {
        "id": "airport",
        "name": "Kolkata Airport (Gate 1)",
        "shortName": "Airport Gate 1",
        "area": "NSCBI International",
        "coords": [22.642, 88.4366],
    },
]

STOP_BY_ID: dict[str, BusStopData] = {s["id"]: s for s in KOLKATA_STOPS}

KOLKATA_ROUTES: list[BusRouteData] = [
    {
        "id": "route-ac12",
        "busNumber": "AC-12",
        "name": "Howrah — Jadavpur 8B",
        "category": "AC Electric",
        "operator": "WBTC Smart Fleet",
        "fareInr": 30,
        "stopIds": [
            "howrah",
            "esplanade",
            "park-street",
            "rabindra-sadan",
            "hazra",
            "rashbehari",
            "gariahat",
            "jadavpur",
        ],
        "initialProgress": 0.22,
        "speedPerTick": 0.012,
        "occupancy": "Low",
        "occupancyPercent": 34,
        "baseEtaMinutes": 4,
        "nextHeadwayMinutes": 10,
        "vehicleReg": "WB-05-E-4821",
    },
    {
        "id": "route-s12",
        "busNumber": "S-12",
        "name": "Howrah — Salt Lake Sector V",
        "category": "AC Volvo",
        "operator": "WBTC Express",
        "fareInr": 35,
        "stopIds": ["howrah", "esplanade", "sealdah", "ultadanga", "sector-v"],
        "initialProgress": 0.35,
        "speedPerTick": 0.015,
        "occupancy": "Moderate",
        "occupancyPercent": 62,
        "baseEtaMinutes": 6,
        "nextHeadwayMinutes": 12,
        "vehicleReg": "WB-04-J-1190",
    },
    {
        "id": "route-vs2",
        "busNumber": "VS-2",
        "name": "Airport — Jadavpur via EM Bypass",
        "category": "AC Volvo",
        "operator": "WBTC Airport Link",
        "fareInr": 50,
        "stopIds": [
            "airport",
            "ultadanga",
            "sector-v",
            "biswa-bangla",
            "ruby",
            "gariahat",
            "jadavpur",
        ],
        "initialProgress": 0.48,
        "speedPerTick": 0.011,
        "occupancy": "Low",
        "occupancyPercent": 28,
        "baseEtaMinutes": 7,
        "nextHeadwayMinutes": 18,
        "vehicleReg": "WB-05-V-9034",
    },
    {
        "id": "route-ac39",
        "busNumber": "AC-39",
        "name": "Howrah — New Town Smart Corridor",
        "category": "AC Electric",
        "operator": "WBTC Green Line",
        "fareInr": 40,
        "stopIds": [
            "howrah",
            "esplanade",
            "sealdah",
            "ultadanga",
            "sector-v",
            "biswa-bangla",
        ],
        "initialProgress": 0.15,
        "speedPerTick": 0.014,
        "occupancy": "High",
        "occupancyPercent": 86,
        "baseEtaMinutes": 3,
        "nextHeadwayMinutes": 9,
        "vehicleReg": "WB-05-E-7712",
    },
    {
        "id": "route-e1",
        "busNumber": "E-1",
        "name": "Esplanade — Ruby EM Bypass",
        "category": "AC Electric",
        "operator": "WBTC Metro Feeder",
        "fareInr": 25,
        "stopIds": [
            "esplanade",
            "park-street",
            "rabindra-sadan",
            "rashbehari",
            "gariahat",
            "ruby",
        ],
        "initialProgress": 0.3,
        "speedPerTick": 0.016,
        "occupancy": "Moderate",
        "occupancyPercent": 55,
        "baseEtaMinutes": 5,
        "nextHeadwayMinutes": 8,
        "vehicleReg": "WB-05-E-3098",
    },
    {
        "id": "route-s9",
        "busNumber": "S-9",
        "name": "Jadavpur 8B — Kolkata Airport",
        "category": "Express",
        "operator": "CSTC City Connect",
        "fareInr": 45,
        "stopIds": [
            "jadavpur",
            "gariahat",
            "rashbehari",
            "park-street",
            "sealdah",
            "ultadanga",
            "airport",
        ],
        "initialProgress": 0.28,
        "speedPerTick": 0.013,
        "occupancy": "Moderate",
        "occupancyPercent": 68,
        "baseEtaMinutes": 9,
        "nextHeadwayMinutes": 15,
        "vehicleReg": "WB-04-H-5520",
    },
]
