# CALDERA WATCH: 14 sorties, 28 survey gates, 5 ash fronts, 24 refits, 27 feats — fly a twin-boom survey seaplane over nine smoking Kuril calderas before the 06:40 eruption window

[![make.fun](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/Alim-14-code/best-flight-game-20261220-1200-r1/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/Alim-14-code/best-flight-game-20261220-1200-r1/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)

Dawn, 05:12. Nine volcanoes are smoking along the Kuril chain and the eruption
window opens at **06:40**. You fly the survey desk's twin-boom seaplane — glass
nose, twin floats, lidar pod — threading amber survey gates over each caldera
and getting the film home before the ash columns close the sky.

## What's in the game

- **14 sorties** with named objectives and eruption clocks: First Light over
  Atlasov, Paramushir Mail Run, Onekotan Caldera Rim, Makanrushi Smoke Column,
  Ekarma Ash Front, Shiashkotan Survey Grid, Raikoke Lava Watch, Matua Eruption
  Window, Ushishir Far Chain, Night Return to Paramushir, the full
  Atlasov→Ushishir chain, Ash Gauntlet, a no-instruments dawn patrol, and
  The 06:40 Window itself.
- **28 survey gates** chained island to island at alternating altitude bands
  (760–1,480 m), threaded in sequence; dead-centre passes score as PERFECT.
- **9 named calderas** — Atlasov, Paramushir, Onekotan, Makanrushi, Ekarma,
  Shiashkotan, Raikoke, Matua, Ushishir — as shaded 3D cones with snow caps,
  glowing lava craters, lava streaks, drifting smoke plumes and (on Paramushir)
  town lights and runway 04 with edge lights, PAPI and a sequenced approach
  light system.
- **5 ash fronts**: drifting murk cylinders that shake the airframe, cut
  visibility and erode the hull.
- **3 aircraft**: K-9 "Sova" twin-boom seaplane, An-2SK "Belka" ski-plane,
  Be-4 "Chaika" float biplane — each with its own speed, climb, turn, fuel
  and hull stats.
- **24 refits** in the hangar, bought with survey points: bladder and ferry
  tanks, de-ice boots, ash intake filters, titanium hull strakes, scimitar
  props, turbo-normalisers, lidar and multispectral pods, GPS gate predictor,
  autopilot heading hold, LED landing lights, a golden survey livery, and more.
- **27 feats** to earn: lava low passes, night and water landings, stall
  recoveries, beating the 06:40 clock, flying all three aircraft, owning all
  24 refits, the full 28-gate chain on one tank…
- **3 cameras**: chase (detailed vector seaplane — spinning props with blur
  discs, canopy glass, crew, nav lights, strobe, livery, registration RA-0640),
  cockpit (eight lit gauges: altimeter, airspeed, heading, V/S, fuel, RPM,
  hull, eruption clock; annunciators, yoke, throttle quadrant, compass strip),
  and orbit profile.
- **Full HUD in every view**: heading tape, altitude and speed tapes, pitch
  ladder, flight-path marker, mission banner, fuel/hull bars, 06:40 countdown,
  next-gate arrow, and a Kuril-chain minimap with islands, ash fronts, route
  and runway.
- Dawn → dusk → night phases with sun/moon, stars, sea glitter and a sun
  reflection path; spray, ash motes and speed particles; WebAudio engine hum,
  wind and gate chimes with mute; pause, game over and restart.

## How to play

Open `game/index.html` in a desktop browser — one self-contained file, no
network, no libraries (canvas 2D with a hand-rolled 3D projection). Pick a
sortie and aircraft in the menu, thread the amber gates in order, mind fuel,
hull and the 06:40 clock, then land slow and low on runway 04 at Paramushir
or alight on the sea. Banked survey points buy refits between sorties.

Add `?shot=1`, `?shot=2`, `?shot=3` or `?shot=4` to the URL for the four
deterministic staged scenes used for the screenshots (dawn cover, cockpit
final, dusk ash front, night return).

## Controls

| Key | Action |
|---|---|
| ↑ ↓ / W S | Pitch — climb / descend |
| ← → / A D | Bank and turn |
| Shift / Ctrl or + − | Throttle up / down |
| Hold mouse | Steer toward cursor |
| C | Camera: chase / cockpit / orbit |
| P or Esc | Pause / back to menu |
| M | Mute |
| ↑ ↓ + Enter, Tab | Menu: choose sortie, switch aircraft |

## Entry layout

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to `/output` (or `MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the
vendored make.fun library in `vendor/makefun-game.ts`. Four 1280×800
screenshots live in `screenshots/`.
