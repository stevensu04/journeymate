#!/usr/bin/env python3
"""Render a JourneyMate trip JSON file into a single offline HTML page.

Usage:
    python3 render.py trip.json            # writes trip.html next to it
    python3 render.py trip.json -o out.html

Standard library only, no network access.
"""

import argparse
import datetime as dt
import html
import json
import re
import sys
from pathlib import Path

TEMPLATE = Path(__file__).resolve().parent / "template.html"


def fail(msg):
    sys.exit(f"render.py: {msg}")


def parse_date(value, where):
    try:
        return dt.date.fromisoformat(str(value))
    except ValueError:
        fail(f"{where} must be a YYYY-MM-DD date, got {value!r}")


def validate(trip):
    """Check the fields the page needs and fill in the ones it can work out."""
    if not isinstance(trip, dict):
        fail("the trip file must contain a JSON object")
    for field in ("title", "city", "days"):
        if not trip.get(field):
            fail(f"missing required field '{field}'")
    days = trip["days"]
    if not isinstance(days, list):
        fail("'days' must be a list")

    for i, day in enumerate(days, 1):
        if not isinstance(day, dict):
            fail(f"day {i} must be an object")
        parse_date(day.get("date"), f"days[{i}].date")
        items = day.setdefault("items", [])
        if not isinstance(items, list):
            fail(f"days[{i}].items must be a list")
        for j, item in enumerate(items, 1):
            if not isinstance(item, dict) or not item.get("name"):
                fail(f"days[{i}].items[{j}] needs a 'name'")
            cost = item.get("cost")
            if cost is not None and not isinstance(cost, (int, float)):
                fail(f"days[{i}].items[{j}].cost must be a number")

    dates = [day["date"] for day in days]
    if dates != sorted(dates):
        fail("days must be in date order")
    trip.setdefault("start", dates[0])
    trip.setdefault("end", dates[-1])
    parse_date(trip["start"], "start")
    parse_date(trip["end"], "end")
    if not trip.get("id"):
        # Stable id so ticks saved on the phone survive a re-render
        slug = "".join(c if c.isalnum() else "-" for c in trip["title"].lower()).strip("-")
        trip["id"] = f"{slug}-{trip['start']}"
    return trip


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("trip", type=Path, help="trip JSON file")
    ap.add_argument("-o", "--output", type=Path, help="output HTML file (default: next to the JSON)")
    args = ap.parse_args()

    try:
        trip = json.loads(args.trip.read_text(encoding="utf-8"))
    except FileNotFoundError:
        fail(f"cannot find {args.trip}")
    except json.JSONDecodeError as e:
        fail(f"{args.trip} is not valid JSON: {e}")
    trip = validate(trip)

    # "</" would end the <script> block early, so escape it inside the JSON
    data = json.dumps(trip, ensure_ascii=False, indent=1).replace("</", "<\\/")
    page = TEMPLATE.read_text(encoding="utf-8")
    # One pass, so text inserted for one placeholder is never scanned for the other.
    # A function (not a replacement string) keeps re.sub from touching backslashes in the JSON.
    fills = {"__TRIP_TITLE__": html.escape(trip["title"]), "__TRIP_JSON__": data}
    page = re.sub("__TRIP_(?:TITLE|JSON)__", lambda m: fills.pop(m[0], m[0]), page)

    out = args.output or args.trip.with_suffix(".html")
    out.write_text(page, encoding="utf-8")
    items = sum(len(d["items"]) for d in trip["days"])
    print(f"Wrote {out.resolve()} ({len(trip['days'])} days, {items} stops)")


if __name__ == "__main__":
    main()
