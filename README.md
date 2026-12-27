# Breakwater Sky · 逆風航線

[Play the game in your browser](https://dennis-nmlee.github.io/breakwater-sky/?v=8)

Ferry 26 has vanished from the rescue map. The floodgate system says its passenger count is zero. Kit Lau can hear her brother on deck. The automated patrols have been sent to stop anyone who gets close.

Fly cover for a rescue team across Hong Kong, Macau, Japan, Morocco, the Strait of Gibraltar and Switzerland. Twelve flights and four indoor operations lead to a choice at a flooded market. The story clock spans 58 minutes and 42 seconds including one of six animated epilogues. Quick interceptions speed up the trip. Gentle banking disables time compression, heavy camera shake and the strongest effects.

## How to play

- Tap a hostile machine to fire. Watch its closing bar. Shooting a glowing core punches through armour. Down a jammer to break its purple shield, then go after the fuel tanks. Look for an open missile bay or reflected sunlight. Fire on the lit engines of a command ship to expose its reactor. The aircraft flies itself.
- Look for changes in the weapon as you fly. Flak can strike between targets, and a rail shot can cut through a row. An electrical trap stays where you fired. Shoot a missile back at the final command ship to damage its reactor. Each indirect kill with the special weapons adds 500 points.
- Stop at least half of a wave for partial credit. Defeat any flagship in the wave. For full credit, prevent every hit, clear the wave without missing and exploit opportunities for chain reactions. Gold outlines mark optional intercepts. A missed bonus costs no rescue credit. The flight score rewards accurate fire, chain reactions and special shots.
- In evidence rooms, a short-range electromagnetic pulse stops the erasers. Surviving records automatically enter the flight log. No item puzzles or instrument panels are required.
- Choose Rescue or Evidence at the top. Your priority determines the flight reward and what the crew does after you repel the first attack. The first call requires a direct reply if you protect the convoy. The last call lets you decide where to send the evidence. If you leave a call unanswered the crew improvises.
- A successful flight wave earns 0.2 or 0.4 points. A recovered record earns 0.1 or 0.2 Evidence. Delivered orders earn 0.5. A public inquiry takes 34 in each column, a successful final defence, and two records at each of three sites. Seven in Geneva can replace one missing site. A sealed petition needs 32 Evidence at filing. Older saves retain earlier progress and the relevant ending rules.
- Each of 12 time trials remixes ten waves into a course of up to 72 seconds. Four consecutive wins restore a shield. Two routes offer repairs or double stakes. The other routes follow the course rules and your opening performance. Losing a double-stakes wave costs two shields. Each route has a medal and a personal best. The shooting trials start a separate scoreboard.
- Pause for your flight log, replay, quality settings, sound controls or reset. Confirming a replay replaces later choices. The campaign autosaves in this browser when local storage is available.

English, Simplified Chinese and Hong Kong Cantonese text. English dialogue recordings introduce each mission and cover 80 calls and 24 epilogue passages. Other dialogue appears as subtitles. Tap to start audio.

## Development

Serve this directory over HTTP. For a local copy run `python3 -m http.server 8000` and open [localhost](http://localhost:8000/).

The WebGL renderer builds scenery in 160-metre sectors and releases departed sectors. The software fallback uses the same 3D scenes at a lower resolution. WebP images are decoded into texture memory. Music, voice and environmental audio load by chapter. All game resources are served locally. There is no account, telemetry, third-party CDN, paid API or build step.

The [art inventory](ART.md) lists scenery, characters, machinery and effects. The 3D flights are in `skyway.js`, interiors in `interiors.js`, epilogues in `epilogues.js`. The flight director and targeting are in `strike.js`, machinery in `machines.js`, detonation effects in `pyro.js` and wave times in `routes.js`. Dialogue and records are in `story.js`, `clues.js` and `stakes.js`. The interface and campaign are in `pilot.js`, the audio mixer in `audio.js`. Files from older missions that are no longer linked by the game remain available to older cached pages.

Three.js r160 and the geometry merge helper are distributed under the [MIT licence](THREE-LICENSE.txt). The story and fictional events are original. The game uses AI-assisted artwork, performances and music.

## Frame statistics

[Launch with a frame meter](https://dennis-nmlee.github.io/breakwater-sky/?v=8&stats=1). The meter shows the renderer, internal canvas size, FPS and 95th percentile frame interval over roughly three seconds. The measurements stay on the device. Reload the ordinary link to hide them.
