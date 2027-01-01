# Tin Snail site

The website of the game Tin Snail for iPhone and Mac, https://tin-snail.com, served by GitHub Pages from the branch `main`. Plain HTML, nothing to build.

- `index.html` with `assets/home.css` and `assets/home.js` is the front page, which shows the game to people. It is the Marketing URL at Apple.
- `support/`, `privacy/` and `licences/` share `assets/style.css`. Apple and Epic link to them, so their addresses must stay.

## The front page

- Every picture shows the invented teams and sponsors of version 2.6.0. Older pictures show real logos and must not be used.
- `assets/hero-wide.webp` and `hero-tall.webp` are rendered in the game's workshop (`unreal/Art/workshop/room` of the game) with the headline painted on the wall. The same words are in the page's `h1` for those who can't see the picture.
- `assets/cars/` are the game's garage pictures (archive marks-10), by number (`42b` is the second car 42), `assets/circuits/` its table models by the circuit's id. Names, texts and lengths come from `Content/Data/Menus.json`.
- Nothing is loaded from other servers: the privacy page says so.
- Name the App Store and the Epic Games Store alike, also when links to buy the game come.

## Before the launch page goes live

Merge it only when Ed says so, and when `grep -n "TO FILL" index.html` finds nothing:

1. The two store addresses, in the top picture and under "Get Tin Snail". They point at `#get` until then. Leave out a store that isn't open yet, or say "Coming to" it.
2. The film, `assets/film.mp4`, in place of "The film goes here", and a still of it as `film.webp` and `film-s.webp`.
3. Pictures from the build that is sold, in place of `pack`, `dusk` and the four `race-` pictures. Which ones: `website-marketing/launch/pictures-wanted.md` in the project's files.
4. The support page with the iPhone 13 Pro and newer: `app-store/release-2.6.0/support.html` in the project's files. The front page already names them.
5. Every claim once more against the build that is sold.

`assets/app-store.svg` is Apple's own badge. Apple wants it first in the row, once on a page, unchanged and at least 40 px high. Epic's button is our own, as large, without Epic's logo.

## The newest build for testers

`testflight/newest.json` holds one number, the newest build that testers can have. The game from TestFlight reads it at each start, and whenever the player comes back to it, and says "New version ready" when it is higher than its own.

- Raise it only once the testers' group has the build in TestFlight.
- Before a build goes to Apple's review, set it no higher than that build, and leave it there until the review is over.
- Its address must stay, because games that are out ask for it.

## The other pages

Change the date at the top of `privacy/index.html` whenever that page changes.

`licences/` has the files of `unreal/Content/Licences` of the game: after a change there, copy them again.
