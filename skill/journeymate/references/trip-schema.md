# Trip JSON schema

`render.py` reads one JSON object. Fields marked * are required.

```jsonc
{
  "title": "Brisbane long weekend",   // * shown in the header
  "city": "Brisbane",                 // * used for map searches
  "emoji": "🌉",                      //   header icon and favicon
  "start": "2026-12-12",              //   defaults to the first day's date
  "end": "2026-12-14",                //   defaults to the last day's date
  "id": "brisbane-weekend-2026-12",   //   always set it, and keep it the same between edits so saved ticks survive
  "currency": "AUD",                  //   ISO 4217 code, default AUD
  "budgetPerDay": 120,                //   per person. Trip budget = this × number of days. Item costs are per person too
  "travellers": 2,                    //   shown in the header only
  "summary": "One or two sentences on the shape of the trip.",

  "days": [                           // * in date order, one entry per day
    {
      "date": "2026-12-12",           // * YYYY-MM-DD
      "title": "South Bank and the river",
      "backup": "If it rains: swap the lagoon for the Queensland Museum next door (free).",
      "items": [
        {
          "time": "09:00",            //   24-hour HH:MM
          "name": "QAGOMA",           // * place or activity
          "category": "sight",        //   food | cafe | sight | nature | shopping | transport | stay | activity
          "emoji": "🖼️",              //   optional, otherwise picked from category
          "area": "South Brisbane",   //   suburb or neighbourhood
          "duration": "2 h",
          "note": "Free general entry. Go early, it's quieter before 10am.",
          "cost": 0,                  //   per person estimate in `currency`. 0 shows "Free", omit if unknown
          "costNote": "est.",         //   optional label after the price
          "mapQuery": "QAGOMA, Stanley Place, South Brisbane"  // optional, better map pin than the name
        }
      ]
    }
  ],

  "tips": [ { "chip": "Transport", "text": "..." } ],   // 3 to 6 short tips
  "packing": ["Reef-safe sunscreen", "Light rain jacket"]
}
```

Notes:
- Items with `"category": "transport"` or `"stay"` don't get a Map button (use them for "CityCat ferry to New Farm" or "Check in").
- Keep `note` to one or two sentences. The page is read on a phone.
- Unknown extra fields are ignored, so it's fine to keep your own notes in the file.
