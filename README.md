# Tin Snail site

The website of the game Tin Snail for iPhone and Mac, https://tin-snail.com, served by GitHub Pages from the branch `main` once the checks have passed. Plain HTML, nothing to build.

- `index.html` with `assets/home.css` and `assets/home.js` is the front page, which shows the game to people. It is the Marketing URL at Apple.
- `404.html` is what GitHub Pages shows for an address that isn't there.
- `accessibility/` says how far the site meets the standard. It has to stay true: after a larger change, go through the pages by hand and change its date.
- `support/`, `privacy/`, `accessibility/` and `licences/` share `assets/style.css`. Apple and Epic link to them, so their addresses must stay.

## The checks

GitHub checks every page at each change: accessibility, the company's details, no cookies, nothing from other servers, no dead links. Run them before you push: `cd checks && npm ci && npm run check`. They only get stricter: `checks/README.md` says how.

- Sizes of text are in `rem`, so that text follows the size that readers have set.
- Each page has a content security policy in its head. A page with a script needs `script-src 'self'` in it, and a script or a style never goes into the page itself.

## The front page

- Every picture shows the invented teams and sponsors of version 2.6.0. Older pictures show real logos and must not be used.
- `assets/hero-wide.webp` and `hero-tall.webp` are rendered in the game's workshop (`unreal/Art/workshop/room` of the game) with the headline painted on the wall. The same words are in the page's `h1` for those who can't see the picture.
- `assets/cars/` are the game's garage pictures (archive marks-10), by number (`42b` is the second car 42), `assets/circuits/` its table models by the circuit's id. Names, texts and lengths come from `Content/Data/Menus.json`.
- Nothing is loaded from other servers: the privacy page says so.
- Name the App Store and the Epic Games Store alike, also when links to buy the game come.

## The made-up brands

- `brands/` shows every invented sponsor, team, driver and product of the game, for anyone who asks whether they are real, such as Apple. It has to stay plain and true: no jokes of its own, and what is real is named at its end. After a change to `unreal/Art/marks` or to the tins of the workshop (`unreal/Art/workshop/room/prints.py`) in the game, change this page too.
- The front page treats the same firms as if they were real: the boards below the second picture, a sponsor for each car (`data-ad`), the adverts under "A word from our sponsors" and two of the weather captions. The adverts give no address, number or price, and a line below them says that the firms are made up.
- `assets/brands/` has their logos, drawn in the game's repository from the same outlines as its cars, boards and tins. Never draw or change one here: run `node unreal/Tools/brands.cjs <folder>` there and copy the pictures that the pages use, always with `made-from.json`. The checks compare each picture with it, byte for byte, and fail when a page names a brand that is gone.

## When the game comes out

Until then the front page says "Coming to iPhone and Mac", without a date, store buttons or a film. Commit 771816c, the first one of pull request 6, has the page with all of that in place, each spot marked `TO FILL`: take the pieces from there. Change the page only when Ed says so.

1. The two store buttons, in the top picture and under "Get Tin Snail", with their addresses. Leave out a store that isn't open yet, or say "Coming to" it. The button's styles (`.stores`, `.apple`, `.epic`) are still in `home.css`.
2. The film as `assets/film.mp4` in a section of its own below the top picture, with a still of it as poster, and "Film" in the menu. Its styles and the placeholder picture are in that commit.
3. Pictures from the build that is sold, in place of `pack`, `dusk` and the four `race-` pictures. Which ones: `website-marketing/launch/pictures-wanted.md` in the project's files.
4. Every claim once more against the build that is sold, and the words "Coming to" in the page's descriptions at the top of the file.

`assets/app-store.svg` is Apple's own badge. Apple wants it first in the row, once on a page, unchanged and at least 40 px high, and only once the game can be had there. Epic's button is our own, as large, without Epic's logo.

## The newest build for testers

`testflight/newest.json` holds one number, the newest build that testers can have. The game from TestFlight reads it at each start, and whenever the player comes back to it, and says "New version ready" when it is higher than its own.

- Raise it only once the testers' group has the build in TestFlight.
- Before a build goes to Apple's review, set it no higher than that build, and leave it there until the review is over.
- Its address must stay, because games that are out ask for it.

## The other pages

Change the date at the top of `privacy/index.html` whenever that page changes.

`licences/` has the files of `unreal/Content/Licences` of the game: after a change there, copy them again.
