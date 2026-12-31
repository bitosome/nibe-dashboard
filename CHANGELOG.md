# Changelog

## 0.6.0 — 2026-12-31

- Every reading and page is now the same tile, in the same grid as on the room cards: icon in a disc on the left, name and value beside it, three to a row. Hot water, Outside and Electrical input share one row; Rooms, History and Details share the next. The tiles open what they opened before.
- What the pump is doing stands beside the title. The header icon lights up while the compressor works, in the colour of the tile it works for: Inside glows while the house is heated, Hot water while the cylinder is. If the pump reports a compressor frequency of zero, nothing lights up.
- The status line under the header is gone: the state moved to the title, the outdoor temperature to its own tile.
- Rooms: one row per room, with its icon, temperature and heat request on the left and the target on the right. A room that asks for heat lights up, and an unavailable thermostat shows a warning icon.
- On a phone the electrical input is called Power, so its name takes one line. A screen reader still hears Electrical input.
- Settings rows have icons, and the heater allowance shows its unit beside the value. In Hot water, "View history" is a row under the cylinder readings. The closed sections in Details have icons, and the watched automations a heading.
- Details and History have one title instead of two. "Read only" and the hours shown are in the note under the content, and the notes of every page now stand below what they explain.
- States are words: "On" instead of "on", in Home Assistant's own translation. Hold times follow your date format.
- Rows in Details and Hot water that open a sensor's history have an arrow.
- The result of a change appears at the end of the page and stays in view while you scroll, instead of in a bar under the dialog.
- A tile with an unavailable reading no longer glows. While Home Assistant is disconnected nothing is lit or glows, and a warning says that readings may be out of date.
- Kilowatts have two decimals in Details and Hot water too, so the whole-circuit input is the same there as on its tile.
- A missing target says "Unavailable" instead of a dash, and a reading that is not mapped says "Not configured" without looking like a fault.
- Uses `@bitosome/ha-card-ui` 2.0.0.

## 0.5.0 — 2026-12-30

- Space Hub look: opaque tiles with 16px corners and 8px gaps, and the same number and heading weights as the other cards.
- "Heating" and missing values use the readable text tones.
- Uses `@bitosome/ha-card-ui` 1.14.0.

## 0.4.0 — 2026-11-03

- Update `@bitosome/ha-card-ui` to 1.4.0. Alarm, controller and connection warnings use the shared notice with a severity icon, bold reason and the family warning/error colours.
- Keep History loading, not-configured and failed states distinct; only a failed load offers Try again, and the not-configured state loads history once a mapped entity appears. Details uses the shared Read only chip and MDI disclosure chevrons.
- Show missing room temperatures and targets as Unavailable instead of `--`, format readings and targets with the Home Assistant number format, give cooling its own status colour and mark the comfort or room stepper being written as busy.
- Use the shared family surface, muted and status tokens; cap comfort padding at 24px and remove unused styles. Commands, entity bindings, alarms and confirmation behaviour are unchanged.

## 0.3.2

- Keep one canonical Settings cog and correct modal-launcher semantics; restore focus to the exact clicked opener after closing Settings, History or details.
- Use shared MDI plus/minus controls and show a clear empty state when comfort controls are not configured.
- Preserve all controller ownership, readback and native-history behavior; cover navigation and mobile touch focus with regressions.

## 0.3.1

- Let Details size to its content while retaining a bounded scrollable body. Keep dedicated height for charts and curve editing.

## 0.3.0

- Bundle the pinned `@bitosome/ha-card-ui` library instead of maintaining copied UI implementations.
- Open Settings, Details and History in a shared native modal with consistent Back/X, safe-area sizing, route focus and scroll restoration.
- Keep live comfort readings and room controls on the dashboard. Hot-water history is a child page; native sensor details close the custom top layer before opening Home Assistant.
- Preserve controller ownership, command confirmation, alarms and native history behavior.

## 0.2.3

- Share the versioned Space Hub header, metric, surface and navigation primitives with the card family; keep theme overrides and under-tile glow layering.
- Align history/details icons and Overview naming, use 56px section navigation and 44px comfort/room controls, and retain readable mobile configuration fields.
- Format maintained presentation sources and enforce formatting in checks. Keep command authorization, physical-state semantics, history and unavailable handling unchanged.

## 0.2.2

- Match the compact ventilation-card reading tiles: aligned labels, values and small units, consistent heights and tighter spacing. Preserve unavailable readings and detail navigation.

## 0.2.1

- Remove the home-screen Autopilot toggle. Controller-off/unavailable diagnostics remain visible; the card does not change the controller enable state.

## 0.2.0

- Native NIBE Autopilot status binding, comfort controls and configured room discovery.
- Explicit monitor/blocked/unavailable notices and no fallback to stale legacy helpers.
- Two-part backend binding/role verification before native number or switch writes.
- Native-controller visual editor and synthetic preview scenarios; legacy mode retained.

## 0.1.0

- Compact Space Hub-family home view with comfort target, DHW, circuit input and autopilot.
- Room-specific temperature controls, hot-water readings, native history and expandable diagnostics.
- Explicit helper-only controls; raw NIBE registers stay read-only.
- Alarm 181 and controller-health warnings without hygiene-success inference.
- Entity-confirmed commands, offline/invalid-data protection and read-only mode.
- Visual editor, generic mock preview, HACS bundle and build/release checks.
