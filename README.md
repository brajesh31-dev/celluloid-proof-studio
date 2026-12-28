# Celluloid Proof Studio
**An original graphic contact-sheet archive and a functional silent sequence composer.**

![Original blue-and-ochre contact sheet](site/assets/cover.svg)

A fictional experimental print-and-motion workshop. Six independent still drawings, four editorial frame-study pages and a working local sequence desk invite visitors to arrange geometric frames in time. No captured footage, video player, audio, animation playback, soundtrack, actual media production or external service. The composer is a discrete manual timing exercise, not a curve interpolator or a conventional portfolio slideshow.

## Contents
- [Archive](#archive)
- [Run and edit](#run-and-edit)
- [Sequence model](#sequence-model)
- [Accessibility and privacy](#accessibility-and-privacy)
- [Verification and deployment](#verification-and-deployment)
- [Provenance](#provenance)

## Archive
Four individually interpreted graphical stills and two additional bench-specific studies make the complete six-frame inventory:
| Frame | Default ticks | Default duration |
| --- | ---: | ---: |
| A field enters | 4 | 1 s |
| The split field | 6 | 1.5 s |
| Orbit of a mark | 8 | 2 s |
| Quiet exit | 5 | 1.25 s |
| Offset drift | 7 | 1.75 s |
| Last cut | 3 | 0.75 s |

![Original split-field still](site/assets/split.svg)

The visual identity borrows no footage or texture: blue graphite fields, ochre highlights, off-white typography, and authored perforation marks surround original geometric illustrations. Home, archive, four detail pages, studio, bench, privacy and custom 404 are generated from static source. Each title, note, frame and timing quantity is fictional.

## Run and edit
Python 3 builds deterministic static output, Node.js runs pure-model and actual-app synthetic DOM checks. No package dependency, installation or bundler.
```sh
python3 tools/build.py
python3 tools/verify.py
node tools/model-check.mjs
node tools/interaction-check.mjs
python3 tools/preview-check.py
```
Where Chrome is already installed, set BROWSER to the executable and run `node tools/browser-check.mjs site`. Static files need HTTP for modules and the Pages project prefix. The loopback test compares every generated file and content-versioned asset URL byte-for-byte.
See [Editor](docs/EDITOR.md), [Design](docs/DESIGN.md), [Interaction](docs/INTERACTION.md), [Accessibility](docs/ACCESSIBILITY.md), [Testing](docs/TESTING.md), [SEO](docs/SEO.md) and [Deployment](docs/DEPLOYMENT.md).

## Sequence model
```mermaid
flowchart LR
    Pick[Select stable frame ID] --> Membership[Unique ordered sequence]
    AddRemove[Add/remove/earlier/later] --> Membership
    Duration[Quarter-second duration 1–12 ticks] --> Schedule[Cumulative exact intervals]
    Membership --> Schedule
    Scrub[Manual scrub] --> Schedule
    Schedule --> Current[Current frame and interval]
    Schedule --> Diagram[Proportional SVG segments and cursor]
    Schedule --> Receipt[Exact visible duration/count/position/list]
    Reset[Reset] --> Membership
```
Each tick is 0.25 seconds. The starting sequence is Enter, Split and Orbit, total 18 ticks or 4.5 seconds. At tick 4 exactly, Split begins; at tick 10, Orbit begins; the terminal point tick18 still shows Orbit. Each nonterminal interval is left-inclusive and right-exclusive. Add/remove/reorder and duration adjust actual cumulative timing. Scrub remains an absolute tick clamped to the current extent. The selected editing frame is independent of the current displayed frame. Every member is unique, and absent frames can have their duration edited before insertion. After all are removed, the preview hides and an explicit empty state replaces it; reset restores defaults.
The bench is **manual only**. There is no playback, autoplay, recorded media, animation loop or video export.

## Accessibility and privacy
Native range inputs and selects expose keyboard behavior; real buttons add/remove/reorder and reflect membership/endpoint state. The visible exact textual intervals, current frame, total/position and actual ordered list duplicate the timeline geometry. There is no required pointer dragging or time-based interaction. Mobile navigation supports Escape and focus return; aesthetic hover transitions honor reduced motion. No storage, accounts, uploads, downloads, audio/video, external requests or submission. A known frame query can initialize the selected edit frame only, not alter membership.

## Verification and deployment
Local static checks: 10 generated pages, 9 canonicals, 128 local references, 8 original SVGs, 24 generated files and 3 content-versioned URLs matched via actual loopback HTTP. The independent expanded-tick oracle passed 186,912 cases, plus 140,904 duration-clamp transitions and all ordered-subset membership/reorder transitions. Actual app synthetic DOM tests visible metrics, exact image/alt, boundaries, proportional geometry, ordering, empty and reset. The genuine existing-Chrome fixture visits all routes at three viewport widths and both motion modes, exercises actual keyboard scrub/duration, pointer and touch, verifies visible receipt uniqueness, current image decode, exact timeline position and actual hashed asset requests. Local Chrome executable was unavailable, but actual hosted Chrome and deployment subsequently passed at exact main `748d37c7d0cf3d14cd2b8f86bb708ec9e4ec50d4`: [Verify](https://github.com/brajesh31-dev/celluloid-proof-studio/actions/runs/52364745956), [Pages](https://github.com/brajesh31-dev/celluloid-proof-studio/actions/runs/52364745904) and [CodeQL](https://github.com/brajesh31-dev/celluloid-proof-studio/actions/runs/52364745972). The [live sequence bench](https://brajesh31-dev.github.io/celluloid-proof-studio/bench/) independently verified native keyboard scrub from 0 to 1 s (Split), End at 4.5 s (Orbit), adding Quiet exit to 5.75 s, editing its duration to 7.5 s total, reorder with Quiet exit third at 2.5–5.5 s, and original reset. Direct HTTP confirmed 35/35 exact routes, assets, aliases and versioned queries, plus the actual custom404. See [Testing](docs/TESTING.md) for point-in-time evidence. No release claim.

## Provenance
[NOTICE.md](NOTICE.md) documents the sole broad high-level archive reference, [StillFrame's public Framer listing](https://www.framer.com/marketplace/templates/stillframe/). No template, source, artwork, text or footage was downloaded or copied. This is independent plain HTML/CSS/JavaScript, not a Framer project. No license is granted in this private candidate.
