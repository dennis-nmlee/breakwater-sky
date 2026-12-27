# Breakwater Sky · 逆風航線

[Play in your browser](https://dennis-nmlee.github.io/breakwater-sky/?v=7)

Ferry 26 has vanished from the rescue map. The floodgate system says its passenger count is zero. Kit Lau can hear her brother on deck.

Pilot a rescue wing through Hong Kong, Macau, Japan, Morocco, the Strait of Gibraltar and Switzerland. Twelve flights and four investigations lead to a choice at a flooded market. The campaign contains 58 minutes and 42 seconds of simulation time including one of six animated epilogues. The clock accelerates through clear stretches after quick solutions in the campaign and time trials. Gentle banking disables that acceleration.

## Flying

- Let the aircraft fly. Tap the scene or the instrument below it. The instructions change throughout the campaign. A clean job earns 0.4 points in its own category and a recovered job earns 0.2.
- The first and last calls need your direct reply. For the other calls, complete the lead job and the crew will follow your standing priority. Tap Rescue or Evidence at the top, or tap the radio plan to switch. Change your mind until the deadline. A delivered order earns 0.5. If the link fails, your crew improvises.
- A verified clue earns 0.2. Using a hint or a retry halves the credit. A timeout leaves the clue unverified. The flight log keeps solved clues.
- For a public inquiry, reach 34 each in Rescue and Evidence and keep the market exit open by completing at least one of the final two jobs. Verify two clues at each of three investigation sites. Seven verified clues at the Geneva hearing can replace one missing site. A sealed petition instead needs 32 Evidence at filing. Previous versions’ saves keep their original evidence requirements. Replay from the beginning to use all the new rules.
- Each of 12 time trials remixes ten campaign tasks into a course of up to 72 seconds. Four successes in a row restore a shield. Two courses offer a midflight choice of repairs or double stakes. The rest use the course rules and your opening performance. A double-stakes miss costs two shields. Running out of shields ends the run. Each route has its own medal and personal best. The new trial scores are separate from the older 15-target courses.
- Pause to read your flight log or replay from an unlocked chapter. Replay replaces later choices after confirmation. Settings include three volume controls, reduced banking, graphics quality and reset.

English, Simplified Chinese and Hong Kong Cantonese text. English voices introduce every mission and perform 80 calls and 24 epilogue passages. Your decisions and shorter reactions appear as text. Music and sound are enabled by a tap. The game keeps progress in this browser's local storage when available.

## Development

Serve this directory from any static HTTP server. For example, run `python3 -m http.server 8000` and visit [localhost](http://localhost:8000/).

The WebGL renderer builds scenery from indexed geometry in 160-metre sectors, culls distant detail, renders low-resolution reflections, and releases departed sectors. Music, voice and location recordings load by chapter. All runtime resources are served from this directory. There is no account, telemetry, third-party CDN, paid API or build step.

[The visual inventory](ART.md) lists 165 distinct designs, including the 40 items to inspect. The list counts designs and effects, not separate downloads. Use the arrows in the flight log to read the field notes you collected.

The flight controls are in `near.js` and `far.js`, the trial schedules in `routes.js`, the 40 interactive examinations in `detective.js` and the 62 dispatch callbacks in `stakes.js`. The flying sequences are in `skyway.js`, the four interior sets in `interiors.js`, the six sets of closing scenes in `epilogues.js`, the script and evidence notes in `story.js` and `clues.js`, the game and UI in `pilot.js` and the mixer in `audio.js`. Three.js r160 and its geometry merge helper are distributed under [the MIT licence](THREE-LICENSE.txt). The story and fictional events are original. The game uses AI-assisted art, dialogue performances and music. WebGL is recommended. A lower-resolution software 3D renderer starts automatically when WebGL is unavailable or the browser reports SwiftShader. Sound uses Web Audio. Performance varies with GPU and thermal limits.

## Frame statistics

[Launch with the frame meter](https://dennis-nmlee.github.io/breakwater-sky/?v=7&stats=1). During play it displays the renderer, internal canvas size, average FPS and 95th percentile frame interval over approximately three seconds. The meter stays on your device. Reload the ordinary link to hide it.

## Release checks

Automated test passes on Linux used an instrumented clock for 120 flight jobs, 40 investigations, 80 calls and 24 ending scenes. The road test samples the ground under the convoy and traffic at 15 Hz. A separate flight corridor check samples the main camera path at 6 Hz on three route policies. These are sampled checks. They cannot certify every combination, real-device frame rates, player enjoyment or network access from mainland China.

The game uses compressed WebP images on the network. WebGL decodes these into ordinary texture memory. The lower-resolution fallback runs the same 3D scenes on the CPU.
