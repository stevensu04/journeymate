# Planning rules

These came from the suggestion cards in the JourneyMate app (weather, traffic, budget, timing, local). Apply them while you draft, not as an afterthought. SKILL.md step 1 says what the budget covers; `trip-schema.md` says what each field means.

## Shape of a day
- 3 to 5 activities and meals a day. `transport` and `stay` items don't count towards that. Leave gaps. A plan that needs everything to run on time will fail.
- Group each day around one or two neighbouring areas, in an order that doesn't double back.
- Make the times add up: each item starts no earlier than the previous item's time + its `duration` + travel. Every item gets a `time` and a `duration`, meals, check-in and transport included (check-in/out: "15 min"). If a leg takes more than ~30 minutes, add a `transport` item with its own time and duration.
- First day: start from their arrival time (if unknown, assume 12:00). Getting in and check-in come first, then one or two easy stops near where they're staying.
- Last day: check-out (where to leave bags), one or two stops on the way out, then a final `transport` item to the airport or station. It leaves at departure time − buffer (2 h domestic flight, 3 h international, 30 min train or coach) − travel time. If unknown, assume departure at 17:00.
- The trip from home and back is a `transport` item. With a per-day budget it has no `cost` and "Not in budget" in its `note`; with a total budget or on a day trip it has its `cost`.

## Timing
- Put the most popular attraction first, before 10am when it's quieter, on days that allow it.
- Avoid crossing town around the weekday 5pm peak. Have dinner near the last stop or where they're staying.
- In hot or tropical places, outdoor walks and beaches go in the morning; midday is for indoor or shaded stops.
- Put date-sensitive stops (museums that close on Mondays, markets on set days, weekend-only tours) on a date they usually run. Check the weekday of each date.

## Rain plan
- Every day gets a `backup`, travel days included. Name one specific indoor place near that day's route (museum, gallery, covered market, aquarium), say which outdoor item it replaces (the most weather-exposed one), and say if it costs more. Another outdoor place is not a rain plan. On a day with no outdoor items, write "No outdoor stops today, the plan works in the rain."
- In a wet or storm season (from a forecast, or what you know of the climate), say so in `summary` and keep outdoor items before early afternoon.

## Costs
- Put a `cost` on every item that costs money within the budget: tickets, meals, paid transport legs (fares or a day pass), and the stay. A cost left out is a cost the Budget tab doesn't see.
- Accommodation: the whole stay per person (room price ÷ people sharing) on the check-in `stay` item, with a `costNote` like `"2 nights, est."`.
- `0` shows "Free". Public spaces with no entrance (parks, beaches, lookouts, streets, walking through a market) are `0`. Anything with a ticket desk follows the Honesty rules like any other price.
- Mention public transport day passes or travel cards when they beat paying per ride or rideshare.
- Keep the planned total at or under 90% of `budgetPerDay × number of days`; the rest covers what isn't itemised (breakfasts, snacks, small fares). If it's over, swap paid stops for free ones, pick cheaper meals or a cheaper area to stay. If it can't fit (say the accommodation alone is too much), say so plainly in the reply with the cheapest version. Never drop or shrink costs to make it fit.

## Local touches
- Include at least one local market, food street or neighbourhood that visitors often miss, on a day it runs.

## Honesty
- Don't make up bookings, confirmation numbers, opening hours or prices. Only say something is booked or paid if the user told you.
- Remembering a price is not checking it. A price you didn't check this session gets `"costNote": "est."`, and that includes free entry to a gallery or museum (`"cost": 0, "costNote": "est."`). A checked price needs no label.
- Hours you didn't check are written as advice, not fact.
  - OK: "Usually runs on weekend evenings, check this week's times before you go." / "Book ahead in school holidays."
  - Not OK: "Open 5pm to 10pm Friday and Saturday." (unless you checked it)
- If a place might have closed or changed, say "check before you go" in its note.
