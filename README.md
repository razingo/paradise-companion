# Paradise Companion

A small web app that shows which adults you can breed on each version of the Tamagotchi Paradise, and the whole life of each one: baby, kid, young and adult, with needs and how to get there. Start with your device, or with a field or planet to see everyone who grows up there and pick out the prey or the predators. A growth chart shows a whole field at a glance, with the foods and the care each character needs.

Open it at https://razingo.github.io/paradise-companion/. On an iPhone or iPad, open that address in Safari and choose Share, then Add to Home Screen, to get an icon. On newer ones Share is behind the three dots.

You can also open `index.html` from a copy of this project. That works without the internet.

## Where the facts come from

The facts come from the [character list](https://tamagotchi.fandom.com/wiki/Tamagotchi_Paradise/Character_list) and the [item list](https://tamagotchi.fandom.com/wiki/Tamagotchi_Paradise/Item_list) on the Tamagotchi Wiki and its [article on the Tamagotchi Paradise](https://tamagotchi.fandom.com/wiki/Tamagotchi_Paradise), shared under CC BY-SA. The copies they were read from are in `source`. Those copies and the facts in `data.js` stay under that licence.

Tamagotchi, its characters, fields, foods, icons and their pictures belong to Bandai. This is an unofficial fan page, not affiliated with or endorsed by Bandai. The pictures on the site were saved from the same wiki. They are not part of this project and not under that licence. Without them the app shows drawings of its own.

The code is under the MIT licence, see `LICENSE`. The letters are Fredoka, M PLUS Rounded 1c and Pixelify Sans, all under the SIL Open Font License. They are in `fonts`, each with its licence.

## Changing it

You need Node.js 22 or later. There is nothing to install.

- `npm run import` reads the saved wiki copies again and writes `data.js`. It does not change the pictures.
- `npm run import -- --fetch` gets new copies from the wiki first.
- `npm test` runs the tests. They open the app in a hidden Chrome or Edge. The checks of the pictures are left out when there is no `images` folder.
- `npm run site` puts the files of the website into the folder `site`. It stops when a picture is missing.
- `npm run site -- --drawn` makes the website without the pictures, with drawings only.

Every merge into main runs the tests and then puts the site online.
