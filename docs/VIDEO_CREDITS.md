# Video credits

## Hosting

All MP4 files and website stills/posters are hosted on Cloudinary.

- Videos: `ephtech/videos/…`
- Images and posters: `ephtech/media/…` for gallery images and
  `ephtech/videos/…` for video posters, using the image upload endpoint.
- The site references the Cloudinary URLs. Local copies remain in
  `public/media/` and `public/videos/` as source fallbacks, but they are not
  referenced by the site.
- Local `public/videos/**/*.mp4` files are ignored by Git and are not part of
  the repository.

## Company hero — temporary four-scene montage

- Cloudinary: `ephtech/videos/company-hero`
- Poster: `public/videos/company-hero-poster.jpg`
- Edit: **15.6 seconds**, 1920 × 1080, 30 fps, muted; four 4.5-second scenes
  joined by 0.8-second crossfades, with a short fade in/out and a shared grade.
- Scenes 1–3 use the clips' own camera movement. Scene 4 is a high-resolution
  still with a slow **tilt**, not a synthetic zoom.
- The hero is temporary stock and is labelled **“Illustrative brand imagery”**.
  It is not presented as Ephtech project footage.

| Scene | Source | Use |
|---|---|---|
| 1 | **Kindel Media**, Pexels video [8487867](https://www.pexels.com/video/close-up-of-women-talking-at-a-construction-site-8487867/) | Two Black women engineers on site; live camera clip |
| 2 | **Curtis Adams**, Pexels video [16641601](https://www.pexels.com/video/a-fully-furnished-and-luminous-living-room-16641601/) | Furnished open-plan apartment with a white ceiling and recessed lights; live camera clip |
| 3 | **Werner Pfennig**, Pexels video [6951297](https://www.pexels.com/video/a-tilt-down-shot-of-and-empty-conference-room-6951297/) | Conference room with a suspended white grid ceiling; live tilt-down clip |
| 4 | **Emmanuel Abiodun**, Pexels photo [31032367](https://www.pexels.com/photo/modern-white-villa-with-lush-green-surroundings-31032367/) | Modern white villa; high-resolution still with a slow tilt |

License: Pexels License. Free for commercial use; attribution is not required,
but the sources are recorded here for provenance. The photo in scene 4 is
tagged by Pexels under Abuja/Nigeria subjects; use it only as illustrative
Nigerian residential imagery, not as a named Ephtech project.

The montage should be replaced with an Ephtech brand film featuring real
projects when the client supplies suitable horizontal footage.

## Design & Building Projects gallery (client-supplied)

- Source folder: `~/Desktop/ephtech-media/_sorted/02-build-civil/`.
- Cloudinary: `ephtech/videos/design-build/01` through `06`.
- Posters: `public/media/design-build/video-01.jpg` through `video-06.jpg`.
- Six client site clips, transcoded for web at up to 720px wide, muted in the
  gallery and played only on request.
- Confirm project permissions before public launch.

## Selected work gallery (client-supplied)

- Interior clips: `ephtech/videos/finish-interiors/04` and `06`, with
  posters `public/media/finish-interiors/video-04.jpg` and `video-06.jpg`.
- Exterior clip: `ephtech/videos/selected-work/exterior`, with poster
  `public/media/selected-work/video-01.jpg`.
- Source for the exterior clip:
  `~/Desktop/ephtech-media/_sorted/05-real-estate-landscaping/`.
- Both are client work and play only on request.

## Interior Finishing gallery (client-supplied)

- Source folder: `~/Desktop/ephtech-media/_sorted/03-finish-interiors/`.
- Cloudinary: `ephtech/videos/finish-interiors/01` through `09`. `video-10`
  reuses `ephtech/videos/olavic/install-04`.
- Posters: `public/media/finish-interiors/video-01.jpg` through
  `video-10.jpg`.
- Six client clips, each trimmed to the first 20 seconds for the gallery,
  transcoded for web and played only on request. `06.mp4` is the root
  `kitchen.mp4`.
- `07` was added from `~/Desktop/possibly-missed/WhatsApp Video 2026-11-26 at
  16.01.33 (1).mp4` (17.2s, completed staircase and ceiling). `video-08.jpg` is
  a still from the 1.5-second corridor clip in the same folder and is used as
  an image rather than a video. `09` was added from
  `~/Downloads/WhatsApp Video 2026-11-27 at 17.17.45 (1).mp4`, and `10` is the
  clip already hosted as `olavic/install-04`.
- Confirm project permissions before public launch.

## Cathedral installation (owner-supplied)

- Source: Supplied locally (`Desktop/cathedral-video.mp4`).
- Cloudinary: `https://res.cloudinary.com/drikcqdzp/video/upload/ephtech/videos/cathedral.mp4`
- Duration: 24.7 seconds, 480 × 848 portrait, muted in the rail.
- Usage: homepage "Built on site" feature (section 03).
- Confirm ownership and permission before naming the client or building.

## Olavic — product owner walkthrough (client-supplied)

- Source: `~/Downloads/WhatsApp Video 2026-11-27 at 17.17.46.mp4` (WhatsApp export).
- Cloudinary: `ephtech/videos/ephtech-board-owner`
- Poster: `public/videos/ephtech-board-owner-poster.jpg` (frame from the clip).
- Duration: **5:01**, 576 × 1024 portrait with audio.
- Unlike the gallery clips, this one is **not muted**: it carries the product
  owner's spoken explanation and is presented with native video controls in the
  homepage "Products & materials" section and the `/board` walkthrough section.
- Content summary: the owner presents the board as a weatherproof,
  fire-retardant, factory-finished alternative to POP, plasterboard and gypsum,
  installed on a metal frame rather than timber. Treat the fire-retardant claim
  as the owner's description until test certification is supplied.

## Olavic installation media (client-supplied)

- Source folder: `~/Desktop/olavic-board-installation/`.
- Cloudinary: `ephtech/videos/olavic/install-01` through `install-05`.
- Posters and stills: `public/videos/olavic-install-01-poster.jpg` through
  `olavic-install-05-poster.jpg`, plus the cropped site still
  `olavic-install-06.jpg`.
- Source mapping:
  - `install-01` — `WhatsApp Video 2026-11-27 at 17.17.45.mp4` (9.7s).
  - `install-02` — `WhatsApp Video 206-11-27 at 17.17.45.mp4` (18.7s).
  - `install-03` — `olavic1.mp4` (20.7s).
  - `install-04` — `WhatsApp Video 2026-11-7 at 17.17.45.mp4` (25.6s).
  - `install-05` — `o.mp4` (7.5s).
  - `olavic-install-06.jpg` — cropped from
    `WhatsApp Image 2026-11-27 at 17.17.46.jpeg`; the phone status bar and
    "Reset" overlay were removed.
- All five clips are portrait client site media with audio. They show the metal
  frame, board fixing, wall board and suspended ceiling build. They are used in
  the Olavic installation carousel on the homepage, which scrolls horizontally
  at every breakpoint and has arrow controls on desktop.
- Confirm project permissions before public launch.

## Assumpta Catholic Cathedral case study (client-supplied)

- Client: Assumpta Catholic Cathedral, Owerri, Imo State.
- Source walkthrough: `~/Desktop/casestudy-material.mp4` (2:09, 576 × 1024
  portrait, with audio). Uploaded to Cloudinary as
  `ephtech/videos/case-studies/assumpta-cathedral/kitchen-walkthrough`.
- Poster: `public/media/case-studies/assumpta-cathedral/kitchen-walkthrough-poster.jpg`.
- During media:
  - Ceiling installation clip `~/Desktop/cathedral1.mp4` (byte-identical to the
    hosted `ephtech/videos/olavic/install-02`), used in the case study carousel.
  - Kitchen during photo copied from `~/Desktop/cathedral2.jpeg` to
    `public/media/case-studies/assumpta-cathedral/kitchen-during.jpg`.
- Usage: the `/board` case study section and the `/services/interior-finishing`
  teaser.
- The walkthrough records the owner saying Olavic board was used for the kitchen
  walls and ceiling, and for the cabinets, with the sink area finished as part of
  the scheme.
- Permission granted to use the client name, location and footage.
