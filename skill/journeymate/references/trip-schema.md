# Trip JSON schema

`render.py` reads one JSON object. Fields marked * are required by `render.py`; fields marked + are required by this skill.

```jsonc
{
  "title": "Brisbane long weekend",   // * shown in the header
  "city": "Brisbane",                 // * used for map searches
  "emoji": "🌉",                      //   favicon only (the page shows no emoji)
  "id": "brisbane-weekend-2026-12",   // + <slug>-<YYYY-MM of the first day>
  "currency": "AUD",                  //   ISO 4217 code, default AUD
  "budgetPerDay": 150,                // + per person, in `currency` (scope: SKILL.md step 1)
  "travellers": 2,                    //   shown in the header only. Doesn't multiply any cost
  "summary": "One or two sentences on the shape of the trip.",

  "days": [                           // * in date order, one entry per date
    {
      "date": "2026-12-18",           // * YYYY-MM-DD
      "title": "South Bank and the river",  // the page header; text after the last " and " (or ", ") is set in italics
      "backup": "If it rains: swap the lagoon for the Queensland Museum next door (free, est.).",  // + every day
      "items": [                      //   in time order
        {
          "time": "09:00",            //   24-hour HH:MM
          "name": "QAGOMA",           // * place or activity
          "category": "sight",        //   food | cafe | sight | nature | shopping | transport | stay | activity
          "emoji": "🖼️",              //   optional, not shown on the page (kept so older files still load)
          "area": "South Brisbane",   //   suburb or neighbourhood
          "duration": "2 h",
          "note": "Go early, it's quieter before 10am.",
          "cost": 0,                  //   per person, in `currency`. 0 shows "Free"; omitted shows nothing and isn't counted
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
- Leave out `start` and `end`: `render.py` takes them from the first and last day, so they can't disagree with `days`.
- Budget tab: "Planned" is the plain sum of every item's `cost`, against `budgetPerDay` × the number of entries in `days`.
- Items with `"category": "transport"` or `"stay"` don't get a Map button (use them for "CityCat ferry to New Farm" or "Check in").
- Keep `note` to one or two sentences. The page is read on a phone.
- Unknown extra fields are ignored, so it's fine to keep your own notes in the file.
