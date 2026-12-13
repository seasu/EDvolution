# Film-first website — v0.3

Decision: 2026-12-13. Use code-authored animation rather than generated video services. The public website starts with the playable film, followed by vision, framework, business plan, pilot, and collaboration links.

## Implementation
- `index.html`: responsive static site, no build or runtime dependencies.
- `film.js`: Canvas 1280×720, 90-second timeline, seven audience variants, playback/scrubbing/fullscreen controls, browser MediaRecorder WebM export at 30 fps where supported.
- Current variants share the same six-scene backbone and change selected headlines and closing invitation. They are not yet seven fully differentiated films. No narration or soundtrack yet.

## Publishing
GitHub repository Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save. Expected URL https://seasu.github.io/EDvolution/ . Pages configuration requires repository administrator action unless an authorized settings tool becomes available.

## Export
Use desktop Chrome or Edge, keep the tab visible, select an audience and click 匯出影片. Recording runs for the timeline duration. WebM can subsequently be transcoded to MP4 using `ffmpeg -i input.webm -c:v libx264 -pix_fmt yuv420p -movflags +faststart output.mp4`. This workflow has not yet been runtime-tested. Add approved narration and licensed/original music before release. Publish actual MP4 and retain the Canvas renderer as source. Future work: deterministic headless rendering, visual QA, captions, accessible transcript, fully audience-specific scripts and automated deployment checks.

## Acceptance status
Source committed; runtime, mobile export and deployment not yet verified. Do not claim a published or rendered video until checked. No external dependencies or analytics added.