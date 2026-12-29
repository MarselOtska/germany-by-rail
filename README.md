# ZUGREISE. Germany by Rail

[Ride the live demo](https://marselotska.github.io/germany-by-rail/) · [Download the standalone HTML](https://raw.githubusercontent.com/MarselOtska/germany-by-rail/main/Germany-by-Rail.html)

A scroll-driven railway journey from Berlin through Cologne, Frankfurt and the Black Forest to the Bavarian Alps. The opening tracks from the headlight to the windows before pulling back over the viaduct. Scroll, press Escape or use Skip intro to jump straight to the journey. Replay the opening from Route. Reduced motion skips the camera sequence and freezes ambient effects.

Open your ticket, jump to a destination with Route, or scroll through the tunnels. Sound is optional. At the terminus, save a PNG postcard.

This independent concept is unaffiliated with Deutsche Bahn. The timetable, route and scenery are illustrative. Inspired by [Vande Bharat at Mumbai CSMT](https://swagatux.github.io/vande-bharat-csmt/).

## Local development

Open `index.html` directly or run `npm start` with Python 3 installed. No build is needed for the committed site.

- Run `npm ci` and `npm run build` after changing source. This bundles Three.js and the journey code, then generates the portable `Germany-by-Rail.html`.
- Run `npm test` with Chrome installed to exercise all seven scenes, audio, ticket, navigation and postcard download at desktop and mobile viewport sizes.
- Regenerate the cab geometry with `blender -b --factory-startup --python src/train.py` and rebuild. The generated mesh is included.

## Rendering

GSAP ScrollTrigger drives a Three.js railway, a procedural GLSL tunnel and illustrated Canvas 2D landscapes. Web Audio generates filtered rail noise. The route respects reduced motion. Browsers without WebGL2 load the earlier illustrated edition in `classic.html`.
