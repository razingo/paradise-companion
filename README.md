# Paradise Companion

A small web app that shows which adults you can breed on each version of the Tamagotchi Paradise, and the whole life of each one: baby, kid, young and adult, with needs and how to get there. Start with your device, or with a field or planet to see everyone who grows up there and pick out the prey or the predators. All fields shows everyone together. In the settings you can limit the fields and planets to those of your devices. A growth chart shows a whole field at a glance, with the foods and the care each character needs. My Lab Tamagotchi has a page of its own: who can come in Tama Search, its 22 new characters, and how to connect it. A calendar counts down to the next event of the toy, and the app can remember your birthday, your devices, your favourites, the characters you have raised and your queue. The page Plan holds this queue of up to five characters you want to raise next, and says step by step how to get the first one. The page Simulation shows who a Tama becomes from the cells in its Tama Cell, and what the children of two parents look like.

The sky over the fields and planets changes with the clock of your device: morning from 6, day from 10, evening from 16 and night from 19. At night the characters on them sleep.

Press and hold a character to mark it as a favourite, as raised or as both, or to put it into the queue of the page Plan. The page of its life has buttons for that too. On a phone or tablet a swipe on the page of a version leads to the next field, and to All.

Open it at https://paradise-companion.mk-compute.com. On an iPhone or iPad, open that address in Safari and choose Share, then Add to Home Screen, to get an icon. On newer ones Share is behind the three dots. On Android, open the address in Chrome. The page Settings in the app has a button Install when the browser offers it. Otherwise choose Install and create shortcut, Install app or Add to Home screen in the menu behind the three dots. Some other browsers may only add an icon that opens the browser. The app was at https://razingo.github.io/paradise-companion/ before. Until 30 December 2026 a page there helps you take your save along. After that it deletes a save that is still there and leads to the new address.

You can also open `index.html` from a copy of this project. That works without the internet.

## What it saves

Your birthday, your devices, your favourites, the characters you have raised, your queue, the look, the part the welcome page opens with and whether you see all fields and planets are saved in your browser, on your device. The app sends none of it anywhere. The page Privacy in the app says more, also who delivers the site. Every browser keeps a save of its own, and so does an app on the Home Screen of an iPhone or iPad. The app opened as a file from a copy of this project does not share the save of the website. A browser can delete what it has saved, for example when you clear its data or close a private window. Safari can also do it when you use it for about a week without using the site. Nothing you do on the page Simulation is saved.

Export Save at the bottom of every page gives you a file with all of this. Import Save brings it into the app on another device. It shows first what is different, and you take the whole file or pick line by line. You can undo it until you close the app. A file from an older version lacks what came later, such as favourites and raised characters before 1.5.0 and My Lab before 1.6.0. Taking the whole file removes that from the app. Only the look, the part the welcome page opens with, the choice of fields and planets and the queue stay as they are when the file has none. Everybody who has the file can read it. Its name has the date and the time.

## Where the facts come from

The facts come from the [character list](https://tamagotchi.fandom.com/wiki/Tamagotchi_Paradise/Character_list) and the [item list](https://tamagotchi.fandom.com/wiki/Tamagotchi_Paradise/Item_list) on the Tamagotchi Wiki and its [article on the Tamagotchi Paradise](https://tamagotchi.fandom.com/wiki/Tamagotchi_Paradise), shared under CC BY-SA. The copies they were read from are in `source`. So is the wiki's [list of My Lab Tamagotchi](https://tamagotchi.fandom.com/wiki/My_Lab_Tamagotchi/Character_list). Those copies and the facts in `data.js` and `events.js` stay under that licence.

The steps and tips for My Lab Tamagotchi follow [Bandai's manual](https://tamagotchi-official.com/manual/toy/paradise/paradise_web_manual_mylab_IS_EN.pdf), its [manuals of the Paradise](https://tamagotchi-official.com/manual/toy/paradise/), its [lab report](https://tamagotchi-official.com/jp/news/01_1857/) and the wiki, also its [list of unlocks](https://tamagotchi.fandom.com/wiki/Tamagotchi_Paradise/Unlocks_and_Missions). The wiki does not say on which planet the 22 new characters are raised, or from which young form they come. Both stand in `source/my-lab.json` and are not under the licence of the wiki. Some of it is not certain yet, and the app says where.

The steps and tips on the page Plan follow the wiki, Bandai's manuals and what players have found out, in our own words. A tip that rests on a single source is called a rumour. The rules of the Simulation come from the same places. Some of them are not certain.

Tamagotchi, its characters, fields, foods, icons and their pictures belong to Bandai. This is an unofficial fan page, not affiliated with or endorsed by Bandai. The pictures of the characters, fields and planets are sprites of the toy. The places of eyes and mouths on them and the names of the 16 colours come from [Raven's Archive](https://github.com/ravennoxia/ravens-archive) and stand in `source/sprites.json`, under the MIT licence in `source/sprites-license.txt`. The other pictures were saved from the same wiki, and the one of the lab comes from My Lab. The pictures are not part of this project and not under its licence. Without them the app shows drawings of its own. Bred characters are then described in words. The page Credits in the app thanks Raven and the others whose work helped.

The code is under the MIT licence, see `LICENSE`. The letters are Press Start 2P, here in a smaller file called Start Cut, and Cubic 11, both under the SIL Open Font License. They are in `fonts`, each with its licence.

## Changing it

You need Node.js 22 or later. There is nothing to install.

- `npm run import` reads the saved wiki copies again and writes `data.js`. A new character also needs its sprites in `source/sprites.json` and new pictures, or the app draws it. The import names everyone without sprites. It does not change the pictures, nor the events in `events.js`, which are written by hand.
- `npm run import -- --fetch` gets new copies from the wiki first.
- `source/places.json` lists every character on every version. What people mark is saved under these names, so the import stops when one is missing or not in the list. Add a new one at the end. Move one that the wiki has taken out to `gone`. When the wiki has only renamed it, leave the list as it is and add a line with the new name and then the old one to `source/same-as.json`, such as `"newtchi": "oldtchi"`.
- `source/my-lab.json` names the planet and the young form of each new character of My Lab. The import stops when one of them is missing on the wiki, or when the wiki has one that is not in the file.
- `source/fields.json` has the order in which the fields of three versions open, and the levels for all seven. The wiki's article has another order for the three. The import stops when the article changes its sentences on the order, so that somebody looks again.
- `node scripts/make-pictures.mjs <folder>` makes the pictures of the characters, fields and planets again from a folder with the sprites of the toy and puts them into `images`. It also writes `breeding.js` there, the drawings from which the Simulation puts bred characters together. That folder is not part of this project.
- `npm test` runs the tests. They open the app in a hidden Chrome or Edge. The checks of the pictures are left out when there is no `images` folder.
- `npm run site` puts the files of the website into the folder `site`. It stops when a picture is missing.
- `npm run site -- --drawn` makes the website without the pictures, with drawings only.

Every merge into main runs the tests and then puts the site online at Cloudflare, with the tool in `deploy`. `_headers` holds the rules that go along with every file. The page at the old address lies in `old-address`. Its workflow, Old address, only starts by hand. So does Test site: it puts a branch online at paradise-companion.try.mk-compute.com, to try it on a phone before the merge.
