---
name: journeymate
description: Plans a day-by-day trip itinerary and delivers it as a single offline web page for the traveller's phone, with tick-off stops, map links, rain backups, a budget and expense tracker, local tips and a packing list. Use when the user asks to plan a trip, holiday, weekend away, day trip or itinerary, or wants an existing plan turned into something they can use on their phone.
---

# JourneyMate

Turn a trip request into `<trip>.json` (the plan) and `<trip>.html` (a self-contained page they open on their phone). The page works offline and saves their ticks and expenses on the device.

Files in this skill:
- `references/planning-rules.md`: how to shape each day. Read it before drafting.
- `references/trip-schema.md`: the JSON format `render.py` expects.
- `references/places-qld.json`: 38 hand-picked places in Brisbane, the Gold Coast, the Sunshine Coast (including Noosa) and Cairns. Use it for Queensland trips. It has no opening hours or prices.
- `render.py`: turns the JSON into the page. Standard-library Python 3, no network.
- `template.html`: the page itself. You don't need to edit it.

## Workflow

1. **Get the basics.** You need the destination and dates (or a number of days). Also useful: where they're travelling from and when they arrive, who's going, budget per day and currency (assume it covers everything including accommodation unless they say otherwise), interests, pace, where they're staying, anything to avoid. Ask once, in a single short message, for whatever is missing and matters. For anything else, pick a sensible default and list it under "Assumptions" in your reply.

2. **Draft the plan** following `references/planning-rules.md`. For Queensland destinations, start from `references/places-qld.json` and add other places as needed.

3. **Check facts if you can.** If you have web search, check opening days and ticket prices for the paid or time-sensitive items. If you can't check something, mark the price `"costNote": "est."` and phrase hours as advice. Never invent bookings, prices or hours.

4. **Write the JSON** to `<slug>.json` in the current directory (or where the user asked), following `references/trip-schema.md`. Use a short kebab-case slug, for example `brisbane-weekend.json`, and always set `id` (for example `brisbane-weekend-2026-12`).

5. **Render the page:**
   ```bash
   python3 <this skill's folder>/render.py brisbane-weekend.json
   ```
   If it reports an error, fix the JSON and run it again.

6. **Reply briefly:**
   - A few lines per day: the day's title and its main stops.
   - The budget picture: planned costs against their budget.
   - Assumptions you made.
   - Where the `.html` file is (render.py prints the full path), and how to get it onto a phone: AirDrop it, email it to themselves, or put it on any static host. It works offline once opened. On iPhone, "Add to Home Screen" from Safari makes it feel like an app.

## Editing an existing trip

When they ask for changes ("swap day 2", "cheaper dinner"), edit the existing JSON and render again. Keep the same `id` so the ticks and expenses already saved on their phone carry over.

## Don't

- Don't edit `template.html` for a single trip. Everything trip-specific belongs in the JSON.
- Don't put personal details (passport numbers, booking references, home address) in the JSON. The page is a plain file that's easy to share.
