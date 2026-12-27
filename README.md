# Breakwater Sky · 逆風航線

[Play in your browser](https://dennis-nmlee.github.io/breakwater-sky/?v=5)

Ferry 26 has vanished from the rescue map. The floodgate system says its passenger count is zero. Kit Lau can hear her brother on deck.

Pilot a rescue wing through Hong Kong, Macau, Japan, Morocco, the Strait of Gibraltar and Switzerland. Twelve flights and four investigations lead to a choice at a flooded market. The campaign runs for 58 minutes and 42 seconds of simulation time including one of six animated epilogues.

## Flying

- Tap the moving ring before it runs out. The final gold section earns double action points. Catch recorders, avoid cables, direct responders and inspect objects in the four investigation rooms.
- Six action points fill one mark. Crew decisions add a full rescue or evidence mark. Aim for at least 28 in each. Late in the game, a sealed petition needs 32 evidence marks at the moment of filing.
- When a call arrives, tap the response you prefer. Let the clock run down to leave the crew to its own procedures.
- Pause to read your flight log or replay from an unlocked chapter. Replay replaces later choices after confirmation. Settings include three volume controls, reduced banking, graphics quality and reset.

English, Simplified Chinese and Hong Kong Cantonese text. English voices introduce every mission and perform 80 calls and 24 epilogue passages. Your decisions and shorter reactions appear as text. Music and sound are enabled by a tap. The game keeps progress in this browser's local storage when available.

## Development

Serve this directory from any static HTTP server. For example, run `python3 -m http.server 8000` and visit [localhost](http://localhost:8000/).

The WebGL renderer builds scenery from indexed geometry in 160-metre sectors, culls distant detail, renders low-resolution reflections, and releases departed sectors. Music, voice and location recordings load by chapter. All runtime resources are served from this directory. There is no account, telemetry, third-party CDN, paid API or build step.

[The visual inventory](ART.md) lists 165 distinct designs, including the 40 items to inspect. The list counts designs and effects, not separate downloads. Use the arrows in the flight log to read the field notes you collected.

The flying sequences are in `skyway.js`, the four interior sets in `interiors.js`, the six sets of closing scenes in `epilogues.js`, the script and evidence notes in `story.js` and `clues.js`, the game and UI in `pilot.js` and the mixer in `audio.js`. Three.js r160 and its geometry merge helper are distributed under [the MIT licence](THREE-LICENSE.txt). The story and fictional events are original. The game uses AI-assisted art, dialogue performances and music. WebGL is recommended. A lower-resolution software 3D renderer starts automatically when WebGL is unavailable or the browser reports SwiftShader. Sound uses Web Audio. Performance varies with GPU and thermal limits.

## Frame statistics

[Launch with the frame meter](https://dennis-nmlee.github.io/breakwater-sky/?v=5&stats=1). During play it displays the renderer, internal canvas size, average FPS and 95th percentile frame interval over approximately three seconds. The meter stays on your device. Reload the ordinary link to hide it.

## Release checks

The test build exercised the 280 action windows, 80 crew calls and six outcomes using an accelerated clock. The geometry check sampled three route policies at 15 Hz across the twelve flights. Test browsers ran on Linux. Device frame rates and mainland connectivity require separate measurements. The game uses compressed WebP images on the network. WebGL decodes these into ordinary texture memory. It uses a reduced resolution on slower hardware and draws three-dimensional geometry on the CPU if WebGL is unavailable.
