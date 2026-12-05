---
name: journeymate
description: Plans a day-by-day trip itinerary and delivers it as a single offline web page for the traveller's phone, with tick-off stops, map links, rain backups, a budget and expense tracker, local tips and a packing list. Use when the user asks to plan a trip, holiday, weekend away, day trip or itinerary, or wants an existing plan turned into something they can use on their phone.
---

# JourneyMate

Turn a trip request into `<slug>.json` (the plan) and `<slug>.html` (a self-contained page for their phone). The page works offline and saves ticks and expenses on the device, keyed by the trip `id`.

Paths below are relative to this skill's folder (the one holding this file):
- `references/planning-rules.md`: how to shape days, costs and honesty. Read it before drafting.
- `references/trip-schema.md`: the JSON format `render.py` expects.
- `references/places-qld.json`: 38 hand-picked places in Brisbane, the Gold Coast, the Sunshine Coast (including Noosa) and Cairns. No opening hours or prices.
- `render.py`: validates the JSON and builds the page. Standard-library Python 3, no network.
- `template.html`: the page. Never edit it; everything trip-specific goes in the JSON.

## Workflow

1. **Get the basics.** You need three things: destination, calendar dates (not just a length: season, weekdays and market days depend on them) and budget. If any is missing, ask once, in one short message that also invites arrival/departure times, who's going, interests, pace and where they're staying. Then wait. If all three are given, don't ask. Default everything else and list it under "Assumptions" in your reply. If they decline, assume the trip starts next Saturday and use a typical mid-range budget for the destination, and say so.

   **The budget**, unless they say otherwise: per person, in the destination's currency (convert once if needed and say so), covering accommodation, meals, tickets and all transport from arrival to departure.
   - Given per day: the flight or intercity trip from home and back is not included (on a day trip that return fare is). "$300 a day for the two of us" means `"budgetPerDay": 150`.
   - Given as a total: it includes the trip from home. Cost that leg on its `transport` item and set `budgetPerDay` to total ÷ people ÷ days. "$1,200 for the two of us, 3 days" means `"budgetPerDay": 200`.

2. **Draft the plan** following `references/planning-rules.md`. For Queensland, start from `references/places-qld.json` and add other places as needed.

3. **Check facts if you can.** With web search, check opening days, hours and prices for the paid or date-sensitive stops. Without it, follow the Honesty rules in planning-rules.md.

4. **Write the JSON** to `<slug>.json` in the current working directory, unless the user named another place. Use a short kebab-case slug (`brisbane-weekend`); if that file already holds a different trip, add a suffix instead of overwriting it.

5. **Render:** `python3 <skill folder>/render.py <slug>.json`. It writes the `.html` next to the JSON and prints its path. On an error, fix the JSON and rerun.

6. **Check the budget** (the same sum as the page's "Planned"):
   ```bash
   python3 -c "import json,sys;t=json.load(open(sys.argv[1]));print(sum(i.get('cost') or 0 for d in t['days'] for i in d.get('items') or []),'of',t['budgetPerDay']*len(t['days']))" <slug>.json
   ```
   If it's over the limit in planning-rules.md (Costs), fix it as that section says and repeat steps 5 and 6.

7. **Reply briefly:**
   - A few lines per day: the day's title and its main stops.
   - Budget: the step 6 numbers, what the budget covers, and what isn't itemised.
   - Which prices and hours you checked and which are estimates, plus anything to book ahead.
   - Assumptions you made.
   - The `.html` path, and how to get it onto a phone: AirDrop it, email it to themselves, or put it on any static host. It works offline once opened. On iPhone, "Add to Home Screen" from Safari makes it feel like an app.

## Editing an existing trip

When they ask for changes ("swap day 2", "cheaper dinner"), edit the existing JSON, keep its filename and `id` (so ticks and expenses saved on their phone carry over), then repeat steps 5 and 6.

## Don't

- Don't put personal details (passport numbers, booking references, home address) in the JSON. The page is a plain file that's easy to share.
