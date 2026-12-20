# Paradise Companion

A small web app that shows which adults you can breed on each version of the Tamagotchi Paradise, and the whole life of each one: baby, kid, young and adult, with needs and how to get there. Start with your device, or with a field or planet to see everyone who grows up there and pick out the prey or the predators. A growth chart shows a whole field at a glance, with the foods and the care each character needs. A calendar counts down to the next event of the toy, and the app can remember your birthday and the devices you have.

Open it at https://razingo.github.io/paradise-companion/. On an iPhone or iPad, open that address in Safari and choose Share, then Add to Home Screen, to get an icon. On newer ones Share is behind the three dots. On Android, open the address in Chrome, then choose Install app or Add to Home screen in the menu behind the three dots. Other browsers there have a similar entry in their menu, and some of them only add an icon that opens the browser.

You can also open `index.html` from a copy of this project. That works without the internet.

## What it saves

Your birthday, your devices and the look are saved in your browser, on your device. Nothing is sent anywhere. Every browser keeps a save of its own, and so does an app on the Home Screen of an iPhone or iPad. The app opened as a file from a copy of this project does not share the save of the website. A browser can delete what it has saved, for example when you clear its data or close a private window. Safari can also do it when you use it for about a week without using the site.

Export Save at the bottom of every page gives you a file with your birthday and your devices. Import Save brings them into the app on another device. It shows first what would change, and you can undo it. Everybody who has the file can read it.

## Where the facts come from

The facts come from the [character list](https://tamagotchi.fandom.com/wiki/Tamagotchi_Paradise/Character_list) and the [item list](https://tamagotchi.fandom.com/wiki/Tamagotchi_Paradise/Item_list) on the Tamagotchi Wiki and its [article on the Tamagotchi Paradise](https://tamagotchi.fandom.com/wiki/Tamagotchi_Paradise), shared under CC BY-SA. The copies they were read from are in `source`. Those copies and the facts in `data.js` and `events.js` stay under that licence.

Tamagotchi, its characters, fields, foods, icons and their pictures belong to Bandai. This is an unofficial fan page, not affiliated with or endorsed by Bandai. The pictures on the site were saved from the same wiki. They are not part of this project and not under that licence. Without them the app shows drawings of its own.

The code is under the MIT licence, see `LICENSE`. The letters are Fredoka, M PLUS Rounded 1c and Pixelify Sans, all under the SIL Open Font License. They are in `fonts`, each with its licence.

## Changing it

You need Node.js 22 or later. There is nothing to install.

- `npm run import` reads the saved wiki copies again and writes `data.js`. It does not change the pictures, nor the events in `events.js`, which are written by hand.
- `npm run import -- --fetch` gets new copies from the wiki first.
- `npm test` runs the tests. They open the app in a hidden Chrome or Edge. The checks of the pictures are left out when there is no `images` folder.
- `npm run site` puts the files of the website into the folder `site`. It stops when a picture is missing.
- `npm run site -- --drawn` makes the website without the pictures, with drawings only.

Every merge into main runs the tests and then puts the site online.
