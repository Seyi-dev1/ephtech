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

## Olavic installation walkthrough — Engr. Ephraim Ibe (client-supplied)

- Source: `~/Desktop/olavic/WhatsApp Video 2026-12-03 at 04.23.08.mp4`
  (3:05, 576 × 1024 portrait, with audio).
- Cloudinary: `ephtech/videos/olavic/installation-walkthrough`; published range
  **0:05–0:40**.
- Poster: `ephtech/assets/images/olavic/installation-walkthrough-poster`
  (frame at 0:25).
- Usage: the `/board` "The system, explained" walkthrough tabs, alongside the
  5:01 product-owner walkthrough. Caption: "Installation · 00:35".
- The CEO walks through an installation in progress, showing the board fixing,
  jointing and ceiling detail. The camera stays on the ceiling for most of the
  clip, so it is a narration walkthrough rather than a talking-head.
- Confirm project permission before launch.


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
- Usage: the `/board` case study section, the `/services/interior-finishing`
  teaser, and the full case study at `/projects/assumpta-cathedral-kitchen`.
- The walkthrough records the owner saying Olavic board was used for the kitchen
  walls and ceiling, and for the cabinets, with the sink area finished as part of
  the scheme.
- Permission granted to use the client name, location and footage.

## Teaching on site (client-supplied)

- Source: `~/Desktop/students/` — three WhatsApp clips from a site visit with
  Engr. Ephraim and students.
- Clip 1 — `WhatsApp Video 2026-12-01 at 23.59.22.mp4` (0:39, 576 × 1024
  portrait, with audio). Uploaded to Cloudinary as
  `ephtech/videos/students/setting-out`.
- Clip 2 — `WhatsApp Video 2026-12-01 at 23.59.31.mp4` (0:48, 576 × 1024
  portrait, with audio). Uploaded as `ephtech/videos/students/reading-drawings`.
- Clip 3 — `WhatsApp Video 2026-12-01 at 23.59.38.mp4` (0:35, 576 × 1024
  portrait, with audio). Uploaded as `ephtech/videos/students/structure-walk`.
- Poster frames extracted from each clip and uploaded as
  `ephtech/videos/students/<clip>-poster`.
- Usage: the “Teaching on site” carousel on `/about`.
- Clips 1 and 2 record the same plan-reading moment from different angles;
  clip 3 records the structure walk. They are not a series.
- Permission to publish the students’ faces must be confirmed with the
  institution and, where applicable, parents or guardians before launch.

## Finishings additions (December 2026, client-supplied)

- Source folder: `~/Desktop/finishings/`.
- `WhatsApp Video 2026-12-01 at 21.45.56.mp4` (0:17, 352 × 624 portrait,
  with audio). Uploaded to Cloudinary as
  `ephtech/videos/finishings/ornate-ceiling-detail`; poster frame uploaded as
  `ephtech/assets/images/finishings/ornate-ceiling-detail`.
- `WhatsApp Video 2026-12-02 at 00.05.44.mp4` (0:55, 576 × 1024 portrait,
  with audio). Uploaded to Cloudinary as
  `ephtech/videos/finishings/furnished-home-tour`; poster frame uploaded as
  `ephtech/assets/images/finishings/furnished-home-tour`.
- Usage: the homepage “Selected work” carousel. Both clips play only on
  request.
- The ceiling clip is low-resolution (352 × 624); keep it in the carousel card
  rather than using it as a full-width feature.
- Confirm project permissions before public launch.

## Building rescue — Obike Ngor Okpuala (client-supplied)

- Source folder: `~/Desktop/rescue-mission/`.
- Cloudinary video IDs under `ephtech/videos/rescue-mission/`:
  - `slab-pour` — `WhatsApp Video 2026-12-01 at 23.37.36.mp4` (0:18,
    1024 × 576 landscape). Concrete placed and levelled on the new slab.
  - `structural-inspection` — `WhatsApp Video 2026-12-01 at 23.43.45.mp4`
    (1:19, 576 × 1024 portrait). Underside of the existing slab, showing
    props, exposed reinforcement and defective concrete.
  - `ground-compaction` — `WhatsApp Video 2026-12-01 at 23.37.46.mp4`
    (0:27, 576 × 1024 portrait). Plate compactor on the laterite formation.
  - `site-prep` — `WhatsApp Video 2026-12-01 at 23.37.41.mp4` (0:23,
    576 × 1024 portrait). Damp-proof membrane and reinforcement laid over the
    formation.
