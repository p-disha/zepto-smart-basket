# Prototype Link: 
https://zepto-smart-basket.vercel.app/ 

# Zepto Smart Basket — Capstone Prototype

A working frontend prototype exploring a product hypothesis for Zepto's grocery
ordering experience: can customers discover genuinely relevant complementary
products and remember replenishment needs, in seconds, without adding friction
for the shopper who just wants to add one item and check out?

This is a **prototype for a product management capstone**, not a production
app. All products, purchase-history signals, recommendations, and orders are
mocked. No real Zepto data, backend, or payment integration is used anywhere.

## Running it

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

Other scripts:

```bash
npm run build    # production build (also type-checks)
npm run test     # runs the cart-logic unit tests (vitest)
npm run preview  # preview the production build locally
```

Requires Node.js 18+ (tested on Node 20.11 / npm 10).

## What's implemented

### Feature A — "Often bought with your usuals"
- Horizontally scrollable recommendation shelf on the home screen with 5 mock
  products, each with a short relevance reason (e.g. "Pairs well with items
  you shop for").
- Adding an item updates the shared cart immediately; the button becomes a
  quantity stepper (no duplicate line items — re-adding just increments).
- No modal, no blocking step — the shelf is fully optional and sits inline
  with normal browsing.

### Feature B — "Running low?" replenishment reminders
- A dismissible card with 1–2 mock replenishment suggestions and explicit
  **Add** / **Dismiss** actions.
- "Manage reminders" exposes a toggle to turn reminders off entirely; when
  off, the card collapses to a one-line "turned off" state with a one-click
  way to re-enable.
- Copy makes clear these are illustrative demo reminders, not real
  consumption tracking.

### Shared shopping journey
- **Home**: header with store name, functional search, a static delivery
  placeholder, category shortcuts (filter the grid), replenishment card,
  product grid, and the recommendation shelf.
- **Cart**: a bottom-sheet drawer (reachable from the header cart icon or the
  bottom nav) showing line items, quantity steppers, per-item remove, and a
  live subtotal.
- **Checkout**: order review (line items, subtotal, free delivery, total) and
  an explicit "this is a simulation" disclaimer before placing the order.
- **Order confirmation**: mock order ID and total, with "Continue shopping"
  and "Reset demo state" actions.
- **Insights tab**: the `Experiment goals` panel (primary metric, guardrail
  metrics, and the scaling rule) plus a manual "Reset demo data" control.

### State management
- A single `CartProvider` (`src/state/CartContext.tsx`) is the only source of
  truth for cart contents, quantities, reminder preferences, and the last
  placed order — consumed from every surface (product grid, recommendation
  shelf, replenishment card, cart drawer, checkout) so totals and badges never
  drift out of sync.
- Cart contents and reminder preferences persist to `localStorage`, so a page
  refresh doesn't reset the demo. "Reset demo data" (in the Insights tab and
  on the order-confirmation screen) clears everything back to the initial
  state.

## Interactions verified

All of the following were exercised in a real headless-browser run against
the dev server (see Testing below), not just reasoned about:

- Add a product from the recommendation shelf → cart badge and subtotal
  update immediately, button becomes a quantity stepper.
- Add the same product again → quantity increments, no duplicate line.
- Add / dismiss a replenishment reminder.
- Toggle reminders off → card collapses; toggle back on → reminders return.
- Open the cart drawer, increase/decrease quantity, remove an item → empty
  cart state appears correctly with a "Continue shopping" action.
- Add a single item and complete checkout end-to-end with no forced
  bundling — the one-item path has zero extra steps.
- Place a simulated order → confirmation screen → "Continue shopping" clears
  the badge and returns to a fresh cart.
- Visit the Insights tab, reset demo data (with a confirm step), and confirm
  reminders/cart return to their defaults.
- Category shortcuts and search filter the product grid.

## Tests actually run

- `npm run build` — TypeScript project build + Vite production build.
  **Passed**, no type errors.
- `npm run test` (Vitest) — 10 unit tests covering the pure cart-math helpers
  in `src/utils/cartMath.ts` (add/increment without duplicating lines, qty
  dropping to 0 removes the line, subtotal/line-total math, missing-product
  safety). **All 10 passed.**
- A scripted headless-browser pass (Playwright via the repo's browser
  automation tooling) drove the full journey above against `npm run dev`:
  zero console errors, zero failed network requests, all assertions passed.
- Verified layout at a mobile viewport (390×844) and a desktop-centered
  layout (app shell caps at ~440px wide and centers with a soft background on
  wider screens) — no horizontal scrolling, no broken images (all product
  "images" are reliable local emoji-in-rounded-square placeholders, so there
  is nothing to fail to load).

## Known limitations

- The delivery-location row is a static label by design (not a working
  address switcher) — it's presented as plain text, not as a clickable
  control, so it doesn't imply functionality that isn't there.
- Recommendations and reminders are a fixed mock list, not a real
  recommendation engine — this is explicitly a hypothesis-stage prototype.
- No persistence beyond `localStorage` on the current device/browser — there
  is no account system or server.
- No automated end-to-end test suite is checked into the repo (the browser
  journey above was run interactively during this build, not wired into
  `npm run test`); only the cart-math unit tests are part of the committed
  test suite.

## Deploying a shareable link

The app is a static Vite build, so any static host works. The quickest path
is Vercel:

```bash
npm install -g vercel   # if not already installed
vercel                  # from the project root; accept the defaults
```

Vercel will detect the Vite framework preset automatically (build command
`npm run build`, output directory `dist`). Alternatively, run `npm run build`
and drag the resulting `dist/` folder into
[Netlify Drop](https://app.netlify.com/drop) for a one-off shareable URL
without a CLI.

## Project structure

```
src/
  types.ts                  Shared TypeScript types
  data/catalog.ts            Mock product catalogue, recommendations, reminders
  state/CartContext.tsx       Single source of truth for cart + reminder state
  utils/cartMath.ts           Pure cart calculations (unit tested)
  components/                 Header, BottomNav, CategoryShortcuts, ProductCard,
                               RecommendationShelf, ReplenishmentCard, CartDrawer,
                               CartItem, CheckoutView, OrderConfirmation,
                               ExperimentGoals, ProductImage
  pages/HomePage.tsx           Composes the home screen
  App.tsx                      Navigation shell (Home / Insights tabs, cart drawer)
```
