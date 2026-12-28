# Credit Paths

Explore how marketing attribution rules divide $180 of fictional revenue among Search, Newsletter and Direct. [Open the static lab](./index.html). Select an order, change the rule and trace each channel total back to individual visits. No accounts, tracking, external requests for data, or backend.

## Reproduce one result

Choose Birch and Equal per visit. Its $50 order has Newsletter → Search → Newsletter. In cents the shares are 1667, 1667 and 1666. Newsletter receives $33.33. First touch and last touch both give Newsletter $50 for this order. With all orders selected the channel allocation changes while the total stays $180.

## Implementation

`credit.mjs` holds three ordered sample paths, allocates integer cents and sums credit by channel. An equal split assigns leftover cents to the earliest visits. Repeated visits each earn their own share. `app.mjs` redraws channel meters and ordered trails when either selector changes. Selections live only in the tab. Models describe conventions for completed orders; they cannot estimate incremental sales or return on ad spend.

From the repository root run `node --test`. To use the lab run `python -m http.server 8000` and open http://localhost:8000/. Node runs the tests, Python serves static files, and the browser runs JavaScript. No libraries or API keys are required.

## Design references

IBM Carbon publishes Purple 10 (#f6f2ff), Purple 70 (#6929c4) and Teal 70 (#005d5d). The canvas, credit meters and per-visit amounts use these exact values. Carbon specifies IBM Plex for interfaces. This page requests locally installed Plex Sans and Mono with Segoe UI and Consolas fallbacks. [Carbon chart palettes](https://carbondesignsystem.com/data-visualization/color-palettes/) · [Carbon typography](https://carbondesignsystem.com/elements/typography/overview/).

GitLab Pajamas separates interaction and data colors and uses lighter foreground surfaces on light canvases. White total rows, dark plum text (#241734) and a blue keyboard focus ring (#0043ce) apply that hierarchy. These surface and text choices are project-specific. The exact Pajamas typeface was not verified. Each meter has a currency label and each ordered visit has its own amount. [Pajamas color](https://design.gitlab.com/product-foundations/color/).
