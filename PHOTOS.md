# RAEA photo set

## What is in here

`public/photos/` — 12 AVIF files, sized to the slot each one fills on the site.
`photos-fullres/` — the same 12 frames at 1800px, cropped 4:3, quality 85 JPEG.
Swap these in if you ever want larger renditions (rename to `.jpg` in
`src/data/gallery.json` and the page components).

## Where each photo came from

Sorted out of `IHS RAEA 2025-2026` by EXIF capture date.

| Date | Event | Photos used |
|---|---|---|
| 6 Apr 2025 | Rocket launch day | `rocket-field` |
| 16 Sep 2025 | Club fair, Irvine High School | `clubfair` |
| 28 Sep 2025 | Model rocket launch prep | (not used — similar to 6 Apr) |
| 11 Nov 2025 | NASA JPL tour, Pasadena | `hero-jpl`, `jpl-letters`, `jpl-cleanroom`, `jpl-control` |
| 9 Dec 2025 | Outreach session | (not used — Jan frames were stronger) |
| 22 Jan 2026 | America On Track balloon rockets | `outreach-awards`, `outreach-build` |
| 26 Feb 2026 | Rocketry + design software workshops | `workshop-rockets`, `workshop-room` |
| 18 Mar 2026 | Balsa wood glider competition | `glider-launch`, `glider-awards` |

## Two things to confirm

1. **Which outreach session is Culverdale and which is Wilson?** There are two
   distinct venues in the archive (9 Dec 2025 and 22 Jan 2026). Captions
   currently say "America On Track" without naming the site.
2. **The 26 Feb workshop.** Two visitors wear AIAA and Aero Design shirts with
   lanyards. If that was the UCI AIAA Student Branch, the captions can say so.

## Still open

Three plates are marked `[INSERT photo]` because the archive has no frames:
the VAST Space tour, TARC 2027 airframe components, and a chapter meeting.
Drop files into `public/photos/`, set `src` in `src/data/gallery.json`.
