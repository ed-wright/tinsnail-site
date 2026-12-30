# Tin Snail site

The website of the game Tin Snail for iPhone and Mac, https://tin-snail.com, served by GitHub Pages from the branch `main`. Plain HTML, nothing to build.

- `index.html` with `assets/home.css` and `assets/home.js` is the front page, which shows the game to people. It is the Marketing URL at Apple.
- `support/`, `privacy/` and `licences/` share `assets/style.css`. Apple and Epic link to them, so their addresses must stay.

## The front page

- No picture shows the garage page with a number on its wall, because that page is being rebuilt.
- Every picture shows the invented teams and sponsors of version 2.6.0. Older pictures show real logos and must not be used.
- `assets/hero-wide.webp` and `hero-tall.webp` are rendered in the game's workshop studio (`unreal/Art/workshop/render` of the game) with the headline painted on the wall. The same words are in the page's `h1` for those who can't see the picture.
- `assets/cars/` are the game's paddock pictures, by number (`42b` is the second car 42), `assets/circuits/` its table models by the circuit's id. Names, texts and lengths come from `Content/Data/Menus.json`.
- Nothing is loaded from other servers: the privacy page says so.
- Name the App Store and the Epic Games Store alike, also when links to buy the game come.

## The newest build for testers

`testflight/newest.json` holds one number, the newest build that testers can have. The game from TestFlight reads it at each start, and whenever the player comes back to it, and says "New version ready" when it is higher than its own.

- Raise it only once the testers' group has the build in TestFlight.
- Before a build goes to Apple's review, set it no higher than that build, and leave it there until the review is over.
- Its address must stay, because games that are out ask for it.

## The other pages

Change the date at the top of `privacy/index.html` whenever that page changes.

`licences/` has the files of `unreal/Content/Licences` of the game: after a change there, copy them again.
