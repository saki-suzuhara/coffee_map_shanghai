Update the Baltimore view into a Homewood campus dining map.

Changes to apply:

1. Change the header in `app/baltimore/page.tsx`:
   - Title: `Homewood Campus Dining Map`
   - Subtitle: `Dining spots around Johns Hopkins University Homewood`
   - Back link text: `Back to main view`

2. Update `app/components/CoffeeCard.tsx` for Baltimore theme labels:
   - Use `Featured Bite` instead of `Recommended Coffee`
   - Use `Style` instead of `Roast Level`
   - Use `Best For` instead of `Brew Method`
   - Use `Flavor Notes` instead of `Tasting Notes`
   - Keep the overall card layout but swap copy to dining-focused wording.

3. Change the Baltimore dataset in `app/data/coffeeShops.ts` to read as Homewood campus dining locations:
   - Keep only the explicitly requested locations.
   - Use dining-focused descriptions and meal-style recommended items.
   - Example entries:
     - `Starbucks` near Homewood campus, with a breakfast sandwich or grab-and-go meal.
     - `Hopkins Cafe`, with a campus lunch plate or build-your-own bowl.
     - `Levering Cafe`, with a bagel plus cream cheese or bakery-style grab-and-go.
     - `Nolan's on 33rd`, with a pasta bowl or hearty campus meal.

4. Maintain the Shanghai map behavior unchanged.

The new file should be used as a prompt for further refinement and implementation.