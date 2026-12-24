#!/usr/bin/env python3
"""Generate web/data/study.json for ev-winter-cabin-heater-range-cliff."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "ev-winter-v1",
  "battery_kwh": 75,
  "rated_wh_km": 166.7,
  "cases": [
    {
      "id": "summer",
      "label": "Mild 20 °C (no heater)",
      "temp_c": 20,
      "speed": 60,
      "cop": 1.0
    },
    {
      "id": "hp_hwy",
      "label": "−20 °C highway (90 km/h, heat pump)",
      "temp_c": -20,
      "speed": 90,
      "cop": 2.0
    },
    {
      "id": "ptc_hwy",
      "label": "−20 °C highway (90 km/h, PTC)",
      "temp_c": -20,
      "speed": 90,
      "cop": 1.0
    },
    {
      "id": "hp_city",
      "label": "−20 °C traffic (25 km/h, heat pump)",
      "temp_c": -20,
      "speed": 25,
      "cop": 2.0
    },
    {
      "id": "ptc_city",
      "label": "−20 °C traffic (25 km/h, PTC)",
      "temp_c": -20,
      "speed": 25,
      "cop": 1.0
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