- Poster frames uploaded as
  `ephtech/assets/images/rescue-mission/<clip>`.
- Usage: the “Recent activity” section on
  `/services/design-and-building-projects`. The section is deliberately framed
  as field notes from an ongoing project, not a completed case study. Clips
  play only on request.
- Confirm project permissions before public launch.

## Crown Prince Estate, Orji — Obikaonu family (client-supplied)

- Source folder: `~/Desktop/obikaonu/`.
- Cloudinary video IDs under `ephtech/videos/obikaonu-estate/`:
  - `site-setting-out` — `WhatsApp Video 2026-12-01 at 23.45.22.mp4` (0:14,
    1024 × 576 landscape). The cleared plot and setting-out lines.
  - `groundworks` — `WhatsApp Video 2026-12-01 at 23.46.22.mp4` (0:31,
    1024 × 576 landscape). The site team setting out and beginning the
    groundworks.
- Poster frames uploaded as
  `ephtech/assets/images/obikaonu-estate/<clip>`.
- Usage: the “Recent activity” section on
  `/services/design-and-building-projects`, as field notes for a new family
  home in progress. Clips play only on request.
- Confirm project permissions before public launch.

## NIOB Imo State Chapter technical workshop (December 2026, client-supplied)

- Source folder: `~/Desktop/workshop/` (WhatsApp exports, 6–9 December 2026).
- Event: Nigerian Institute of Building, Imo State Chapter two-day technical
  workshop in Owerri. Ephtech introduced and demonstrated the Olavic board
  system; Engr. Ephraim Ibe, CEO, spoke about its uses, and an award was
  presented at the close.
- Uploaded to Cloudinary and trimmed by URL range:
  - `ephtech/videos/workshop/olavic-demonstration` —
    `WhatsApp Video 2026-12-08 at 22.08.40.mp4` (1:20, 576 × 1024).
    Published range 0:00–1:05: workshop banner, Olavic display and live
    ceiling installation by the Ephtech crew.
  - `ephtech/videos/workshop/ceo-olavic-talk` —
    `WhatsApp Video 2026-12-09 at 08.20.31.mp4` (0:38, 368 × 640).
    Published range 0:03–0:34: Engr. Ephraim Ibe speaking with the mic.
  - `ephtech/videos/workshop/award-presentation` —
    `WhatsApp Video 2026-12-08 at 22.08.18.mp4` (1:30, 576 × 1024).
    Published range 0:20–1:00: the award handover. Caption stays generic until
    the chapter confirms the exact citation and presenter.
- Posters:
  - `ephtech/assets/images/workshop/olavic-demonstration-poster`
  - `ephtech/assets/images/workshop/ceo-olavic-talk-poster`
  - `ephtech/assets/images/workshop/award-presentation-poster`
- Usage:
  - `/about` — “Industry workshop” carousel under “Teaching on site”:
    the CEO talk and the award presentation.
  - `/board` — “From the workshop” block under “Finished installations”:
    the practical demonstration.
- Held back:
  - `WhatsApp Video 2026-12-06 at 11.03.16.mp4` and
    `WhatsApp Video 2026-12-09 at 08.20.31 (1).mp4` are byte-identical (3:28,
    mostly room and audience).
  - `WhatsApp Video 2026-12-08 at 22.08.05.mp4` (audience/arrival) and
    `WhatsApp Video 2026-12-08 at 22.13.57.mp4` /
    `WhatsApp Video 2026-12-09 at 08.20.31 (2).mp4` (longer speech angles)
    are alternates, not published.
- `WhatsApp Video 2026-12-07 at 14.31.17.mp4` is **not workshop footage**; it is
  a separate interior walkthrough and should be routed to the interior
  finishing field notes if used.
- Faces are identifiable and the event belongs to the Imo State Chapter.
  Confirm permission with the chapter and attendees before launch.

