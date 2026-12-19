# Tamagotchi Paradise characters

A small web app that shows which adults you can breed on each version of the Tamagotchi Paradise, and the whole life of each one: baby, kid, young and adult, with needs and how to get there.

Open `index.html` in a browser. It works without the internet.

## Where the facts come from

The facts come from the [character list on the Tamagotchi Wiki](https://tamagotchi.fandom.com/wiki/Tamagotchi_Paradise/Character_list) and its [article on the Tamagotchi Paradise](https://tamagotchi.fandom.com/wiki/Tamagotchi_Paradise), shared under CC BY-SA. The copies they were read from are in `source`.

The pictures in `images` were saved from the same wiki. They are not under that licence: Tamagotchi, its characters and their pictures belong to Bandai. Ask before you put this app online.

## Changing it

You need Node.js 22 or later. There is nothing to install.

- `npm run import` reads the saved wiki copies again and writes `data.js`. It does not change the pictures.
- `npm run import -- --fetch` gets new copies from the wiki first.
- `npm test` runs the tests. They open the app in a hidden Chrome or Edge.
