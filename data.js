// Written by npm run import. Do not change it by hand.
window.TAMA = {
 "version": "1.7.0",
 "readOn": "2026-12-19",
 "versions": [
  {
   "id": "pink-land",
   "name": "Pink Land",
   "unlocks": "the planet levels up",
   "baby": {
    "id": "babymarutchi",
    "name": "Babymarutchi",
    "lasts": "1-4 hours",
    "needs": {
     "hunger": "Drops by one every 3 minutes",
     "happiness": "Drops by one every 5 minutes",
     "sickness": "Always gets sick a single time 10 minutes after hatching"
    },
    "get": [
     "Always hatches from an egg",
     "Evolution is prompted upon obtaining 4 of a single field cell type",
     "Automatically evolves if the evolution prompt is missed twice, or after 4 total hours"
    ],
    "picture": "babymarutchi.webp"
   },
   "fields": [
    {
     "name": "Land Field",
     "icon": "leaf",
     "kid": {
      "id": "land-kid",
      "name": "Land Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi in the Land Field",
       "Evolution is prompted when there are 4 leaf icons in its Tama Cells"
      ],
      "picture": "land-kid.webp"
     },
     "groups": [
      {
       "young": {
        "id": "roar-young",
        "name": "Roar Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Land Kid in the Land Field",
         "Have majority Meat icons in its Tama Cells"
        ],
        "picture": "roar-young.webp",
        "field": "Land Field",
        "species": "Roar",
        "sprite": "RoarYoung Paradise Field sprite.png",
        "foods": {
         "type": "Meat",
         "also": null,
         "list": [
          "Big Meat",
          "Small Meat",
          "Steak"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "meowtchi",
         "name": "Meowtchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "meowtchi.webp",
         "role": "Neutral"
        },
        {
         "id": "pochitchi",
         "name": "Pochitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "pochitchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "gumax",
         "name": "Gumax",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "gumax-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "ratchi",
         "name": "Ratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "ratchi-paradise.webp",
         "role": "Prey"
        }
       ]
      },
      {
       "young": {
        "id": "toddle-young",
        "name": "Toddle Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Land Kid in the Land Field",
         "Have majority Carrot icons in its Tama Cells"
        ],
        "picture": "toddle-young.webp",
        "field": "Land Field",
        "species": "Toddle",
        "sprite": "ToddleYoung Paradise Field sprite.png",
        "foods": {
         "type": "Carrot",
         "also": null,
         "list": [
          "Carrots",
          "Shredded Carrots",
          "Apples",
          "Apple Pie"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "mametchi",
         "name": "Mametchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "mametchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "mimitchi",
         "name": "Mimitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "mimitchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "molmotchi",
         "name": "Molmotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "molmotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "sheeptchi",
         "name": "Sheeptchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "sheeptchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "lick-young",
        "name": "Lick Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Land Kid in the Land Field",
         "Have majority Worm icons in its Tama Cells"
        ],
        "picture": "lick-young.webp",
        "field": "Land Field",
        "species": "Lick",
        "sprite": "LickYoung Paradise Field sprite.png",
        "foods": {
         "type": "Worm",
         "also": null,
         "list": [
          "Meal Bugs",
          "Meal Worms",
          "Bug Cookies"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "leopatchi",
         "name": "Leopatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "leopatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "sebiretchi",
         "name": "Sebiretchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "sebiretchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "elizardotchi",
         "name": "Elizardotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "elizardotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "heavytchi",
         "name": "Heavytchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "heavytchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "sprout-young",
        "name": "Sprout Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Land Kid's diet is indeterminate"
        ],
        "picture": "sprout-young.webp",
        "field": "Land Field",
        "species": "Sprout",
        "sprite": "SproutYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": [
         "Cannot evolve into Chodracotchi"
        ]
       },
       "adults": [
        {
         "id": "furawatchi",
         "name": "Furawatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "furawatchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "potsunentchi",
         "name": "Potsunentchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "potsunentchi-paradise.webp",
         "role": "Prey"
        },
        {
         "id": "tustustchi",
         "name": "Tustustchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "tustustchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "shigemi-san",
         "name": "Shigemi-san",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "shigemisan-paradise.webp",
         "role": "Neutral"
        }
       ]
      }
     ],
     "level": 1
    },
    {
     "name": "Water Field",
     "icon": "bubble",
     "kid": {
      "id": "water-kid",
      "name": "Water Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi in the Water Field",
       "Evolution is prompted when there are 4 bubble icons in its Tama Cells"
      ],
      "picture": "water-kid.webp"
     },
     "groups": [
      {
       "young": {
        "id": "glide-young",
        "name": "Glide Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Water Kid in the Water Field",
         "Have majority Seafood icons in its Tama Cells"
        ],
        "picture": "glide-young.webp",
        "field": "Water Field",
        "species": "Glide",
        "sprite": "GlideYoung Paradise Field sprite.png",
        "foods": {
         "type": "Seafood",
         "also": null,
         "list": [
          "Seafood",
          "Fried Fish",
          "Shellfish",
          "Grilled Shellfish"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "irukatchi",
         "name": "Irukatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "irukatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kametchi",
         "name": "Kametchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "kametchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kujiratchi",
         "name": "Kujiratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "kujiratchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "uruotchi",
         "name": "Uruotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "uruotchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "leap-young",
        "name": "Leap Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Water Kid in the Water Field",
         "Have majority Seaweed icons in its Tama Cells"
        ],
        "picture": "leap-young.webp",
        "field": "Water Field",
        "species": "Leap",
        "sprite": "LeapYoung Paradise Field sprite.png",
        "foods": {
         "type": "Seaweed",
         "also": null,
         "list": [
          "Green Seaweed",
          "Red Seaweed",
          "Seaweed Salad"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "axolopatchi",
         "name": "Axolopatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "axolopatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "imoritchi",
         "name": "Imoritchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "imoritchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kawazutchi",
         "name": "Kawazutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "kawazutchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "beavertchi",
         "name": "Beavertchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "beavertchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "paddle-young",
        "name": "Paddle Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Water Kid in the Water Field",
         "Have majority Plankton icons in its Tama Cells"
        ],
        "picture": "paddle-young.webp",
        "field": "Water Field",
        "species": "Paddle",
        "sprite": "PaddleYoung Paradise Field sprite.png",
        "foods": {
         "type": "Plankton",
         "also": null,
         "list": [
          "Meal Shrimp",
          "Meal Plankton",
          "Plankton Dumplings"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "tachutchi",
         "name": "Tachutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "tachutchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "sharktchi",
         "name": "Sharktchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 20 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "sharktchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "ankotchi",
         "name": "Ankotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "ankotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "otototchi",
         "name": "Otototchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "otototchi-paradise.webp",
         "role": "Prey"
        }
       ]
      },
      {
       "young": {
        "id": "float-young",
        "name": "Float Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Water Kid's diet is indeterminate"
        ],
        "picture": "float-young.webp",
        "field": "Water Field",
        "species": "Float",
        "sprite": "FloatYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": [
         "Cannot evolve into Mermarintchi"
        ]
       },
       "adults": [
        {
         "id": "kuraratchi",
         "name": "Kuraratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "kuraratchi-paradise.webp",
         "role": "Prey"
        },
        {
         "id": "mendakotchi",
         "name": "Mendakotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "mendakotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "amefuratchi",
         "name": "Amefuratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "amefuratchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "gusokutchi",
         "name": "Gusokutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 40 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "gusokutchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      }
     ],
     "level": 4
    },
    {
     "name": "Sky Field",
     "icon": "cloud",
     "kid": {
      "id": "sky-kid",
      "name": "Sky Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi in the Sky Field",
       "Evolution is prompted when there are 4 cloud icons in its Tama Cells"
      ],
      "picture": "sky-kid.webp"
     },
     "groups": [
      {
       "young": {
        "id": "flap-young",
        "name": "Flap Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Sky Kid in the Sky Field",
         "Have majority Chicken icons in its Tama Cells"
        ],
        "picture": "flap-young-paradise-artwork.webp",
        "field": "Sky Field",
        "species": "Flap",
        "sprite": "FlapYoung Paradise Field sprite.png",
        "foods": {
         "type": "Chicken",
         "also": null,
         "list": [
          "Whole Chicken",
          "Piece of Chicken",
          "Chicken Steak"
         ]
        },
        "noDiet": false,
        "note": [
         "Flap Young is misnamed as \"Chirp Young\" on the device"
        ]
       },
       "adults": [
        {
         "id": "horhotchi",
         "name": "Horhotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "horhotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "mongatchi",
         "name": "Mongatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "mongatchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "eagletchi",
         "name": "Eagletchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "eagletchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "batchi",
         "name": "Batchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "batchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "chirp-young",
        "name": "Chirp Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Sky Kid in the Sky Field",
         "Have majority Corn icons in its Tama Cells"
        ],
        "picture": "chirp-young-paradise-artwork.webp",
        "field": "Sky Field",
        "species": "Chirp",
        "sprite": "ChirpYoung Paradise Field sprite.png",
        "foods": {
         "type": "Corn",
         "also": null,
         "list": [
          "Corn",
          "Corn Flakes",
          "Cherries",
          "Cherry Pie"
         ]
        },
        "noDiet": false,
        "note": [
         "Chirp Young is misnamed as \"Flap Young\" on the device"
        ]
       },
       "adults": [
        {
         "id": "peacotchi",
         "name": "Peacotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "peacotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "batatchi",
         "name": "Batatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "batatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kuchipatchi",
         "name": "Kuchipatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 30 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "kuchipatchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "kiwitchi",
         "name": "Kiwitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "kiwitchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "bumble-young",
        "name": "Bumble Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Sky Kid in the Sky Field",
         "Have majority Syrup icons in its Tama Cells"
        ],
        "picture": "bumble-young.webp",
        "field": "Sky Field",
        "species": "Flutter",
        "sprite": "BumbleYoung Paradise Field sprite.png",
        "foods": {
         "type": "Syrup",
         "also": "Honey",
         "list": [
          "Flower Syrup",
          "Honey Syrup",
          "Flower Drops"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "papillotchi",
         "name": "Papillotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "papillotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kabutotchi",
         "name": "Kabutotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "kabutotchi-paradise.webp",
         "role": "Prey"
        },
        {
         "id": "tentotchi",
         "name": "Tentotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "tentotchi-paradise.webp",
         "role": "Prey"
        },
        {
         "id": "hatchitchi",
         "name": "Hatchitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "hatchitchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "rocky-young",
        "name": "Rocky Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Sky Kid's diet is indeterminate"
        ],
        "picture": "rocky-young.webp",
        "field": "Sky Field",
        "species": "Mineral",
        "sprite": "RockyYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": [
         "Cannot evolve into Yayacorntchi"
        ]
       },
       "adults": [
        {
         "id": "gemtchi",
         "name": "Gemtchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "gemtchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "oretatchi",
         "name": "Oretatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "oretatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "ishikorotchi",
         "name": "Ishikorotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "ishikorotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "magmatchi",
         "name": "Magmatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "magmatchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      }
     ],
     "level": 6
    }
   ],
   "special": {
    "adult": {
     "id": "chodracotchi",
     "name": "Chodracotchi",
     "lasts": "Until it dies, breeds or you pick a new egg",
     "needs": {
      "hunger": "Drops by one every 90 minutes",
      "happiness": "Drops by one every 80 minutes",
      "sickness": "35% chance after care mistake"
     },
     "get": [
      "Connect a Pink Land version with two different versions during the Young Stage",
      "Cannot evolve from Sprout Young"
     ],
     "picture": "chodracotchi-paradise.webp",
     "role": "Neutral"
    },
    "kid": {
     "id": "land-kid",
     "name": "Land Kid",
     "lasts": "24-28 hours",
     "needs": {
      "hunger": "Decreases by one every 45 minutes",
      "happiness": "Decreases by one every 20 minutes",
      "sickness": "35% chance after a care mistake"
     },
     "get": [
      "Raise Babymarutchi in the Land Field",
      "Evolution is prompted when there are 4 leaf icons in its Tama Cells"
     ],
     "picture": "land-kid.webp"
    },
    "youngs": [
     {
      "id": "roar-young",
      "name": "Roar Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Land Kid in the Land Field",
       "Have majority Meat icons in its Tama Cells"
      ],
      "picture": "roar-young.webp",
      "field": "Land Field",
      "species": "Roar",
      "sprite": "RoarYoung Paradise Field sprite.png",
      "foods": {
       "type": "Meat",
       "also": null,
       "list": [
        "Big Meat",
        "Small Meat",
        "Steak"
       ]
      },
      "noDiet": false,
      "note": []
     },
     {
      "id": "toddle-young",
      "name": "Toddle Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Land Kid in the Land Field",
       "Have majority Carrot icons in its Tama Cells"
      ],
      "picture": "toddle-young.webp",
      "field": "Land Field",
      "species": "Toddle",
      "sprite": "ToddleYoung Paradise Field sprite.png",
      "foods": {
       "type": "Carrot",
       "also": null,
       "list": [
        "Carrots",
        "Shredded Carrots",
        "Apples",
        "Apple Pie"
       ]
      },
      "noDiet": false,
      "note": []
     },
     {
      "id": "lick-young",
      "name": "Lick Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Land Kid in the Land Field",
       "Have majority Worm icons in its Tama Cells"
      ],
      "picture": "lick-young.webp",
      "field": "Land Field",
      "species": "Lick",
      "sprite": "LickYoung Paradise Field sprite.png",
      "foods": {
       "type": "Worm",
       "also": null,
       "list": [
        "Meal Bugs",
        "Meal Worms",
        "Bug Cookies"
       ]
      },
      "noDiet": false,
      "note": []
     }
    ]
   },
   "cannotBreed": {
    "id": "bbmarutchi",
    "name": "Bbmarutchi",
    "lasts": "Until it dies, breeds or you pick a new egg",
    "needs": {
     "hunger": "Drops by one every 5 minutes",
     "happiness": "Drops by one every 10 minutes",
     "sickness": "35% chance after care mistake"
    },
    "get": [
     "Evolves after 4 hours in the Baby stage by maintaining less than four of a single Field Cell type (e.g. switching Tama Fields just before 15 minutes)",
     "Can also be obtained from the Kid stage by consistently switching fields and preventing evolution",
     "Cannot breed with other adults"
    ],
    "picture": "bbmarutchi-paradise-artwork.webp",
    "role": "Neutral"
   }
  },
  {
   "id": "blue-water",
   "name": "Blue Water",
   "unlocks": "the planet levels up",
   "baby": {
    "id": "babymarutchi",
    "name": "Babymarutchi",
    "lasts": "1-4 hours",
    "needs": {
     "hunger": "Drops by one every 3 minutes",
     "happiness": "Drops by one every 5 minutes",
     "sickness": "Always gets sick a single time 10 minutes after hatching"
    },
    "get": [
     "Always hatches from an egg",
     "Evolution is prompted upon obtaining 4 of a single field cell type",
     "Automatically evolves if the evolution prompt is missed twice, or after 4 total hours"
    ],
    "picture": "babymarutchi.webp"
   },
   "fields": [
    {
     "name": "Water Field",
     "icon": "bubble",
     "kid": {
      "id": "water-kid",
      "name": "Water Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi in the Water Field",
       "Evolution is prompted when there are 4 bubble icons in its Tama Cells"
      ],
      "picture": "water-kid.webp"
     },
     "groups": [
      {
       "young": {
        "id": "glide-young",
        "name": "Glide Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Water Kid in the Water Field",
         "Have majority Seafood icons in its Tama Cells"
        ],
        "picture": "glide-young.webp",
        "field": "Water Field",
        "species": "Glide",
        "sprite": "GlideYoung Paradise Field sprite.png",
        "foods": {
         "type": "Seafood",
         "also": null,
         "list": [
          "Seafood",
          "Fried Fish",
          "Shellfish",
          "Grilled Shellfish"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "irukatchi",
         "name": "Irukatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "irukatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kametchi",
         "name": "Kametchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "kametchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kujiratchi",
         "name": "Kujiratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "kujiratchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "uruotchi",
         "name": "Uruotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "uruotchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "leap-young",
        "name": "Leap Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Water Kid in the Water Field",
         "Have majority Seaweed icons in its Tama Cells"
        ],
        "picture": "leap-young.webp",
        "field": "Water Field",
        "species": "Leap",
        "sprite": "LeapYoung Paradise Field sprite.png",
        "foods": {
         "type": "Seaweed",
         "also": null,
         "list": [
          "Green Seaweed",
          "Red Seaweed",
          "Seaweed Salad"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "axolopatchi",
         "name": "Axolopatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "axolopatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "imoritchi",
         "name": "Imoritchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "imoritchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kawazutchi",
         "name": "Kawazutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "kawazutchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "beavertchi",
         "name": "Beavertchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "beavertchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "paddle-young",
        "name": "Paddle Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Water Kid in the Water Field",
         "Have majority Plankton icons in its Tama Cells"
        ],
        "picture": "paddle-young.webp",
        "field": "Water Field",
        "species": "Paddle",
        "sprite": "PaddleYoung Paradise Field sprite.png",
        "foods": {
         "type": "Plankton",
         "also": null,
         "list": [
          "Meal Shrimp",
          "Meal Plankton",
          "Plankton Dumplings"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "tachutchi",
         "name": "Tachutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "tachutchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "sharktchi",
         "name": "Sharktchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 20 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "sharktchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "ankotchi",
         "name": "Ankotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "ankotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "otototchi",
         "name": "Otototchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "otototchi-paradise.webp",
         "role": "Prey"
        }
       ]
      },
      {
       "young": {
        "id": "float-young",
        "name": "Float Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Water Kid's diet is indeterminate"
        ],
        "picture": "float-young.webp",
        "field": "Water Field",
        "species": "Float",
        "sprite": "FloatYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": [
         "Cannot evolve into Mermarintchi"
        ]
       },
       "adults": [
        {
         "id": "kuraratchi",
         "name": "Kuraratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "kuraratchi-paradise.webp",
         "role": "Prey"
        },
        {
         "id": "mendakotchi",
         "name": "Mendakotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "mendakotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "amefuratchi",
         "name": "Amefuratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "amefuratchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "gusokutchi",
         "name": "Gusokutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 40 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "gusokutchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      }
     ],
     "level": 1
    },
    {
     "name": "Sky Field",
     "icon": "cloud",
     "kid": {
      "id": "sky-kid",
      "name": "Sky Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi in the Sky Field",
       "Evolution is prompted when there are 4 cloud icons in its Tama Cells"
      ],
      "picture": "sky-kid.webp"
     },
     "groups": [
      {
       "young": {
        "id": "flap-young",
        "name": "Flap Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Sky Kid in the Sky Field",
         "Have majority Chicken icons in its Tama Cells"
        ],
        "picture": "flap-young-paradise-artwork.webp",
        "field": "Sky Field",
        "species": "Flap",
        "sprite": "FlapYoung Paradise Field sprite.png",
        "foods": {
         "type": "Chicken",
         "also": null,
         "list": [
          "Whole Chicken",
          "Piece of Chicken",
          "Chicken Steak"
         ]
        },
        "noDiet": false,
        "note": [
         "Flap Young is misnamed as \"Chirp Young\" on the device"
        ]
       },
       "adults": [
        {
         "id": "horhotchi",
         "name": "Horhotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "horhotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "mongatchi",
         "name": "Mongatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "mongatchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "eagletchi",
         "name": "Eagletchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "eagletchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "batchi",
         "name": "Batchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "batchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "chirp-young",
        "name": "Chirp Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Sky Kid in the Sky Field",
         "Have majority Corn icons in its Tama Cells"
        ],
        "picture": "chirp-young-paradise-artwork.webp",
        "field": "Sky Field",
        "species": "Chirp",
        "sprite": "ChirpYoung Paradise Field sprite.png",
        "foods": {
         "type": "Corn",
         "also": null,
         "list": [
          "Corn",
          "Corn Flakes",
          "Cherries",
          "Cherry Pie"
         ]
        },
        "noDiet": false,
        "note": [
         "Chirp Young is misnamed as \"Flap Young\" on the device"
        ]
       },
       "adults": [
        {
         "id": "peacotchi",
         "name": "Peacotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "peacotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "batatchi",
         "name": "Batatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "batatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kuchipatchi",
         "name": "Kuchipatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 30 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "kuchipatchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "kiwitchi",
         "name": "Kiwitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "kiwitchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "bumble-young",
        "name": "Bumble Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Sky Kid in the Sky Field",
         "Have majority Syrup icons in its Tama Cells"
        ],
        "picture": "bumble-young.webp",
        "field": "Sky Field",
        "species": "Flutter",
        "sprite": "BumbleYoung Paradise Field sprite.png",
        "foods": {
         "type": "Syrup",
         "also": "Honey",
         "list": [
          "Flower Syrup",
          "Honey Syrup",
          "Flower Drops"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "papillotchi",
         "name": "Papillotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "papillotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kabutotchi",
         "name": "Kabutotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "kabutotchi-paradise.webp",
         "role": "Prey"
        },
        {
         "id": "tentotchi",
         "name": "Tentotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "tentotchi-paradise.webp",
         "role": "Prey"
        },
        {
         "id": "hatchitchi",
         "name": "Hatchitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "hatchitchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "rocky-young",
        "name": "Rocky Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Sky Kid's diet is indeterminate"
        ],
        "picture": "rocky-young.webp",
        "field": "Sky Field",
        "species": "Mineral",
        "sprite": "RockyYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": [
         "Cannot evolve into Yayacorntchi"
        ]
       },
       "adults": [
        {
         "id": "gemtchi",
         "name": "Gemtchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "gemtchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "oretatchi",
         "name": "Oretatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "oretatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "ishikorotchi",
         "name": "Ishikorotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "ishikorotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "magmatchi",
         "name": "Magmatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "magmatchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      }
     ],
     "level": 4
    },
    {
     "name": "Land Field",
     "icon": "leaf",
     "kid": {
      "id": "land-kid",
      "name": "Land Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi in the Land Field",
       "Evolution is prompted when there are 4 leaf icons in its Tama Cells"
      ],
      "picture": "land-kid.webp"
     },
     "groups": [
      {
       "young": {
        "id": "roar-young",
        "name": "Roar Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Land Kid in the Land Field",
         "Have majority Meat icons in its Tama Cells"
        ],
        "picture": "roar-young.webp",
        "field": "Land Field",
        "species": "Roar",
        "sprite": "RoarYoung Paradise Field sprite.png",
        "foods": {
         "type": "Meat",
         "also": null,
         "list": [
          "Big Meat",
          "Small Meat",
          "Steak"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "meowtchi",
         "name": "Meowtchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "meowtchi.webp",
         "role": "Neutral"
        },
        {
         "id": "pochitchi",
         "name": "Pochitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "pochitchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "gumax",
         "name": "Gumax",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "gumax-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "ratchi",
         "name": "Ratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "ratchi-paradise.webp",
         "role": "Prey"
        }
       ]
      },
      {
       "young": {
        "id": "toddle-young",
        "name": "Toddle Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Land Kid in the Land Field",
         "Have majority Carrot icons in its Tama Cells"
        ],
        "picture": "toddle-young.webp",
        "field": "Land Field",
        "species": "Toddle",
        "sprite": "ToddleYoung Paradise Field sprite.png",
        "foods": {
         "type": "Carrot",
         "also": null,
         "list": [
          "Carrots",
          "Shredded Carrots",
          "Apples",
          "Apple Pie"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "mametchi",
         "name": "Mametchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "mametchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "mimitchi",
         "name": "Mimitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "mimitchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "molmotchi",
         "name": "Molmotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "molmotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "sheeptchi",
         "name": "Sheeptchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "sheeptchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "lick-young",
        "name": "Lick Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Land Kid in the Land Field",
         "Have majority Worm icons in its Tama Cells"
        ],
        "picture": "lick-young.webp",
        "field": "Land Field",
        "species": "Lick",
        "sprite": "LickYoung Paradise Field sprite.png",
        "foods": {
         "type": "Worm",
         "also": null,
         "list": [
          "Meal Bugs",
          "Meal Worms",
          "Bug Cookies"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "leopatchi",
         "name": "Leopatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "leopatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "sebiretchi",
         "name": "Sebiretchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "sebiretchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "elizardotchi",
         "name": "Elizardotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "elizardotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "heavytchi",
         "name": "Heavytchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "heavytchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "sprout-young",
        "name": "Sprout Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Land Kid's diet is indeterminate"
        ],
        "picture": "sprout-young.webp",
        "field": "Land Field",
        "species": "Sprout",
        "sprite": "SproutYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": [
         "Cannot evolve into Chodracotchi"
        ]
       },
       "adults": [
        {
         "id": "furawatchi",
         "name": "Furawatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "furawatchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "potsunentchi",
         "name": "Potsunentchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "potsunentchi-paradise.webp",
         "role": "Prey"
        },
        {
         "id": "tustustchi",
         "name": "Tustustchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "tustustchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "shigemi-san",
         "name": "Shigemi-san",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "shigemisan-paradise.webp",
         "role": "Neutral"
        }
       ]
      }
     ],
     "level": 6
    }
   ],
   "special": {
    "adult": {
     "id": "mermarintchi",
     "name": "Mermarintchi",
     "lasts": "Until it dies, breeds or you pick a new egg",
     "needs": {
      "hunger": "Drops by one every 90 minutes",
      "happiness": "Drops by one every 80 minutes",
      "sickness": "35% chance after care mistake"
     },
     "get": [
      "Connect a Blue Water version with two different versions during the Young Stage",
      "Cannot evolve from Float Young"
     ],
     "picture": "mermarintchi-paradise.webp",
     "role": "Neutral"
    },
    "kid": {
     "id": "water-kid",
     "name": "Water Kid",
     "lasts": "24-28 hours",
     "needs": {
      "hunger": "Decreases by one every 45 minutes",
      "happiness": "Decreases by one every 20 minutes",
      "sickness": "35% chance after a care mistake"
     },
     "get": [
      "Raise Babymarutchi in the Water Field",
      "Evolution is prompted when there are 4 bubble icons in its Tama Cells"
     ],
     "picture": "water-kid.webp"
    },
    "youngs": [
     {
      "id": "glide-young",
      "name": "Glide Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Water Kid in the Water Field",
       "Have majority Seafood icons in its Tama Cells"
      ],
      "picture": "glide-young.webp",
      "field": "Water Field",
      "species": "Glide",
      "sprite": "GlideYoung Paradise Field sprite.png",
      "foods": {
       "type": "Seafood",
       "also": null,
       "list": [
        "Seafood",
        "Fried Fish",
        "Shellfish",
        "Grilled Shellfish"
       ]
      },
      "noDiet": false,
      "note": []
     },
     {
      "id": "leap-young",
      "name": "Leap Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Water Kid in the Water Field",
       "Have majority Seaweed icons in its Tama Cells"
      ],
      "picture": "leap-young.webp",
      "field": "Water Field",
      "species": "Leap",
      "sprite": "LeapYoung Paradise Field sprite.png",
      "foods": {
       "type": "Seaweed",
       "also": null,
       "list": [
        "Green Seaweed",
        "Red Seaweed",
        "Seaweed Salad"
       ]
      },
      "noDiet": false,
      "note": []
     },
     {
      "id": "paddle-young",
      "name": "Paddle Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Water Kid in the Water Field",
       "Have majority Plankton icons in its Tama Cells"
      ],
      "picture": "paddle-young.webp",
      "field": "Water Field",
      "species": "Paddle",
      "sprite": "PaddleYoung Paradise Field sprite.png",
      "foods": {
       "type": "Plankton",
       "also": null,
       "list": [
        "Meal Shrimp",
        "Meal Plankton",
        "Plankton Dumplings"
       ]
      },
      "noDiet": false,
      "note": []
     }
    ]
   },
   "cannotBreed": {
    "id": "bbmarutchi",
    "name": "Bbmarutchi",
    "lasts": "Until it dies, breeds or you pick a new egg",
    "needs": {
     "hunger": "Drops by one every 5 minutes",
     "happiness": "Drops by one every 10 minutes",
     "sickness": "35% chance after care mistake"
    },
    "get": [
     "Evolves after 4 hours in the Baby stage by maintaining less than four of a single Field Cell type (e.g. switching Tama Fields just before 15 minutes)",
     "Can also be obtained from the Kid stage by consistently switching fields and preventing evolution",
     "Cannot breed with other adults"
    ],
    "picture": "bbmarutchi-paradise-artwork.webp",
    "role": "Neutral"
   }
  },
  {
   "id": "purple-sky",
   "name": "Purple Sky",
   "unlocks": "the planet levels up",
   "baby": {
    "id": "babymarutchi",
    "name": "Babymarutchi",
    "lasts": "1-4 hours",
    "needs": {
     "hunger": "Drops by one every 3 minutes",
     "happiness": "Drops by one every 5 minutes",
     "sickness": "Always gets sick a single time 10 minutes after hatching"
    },
    "get": [
     "Always hatches from an egg",
     "Evolution is prompted upon obtaining 4 of a single field cell type",
     "Automatically evolves if the evolution prompt is missed twice, or after 4 total hours"
    ],
    "picture": "babymarutchi.webp"
   },
   "fields": [
    {
     "name": "Sky Field",
     "icon": "cloud",
     "kid": {
      "id": "sky-kid",
      "name": "Sky Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi in the Sky Field",
       "Evolution is prompted when there are 4 cloud icons in its Tama Cells"
      ],
      "picture": "sky-kid.webp"
     },
     "groups": [
      {
       "young": {
        "id": "flap-young",
        "name": "Flap Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Sky Kid in the Sky Field",
         "Have majority Chicken icons in its Tama Cells"
        ],
        "picture": "flap-young-paradise-artwork.webp",
        "field": "Sky Field",
        "species": "Flap",
        "sprite": "FlapYoung Paradise Field sprite.png",
        "foods": {
         "type": "Chicken",
         "also": null,
         "list": [
          "Whole Chicken",
          "Piece of Chicken",
          "Chicken Steak"
         ]
        },
        "noDiet": false,
        "note": [
         "Flap Young is misnamed as \"Chirp Young\" on the device"
        ]
       },
       "adults": [
        {
         "id": "horhotchi",
         "name": "Horhotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "horhotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "mongatchi",
         "name": "Mongatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "mongatchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "eagletchi",
         "name": "Eagletchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "eagletchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "batchi",
         "name": "Batchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "batchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "chirp-young",
        "name": "Chirp Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Sky Kid in the Sky Field",
         "Have majority Corn icons in its Tama Cells"
        ],
        "picture": "chirp-young-paradise-artwork.webp",
        "field": "Sky Field",
        "species": "Chirp",
        "sprite": "ChirpYoung Paradise Field sprite.png",
        "foods": {
         "type": "Corn",
         "also": null,
         "list": [
          "Corn",
          "Corn Flakes",
          "Cherries",
          "Cherry Pie"
         ]
        },
        "noDiet": false,
        "note": [
         "Chirp Young is misnamed as \"Flap Young\" on the device"
        ]
       },
       "adults": [
        {
         "id": "peacotchi",
         "name": "Peacotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "peacotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "batatchi",
         "name": "Batatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "batatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kuchipatchi",
         "name": "Kuchipatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 30 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "kuchipatchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "kiwitchi",
         "name": "Kiwitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "kiwitchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "bumble-young",
        "name": "Bumble Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Sky Kid in the Sky Field",
         "Have majority Syrup icons in its Tama Cells"
        ],
        "picture": "bumble-young.webp",
        "field": "Sky Field",
        "species": "Flutter",
        "sprite": "BumbleYoung Paradise Field sprite.png",
        "foods": {
         "type": "Syrup",
         "also": "Honey",
         "list": [
          "Flower Syrup",
          "Honey Syrup",
          "Flower Drops"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "papillotchi",
         "name": "Papillotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "papillotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kabutotchi",
         "name": "Kabutotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "kabutotchi-paradise.webp",
         "role": "Prey"
        },
        {
         "id": "tentotchi",
         "name": "Tentotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "tentotchi-paradise.webp",
         "role": "Prey"
        },
        {
         "id": "hatchitchi",
         "name": "Hatchitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "hatchitchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "rocky-young",
        "name": "Rocky Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Sky Kid's diet is indeterminate"
        ],
        "picture": "rocky-young.webp",
        "field": "Sky Field",
        "species": "Mineral",
        "sprite": "RockyYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": [
         "Cannot evolve into Yayacorntchi"
        ]
       },
       "adults": [
        {
         "id": "gemtchi",
         "name": "Gemtchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "gemtchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "oretatchi",
         "name": "Oretatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "oretatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "ishikorotchi",
         "name": "Ishikorotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "ishikorotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "magmatchi",
         "name": "Magmatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "magmatchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      }
     ],
     "level": 1
    },
    {
     "name": "Land Field",
     "icon": "leaf",
     "kid": {
      "id": "land-kid",
      "name": "Land Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi in the Land Field",
       "Evolution is prompted when there are 4 leaf icons in its Tama Cells"
      ],
      "picture": "land-kid.webp"
     },
     "groups": [
      {
       "young": {
        "id": "roar-young",
        "name": "Roar Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Land Kid in the Land Field",
         "Have majority Meat icons in its Tama Cells"
        ],
        "picture": "roar-young.webp",
        "field": "Land Field",
        "species": "Roar",
        "sprite": "RoarYoung Paradise Field sprite.png",
        "foods": {
         "type": "Meat",
         "also": null,
         "list": [
          "Big Meat",
          "Small Meat",
          "Steak"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "meowtchi",
         "name": "Meowtchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "meowtchi.webp",
         "role": "Neutral"
        },
        {
         "id": "pochitchi",
         "name": "Pochitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "pochitchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "gumax",
         "name": "Gumax",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "gumax-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "ratchi",
         "name": "Ratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "ratchi-paradise.webp",
         "role": "Prey"
        }
       ]
      },
      {
       "young": {
        "id": "toddle-young",
        "name": "Toddle Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Land Kid in the Land Field",
         "Have majority Carrot icons in its Tama Cells"
        ],
        "picture": "toddle-young.webp",
        "field": "Land Field",
        "species": "Toddle",
        "sprite": "ToddleYoung Paradise Field sprite.png",
        "foods": {
         "type": "Carrot",
         "also": null,
         "list": [
          "Carrots",
          "Shredded Carrots",
          "Apples",
          "Apple Pie"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "mametchi",
         "name": "Mametchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "mametchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "mimitchi",
         "name": "Mimitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "mimitchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "molmotchi",
         "name": "Molmotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "molmotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "sheeptchi",
         "name": "Sheeptchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "sheeptchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "lick-young",
        "name": "Lick Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Land Kid in the Land Field",
         "Have majority Worm icons in its Tama Cells"
        ],
        "picture": "lick-young.webp",
        "field": "Land Field",
        "species": "Lick",
        "sprite": "LickYoung Paradise Field sprite.png",
        "foods": {
         "type": "Worm",
         "also": null,
         "list": [
          "Meal Bugs",
          "Meal Worms",
          "Bug Cookies"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "leopatchi",
         "name": "Leopatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "leopatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "sebiretchi",
         "name": "Sebiretchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "sebiretchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "elizardotchi",
         "name": "Elizardotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "elizardotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "heavytchi",
         "name": "Heavytchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "heavytchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "sprout-young",
        "name": "Sprout Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Land Kid's diet is indeterminate"
        ],
        "picture": "sprout-young.webp",
        "field": "Land Field",
        "species": "Sprout",
        "sprite": "SproutYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": [
         "Cannot evolve into Chodracotchi"
        ]
       },
       "adults": [
        {
         "id": "furawatchi",
         "name": "Furawatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "furawatchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "potsunentchi",
         "name": "Potsunentchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "potsunentchi-paradise.webp",
         "role": "Prey"
        },
        {
         "id": "tustustchi",
         "name": "Tustustchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "tustustchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "shigemi-san",
         "name": "Shigemi-san",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "shigemisan-paradise.webp",
         "role": "Neutral"
        }
       ]
      }
     ],
     "level": 4
    },
    {
     "name": "Water Field",
     "icon": "bubble",
     "kid": {
      "id": "water-kid",
      "name": "Water Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi in the Water Field",
       "Evolution is prompted when there are 4 bubble icons in its Tama Cells"
      ],
      "picture": "water-kid.webp"
     },
     "groups": [
      {
       "young": {
        "id": "glide-young",
        "name": "Glide Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Water Kid in the Water Field",
         "Have majority Seafood icons in its Tama Cells"
        ],
        "picture": "glide-young.webp",
        "field": "Water Field",
        "species": "Glide",
        "sprite": "GlideYoung Paradise Field sprite.png",
        "foods": {
         "type": "Seafood",
         "also": null,
         "list": [
          "Seafood",
          "Fried Fish",
          "Shellfish",
          "Grilled Shellfish"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "irukatchi",
         "name": "Irukatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "irukatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kametchi",
         "name": "Kametchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "kametchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kujiratchi",
         "name": "Kujiratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "kujiratchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "uruotchi",
         "name": "Uruotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "uruotchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "leap-young",
        "name": "Leap Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Water Kid in the Water Field",
         "Have majority Seaweed icons in its Tama Cells"
        ],
        "picture": "leap-young.webp",
        "field": "Water Field",
        "species": "Leap",
        "sprite": "LeapYoung Paradise Field sprite.png",
        "foods": {
         "type": "Seaweed",
         "also": null,
         "list": [
          "Green Seaweed",
          "Red Seaweed",
          "Seaweed Salad"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "axolopatchi",
         "name": "Axolopatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "axolopatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "imoritchi",
         "name": "Imoritchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "imoritchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kawazutchi",
         "name": "Kawazutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "kawazutchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "beavertchi",
         "name": "Beavertchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "beavertchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "paddle-young",
        "name": "Paddle Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Water Kid in the Water Field",
         "Have majority Plankton icons in its Tama Cells"
        ],
        "picture": "paddle-young.webp",
        "field": "Water Field",
        "species": "Paddle",
        "sprite": "PaddleYoung Paradise Field sprite.png",
        "foods": {
         "type": "Plankton",
         "also": null,
         "list": [
          "Meal Shrimp",
          "Meal Plankton",
          "Plankton Dumplings"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "tachutchi",
         "name": "Tachutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "tachutchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "sharktchi",
         "name": "Sharktchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 20 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "sharktchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "ankotchi",
         "name": "Ankotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "ankotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "otototchi",
         "name": "Otototchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "otototchi-paradise.webp",
         "role": "Prey"
        }
       ]
      },
      {
       "young": {
        "id": "float-young",
        "name": "Float Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Water Kid's diet is indeterminate"
        ],
        "picture": "float-young.webp",
        "field": "Water Field",
        "species": "Float",
        "sprite": "FloatYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": [
         "Cannot evolve into Mermarintchi"
        ]
       },
       "adults": [
        {
         "id": "kuraratchi",
         "name": "Kuraratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "kuraratchi-paradise.webp",
         "role": "Prey"
        },
        {
         "id": "mendakotchi",
         "name": "Mendakotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "mendakotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "amefuratchi",
         "name": "Amefuratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "amefuratchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "gusokutchi",
         "name": "Gusokutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 40 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "gusokutchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      }
     ],
     "level": 6
    }
   ],
   "special": {
    "adult": {
     "id": "yayacorntchi",
     "name": "Yayacorntchi",
     "lasts": "Until it dies, breeds or you pick a new egg",
     "needs": {
      "hunger": "Drops by one every 90 minutes",
      "happiness": "Drops by one every 80 minutes",
      "sickness": "35% chance after care mistake"
     },
     "get": [
      "Connect a Purple Sky version with two different versions during the Young Stage",
      "Cannot evolve from Rocky Young"
     ],
     "picture": "yayacorntchi-paradise.webp",
     "role": "Neutral"
    },
    "kid": {
     "id": "sky-kid",
     "name": "Sky Kid",
     "lasts": "24-28 hours",
     "needs": {
      "hunger": "Decreases by one every 45 minutes",
      "happiness": "Decreases by one every 20 minutes",
      "sickness": "35% chance after a care mistake"
     },
     "get": [
      "Raise Babymarutchi in the Sky Field",
      "Evolution is prompted when there are 4 cloud icons in its Tama Cells"
     ],
     "picture": "sky-kid.webp"
    },
    "youngs": [
     {
      "id": "flap-young",
      "name": "Flap Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Sky Kid in the Sky Field",
       "Have majority Chicken icons in its Tama Cells"
      ],
      "picture": "flap-young-paradise-artwork.webp",
      "field": "Sky Field",
      "species": "Flap",
      "sprite": "FlapYoung Paradise Field sprite.png",
      "foods": {
       "type": "Chicken",
       "also": null,
       "list": [
        "Whole Chicken",
        "Piece of Chicken",
        "Chicken Steak"
       ]
      },
      "noDiet": false,
      "note": [
       "Flap Young is misnamed as \"Chirp Young\" on the device"
      ]
     },
     {
      "id": "chirp-young",
      "name": "Chirp Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Sky Kid in the Sky Field",
       "Have majority Corn icons in its Tama Cells"
      ],
      "picture": "chirp-young-paradise-artwork.webp",
      "field": "Sky Field",
      "species": "Chirp",
      "sprite": "ChirpYoung Paradise Field sprite.png",
      "foods": {
       "type": "Corn",
       "also": null,
       "list": [
        "Corn",
        "Corn Flakes",
        "Cherries",
        "Cherry Pie"
       ]
      },
      "noDiet": false,
      "note": [
       "Chirp Young is misnamed as \"Flap Young\" on the device"
      ]
     },
     {
      "id": "bumble-young",
      "name": "Bumble Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Sky Kid in the Sky Field",
       "Have majority Syrup icons in its Tama Cells"
      ],
      "picture": "bumble-young.webp",
      "field": "Sky Field",
      "species": "Flutter",
      "sprite": "BumbleYoung Paradise Field sprite.png",
      "foods": {
       "type": "Syrup",
       "also": "Honey",
       "list": [
        "Flower Syrup",
        "Honey Syrup",
        "Flower Drops"
       ]
      },
      "noDiet": false,
      "note": []
     }
    ]
   },
   "cannotBreed": {
    "id": "bbmarutchi",
    "name": "Bbmarutchi",
    "lasts": "Until it dies, breeds or you pick a new egg",
    "needs": {
     "hunger": "Drops by one every 5 minutes",
     "happiness": "Drops by one every 10 minutes",
     "sickness": "35% chance after care mistake"
    },
    "get": [
     "Evolves after 4 hours in the Baby stage by maintaining less than four of a single Field Cell type (e.g. switching Tama Fields just before 15 minutes)",
     "Can also be obtained from the Kid stage by consistently switching fields and preventing evolution",
     "Cannot breed with other adults"
    ],
    "picture": "bbmarutchi-paradise-artwork.webp",
    "role": "Neutral"
   }
  },
  {
   "id": "jade-forest",
   "name": "Jade Forest",
   "unlocks": "the planet levels up",
   "baby": {
    "id": "babymarutchi",
    "name": "Babymarutchi",
    "lasts": "1-4 hours",
    "needs": {
     "hunger": "Drops by one every 3 minutes",
     "happiness": "Drops by one every 5 minutes",
     "sickness": "Always gets sick a single time 10 minutes after hatching"
    },
    "get": [
     "Always hatches from an egg",
     "Evolution is prompted upon obtaining 4 of a single field cell type",
     "Automatically evolves if the evolution prompt is missed twice, or after 4 total hours"
    ],
    "picture": "babymarutchi.webp"
   },
   "fields": [
    {
     "name": "Forest Field",
     "icon": "bamboo",
     "kid": {
      "id": "forest-kid",
      "name": "Forest Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "40% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi in the Forest Field",
       "Evolution is prompted when there are 4 bamboo icons in its Tama Cells"
      ],
      "picture": "forestkidparadiseartwork.webp"
     },
     "groups": [
      {
       "young": {
        "id": "roar-young",
        "name": "Roar Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Forest Kid in the Forest Field",
         "Have majority Peking Meat icons in its Tama Cells"
        ],
        "picture": "forestroaryoungparadiseartwork.webp",
        "field": "Forest Field",
        "species": "Roar",
        "sprite": "ForestRoarYoung Paradise Field sprite.png",
        "foods": {
         "type": "Peking Meat",
         "also": null,
         "list": [
          "Chashu Pork",
          "Peking Meat",
          "Warm Buns"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "forest-horhotchi",
         "name": "Forest Horhotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "foresthorhotchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "konkotchi",
         "name": "Konkotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "konkotchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "tigaotchi",
         "name": "Tigaotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "tigaotchifaceforward-artwork.webp",
         "role": "Predator"
        },
        {
         "id": "tanoontchi",
         "name": "Tanoontchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "tanoontchifaceforward-artwork.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "toddle-young",
        "name": "Toddle Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Forest Kid in the Forest Field",
         "Have majority Bamboo Grass icons in its Tama Cells"
        ],
        "picture": "foresttoddleyoungparadiseartwork.webp",
        "field": "Forest Field",
        "species": "Toddle",
        "sprite": "ForestToddleYoung Paradise Field sprite.png",
        "foods": {
         "type": "Bamboo Grass",
         "also": null,
         "list": [
          "Bamboo Grass",
          "Sesame Leaves",
          "Bamboo Leaf Rice Cake",
          "Sesame Pancake"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "lessapantchi",
         "name": "Lessapantchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "lessapantchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "kanokotchi",
         "name": "Kanokotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "kanokotchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "suigyutchi",
         "name": "Suigyutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "sugyutchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "panbootchi",
         "name": "Panbootchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "panbootchifaceforward-artwork.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "chirp-young",
        "name": "Chirp Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Forest Kid in the Forest Field",
         "Have majority Pomegranate icons in its Tama Cells"
        ],
        "picture": "forestchirpyoungparadiseartwork.webp",
        "field": "Forest Field",
        "species": "Chirp",
        "sprite": "ForestChirpYoung Paradise Field sprite.png",
        "foods": {
         "type": "Pomegranate",
         "also": null,
         "list": [
          "Persimmon",
          "Pomegranate",
          "Che Thai"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "kachitchi",
         "name": "Kachitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "kachitchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "tokipatchi",
         "name": "Tokipatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "tokipatchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "kuchipatchi",
         "name": "Kuchipatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 30 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "kuchipatchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "sparrotchi",
         "name": "Sparrotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "sparrotchifaceforward-artwork.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "sprout-young",
        "name": "Sprout Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Forest Kid's diet is indeterminate"
        ],
        "picture": "forestsproutyoungparadiseartwork.webp",
        "field": "Forest Field",
        "species": "Sprout",
        "sprite": "ForestSproutYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": [
         "Cannot evolve into Tatsutchi"
        ]
       },
       "adults": [
        {
         "id": "shiitaketchi",
         "name": "Shiitaketchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "shitaketchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "peatchi",
         "name": "Peatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "peatchifaceforward-artwork.webp",
         "role": "Prey"
        },
        {
         "id": "nappatchi",
         "name": "Nappatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "nappatchifaceforward.webp",
         "role": "Neutral"
        },
        {
         "id": "rushraditchi",
         "name": "Rushraditchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "rushraditchifaceforward-artwork.webp",
         "role": "Prey"
        }
       ]
      }
     ],
     "level": 1
    },
    {
     "name": "Land Field",
     "icon": "leaf",
     "kid": {
      "id": "land-kid",
      "name": "Land Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi in the Land Field",
       "Evolution is prompted when there are 4 leaf icons in its Tama Cells"
      ],
      "picture": "land-kid.webp"
     },
     "groups": [
      {
       "young": {
        "id": "roar-young",
        "name": "Roar Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Land Kid in the Land Field",
         "Have majority Meat icons in its Tama Cells"
        ],
        "picture": "roar-young.webp",
        "field": "Land Field",
        "species": "Roar",
        "sprite": "RoarYoung Paradise Field sprite.png",
        "foods": {
         "type": "Meat",
         "also": null,
         "list": [
          "Big Meat",
          "Small Meat",
          "Steak"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "meowtchi",
         "name": "Meowtchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "meowtchi.webp",
         "role": "Neutral"
        },
        {
         "id": "pochitchi",
         "name": "Pochitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "pochitchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "gumax",
         "name": "Gumax",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "gumax-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "ratchi",
         "name": "Ratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "ratchi-paradise.webp",
         "role": "Prey"
        }
       ]
      },
      {
       "young": {
        "id": "toddle-young",
        "name": "Toddle Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Land Kid in the Land Field",
         "Have majority Carrot icons in its Tama Cells"
        ],
        "picture": "toddle-young.webp",
        "field": "Land Field",
        "species": "Toddle",
        "sprite": "ToddleYoung Paradise Field sprite.png",
        "foods": {
         "type": "Carrot",
         "also": null,
         "list": [
          "Carrots",
          "Shredded Carrots",
          "Apples",
          "Apple Pie"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "mametchi",
         "name": "Mametchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "mametchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "mimitchi",
         "name": "Mimitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "mimitchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "molmotchi",
         "name": "Molmotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "molmotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "sheeptchi",
         "name": "Sheeptchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "sheeptchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "lick-young",
        "name": "Lick Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Land Kid in the Land Field",
         "Have majority Worm icons in its Tama Cells"
        ],
        "picture": "lick-young.webp",
        "field": "Land Field",
        "species": "Lick",
        "sprite": "LickYoung Paradise Field sprite.png",
        "foods": {
         "type": "Worm",
         "also": null,
         "list": [
          "Meal Bugs",
          "Meal Worms",
          "Bug Cookies"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "leopatchi",
         "name": "Leopatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "leopatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "sebiretchi",
         "name": "Sebiretchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "sebiretchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "elizardotchi",
         "name": "Elizardotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "elizardotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "heavytchi",
         "name": "Heavytchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "heavytchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "sprout-young",
        "name": "Sprout Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Land Kid's diet is indeterminate"
        ],
        "picture": "sprout-young.webp",
        "field": "Land Field",
        "species": "Sprout",
        "sprite": "SproutYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": []
       },
       "adults": [
        {
         "id": "furawatchi",
         "name": "Furawatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "furawatchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "potsunentchi",
         "name": "Potsunentchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "potsunentchi-paradise.webp",
         "role": "Prey"
        },
        {
         "id": "tustustchi",
         "name": "Tustustchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "tustustchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "shigemi-san",
         "name": "Shigemi-san",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "shigemisan-paradise.webp",
         "role": "Neutral"
        }
       ]
      }
     ],
     "level": 4
    },
    {
     "name": "Water Field",
     "icon": "bubble",
     "kid": {
      "id": "water-kid",
      "name": "Water Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi in the Water Field",
       "Evolution is prompted when there are 4 bubble icons in its Tama Cells"
      ],
      "picture": "water-kid.webp"
     },
     "groups": [
      {
       "young": {
        "id": "glide-young",
        "name": "Glide Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Water Kid in the Water Field",
         "Have majority Seafood icons in its Tama Cells"
        ],
        "picture": "glide-young.webp",
        "field": "Water Field",
        "species": "Glide",
        "sprite": "GlideYoung Paradise Field sprite.png",
        "foods": {
         "type": "Seafood",
         "also": null,
         "list": [
          "Seafood",
          "Fried Fish",
          "Shellfish",
          "Grilled Shellfish"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "irukatchi",
         "name": "Irukatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "irukatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kametchi",
         "name": "Kametchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "kametchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kujiratchi",
         "name": "Kujiratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "kujiratchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "uruotchi",
         "name": "Uruotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "uruotchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "leap-young",
        "name": "Leap Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Water Kid in the Water Field",
         "Have majority Seaweed icons in its Tama Cells"
        ],
        "picture": "leap-young.webp",
        "field": "Water Field",
        "species": "Leap",
        "sprite": "LeapYoung Paradise Field sprite.png",
        "foods": {
         "type": "Seaweed",
         "also": null,
         "list": [
          "Green Seaweed",
          "Red Seaweed",
          "Seaweed Salad"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "axolopatchi",
         "name": "Axolopatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "axolopatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "imoritchi",
         "name": "Imoritchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "imoritchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kawazutchi",
         "name": "Kawazutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "kawazutchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "beavertchi",
         "name": "Beavertchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "beavertchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "paddle-young",
        "name": "Paddle Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Water Kid in the Water Field",
         "Have majority Plankton icons in its Tama Cells"
        ],
        "picture": "paddle-young.webp",
        "field": "Water Field",
        "species": "Paddle",
        "sprite": "PaddleYoung Paradise Field sprite.png",
        "foods": {
         "type": "Plankton",
         "also": null,
         "list": [
          "Meal Shrimp",
          "Meal Plankton",
          "Plankton Dumplings"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "tachutchi",
         "name": "Tachutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "tachutchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "sharktchi",
         "name": "Sharktchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 20 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "sharktchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "ankotchi",
         "name": "Ankotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "ankotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "otototchi",
         "name": "Otototchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "otototchi-paradise.webp",
         "role": "Prey"
        }
       ]
      },
      {
       "young": {
        "id": "float-young",
        "name": "Float Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Water Kid's diet is indeterminate"
        ],
        "picture": "float-young.webp",
        "field": "Water Field",
        "species": "Float",
        "sprite": "FloatYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": []
       },
       "adults": [
        {
         "id": "kuraratchi",
         "name": "Kuraratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "kuraratchi-paradise.webp",
         "role": "Prey"
        },
        {
         "id": "mendakotchi",
         "name": "Mendakotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "mendakotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "amefuratchi",
         "name": "Amefuratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "amefuratchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "gusokutchi",
         "name": "Gusokutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 40 minutes",
          "sickness": "35% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "gusokutchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      }
     ],
     "level": 6
    }
   ],
   "special": {
    "adult": {
     "id": "tatsutchi",
     "name": "Tatsutchi",
     "lasts": "Until it dies, breeds or you pick a new egg",
     "needs": {
      "hunger": "Drops by one every 90 minutes",
      "happiness": "Drops by one every 80 minutes",
      "sickness": "30% chance after care mistake"
     },
     "get": [
      "Connect a Jade Forest version with two different versions during the Young Stage",
      "Cannot evolve from a Forest Sprout Young"
     ],
     "picture": "tatsutchi-front-facing-artwork.webp",
     "role": "Neutral"
    },
    "kid": {
     "id": "forest-kid",
     "name": "Forest Kid",
     "lasts": "24-28 hours",
     "needs": {
      "hunger": "Decreases by one every 45 minutes",
      "happiness": "Decreases by one every 20 minutes",
      "sickness": "40% chance after a care mistake"
     },
     "get": [
      "Raise Babymarutchi in the Forest Field",
      "Evolution is prompted when there are 4 bamboo icons in its Tama Cells"
     ],
     "picture": "forestkidparadiseartwork.webp"
    },
    "youngs": [
     {
      "id": "roar-young",
      "name": "Roar Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Forest Kid in the Forest Field",
       "Have majority Peking Meat icons in its Tama Cells"
      ],
      "picture": "forestroaryoungparadiseartwork.webp",
      "field": "Forest Field",
      "species": "Roar",
      "sprite": "ForestRoarYoung Paradise Field sprite.png",
      "foods": {
       "type": "Peking Meat",
       "also": null,
       "list": [
        "Chashu Pork",
        "Peking Meat",
        "Warm Buns"
       ]
      },
      "noDiet": false,
      "note": []
     },
     {
      "id": "toddle-young",
      "name": "Toddle Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Forest Kid in the Forest Field",
       "Have majority Bamboo Grass icons in its Tama Cells"
      ],
      "picture": "foresttoddleyoungparadiseartwork.webp",
      "field": "Forest Field",
      "species": "Toddle",
      "sprite": "ForestToddleYoung Paradise Field sprite.png",
      "foods": {
       "type": "Bamboo Grass",
       "also": null,
       "list": [
        "Bamboo Grass",
        "Sesame Leaves",
        "Bamboo Leaf Rice Cake",
        "Sesame Pancake"
       ]
      },
      "noDiet": false,
      "note": []
     },
     {
      "id": "chirp-young",
      "name": "Chirp Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Forest Kid in the Forest Field",
       "Have majority Pomegranate icons in its Tama Cells"
      ],
      "picture": "forestchirpyoungparadiseartwork.webp",
      "field": "Forest Field",
      "species": "Chirp",
      "sprite": "ForestChirpYoung Paradise Field sprite.png",
      "foods": {
       "type": "Pomegranate",
       "also": null,
       "list": [
        "Persimmon",
        "Pomegranate",
        "Che Thai"
       ]
      },
      "noDiet": false,
      "note": []
     }
    ]
   },
   "cannotBreed": {
    "id": "bbmarutchi",
    "name": "Bbmarutchi",
    "lasts": "Until it dies, breeds or you pick a new egg",
    "needs": {
     "hunger": "Drops by one every 5 minutes",
     "happiness": "Drops by one every 10 minutes",
     "sickness": "35% chance after care mistake"
    },
    "get": [
     "Evolves after 4 hours in the Baby stage by maintaining less than four of a single Field Cell type (e.g. switching Tama Fields just before 15 minutes)",
     "Can also be obtained from the Kid stage by consistently switching fields and preventing evolution",
     "Cannot breed with other adults"
    ],
    "picture": "bbmarutchi-paradise-artwork.webp",
    "role": "Neutral"
   }
  },
  {
   "id": "orange-tropics",
   "name": "Orange Tropics",
   "unlocks": "the planet levels up",
   "baby": {
    "id": "babymarutchi",
    "name": "Babymarutchi",
    "lasts": "1-4 hours",
    "needs": {
     "hunger": "Drops by one every 3 minutes",
     "happiness": "Drops by one every 5 minutes",
     "sickness": "Always gets sick a single time 10 minutes after hatching"
    },
    "get": [
     "Always hatches from an egg",
     "Evolution is prompted upon obtaining 4 of a single field cell type",
     "Automatically evolves if the evolution prompt is missed twice, or after 4 total hours"
    ],
    "picture": "babymarutchi.webp"
   },
   "fields": [
    {
     "name": "Tropical Field",
     "icon": "hibiscus",
     "kid": {
      "id": "tropical-kid",
      "name": "Tropical Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "40% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi in the Tropical Field",
       "Evolution is prompted when there are 4 hibiscus icons in its Tama Cells"
      ],
      "picture": "tropicalkidparadiseartwork.webp"
     },
     "groups": [
      {
       "young": {
        "id": "roar-young",
        "name": "Roar Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Tropical Kid in the Tropical Field",
         "Have majority Tropical Meat icons in its Tama Cells"
        ],
        "picture": "tropicalroaryoungparadiseartwork.webp",
        "field": "Tropical Field",
        "species": "Roar",
        "sprite": "TropicalRoarYoung Paradise Field sprite.png",
        "foods": {
         "type": "Tropical Meat",
         "also": null,
         "list": [
          "Tropical Steak",
          "Tropical Patty",
          "Hawaiian Burger"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "tropical-meowtchi",
         "name": "Tropical Meowtchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "tropicalmeowtchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "madillotchi",
         "name": "Madillotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "madillotchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "tarantytchi",
         "name": "Tarantytchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "tarantytchiparadiseartwork.webp",
         "role": "Predator"
        },
        {
         "id": "crocotchi",
         "name": "Crocotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 40 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "crocotchiparadiseartwork.webp",
         "role": "Predator"
        }
       ]
      },
      {
       "young": {
        "id": "toddle-young",
        "name": "Toddle Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Tropical Kid in the Tropical Field",
         "Have majority Banana icons in its Tama Cells"
        ],
        "picture": "tropicaltoddleyoungparadiseartwork.webp",
        "field": "Tropical Field",
        "species": "Toddle",
        "sprite": "TropicalToddleYoung Paradise Field sprite.png",
        "foods": {
         "type": "Banana",
         "also": null,
         "list": [
          "Tropical Fruits",
          "Bananas",
          "Fruit Jelly",
          "Banana on a Stick"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "tropical-mametchi",
         "name": "Tropical Mametchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "tropicalmametchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "parorotchi",
         "name": "Parorotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "parorotchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "tenatchi",
         "name": "Tenatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "tenatchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "namakemotchi",
         "name": "Namakemotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "namakemotchiparadiseartwork.webp",
         "role": "Prey"
        }
       ]
      },
      {
       "young": {
        "id": "lick-young",
        "name": "Lick Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Tropical Kid in the Tropical Field",
         "Have majority Butterflies icons in its Tama Cells"
        ],
        "picture": "tropicallickyoungparadiseartwork.webp",
        "field": "Tropical Field",
        "species": "Lick",
        "sprite": "TropicalLickYoung Paradise Field sprite.png",
        "foods": {
         "type": "Butterflies",
         "also": null,
         "list": [
          "Butterfly Snacks",
          "Meal Critters",
          "Butterfly Salad"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "kuikuitchi",
         "name": "Kuikuitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 30 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "kuikuitchiparadiseartwork.webp",
         "role": "Predator"
        },
        {
         "id": "poizutchi",
         "name": "Poizutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "poizutchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "chameleotchi",
         "name": "Chameleotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "chameleotchi.webp",
         "role": "Neutral"
        },
        {
         "id": "iguanatchi",
         "name": "Iguanatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "iguanatchiparadiseartwork.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "sprout-young",
        "name": "Sprout Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Tropical Kid's diet is indeterminate"
        ],
        "picture": "tropicalsproutyoungparadiseartwork.webp",
        "field": "Tropical Field",
        "species": "Sprout",
        "sprite": "TropicalSproutYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": [
         "Cannot evolve into Manapatchi"
        ]
       },
       "adults": [
        {
         "id": "yashikitchi",
         "name": "Yashikitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "yashikitchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "tropical-potsunentchi",
         "name": "Tropical Potsunentchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "tropicalpotsunentchiparadiseartwork.webp",
         "role": "Prey"
        },
        {
         "id": "ananatchi",
         "name": "Ananatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "ananatchiparadiseartwork.webp",
         "role": "Prey"
        },
        {
         "id": "avovotchi",
         "name": "Avovotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "avovotchiparadiseartwork.webp",
         "role": "Neutral"
        }
       ]
      }
     ],
     "level": 1
    },
    {
     "name": "Ice Field",
     "icon": "snowflake",
     "kid": {
      "id": "frozen-kid",
      "name": "Frozen Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "40% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi in the Ice Field",
       "Evolution is prompted when there are 4 snowflake icons in its Tama Cells"
      ],
      "picture": "frozenkidparadiseartwork.webp"
     },
     "groups": [
      {
       "young": {
        "id": "roar-young",
        "name": "Roar Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Frozen Kid in the Ice Field",
         "Have majority Frozen Meat icons in its Tama Cells"
        ],
        "picture": "frozenroaryoungparadiseartwork.webp",
        "field": "Ice Field",
        "species": "Roar",
        "sprite": "FrozenRoarYoung Paradise Field sprite.png",
        "foods": {
         "type": "Frozen Meat",
         "also": null,
         "list": [
          "Frozen Meat",
          "Canned Meat",
          "Beef Stroganoff"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "okojotchi",
         "name": "Okojotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "okojotchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "wolftchi",
         "name": "Wolftchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "wolftchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "polakumatchi",
         "name": "Polakumatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 40 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "polakumatchiparadiseartwork.webp",
         "role": "Predator"
        },
        {
         "id": "azaratchi",
         "name": "Azaratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "azaratchiparadiseartwork.webp",
         "role": "Predator"
        }
       ]
      },
      {
       "young": {
        "id": "glide-young",
        "name": "Glide Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Frozen Kid in the Ice Field",
         "Have majority Northern Seafood icons in its Tama Cells"
        ],
        "picture": "frozenglideyoungparadiseartwork.webp",
        "field": "Ice Field",
        "species": "Glide",
        "sprite": "FrozenGlideYoung Paradise Field sprite.png",
        "foods": {
         "type": "Northern Seafood",
         "also": null,
         "list": [
          "Northern Seafood",
          "Salmon Roe",
          "Blinis"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "icy-irukatchi",
         "name": "Icy Irukatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "shiroirukatchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "ginjirotchi",
         "name": "Ginjirotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "ginjirotchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "rakkotchi",
         "name": "Rakkotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "rakkotchiparadiseartwork.webp",
         "role": "Predator"
        },
        {
         "id": "hoppentchi",
         "name": "Hoppentchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 30 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "hoppentchiparadiseartwork.webp",
         "role": "Prey"
        }
       ]
      },
      {
       "young": {
        "id": "toddle-young",
        "name": "Toddle Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Frozen Kid in the Ice Field",
         "Have majority Red Berries icons in its Tama Cells"
        ],
        "picture": "frozentoddleyoungparadiseartwork.webp",
        "field": "Ice Field",
        "species": "Toddle",
        "sprite": "FrozenToddleYoung Paradise Field sprite.png",
        "foods": {
         "type": "Red Berries",
         "also": null,
         "list": [
          "Beets",
          "Red Berries",
          "Borscht",
          "Hot Tea with Jam"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "lemmingtchi",
         "name": "Lemmingtchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "lemmingtchiparadiseartwork.webp",
         "role": "Prey"
        },
        {
         "id": "moosetchi",
         "name": "Moosetchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "moosetchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "raichotchi",
         "name": "Raichotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "raichotchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "yukiusatchi",
         "name": "Yukiusatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "yukiusatchiparadiseartwork.webp",
         "role": "Prey"
        }
       ]
      },
      {
       "young": {
        "id": "float-young",
        "name": "Float Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Frozen Kid's diet is indeterminate"
        ],
        "picture": "frozenfloatyoungparadiseartwork.webp",
        "field": "Ice Field",
        "species": "Float",
        "sprite": "FrozenFloatYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": [
         "Cannot evolve into Hobohorntchi"
        ]
       },
       "adults": [
        {
         "id": "nerinetchi",
         "name": "Nerinetchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "nerinetchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "dangouotchi",
         "name": "Dangouotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "dangouotchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "yaytytchi",
         "name": "Yaytytchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "yaytytchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "yukiraratchi",
         "name": "Yukiraratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 30 minutes",
          "happiness": "Drops by one every 40 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "yukiraratchiparadiseartwork.webp",
         "role": "Neutral"
        }
       ]
      }
     ],
     "level": 4
    },
    {
     "name": "Forest Field",
     "icon": "bamboo",
     "kid": {
      "id": "forest-kid",
      "name": "Forest Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "40% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi in the Forest Field",
       "Evolution is prompted when there are 4 bamboo icons in its Tama Cells"
      ],
      "picture": "forestkidparadiseartwork.webp"
     },
     "groups": [
      {
       "young": {
        "id": "roar-young",
        "name": "Roar Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Forest Kid in the Forest Field",
         "Have majority Peking Meat icons in its Tama Cells"
        ],
        "picture": "forestroaryoungparadiseartwork.webp",
        "field": "Forest Field",
        "species": "Roar",
        "sprite": "ForestRoarYoung new Paradise Field sprite.png",
        "foods": {
         "type": "Peking Meat",
         "also": null,
         "list": [
          "Chashu Pork",
          "Peking Meat",
          "Warm Buns"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "forest-horhotchi",
         "name": "Forest Horhotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "foresthorhotchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "konkotchi",
         "name": "Konkotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "konkotchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "tigaotchi",
         "name": "Tigaotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "tigaotchifaceforward-artwork.webp",
         "role": "Predator"
        },
        {
         "id": "tanoontchi",
         "name": "Tanoontchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "tanoontchifaceforward-artwork.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "toddle-young",
        "name": "Toddle Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Forest Kid in the Forest Field",
         "Have majority Bamboo Grass icons in its Tama Cells"
        ],
        "picture": "foresttoddleyoungparadiseartwork.webp",
        "field": "Forest Field",
        "species": "Toddle",
        "sprite": "ForestToddleYoung Paradise Field sprite.png",
        "foods": {
         "type": "Bamboo Grass",
         "also": null,
         "list": [
          "Bamboo Grass",
          "Sesame Leaves",
          "Bamboo Leaf Rice Cake",
          "Sesame Pancake"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "lessapantchi",
         "name": "Lessapantchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "lessapantchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "kanokotchi",
         "name": "Kanokotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "kanokotchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "suigyutchi",
         "name": "Suigyutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "sugyutchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "panbootchi",
         "name": "Panbootchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "panbootchifaceforward-artwork.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "chirp-young",
        "name": "Chirp Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Forest Kid in the Forest Field",
         "Have majority Pomegranate icons in its Tama Cells"
        ],
        "picture": "forestchirpyoungparadiseartwork.webp",
        "field": "Forest Field",
        "species": "Chirp",
        "sprite": "ForestChirpYoung Paradise Field sprite.png",
        "foods": {
         "type": "Pomegranate",
         "also": null,
         "list": [
          "Persimmon",
          "Pomegranate",
          "Che Thai"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "kachitchi",
         "name": "Kachitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "kachitchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "tokipatchi",
         "name": "Tokipatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "tokipatchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "kuchipatchi",
         "name": "Kuchipatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 30 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "kuchipatchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "sparrotchi",
         "name": "Sparrotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "sparrotchifaceforward-artwork.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "sprout-young",
        "name": "Sprout Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Forest Kid's diet is indeterminate"
        ],
        "picture": "forestsproutyoungparadiseartwork.webp",
        "field": "Forest Field",
        "species": "Sprout",
        "sprite": "ForestSproutYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": []
       },
       "adults": [
        {
         "id": "shiitaketchi",
         "name": "Shiitaketchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "shitaketchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "peatchi",
         "name": "Peatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "peatchifaceforward-artwork.webp",
         "role": "Prey"
        },
        {
         "id": "nappatchi",
         "name": "Nappatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "nappatchifaceforward.webp",
         "role": "Neutral"
        },
        {
         "id": "rushraditchi",
         "name": "Rushraditchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "rushraditchifaceforward-artwork.webp",
         "role": "Prey"
        }
       ]
      }
     ],
     "level": 6
    }
   ],
   "special": {
    "adult": {
     "id": "manapatchi",
     "name": "Manapatchi",
     "lasts": "Until it dies, breeds or you pick a new egg",
     "needs": {
      "hunger": "Drops by one every 80 minutes",
      "happiness": "Drops by one every 90 minutes",
      "sickness": "30% chance after care mistake"
     },
     "get": [
      "Connect an Orange Tropics version with two different versions during the Young Stage",
      "Cannot evolve from a Tropical Sprout Young"
     ],
     "picture": "manapatchiparadiseartwork.webp",
     "role": "Neutral"
    },
    "kid": {
     "id": "tropical-kid",
     "name": "Tropical Kid",
     "lasts": "24-28 hours",
     "needs": {
      "hunger": "Decreases by one every 45 minutes",
      "happiness": "Decreases by one every 20 minutes",
      "sickness": "40% chance after a care mistake"
     },
     "get": [
      "Raise Babymarutchi in the Tropical Field",
      "Evolution is prompted when there are 4 hibiscus icons in its Tama Cells"
     ],
     "picture": "tropicalkidparadiseartwork.webp"
    },
    "youngs": [
     {
      "id": "roar-young",
      "name": "Roar Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Tropical Kid in the Tropical Field",
       "Have majority Tropical Meat icons in its Tama Cells"
      ],
      "picture": "tropicalroaryoungparadiseartwork.webp",
      "field": "Tropical Field",
      "species": "Roar",
      "sprite": "TropicalRoarYoung Paradise Field sprite.png",
      "foods": {
       "type": "Tropical Meat",
       "also": null,
       "list": [
        "Tropical Steak",
        "Tropical Patty",
        "Hawaiian Burger"
       ]
      },
      "noDiet": false,
      "note": []
     },
     {
      "id": "toddle-young",
      "name": "Toddle Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Tropical Kid in the Tropical Field",
       "Have majority Banana icons in its Tama Cells"
      ],
      "picture": "tropicaltoddleyoungparadiseartwork.webp",
      "field": "Tropical Field",
      "species": "Toddle",
      "sprite": "TropicalToddleYoung Paradise Field sprite.png",
      "foods": {
       "type": "Banana",
       "also": null,
       "list": [
        "Tropical Fruits",
        "Bananas",
        "Fruit Jelly",
        "Banana on a Stick"
       ]
      },
      "noDiet": false,
      "note": []
     },
     {
      "id": "lick-young",
      "name": "Lick Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Tropical Kid in the Tropical Field",
       "Have majority Butterflies icons in its Tama Cells"
      ],
      "picture": "tropicallickyoungparadiseartwork.webp",
      "field": "Tropical Field",
      "species": "Lick",
      "sprite": "TropicalLickYoung Paradise Field sprite.png",
      "foods": {
       "type": "Butterflies",
       "also": null,
       "list": [
        "Butterfly Snacks",
        "Meal Critters",
        "Butterfly Salad"
       ]
      },
      "noDiet": false,
      "note": []
     }
    ]
   },
   "cannotBreed": {
    "id": "bbmarutchi",
    "name": "Bbmarutchi",
    "lasts": "Until it dies, breeds or you pick a new egg",
    "needs": {
     "hunger": "Drops by one every 5 minutes",
     "happiness": "Drops by one every 10 minutes",
     "sickness": "35% chance after care mistake"
    },
    "get": [
     "Evolves after 4 hours in the Baby stage by maintaining less than four of a single Field Cell type (e.g. switching Tama Fields just before 15 minutes)",
     "Can also be obtained from the Kid stage by consistently switching fields and preventing evolution",
     "Cannot breed with other adults"
    ],
    "picture": "bbmarutchi-paradise-artwork.webp",
    "role": "Neutral"
   }
  },
  {
   "id": "white-glacier",
   "name": "White Glacier",
   "unlocks": "the planet levels up",
   "baby": {
    "id": "babymarutchi",
    "name": "Babymarutchi",
    "lasts": "1-4 hours",
    "needs": {
     "hunger": "Drops by one every 3 minutes",
     "happiness": "Drops by one every 5 minutes",
     "sickness": "Always gets sick a single time 10 minutes after hatching"
    },
    "get": [
     "Always hatches from an egg",
     "Evolution is prompted upon obtaining 4 of a single field cell type",
     "Automatically evolves if the evolution prompt is missed twice, or after 4 total hours"
    ],
    "picture": "babymarutchi.webp"
   },
   "fields": [
    {
     "name": "Ice Field",
     "icon": "snowflake",
     "kid": {
      "id": "frozen-kid",
      "name": "Frozen Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "40% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi in the Ice Field",
       "Evolution is prompted when there are 4 snowflake icons in its Tama Cells"
      ],
      "picture": "frozenkidparadiseartwork.webp"
     },
     "groups": [
      {
       "young": {
        "id": "roar-young",
        "name": "Roar Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Frozen Kid in the Ice Field",
         "Have majority Frozen Meat icons in its Tama Cells"
        ],
        "picture": "frozenroaryoungparadiseartwork.webp",
        "field": "Ice Field",
        "species": "Roar",
        "sprite": "FrozenRoarYoung Paradise Field sprite.png",
        "foods": {
         "type": "Frozen Meat",
         "also": null,
         "list": [
          "Frozen Meat",
          "Canned Meat",
          "Beef Stroganoff"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "okojotchi",
         "name": "Okojotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "okojotchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "wolftchi",
         "name": "Wolftchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "wolftchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "polakumatchi",
         "name": "Polakumatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 40 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "polakumatchiparadiseartwork.webp",
         "role": "Predator"
        },
        {
         "id": "azaratchi",
         "name": "Azaratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "azaratchiparadiseartwork.webp",
         "role": "Predator"
        }
       ]
      },
      {
       "young": {
        "id": "glide-young",
        "name": "Glide Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Frozen Kid in the Ice Field",
         "Have majority Northern Seafood icons in its Tama Cells"
        ],
        "picture": "frozenglideyoungparadiseartwork.webp",
        "field": "Ice Field",
        "species": "Glide",
        "sprite": "FrozenGlideYoung Paradise Field sprite.png",
        "foods": {
         "type": "Northern Seafood",
         "also": null,
         "list": [
          "Northern Seafood",
          "Salmon Roe",
          "Blinis"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "icy-irukatchi",
         "name": "Icy Irukatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "shiroirukatchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "ginjirotchi",
         "name": "Ginjirotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "ginjirotchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "rakkotchi",
         "name": "Rakkotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "rakkotchiparadiseartwork.webp",
         "role": "Predator"
        },
        {
         "id": "hoppentchi",
         "name": "Hoppentchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 30 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "hoppentchiparadiseartwork.webp",
         "role": "Prey"
        }
       ]
      },
      {
       "young": {
        "id": "toddle-young",
        "name": "Toddle Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Frozen Kid in the Ice Field",
         "Have majority Red Berries icons in its Tama Cells"
        ],
        "picture": "frozentoddleyoungparadiseartwork.webp",
        "field": "Ice Field",
        "species": "Toddle",
        "sprite": "FrozenToddleYoung Paradise Field sprite.png",
        "foods": {
         "type": "Red Berries",
         "also": null,
         "list": [
          "Beets",
          "Red Berries",
          "Borscht",
          "Hot Tea with Jam"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "lemmingtchi",
         "name": "Lemmingtchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "lemmingtchiparadiseartwork.webp",
         "role": "Prey"
        },
        {
         "id": "moosetchi",
         "name": "Moosetchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "moosetchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "raichotchi",
         "name": "Raichotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "raichotchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "yukiusatchi",
         "name": "Yukiusatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "yukiusatchiparadiseartwork.webp",
         "role": "Prey"
        }
       ]
      },
      {
       "young": {
        "id": "float-young",
        "name": "Float Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Frozen Kid's diet is indeterminate"
        ],
        "picture": "frozenfloatyoungparadiseartwork.webp",
        "field": "Ice Field",
        "species": "Float",
        "sprite": "FrozenFloatYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": [
         "Cannot evolve into Hobohorntchi"
        ]
       },
       "adults": [
        {
         "id": "nerinetchi",
         "name": "Nerinetchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "nerinetchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "dangouotchi",
         "name": "Dangouotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "dangouotchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "yaytytchi",
         "name": "Yaytytchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "yaytytchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "yukiraratchi",
         "name": "Yukiraratchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 30 minutes",
          "happiness": "Drops by one every 40 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "yukiraratchiparadiseartwork.webp",
         "role": "Neutral"
        }
       ]
      }
     ],
     "level": 1
    },
    {
     "name": "Tropical Field",
     "icon": "hibiscus",
     "kid": {
      "id": "tropical-kid",
      "name": "Tropical Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "40% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi in the Tropical Field",
       "Evolution is prompted when there are 4 hibiscus icons in its Tama Cells"
      ],
      "picture": "tropicalkidparadiseartwork.webp"
     },
     "groups": [
      {
       "young": {
        "id": "roar-young",
        "name": "Roar Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Tropical Kid in the Tropical Field",
         "Have majority Tropical Meat icons in its Tama Cells"
        ],
        "picture": "tropicalroaryoungparadiseartwork.webp",
        "field": "Tropical Field",
        "species": "Roar",
        "sprite": "TropicalRoarYoung Paradise Field sprite.png",
        "foods": {
         "type": "Tropical Meat",
         "also": null,
         "list": [
          "Tropical Steak",
          "Tropical Patty",
          "Hawaiian Burger"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "tropical-meowtchi",
         "name": "Tropical Meowtchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "tropicalmeowtchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "madillotchi",
         "name": "Madillotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "madillotchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "tarantytchi",
         "name": "Tarantytchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "tarantytchiparadiseartwork.webp",
         "role": "Predator"
        },
        {
         "id": "crocotchi",
         "name": "Crocotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 40 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "crocotchiparadiseartwork.webp",
         "role": "Predator"
        }
       ]
      },
      {
       "young": {
        "id": "toddle-young",
        "name": "Toddle Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Tropical Kid in the Tropical Field",
         "Have majority Banana icons in its Tama Cells"
        ],
        "picture": "tropicaltoddleyoungparadiseartwork.webp",
        "field": "Tropical Field",
        "species": "Toddle",
        "sprite": "TropicalToddleYoung Paradise Field sprite.png",
        "foods": {
         "type": "Banana",
         "also": null,
         "list": [
          "Tropical Fruits",
          "Bananas",
          "Fruit Jelly",
          "Banana on a Stick"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "tropical-mametchi",
         "name": "Tropical Mametchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "tropicalmametchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "parorotchi",
         "name": "Parorotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "parorotchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "tenatchi",
         "name": "Tenatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "tenatchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "namakemotchi",
         "name": "Namakemotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "namakemotchiparadiseartwork.webp",
         "role": "Prey"
        }
       ]
      },
      {
       "young": {
        "id": "lick-young",
        "name": "Lick Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Tropical Kid in the Tropical Field",
         "Have majority Butterflies icons in its Tama Cells"
        ],
        "picture": "tropicallickyoungparadiseartwork.webp",
        "field": "Tropical Field",
        "species": "Lick",
        "sprite": "TropicalLickYoung Paradise Field sprite.png",
        "foods": {
         "type": "Butterflies",
         "also": null,
         "list": [
          "Butterfly Snacks",
          "Meal Critters",
          "Butterfly Salad"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "kuikuitchi",
         "name": "Kuikuitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 30 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "kuikuitchiparadiseartwork.webp",
         "role": "Predator"
        },
        {
         "id": "poizutchi",
         "name": "Poizutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "poizutchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "chameleotchi",
         "name": "Chameleotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "chameleotchi.webp",
         "role": "Neutral"
        },
        {
         "id": "iguanatchi",
         "name": "Iguanatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "iguanatchiparadiseartwork.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "sprout-young",
        "name": "Sprout Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Tropical Kid's diet is indeterminate"
        ],
        "picture": "tropicalsproutyoungparadiseartwork.webp",
        "field": "Tropical Field",
        "species": "Sprout",
        "sprite": "TropicalSproutYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": [
         "Cannot evolve into Manapatchi"
        ]
       },
       "adults": [
        {
         "id": "yashikitchi",
         "name": "Yashikitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "yashikitchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "tropical-potsunentchi",
         "name": "Tropical Potsunentchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "tropicalpotsunentchiparadiseartwork.webp",
         "role": "Prey"
        },
        {
         "id": "ananatchi",
         "name": "Ananatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "ananatchiparadiseartwork.webp",
         "role": "Prey"
        },
        {
         "id": "avovotchi",
         "name": "Avovotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "avovotchiparadiseartwork.webp",
         "role": "Neutral"
        }
       ]
      }
     ],
     "level": 4
    },
    {
     "name": "Forest Field",
     "icon": "bamboo",
     "kid": {
      "id": "forest-kid",
      "name": "Forest Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "40% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi in the Forest Field",
       "Evolution is prompted when there are 4 bamboo icons in its Tama Cells"
      ],
      "picture": "forestkidparadiseartwork.webp"
     },
     "groups": [
      {
       "young": {
        "id": "roar-young",
        "name": "Roar Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Forest Kid in the Forest Field",
         "Have majority Peking Meat icons in its Tama Cells"
        ],
        "picture": "forestroaryoungparadiseartwork.webp",
        "field": "Forest Field",
        "species": "Roar",
        "sprite": "ForestRoarYoung new Paradise Field sprite.png",
        "foods": {
         "type": "Peking Meat",
         "also": null,
         "list": [
          "Chashu Pork",
          "Peking Meat",
          "Warm Buns"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "forest-horhotchi",
         "name": "Forest Horhotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "foresthorhotchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "konkotchi",
         "name": "Konkotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "konkotchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "tigaotchi",
         "name": "Tigaotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "tigaotchifaceforward-artwork.webp",
         "role": "Predator"
        },
        {
         "id": "tanoontchi",
         "name": "Tanoontchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "tanoontchifaceforward-artwork.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "toddle-young",
        "name": "Toddle Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Forest Kid in the Forest Field",
         "Have majority Bamboo Grass icons in its Tama Cells"
        ],
        "picture": "foresttoddleyoungparadiseartwork.webp",
        "field": "Forest Field",
        "species": "Toddle",
        "sprite": "ForestToddleYoung Paradise Field sprite.png",
        "foods": {
         "type": "Bamboo Grass",
         "also": null,
         "list": [
          "Bamboo Grass",
          "Sesame Leaves",
          "Bamboo Leaf Rice Cake",
          "Sesame Pancake"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "lessapantchi",
         "name": "Lessapantchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "lessapantchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "kanokotchi",
         "name": "Kanokotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "kanokotchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "suigyutchi",
         "name": "Suigyutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "sugyutchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "panbootchi",
         "name": "Panbootchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "panbootchifaceforward-artwork.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "chirp-young",
        "name": "Chirp Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Forest Kid in the Forest Field",
         "Have majority Pomegranate icons in its Tama Cells"
        ],
        "picture": "forestchirpyoungparadiseartwork.webp",
        "field": "Forest Field",
        "species": "Chirp",
        "sprite": "ForestChirpYoung Paradise Field sprite.png",
        "foods": {
         "type": "Pomegranate",
         "also": null,
         "list": [
          "Persimmon",
          "Pomegranate",
          "Che Thai"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "kachitchi",
         "name": "Kachitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "kachitchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "tokipatchi",
         "name": "Tokipatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "tokipatchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "kuchipatchi",
         "name": "Kuchipatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 30 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "kuchipatchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "sparrotchi",
         "name": "Sparrotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "sparrotchifaceforward-artwork.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "sprout-young",
        "name": "Sprout Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Forest Kid's diet is indeterminate"
        ],
        "picture": "forestsproutyoungparadiseartwork.webp",
        "field": "Forest Field",
        "species": "Sprout",
        "sprite": "ForestSproutYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": []
       },
       "adults": [
        {
         "id": "shiitaketchi",
         "name": "Shiitaketchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "shitaketchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "peatchi",
         "name": "Peatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "peatchifaceforward-artwork.webp",
         "role": "Prey"
        },
        {
         "id": "nappatchi",
         "name": "Nappatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "nappatchifaceforward.webp",
         "role": "Neutral"
        },
        {
         "id": "rushraditchi",
         "name": "Rushraditchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 90 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "rushraditchifaceforward-artwork.webp",
         "role": "Prey"
        }
       ]
      }
     ],
     "level": 6
    }
   ],
   "special": {
    "adult": {
     "id": "hobohorntchi",
     "name": "Hobohorntchi",
     "lasts": "Until it dies, breeds or you pick a new egg",
     "needs": {
      "hunger": "Drops by one every 80 minutes",
      "happiness": "Drops by one every 90 minutes",
      "sickness": "30% chance after care mistake"
     },
     "get": [
      "Connect a White Glacier version with two different versions during the Young Stage",
      "Cannot evolve from a Frozen Float Young"
     ],
     "picture": "hobohorntchiparadiseartwork.webp",
     "role": "Neutral"
    },
    "kid": {
     "id": "frozen-kid",
     "name": "Frozen Kid",
     "lasts": "24-28 hours",
     "needs": {
      "hunger": "Decreases by one every 45 minutes",
      "happiness": "Decreases by one every 20 minutes",
      "sickness": "40% chance after a care mistake"
     },
     "get": [
      "Raise Babymarutchi in the Ice Field",
      "Evolution is prompted when there are 4 snowflake icons in its Tama Cells"
     ],
     "picture": "frozenkidparadiseartwork.webp"
    },
    "youngs": [
     {
      "id": "roar-young",
      "name": "Roar Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Frozen Kid in the Ice Field",
       "Have majority Frozen Meat icons in its Tama Cells"
      ],
      "picture": "frozenroaryoungparadiseartwork.webp",
      "field": "Ice Field",
      "species": "Roar",
      "sprite": "FrozenRoarYoung Paradise Field sprite.png",
      "foods": {
       "type": "Frozen Meat",
       "also": null,
       "list": [
        "Frozen Meat",
        "Canned Meat",
        "Beef Stroganoff"
       ]
      },
      "noDiet": false,
      "note": []
     },
     {
      "id": "glide-young",
      "name": "Glide Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Frozen Kid in the Ice Field",
       "Have majority Northern Seafood icons in its Tama Cells"
      ],
      "picture": "frozenglideyoungparadiseartwork.webp",
      "field": "Ice Field",
      "species": "Glide",
      "sprite": "FrozenGlideYoung Paradise Field sprite.png",
      "foods": {
       "type": "Northern Seafood",
       "also": null,
       "list": [
        "Northern Seafood",
        "Salmon Roe",
        "Blinis"
       ]
      },
      "noDiet": false,
      "note": []
     },
     {
      "id": "toddle-young",
      "name": "Toddle Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Frozen Kid in the Ice Field",
       "Have majority Red Berries icons in its Tama Cells"
      ],
      "picture": "frozentoddleyoungparadiseartwork.webp",
      "field": "Ice Field",
      "species": "Toddle",
      "sprite": "FrozenToddleYoung Paradise Field sprite.png",
      "foods": {
       "type": "Red Berries",
       "also": null,
       "list": [
        "Beets",
        "Red Berries",
        "Borscht",
        "Hot Tea with Jam"
       ]
      },
      "noDiet": false,
      "note": []
     }
    ]
   },
   "cannotBreed": {
    "id": "bbmarutchi",
    "name": "Bbmarutchi",
    "lasts": "Until it dies, breeds or you pick a new egg",
    "needs": {
     "hunger": "Drops by one every 5 minutes",
     "happiness": "Drops by one every 10 minutes",
     "sickness": "35% chance after care mistake"
    },
    "get": [
     "Evolves after 4 hours in the Baby stage by maintaining less than four of a single Field Cell type (e.g. switching Tama Fields just before 15 minutes)",
     "Can also be obtained from the Kid stage by consistently switching fields and preventing evolution",
     "Cannot breed with other adults"
    ],
    "picture": "bbmarutchi-paradise-artwork.webp",
    "role": "Neutral"
   }
  },
  {
   "id": "neon-planets",
   "name": "Neon Planets",
   "unlocks": "the Tama Galaxy levels up",
   "baby": {
    "id": "babymarutchi",
    "name": "Babymarutchi",
    "lasts": "1-4 hours",
    "needs": {
     "hunger": "Drops by one every 3 minutes",
     "happiness": "Drops by one every 5 minutes",
     "sickness": "Always gets sick a single time 10 minutes after hatching"
    },
    "get": [
     "Always hatches from an egg",
     "Evolution is prompted upon obtaining 4 of a single planet cell type",
     "Automatically evolves if the evolution prompt is missed twice, or after 4 total hours"
    ],
    "picture": "babymarutchi.webp"
   },
   "fields": [
    {
     "name": "Cosmic Planet",
     "icon": "Cosmic Planet",
     "kid": {
      "id": "galaxy-kid",
      "name": "Galaxy Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "40% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi on Cosmic Planet",
       "Evolution is prompted when there are 4 Cosmic Planet icons in its Tama Cells"
      ],
      "picture": "galaxy-kid-paradise-artwork.webp"
     },
     "groups": [
      {
       "young": {
        "id": "piko-young",
        "name": "Piko Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Galaxy Kid on Cosmic Planet",
         "Have majority Sparkle Fruit icons in its Tama Cells"
        ],
        "picture": "piko-young-paradise-artwork.webp",
        "field": "Cosmic Planet",
        "species": "Pikopiko",
        "sprite": "PikoYoung Paradise Field sprite.png",
        "foods": {
         "type": "Sparkle Fruit",
         "also": null,
         "list": [
          "Sparkle Fruit",
          "Sparkle Berry",
          "Stargaze Pie",
          "Zero-Gravity Juice"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "cosmitchi",
         "name": "Cosmitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "cosmitchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "hoshimortchi",
         "name": "Hoshimortchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "hoshimortchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "uchutchi",
         "name": "Uchutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 40 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "uchutchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "kumamutchi",
         "name": "Kumamutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "kumamutchi-paradise-artwork.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "slithr-young",
        "name": "Slithr Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Galaxy Kid on Cosmic Planet",
         "Have majority Squiggle Ham icons in its Tama Cells"
        ],
        "picture": "slithr-young-paradise-artwork.webp",
        "field": "Cosmic Planet",
        "species": "Slither",
        "sprite": "SlithrYoung Paradise Field sprite.png",
        "foods": {
         "type": "Squiggle Ham",
         "also": null,
         "list": [
          "Squiggle Ham",
          "Squiggle Sausages",
          "Invader Sandwich"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "ukiukitchi",
         "name": "Ukiukitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "ukiukitchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "pochipotchi",
         "name": "Pochipotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "pochipotchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "takonyatchi",
         "name": "Takonyatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 30 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "takonyatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kumarstchi",
         "name": "Kumarstchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "kumarstchi-paradise-artwork.webp",
         "role": "Predator"
        }
       ]
      },
      {
       "young": {
        "id": "orbit-young",
        "name": "Orbit Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Galaxy Kid on Cosmic Planet",
         "Have majority Mobius Donut icons in its Tama Cells"
        ],
        "picture": "orbit-young-paradise-artwork.webp",
        "field": "Cosmic Planet",
        "species": "Orbit",
        "sprite": "OrbitYoung Paradise Field sprite.png",
        "foods": {
         "type": "Mobius Donut",
         "also": null,
         "list": [
          "Mobius Donut",
          "Whirly Baumkuchen",
          "Moonsault Donut"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "hanawatchi",
         "name": "Hanawatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "hanawatchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "nagarebotchi",
         "name": "Nagarebotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "nagarebotchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "planetchi",
         "name": "Planetchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "planetchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "quepealetchi",
         "name": "Quepealetchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "quepealetchi-paradise-artwork.webp",
         "role": "Prey"
        }
       ]
      },
      {
       "young": {
        "id": "mech-young",
        "name": "Mech Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Galaxy Kid's diet is indeterminate"
        ],
        "picture": "mech-young-paradise-artwork.webp",
        "field": "Cosmic Planet",
        "species": "Mech",
        "sprite": "MechYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": [
         "Cannot evolve into Mimimimitchi"
        ]
       },
       "adults": [
        {
         "id": "mamerobotchi",
         "name": "Mamerobotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "mamerobotchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "uchuhikotchi",
         "name": "Uchuhikotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "uchuhikotchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "satelatchi",
         "name": "Satelatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "satelatchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "parabolatchi",
         "name": "Parabolatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 30 minutes",
          "happiness": "Drops by one every 40 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "parabolatchi-paradise-artwork.webp",
         "role": "Neutral"
        }
       ]
      }
     ],
     "level": 1
    },
    {
     "name": "New Tamagotchi Planet",
     "icon": "New Tamagotchi Planet",
     "kid": {
      "id": "newtama-kid",
      "name": "Newtama Kid",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "40% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi on New Tamagotchi Planet",
       "Evolution is prompted when there are 4 New Tamagotchi Planet icons in its Tama Cells"
      ],
      "picture": "newtama-kid-paradise-artwork.webp"
     },
     "groups": [
      {
       "young": {
        "id": "land-young",
        "name": "Land Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Newtama Kid on New Tamagotchi Planet",
         "Have majority Land icons in its Tama Cells"
        ],
        "picture": "land-young-paradise-artwork.webp",
        "field": "New Tamagotchi Planet",
        "species": "Land",
        "sprite": "LandYoung Paradise Field sprite.png",
        "foods": {
         "type": "Land",
         "also": null,
         "list": [
          "Big Meat",
          "Carrot",
          "Shredded Carrots"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "meowtchi",
         "name": "Meowtchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "meowtchi.webp",
         "role": "Neutral"
        },
        {
         "id": "okojotchi",
         "name": "Okojotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "okojotchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "molmotchi",
         "name": "Molmotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "molmotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "tenatchi",
         "name": "Tenatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "tenatchiparadiseartwork.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "water-young",
        "name": "Water Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Newtama Kid on New Tamagotchi Planet",
         "Have majority Water icons in its Tama Cells"
        ],
        "picture": "water-young-paradise-artwork.webp",
        "field": "New Tamagotchi Planet",
        "species": "Water",
        "sprite": "WaterYoung Paradise Field sprite.png",
        "foods": {
         "type": "Water",
         "also": null,
         "list": [
          "Seafood",
          "Shellfish",
          "Fried Fish",
          "Grilled Shellfish"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "irukatchi",
         "name": "Irukatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "irukatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "axolopatchi",
         "name": "Axolopatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "axolopatchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "mendakotchi",
         "name": "Mendakotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "mendakotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kawazutchi",
         "name": "Kawazutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "kawazutchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "sky-young",
        "name": "Sky Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise a Newtama Kid on New Tamagotchi Planet",
         "Have majority Sky icons in its Tama Cells"
        ],
        "picture": "sky-young-paradise-artwork.webp",
        "field": "New Tamagotchi Planet",
        "species": "Sky",
        "sprite": "SkyYoung Paradise Field sprite.png",
        "foods": {
         "type": "Sky",
         "also": null,
         "list": [
          "Whole Chicken",
          "Corn",
          "Corn Flakes"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "horhotchi",
         "name": "Horhotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "horhotchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "gemtchi",
         "name": "Gemtchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "gemtchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "mongatchi",
         "name": "Mongatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "mongatchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "batchi",
         "name": "Batchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "batchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "forest-young",
        "name": "Forest Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Newtama Kid's diet is indeterminate"
        ],
        "picture": "forest-young-paradise-artwork.webp",
        "field": "New Tamagotchi Planet",
        "species": "Forest",
        "sprite": "ForestYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": []
       },
       "adults": [
        {
         "id": "lessapantchi",
         "name": "Lessapantchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "lessapantchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "parorotchi",
         "name": "Parorotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "parorotchiparadiseartwork.webp",
         "role": "Neutral"
        },
        {
         "id": "kanokotchi",
         "name": "Kanokotchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "kanokotchifaceforward-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "yukiusatchi",
         "name": "Yukiusatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "yukiusatchiparadiseartwork.webp",
         "role": "Prey"
        }
       ]
      }
     ],
     "level": 4
    },
    {
     "name": "Tamagotchi Planet",
     "icon": "Tamagotchi Planet",
     "kid": {
      "id": "marutchi",
      "name": "Marutchi",
      "lasts": "24-28 hours",
      "needs": {
       "hunger": "Decreases by one every 45 minutes",
       "happiness": "Decreases by one every 20 minutes",
       "sickness": "40% chance after a care mistake"
      },
      "get": [
       "Raise Babymarutchi on Tamagotchi Planet",
       "Evolution is prompted when there are 4 Tamagotchi Planet icons in its Tama Cells"
      ],
      "picture": "marutchi-paradise-artwork.webp"
     },
     "groups": [
      {
       "young": {
        "id": "curl-young",
        "name": "Curl Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise Marutchi on Tamagotchi Planet",
         "Have majority Curl icons in its Tama Cells"
        ],
        "picture": "curl-young-paradise-artwork.webp",
        "field": "Tamagotchi Planet",
        "species": "Curl",
        "sprite": "CurlYoung Paradise Field sprite.png",
        "foods": {
         "type": "Curl",
         "also": null,
         "list": [
          "Matsutake",
          "Strawberry",
          "Strawberry Tart"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "memetchi",
         "name": "Memetchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "memetchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "furawatchi",
         "name": "Furawatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 40 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "furawatchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "makiko",
         "name": "Makiko",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 40 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "makiko-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "gozarutchi",
         "name": "Gozarutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 30 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "gozarutchi-paradise-artwork.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "sparkl-young",
        "name": "Sparkl Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise Marutchi on Tamagotchi Planet",
         "Have majority Sparkl icons in its Tama Cells"
        ],
        "picture": "sparkl-young-paradise-artwork.webp",
        "field": "Tamagotchi Planet",
        "species": "Sparkle",
        "sprite": "SparklYoung Paradise Field sprite.png",
        "foods": {
         "type": "Sparkl",
         "also": null,
         "list": [
          "TamaDonuts",
          "Tomato",
          "Spaghetti"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "lovelitchi",
         "name": "Lovelitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "lovelitchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "melodytchi",
         "name": "Melodytchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "melodytchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "moriritchi",
         "name": "Moriritchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "moriritchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "kuromametchi",
         "name": "Kuromametchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "kuromametchi-paradise-artwork.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "fluffy-young",
        "name": "Fluffy Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Raise Marutchi on Tamagotchi Planet",
         "Have majority Fluffy icons in its Tama Cells"
        ],
        "picture": "fluffy-young-paradise-artwork.webp",
        "field": "Tamagotchi Planet",
        "species": "Fluffy",
        "sprite": "FluffyYoung Paradise Field sprite.png",
        "foods": {
         "type": "Fluffy",
         "also": null,
         "list": [
          "Rice Ball",
          "Long Roll",
          "Rice Ball Lunch",
          "Sandwich Roll"
         ]
        },
        "noDiet": false,
        "note": []
       },
       "adults": [
        {
         "id": "neliatchi",
         "name": "Neliatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "neliatchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "milktchi",
         "name": "Milktchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "milktchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "unimarutchi",
         "name": "Unimarutchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 60 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "unimarutchi-paradise-artwork.webp",
         "role": "Neutral"
        },
        {
         "id": "weeptchi",
         "name": "Weeptchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 70 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "weeptchi-paradise-artwork.webp",
         "role": "Neutral"
        }
       ]
      },
      {
       "young": {
        "id": "tama-young",
        "name": "Tama Young",
        "lasts": "24 hours",
        "needs": {
         "hunger": "Decreases by one every 60 minutes",
         "happiness": "Decreases by one every 30 minutes",
         "sickness": "35% chance after a care mistake"
        },
        "get": [
         "Appears if a Marutchi's diet is indeterminate"
        ],
        "picture": "tama-young-paradise-artwork.webp",
        "field": "Tamagotchi Planet",
        "species": "Tama",
        "sprite": "TamaYoung Paradise Field sprite.png",
        "foods": null,
        "noDiet": true,
        "note": []
       },
       "adults": [
        {
         "id": "mametchi",
         "name": "Mametchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 60 minutes",
          "happiness": "Drops by one every 80 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0 care mistakes",
          "Fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "mametchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "mimitchi",
         "name": "Mimitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 50 minutes",
          "happiness": "Drops by one every 70 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "0-1 care mistakes",
          "If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each"
         ],
         "picture": "mimitchi-paradise.webp",
         "role": "Neutral"
        },
        {
         "id": "kuchipatchi",
         "name": "Kuchipatchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 30 minutes",
          "happiness": "Drops by one every 90 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "2-5 care mistakes"
         ],
         "picture": "kuchipatchi-paradise.webp",
         "role": "Predator"
        },
        {
         "id": "pochitchi",
         "name": "Pochitchi",
         "lasts": "Until it dies, breeds or you pick a new egg",
         "needs": {
          "hunger": "Drops by one every 80 minutes",
          "happiness": "Drops by one every 50 minutes",
          "sickness": "30% chance after care mistake"
         },
         "get": [
          "6+ care mistakes"
         ],
         "picture": "pochitchi-paradise.webp",
         "role": "Neutral"
        }
       ]
      }
     ],
     "level": 6
    }
   ],
   "special": {
    "adult": {
     "id": "mimimimitchi",
     "name": "Mimimimitchi",
     "lasts": "Until it dies, breeds or you pick a new egg",
     "needs": {
      "hunger": "Drops by one every 80 minutes",
      "happiness": "Drops by one every 90 minutes",
      "sickness": "30% chance after care mistake"
     },
     "get": [
      "Connect a Neon Planets version with two different versions during the Young Stage",
      "Cannot evolve from a Mech Young"
     ],
     "picture": "mimimimitchi-paradise-sprite.webp",
     "role": "Neutral"
    },
    "kid": {
     "id": "galaxy-kid",
     "name": "Galaxy Kid",
     "lasts": "24-28 hours",
     "needs": {
      "hunger": "Decreases by one every 45 minutes",
      "happiness": "Decreases by one every 20 minutes",
      "sickness": "40% chance after a care mistake"
     },
     "get": [
      "Raise Babymarutchi on Cosmic Planet",
      "Evolution is prompted when there are 4 Cosmic Planet icons in its Tama Cells"
     ],
     "picture": "galaxy-kid-paradise-artwork.webp"
    },
    "youngs": [
     {
      "id": "piko-young",
      "name": "Piko Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Galaxy Kid on Cosmic Planet",
       "Have majority Sparkle Fruit icons in its Tama Cells"
      ],
      "picture": "piko-young-paradise-artwork.webp",
      "field": "Cosmic Planet",
      "species": "Pikopiko",
      "sprite": "PikoYoung Paradise Field sprite.png",
      "foods": {
       "type": "Sparkle Fruit",
       "also": null,
       "list": [
        "Sparkle Fruit",
        "Sparkle Berry",
        "Stargaze Pie",
        "Zero-Gravity Juice"
       ]
      },
      "noDiet": false,
      "note": []
     },
     {
      "id": "slithr-young",
      "name": "Slithr Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Galaxy Kid on Cosmic Planet",
       "Have majority Squiggle Ham icons in its Tama Cells"
      ],
      "picture": "slithr-young-paradise-artwork.webp",
      "field": "Cosmic Planet",
      "species": "Slither",
      "sprite": "SlithrYoung Paradise Field sprite.png",
      "foods": {
       "type": "Squiggle Ham",
       "also": null,
       "list": [
        "Squiggle Ham",
        "Squiggle Sausages",
        "Invader Sandwich"
       ]
      },
      "noDiet": false,
      "note": []
     },
     {
      "id": "orbit-young",
      "name": "Orbit Young",
      "lasts": "24 hours",
      "needs": {
       "hunger": "Decreases by one every 60 minutes",
       "happiness": "Decreases by one every 30 minutes",
       "sickness": "35% chance after a care mistake"
      },
      "get": [
       "Raise a Galaxy Kid on Cosmic Planet",
       "Have majority Mobius Donut icons in its Tama Cells"
      ],
      "picture": "orbit-young-paradise-artwork.webp",
      "field": "Cosmic Planet",
      "species": "Orbit",
      "sprite": "OrbitYoung Paradise Field sprite.png",
      "foods": {
       "type": "Mobius Donut",
       "also": null,
       "list": [
        "Mobius Donut",
        "Whirly Baumkuchen",
        "Moonsault Donut"
       ]
      },
      "noDiet": false,
      "note": []
     }
    ]
   },
   "cannotBreed": null
  }
 ],
 "icons": {
  "hunger": {
   "picture": "hungercellicon.webp"
  },
  "happiness": {
   "picture": "happycellicon.webp"
  },
  "mistake": {
   "picture": "caremisscellicon.webp"
  },
  "Meat": {
   "picture": "meatcellicon.webp"
  },
  "Carrot": {
   "picture": "carrotcellicon.webp"
  },
  "Worm": {
   "picture": "mealwormcellicon.webp"
  },
  "Seafood": {
   "picture": "seafoodcellicon.webp"
  },
  "Seaweed": {
   "picture": "seaweedcellicon.webp"
  },
  "Plankton": {
   "picture": "planktoncellicon.webp"
  },
  "Chicken": {
   "picture": "chickencellicon.webp"
  },
  "Corn": {
   "picture": "corncellicon.webp"
  },
  "Syrup": {
   "picture": "syrupcellicon.webp"
  },
  "leaf": {
   "picture": "landfieldcellicon.webp"
  },
  "bubble": {
   "picture": "waterfieldcellicon.webp"
  },
  "cloud": {
   "picture": "skyfieldcellicon.webp"
  },
  "Peking Meat": {
   "picture": "duckcellicon.webp"
  },
  "Bamboo Grass": {
   "picture": "bamboograsscellicon.webp"
  },
  "Pomegranate": {
   "picture": "pomegranatecellicon.webp"
  },
  "bamboo": {
   "picture": "forestfieldcellicon.webp"
  },
  "Tropical Meat": {
   "picture": "tropicalmeat-cell-icon-paradise-sprite.webp"
  },
  "Banana": {
   "picture": "banana-cell-icon-paradise-sprite.webp"
  },
  "Butterflies": {
   "picture": "butterflies-cell-icon-paradise-sprite.webp"
  },
  "Frozen Meat": {
   "picture": "frozenmeat-cell-icon-paradise-sprite.webp"
  },
  "Northern Seafood": {
   "picture": "northernseafood-cell-icon-paradise-sprite.webp"
  },
  "Red Berries": {
   "picture": "redberries-cell-icon-paradise-sprite.webp"
  },
  "hibiscus": {
   "picture": "tropicalfield-cell-icon-paradise-sprite.webp"
  },
  "snowflake": {
   "picture": "icefield-cell-icon-paradise-sprite.webp"
  },
  "Sparkle Fruit": {
   "picture": "pikopiko-cell-icon.webp"
  },
  "Squiggle Ham": {
   "picture": "slithr-cell-icon.webp"
  },
  "Mobius Donut": {
   "picture": "orbit-cell-icon.webp"
  },
  "Land": {
   "picture": "landfieldcellicon.webp"
  },
  "Water": {
   "picture": "waterfieldcellicon.webp"
  },
  "Sky": {
   "picture": "skyfieldcellicon.webp"
  },
  "Curl": {
   "picture": "curl-cell-icon.webp"
  },
  "Sparkl": {
   "picture": "sparkl-cell-icon.webp"
  },
  "Fluffy": {
   "picture": "fluffy-cell-icon.webp"
  },
  "Cosmic Planet": {
   "picture": "cosmic-cell-icon.webp"
  },
  "New Tamagotchi Planet": {
   "picture": "newtama-cell-icon.webp"
  },
  "Tamagotchi Planet": {
   "picture": "tamatown-cell-icon.webp"
  }
 },
 "foods": {
  "Meat": [
   {
    "name": "Small Meat",
    "points": 1,
    "way": {
     "egg": "Land Field",
     "at": [
      "volcano"
     ],
     "level": 1
    },
    "picture": "03-smallmeat-paradise-sprite.webp"
   },
   {
    "name": "Big Meat",
    "points": 2,
    "way": {
     "egg": "Land Field",
     "at": [
      "volcano"
     ],
     "level": 1
    },
    "picture": "02-bigmeat-paradise-sprite.webp"
   },
   {
    "name": "Steak",
    "points": 4,
    "way": {
     "cook": "Small Meat",
     "level": 5,
     "price": "600G",
     "shopLevel": 6
    },
    "picture": "20-steak-paradise-sprite.webp"
   }
  ],
  "Carrot": [
   {
    "name": "Carrots",
    "points": 1,
    "way": {
     "egg": "Land Field",
     "at": [
      "spring"
     ],
     "level": 1
    },
    "picture": "05-carrot-paradise-sprite.webp"
   },
   {
    "name": "Apples",
    "points": 2,
    "way": {
     "egg": "Land Field",
     "at": [
      "spring"
     ],
     "level": 1
    },
    "picture": "04-apple-paradise-sprite.webp"
   },
   {
    "name": "Shredded Carrots",
    "points": 4,
    "way": {
     "cook": "Carrots",
     "level": 5,
     "price": "400G",
     "shopLevel": 6
    },
    "picture": "22-shreddedcarrots-paradise-sprite.webp"
   },
   {
    "name": "Apple Pie",
    "points": 4,
    "way": {
     "cook": "Apples",
     "level": 5,
     "price": "800G",
     "shopLevel": 6
    },
    "picture": "21-applepie-paradise-sprite.webp"
   },
   {
    "name": "Meerkat Hot Dog",
    "points": 4,
    "way": {
     "lab": "Savanna Land",
     "opened": "Summer 2025",
     "price": "300G"
    },
    "picture": "paradise-meerkathotdog.webp"
   }
  ],
  "Worm": [
   {
    "name": "Meal Worms",
    "points": 1,
    "way": {
     "egg": "Land Field",
     "at": [
      "volcano",
      "spring"
     ],
     "level": 1
    },
    "picture": "07-mealworms-paradise-sprite.webp"
   },
   {
    "name": "Meal Bugs",
    "points": 2,
    "way": {
     "egg": "Land Field",
     "at": [
      "volcano",
      "spring"
     ],
     "level": 1
    },
    "picture": "06-mealbugs-paradise-sprite.webp"
   },
   {
    "name": "Bug Cookies",
    "points": 4,
    "way": {
     "cook": "Meal Worms",
     "level": 5,
     "price": "500G",
     "shopLevel": 6
    },
    "picture": "23-bugcookie-paradise-sprite.webp"
   }
  ],
  "Chicken": [
   {
    "name": "Piece of Chicken",
    "points": 1,
    "way": {
     "egg": "Sky Field",
     "at": [
      "volcano"
     ],
     "level": 1
    },
    "picture": "15-pieceofchicken-paradise-sprite.webp"
   },
   {
    "name": "Whole Chicken",
    "points": 2,
    "way": {
     "egg": "Sky Field",
     "at": [
      "volcano"
     ],
     "level": 1
    },
    "picture": "14-wholechicken-paradise-sprite.webp"
   },
   {
    "name": "Chicken Steak",
    "points": 4,
    "way": {
     "cook": "Piece of Chicken",
     "level": 5,
     "price": "800G",
     "shopLevel": 6
    },
    "picture": "28-chickensteak-paradise-sprite.webp"
   },
   {
    "name": "Protein Salad",
    "points": 4,
    "way": {
     "lab": "Tamacho Camp",
     "opened": "Summer 2026",
     "price": "260G"
    },
    "picture": "paradise-proteinsalad.webp"
   }
  ],
  "Corn": [
   {
    "name": "Corn",
    "points": 1,
    "way": {
     "egg": "Sky Field",
     "at": [
      "spring"
     ],
     "level": 1
    },
    "picture": "19-corn-paradise-sprite.webp"
   },
   {
    "name": "Cherries",
    "points": 2,
    "way": {
     "egg": "Sky Field",
     "at": [
      "spring"
     ],
     "level": 1
    },
    "picture": "18-cherries-paradise-sprite.webp"
   },
   {
    "name": "Corn Flakes",
    "points": 4,
    "way": {
     "cook": "Corn",
     "level": 5,
     "price": "500G",
     "shopLevel": 6
    },
    "picture": "31-cornflakes-paradise-sprite.webp"
   },
   {
    "name": "Cherry Pie",
    "points": 4,
    "way": {
     "cook": "Cherries",
     "level": 5,
     "price": "600G",
     "shopLevel": 6
    },
    "picture": "30-cherrypie-paradise-sprite.webp"
   }
  ],
  "Syrup": [
   {
    "name": "Honey Syrup",
    "points": 1,
    "way": {
     "egg": "Sky Field",
     "at": [
      "volcano",
      "spring"
     ],
     "level": 1
    },
    "picture": "17-honeysyrup-paradise-sprite.webp"
   },
   {
    "name": "Flower Syrup",
    "points": 2,
    "way": {
     "egg": "Sky Field",
     "at": [
      "volcano",
      "spring"
     ],
     "level": 1
    },
    "picture": "16-flowersyrup-paradise-sprite.webp"
   },
   {
    "name": "Flower Drops",
    "points": 4,
    "way": {
     "cook": "Honey Syrup",
     "level": 5,
     "price": "400G",
     "shopLevel": 6
    },
    "picture": "29-flowerdrops-paradise-sprite.webp"
   },
   {
    "name": "Poop Toast Set",
    "points": 4,
    "way": {
     "lab": "Poo Park",
     "opened": "Fall 2025",
     "price": "193G"
    },
    "picture": "paradise-pooptoastset.webp"
   }
  ],
  "Seafood": [
   {
    "name": "Shellfish",
    "points": 1,
    "way": {
     "egg": "Water Field",
     "at": [
      "volcano"
     ],
     "level": 1
    },
    "picture": "09-shellfish-paradise-sprite.webp"
   },
   {
    "name": "Seafood",
    "points": 2,
    "way": {
     "egg": "Water Field",
     "at": [
      "volcano"
     ],
     "level": 1
    },
    "picture": "08-seafood-paradise-sprite.webp"
   },
   {
    "name": "Fried Fish",
    "points": 4,
    "way": {
     "cook": "Seafood",
     "level": 5,
     "price": "800G",
     "shopLevel": 6
    },
    "picture": "24-friedfish-paradise-sprite.webp"
   },
   {
    "name": "Grilled Shellfish",
    "points": 4,
    "way": {
     "cook": "Shellfish",
     "level": 5,
     "price": "600G",
     "shopLevel": 6
    },
    "picture": "25-grilledshellfish-paradise-sprite.webp"
   }
  ],
  "Seaweed": [
   {
    "name": "Red Seaweed",
    "points": 1,
    "way": {
     "egg": "Water Field",
     "at": [
      "spring"
     ],
     "level": 1
    },
    "picture": "11-redseaweed-paradise-sprite.webp"
   },
   {
    "name": "Green Seaweed",
    "points": 2,
    "way": {
     "egg": "Water Field",
     "at": [
      "spring"
     ],
     "level": 1
    },
    "picture": "10-greenseaweed-paradise-sprite.webp"
   },
   {
    "name": "Seaweed Salad",
    "points": 4,
    "way": {
     "cook": "Red Seaweed",
     "level": 5,
     "price": "400G",
     "shopLevel": 6
    },
    "picture": "26-seaweedsalad-paradise-sprite.webp"
   }
  ],
  "Plankton": [
   {
    "name": "Meal Plankton",
    "points": 1,
    "way": {
     "egg": "Water Field",
     "at": [
      "volcano",
      "spring"
     ],
     "level": 1
    },
    "picture": "13-mealplankton-paradise-sprite.webp"
   },
   {
    "name": "Meal Shrimp",
    "points": 2,
    "way": {
     "egg": "Water Field",
     "at": [
      "volcano",
      "spring"
     ],
     "level": 1
    },
    "picture": "12-mealshrimp-paradise-sprite.webp"
   },
   {
    "name": "Plankton Dumplings",
    "points": 4,
    "way": {
     "cook": "Meal Plankton",
     "level": 5,
     "price": "300G",
     "shopLevel": 6
    },
    "picture": "27-planktondumplings-paradise-sprite.webp"
   },
   {
    "name": "Hors D'oeuvre",
    "points": 4,
    "way": {
     "lab": "Royal Kingdom",
     "opened": "Fall 2026",
     "price": "300G"
    },
    "picture": "horsdoeuvre-paradise-sprite.webp"
   }
  ],
  "Peking Meat": [
   {
    "name": "Peking Meat",
    "points": 1,
    "way": {
     "egg": "Forest Field",
     "at": [
      "volcano"
     ],
     "level": 1
    },
    "picture": "pekingmeat-paradise-sprite.webp"
   },
   {
    "name": "Chashu Pork",
    "points": 2,
    "way": {
     "egg": "Forest Field",
     "at": [
      "volcano"
     ],
     "level": 1
    },
    "picture": "chashupork-paradise-sprite.webp"
   },
   {
    "name": "Warm Buns",
    "points": 4,
    "way": {
     "cook": "Chashu Pork",
     "level": 5,
     "price": "800G",
     "shopLevel": 6
    },
    "picture": "warmbuns-paradise-sprite.webp"
   },
   {
    "name": "Lion Platter",
    "points": 4,
    "way": {
     "lab": "Savanna Land",
     "opened": "Summer 2025",
     "price": "440G"
    },
    "picture": "paradise-lionplatter.webp"
   }
  ],
  "Bamboo Grass": [
   {
    "name": "Sesame Leaves",
    "points": 1,
    "way": {
     "egg": "Forest Field",
     "at": [
      "spring"
     ],
     "level": 1
    },
    "picture": "sesameleaves-paradise-sprite.webp"
   },
   {
    "name": "Bamboo Grass",
    "points": 2,
    "way": {
     "egg": "Forest Field",
     "at": [
      "spring"
     ],
     "level": 1
    },
    "picture": "bamboograss-paradise-sprite.webp"
   },
   {
    "name": "Bamboo Leaf Rice Cake",
    "points": 4,
    "way": {
     "cook": "Bamboo Grass",
     "level": 5,
     "price": "400G",
     "shopLevel": 6
    },
    "picture": "bambooleafricecake-paradise-sprite.webp"
   },
   {
    "name": "Sesame Pancake",
    "points": 4,
    "way": {
     "cook": "Sesame Leaves",
     "level": 5,
     "price": "600G",
     "shopLevel": 6
    },
    "picture": "sesamepancake-paradise-sprite.webp"
   }
  ],
  "Pomegranate": [
   {
    "name": "Pomegranate",
    "points": 1,
    "way": {
     "egg": "Forest Field",
     "at": [
      "volcano",
      "spring"
     ],
     "level": 1
    },
    "picture": "pomegranate-paradise-sprite.webp"
   },
   {
    "name": "Persimmon",
    "points": 2,
    "way": {
     "egg": "Forest Field",
     "at": [
      "volcano",
      "spring"
     ],
     "level": 1
    },
    "picture": "persimmon-paradise-sprite.webp"
   },
   {
    "name": "Che Thai",
    "points": 4,
    "way": {
     "cook": "Pomegranate",
     "level": 5,
     "price": "500G",
     "shopLevel": 6
    },
    "picture": "chethai-paradise-sprite.webp"
   }
  ],
  "Tropical Meat": [
   {
    "name": "Tropical Patty",
    "points": 1,
    "way": {
     "egg": "Tropical Field",
     "at": [
      "volcano"
     ],
     "level": 1
    },
    "picture": "tropicalpatty-paradise-sprite.webp"
   },
   {
    "name": "Tropical Steak",
    "points": 2,
    "way": {
     "egg": "Tropical Field",
     "at": [
      "volcano"
     ],
     "level": 1
    },
    "picture": "tropicalsteak-paradise-sprite.webp"
   },
   {
    "name": "Hawaiian Burger",
    "points": 4,
    "way": {
     "cook": "Tropical Patty",
     "level": 3,
     "price": "800G",
     "shopLevel": 3
    },
    "picture": "hawaiianburger-paradise-sprite.webp"
   }
  ],
  "Banana": [
   {
    "name": "Bananas",
    "points": 1,
    "way": {
     "egg": "Tropical Field",
     "at": [
      "spring"
     ],
     "level": 1
    },
    "picture": "banana-paradise-sprite.webp"
   },
   {
    "name": "Tropical Fruits",
    "points": 2,
    "way": {
     "egg": "Tropical Field",
     "at": [
      "spring"
     ],
     "level": 1
    },
    "picture": "tropicalfruits-paradise-sprite.webp"
   },
   {
    "name": "Fruit Jelly",
    "points": 4,
    "way": {
     "cook": "Tropical Fruits",
     "level": 3,
     "price": "600G",
     "shopLevel": 3
    },
    "picture": "fruitjelly-paradise-sprite.webp"
   },
   {
    "name": "Banana on a Stick",
    "points": 4,
    "way": {
     "cook": "Bananas",
     "level": 3,
     "price": "400G",
     "shopLevel": 3
    },
    "picture": "bananaonastick-paradise-sprite.webp"
   }
  ],
  "Butterflies": [
   {
    "name": "Meal Critters",
    "points": 1,
    "way": {
     "egg": "Tropical Field",
     "at": [
      "volcano",
      "spring"
     ],
     "level": 1
    },
    "picture": "mealcritters-paradise-sprite.webp"
   },
   {
    "name": "Butterfly Snacks",
    "points": 2,
    "way": {
     "egg": "Tropical Field",
     "at": [
      "volcano",
      "spring"
     ],
     "level": 1
    },
    "picture": "butterflysnacks-paradise-sprite.webp"
   },
   {
    "name": "Butterfly Salad",
    "points": 4,
    "way": {
     "cook": "Butterfly Snacks",
     "level": 3,
     "price": "500G",
     "shopLevel": 3
    },
    "picture": "butterflysalad-paradise-sprite.webp"
   }
  ],
  "Frozen Meat": [
   {
    "name": "Canned Meat",
    "points": 1,
    "way": {
     "egg": "Ice Field",
     "at": [
      "volcano"
     ],
     "level": 1
    },
    "picture": "cannedmeat-paradise-sprite.webp"
   },
   {
    "name": "Frozen Meat",
    "points": 2,
    "way": {
     "egg": "Ice Field",
     "at": [
      "volcano"
     ],
     "level": 1
    },
    "picture": "frozenmeat-paradise-sprite.webp"
   },
   {
    "name": "Beef Stroganoff",
    "points": 4,
    "way": {
     "cook": "Frozen Meat",
     "level": 3,
     "price": "800G",
     "shopLevel": 3
    },
    "picture": "beefstroganoff-paradise-sprite.webp"
   }
  ],
  "Northern Seafood": [
   {
    "name": "Salmon Roe",
    "points": 1,
    "way": {
     "egg": "Ice Field",
     "at": [
      "spring"
     ],
     "level": 1
    },
    "picture": "salmonroe-paradise-sprite.webp"
   },
   {
    "name": "Northern Seafood",
    "points": 2,
    "way": {
     "egg": "Ice Field",
     "at": [
      "spring"
     ],
     "level": 1
    },
    "picture": "northernseafood-paradise-sprite.webp"
   },
   {
    "name": "Blinis",
    "points": 4,
    "way": {
     "cook": "Salmon Roe",
     "level": 3,
     "price": "600G",
     "shopLevel": 3
    },
    "picture": "blinis-paradise-sprite.webp"
   }
  ],
  "Red Berries": [
   {
    "name": "Red Berries",
    "points": 1,
    "way": {
     "egg": "Ice Field",
     "at": [
      "volcano",
      "spring"
     ],
     "level": 1
    },
    "picture": "redberries-paradise-sprite.webp"
   },
   {
    "name": "Beets",
    "points": 2,
    "way": {
     "egg": "Ice Field",
     "at": [
      "volcano",
      "spring"
     ],
     "level": 1
    },
    "picture": "beet-paradise-sprite.webp"
   },
   {
    "name": "Borscht",
    "points": 4,
    "way": {
     "cook": "Beets",
     "level": 3,
     "price": "700G",
     "shopLevel": 3
    },
    "picture": "borscht-paradise-sprite.webp"
   },
   {
    "name": "Hot Tea with Jam",
    "points": 4,
    "way": {
     "cook": "Red Berries",
     "level": 3,
     "price": "500G",
     "shopLevel": 3
    },
    "picture": "hotteawithjam-paradise-sprite.webp"
   }
  ],
  "Sparkle Fruit": [
   {
    "name": "Sparkle Berry",
    "points": 1,
    "way": {
     "egg": "Cosmic Planet",
     "at": [
      "volcano"
     ],
     "level": 1
    },
    "picture": "sparkleberry-paradise-sprite.webp"
   },
   {
    "name": "Sparkle Fruit",
    "points": 2,
    "way": {
     "egg": "Cosmic Planet",
     "at": [
      "volcano"
     ],
     "level": 1
    },
    "picture": "sparklefruit-paradise-sprite.webp"
   },
   {
    "name": "Stargaze Pie",
    "points": 4,
    "way": {
     "cook": "Sparkle Fruit",
     "level": 3,
     "price": "800G",
     "shopLevel": 3
    },
    "picture": "stargazepie-paradise-sprite.webp"
   },
   {
    "name": "Zero-Gravity Juice",
    "points": 4,
    "way": {
     "cook": "Sparkle Berry",
     "level": 3,
     "price": "700G",
     "shopLevel": 3
    },
    "picture": "zerogravityjuice-paradise-sprite.webp"
   }
  ],
  "Squiggle Ham": [
   {
    "name": "Squiggle Sausages",
    "points": 1,
    "way": {
     "egg": "Cosmic Planet",
     "at": [
      "spring"
     ],
     "level": 1
    },
    "picture": "squigglesausages-paradise-sprite.webp"
   },
   {
    "name": "Squiggle Ham",
    "points": 2,
    "way": {
     "egg": "Cosmic Planet",
     "at": [
      "spring"
     ],
     "level": 1
    },
    "picture": "squiggleham-paradise-sprite.webp"
   },
   {
    "name": "Invader Sandwich",
    "points": 4,
    "way": {
     "cook": "Squiggle Ham",
     "level": 3,
     "price": "600G",
     "shopLevel": 3
    },
    "picture": "invadersandwich-paradise-sprite.webp"
   }
  ],
  "Mobius Donut": [
   {
    "name": "Mobius Donut",
    "points": 1,
    "way": {
     "egg": "Cosmic Planet",
     "at": [
      "volcano",
      "spring"
     ],
     "level": 1
    },
    "picture": "mobiusdonut-paradise-sprite.webp"
   },
   {
    "name": "Whirly Baumkuchen",
    "points": 2,
    "way": {
     "egg": "Cosmic Planet",
     "at": [
      "volcano",
      "spring"
     ],
     "level": 1
    },
    "picture": "whirlybaumkuchen-paradise-sprite.webp"
   },
   {
    "name": "Moonsault Donut",
    "points": 4,
    "way": {
     "cook": "Mobius Donut",
     "level": 3,
     "price": "500G",
     "shopLevel": 3
    },
    "picture": "moonwalkdonut-paradise-sprite.webp"
   }
  ],
  "Land": [
   {
    "name": "Carrot",
    "points": 1,
    "way": {
     "egg": "New Tamagotchi Planet",
     "at": [
      "volcano"
     ],
     "level": 4
    },
    "picture": "05-carrot-paradise-sprite.webp"
   },
   {
    "name": "Big Meat",
    "points": 2,
    "way": {
     "egg": "New Tamagotchi Planet",
     "at": [
      "volcano"
     ],
     "level": 4
    },
    "picture": "02-bigmeat-paradise-sprite.webp"
   },
   {
    "name": "Shredded Carrots",
    "points": 4,
    "way": {
     "cook": "Carrot",
     "level": 3,
     "price": "400G",
     "shopLevel": 3
    },
    "picture": "22-shreddedcarrots-paradise-sprite.webp"
   }
  ],
  "Water": [
   {
    "name": "Shellfish",
    "points": 1,
    "way": {
     "egg": "New Tamagotchi Planet",
     "at": [
      "spring"
     ],
     "level": 4
    },
    "picture": "09-shellfish-paradise-sprite.webp"
   },
   {
    "name": "Seafood",
    "points": 2,
    "way": {
     "egg": "New Tamagotchi Planet",
     "at": [
      "spring"
     ],
     "level": 4
    },
    "picture": "08-seafood-paradise-sprite.webp"
   },
   {
    "name": "Fried Fish",
    "points": 4,
    "way": {
     "cook": "Seafood",
     "level": 3,
     "price": "800G",
     "shopLevel": 3
    },
    "picture": "24-friedfish-paradise-sprite.webp"
   },
   {
    "name": "Grilled Shellfish",
    "points": 4,
    "way": {
     "cook": "Shellfish",
     "level": 3,
     "price": "600G",
     "shopLevel": 3
    },
    "picture": "25-grilledshellfish-paradise-sprite.webp"
   }
  ],
  "Sky": [
   {
    "name": "Corn",
    "points": 1,
    "way": {
     "egg": "New Tamagotchi Planet",
     "at": [
      "volcano",
      "spring"
     ],
     "level": 4
    },
    "picture": "19-corn-paradise-sprite.webp"
   },
   {
    "name": "Whole Chicken",
    "points": 2,
    "way": {
     "egg": "New Tamagotchi Planet",
     "at": [
      "volcano",
      "spring"
     ],
     "level": 4
    },
    "picture": "14-wholechicken-paradise-sprite.webp"
   },
   {
    "name": "Corn Flakes",
    "points": 4,
    "way": {
     "cook": "Corn",
     "level": 3,
     "price": "500G",
     "shopLevel": 3
    },
    "picture": "31-cornflakes-paradise-sprite.webp"
   }
  ],
  "Curl": [
   {
    "name": "Strawberry",
    "points": 1,
    "way": {
     "egg": "Tamagotchi Planet",
     "at": [
      "volcano"
     ],
     "level": 6
    },
    "picture": "strawberry-paradise-sprite.webp"
   },
   {
    "name": "Matsutake",
    "points": 2,
    "way": {
     "egg": "Tamagotchi Planet",
     "at": [
      "volcano"
     ],
     "level": 6
    },
    "picture": "matsutake-paradise-sprite.webp"
   },
   {
    "name": "Strawberry Tart",
    "points": 4,
    "way": {
     "cook": "Strawberry",
     "level": 3,
     "price": "800G",
     "shopLevel": 3
    },
    "picture": "strawberrytart-paradise-sprite.webp"
   }
  ],
  "Sparkl": [
   {
    "name": "Tomato",
    "points": 1,
    "way": {
     "egg": "Tamagotchi Planet",
     "at": [
      "spring"
     ],
     "level": 6
    },
    "picture": "tomato-paradise-sprite.webp"
   },
   {
    "name": "TamaDonuts",
    "points": 2,
    "way": {
     "egg": "Tamagotchi Planet",
     "at": [
      "spring"
     ],
     "level": 6
    },
    "picture": "tamadonuts-paradise-sprite.webp"
   },
   {
    "name": "Spaghetti",
    "points": 4,
    "way": {
     "cook": "Tomato",
     "level": 3,
     "price": "700G",
     "shopLevel": 3
    },
    "picture": "spaghetti-paradise-sprite.webp"
   }
  ],
  "Fluffy": [
   {
    "name": "Long Roll",
    "points": 1,
    "way": {
     "egg": "Tamagotchi Planet",
     "at": [
      "volcano",
      "spring"
     ],
     "level": 6
    },
    "picture": "longroll-paradise-sprite.webp"
   },
   {
    "name": "Rice Ball",
    "points": 2,
    "way": {
     "egg": "Tamagotchi Planet",
     "at": [
      "volcano",
      "spring"
     ],
     "level": 6
    },
    "picture": "riceball-paradise-sprite.webp"
   },
   {
    "name": "Rice Ball Lunch",
    "points": 4,
    "way": {
     "cook": "Rice Ball",
     "level": 3,
     "price": "600G",
     "shopLevel": 3
    },
    "picture": "riceballlunch-paradise-sprite.webp"
   },
   {
    "name": "Sandwich Roll",
    "points": 4,
    "way": {
     "cook": "Long Roll",
     "level": 3,
     "price": "500G",
     "shopLevel": 3
    },
    "picture": "sandwichroll-paradise-sprite.webp"
   }
  ]
 },
 "always": [
  {
   "name": "Pellets",
   "on": null,
   "picture": "01-pellets-paradise-sprite.webp"
  },
  {
   "name": "Cereal",
   "on": "Tamagotchi Planet",
   "picture": "cereal-paradise-sprite.webp"
  }
 ],
 "myLab": {
  "id": "my-lab",
  "name": "My Lab Tamagotchi",
  "places": [
   {
    "name": "Land Field",
    "foods": [
     {
      "name": "Big Meat",
      "picture": "02-bigmeat-paradise-sprite.webp",
      "who": [
       "meowtchi",
       "pochitchi",
       "gumax",
       "ratchi",
       "shyontchi",
       "t-retchi"
      ]
     },
     {
      "name": "Apples",
      "picture": "04-apple-paradise-sprite.webp",
      "who": [
       "mametchi",
       "mimitchi",
       "molmotchi",
       "sheeptchi",
       "carbuclutchi"
      ]
     },
     {
      "name": "Meal Bugs",
      "picture": "06-mealbugs-paradise-sprite.webp",
      "who": [
       "leopatchi",
       "sebiretchi",
       "elizardotchi",
       "heavytchi"
      ]
     },
     {
      "name": "Pellets",
      "picture": "01-pellets-paradise-sprite.webp",
      "who": [
       "furawatchi",
       "potsunentchi",
       "tustustchi",
       "shigemi-san"
      ]
     }
    ],
    "rare": "chodracotchi"
   },
   {
    "name": "Water Field",
    "foods": [
     {
      "name": "Seafood",
      "picture": "08-seafood-paradise-sprite.webp",
      "who": [
       "irukatchi",
       "kametchi",
       "kujiratchi",
       "uruotchi",
       "plesiotchi"
      ]
     },
     {
      "name": "Green Seaweed",
      "picture": "10-greenseaweed-paradise-sprite.webp",
      "who": [
       "axolopatchi",
       "imoritchi",
       "kawazutchi",
       "beavertchi"
      ]
     },
     {
      "name": "Meal Shrimp",
      "picture": "12-mealshrimp-paradise-sprite.webp",
      "who": [
       "tachutchi",
       "sharktchi",
       "ankotchi",
       "otototchi",
       "platyputchi",
       "ammonotchi"
      ]
     },
     {
      "name": "Pellets",
      "picture": "01-pellets-paradise-sprite.webp",
      "who": [
       "kuraratchi",
       "mendakotchi",
       "amefuratchi",
       "gusokutchi"
      ]
     }
    ],
    "rare": "mermarintchi"
   },
   {
    "name": "Sky Field",
    "foods": [
     {
      "name": "Whole Chicken",
      "picture": "14-wholechicken-paradise-sprite.webp",
      "who": [
       "horhotchi",
       "mongatchi",
       "eagletchi",
       "batchi",
       "griffintchi",
       "ptetchi"
      ]
     },
     {
      "name": "Cherries",
      "picture": "18-cherries-paradise-sprite.webp",
      "who": [
       "peacotchi",
       "batatchi",
       "kuchipatchi",
       "kiwitchi"
      ]
     },
     {
      "name": "Flower Syrup",
      "picture": "16-flowersyrup-paradise-sprite.webp",
      "who": [
       "papillotchi",
       "kabutotchi",
       "tentotchi",
       "hatchitchi"
      ]
     },
     {
      "name": "Pellets",
      "picture": "01-pellets-paradise-sprite.webp",
      "who": [
       "gemtchi",
       "oretatchi",
       "ishikorotchi",
       "magmatchi",
       "phoenitchi"
      ]
     }
    ],
    "rare": "yayacorntchi"
   },
   {
    "name": "Forest Field",
    "foods": [
     {
      "name": "Chashu Pork",
      "picture": "chashupork-paradise-sprite.webp",
      "who": [
       "forest-horhotchi",
       "konkotchi",
       "tigaotchi",
       "tanoontchi",
       "kokokontchi"
      ]
     },
     {
      "name": "Bamboo Grass",
      "picture": "bamboograss-paradise-sprite.webp",
      "who": [
       "lessapantchi",
       "kanokotchi",
       "suigyutchi",
       "panbootchi",
       "luvkappatchi"
      ]
     },
     {
      "name": "Persimmon",
      "picture": "persimmon-paradise-sprite.webp",
      "who": [
       "kachitchi",
       "tokipatchi",
       "kuchipatchi",
       "sparrotchi"
      ]
     },
     {
      "name": "Pellets",
      "picture": "01-pellets-paradise-sprite.webp",
      "who": [
       "shiitaketchi",
       "peatchi",
       "nappatchi",
       "rushraditchi",
       "qilintchi"
      ]
     }
    ],
    "rare": "tatsutchi"
   },
   {
    "name": "Tropical Field",
    "foods": [
     {
      "name": "Tropical Steak",
      "picture": "tropicalsteak-paradise-sprite.webp",
      "who": [
       "tropical-meowtchi",
       "madillotchi",
       "tarantytchi",
       "crocotchi"
      ]
     },
     {
      "name": "Tropical Fruits",
      "picture": "tropicalfruits-paradise-sprite.webp",
      "who": [
       "tropical-mametchi",
       "parorotchi",
       "tenatchi",
       "namakemotchi",
       "koalabutchi",
       "gorimatchi"
      ]
     },
     {
      "name": "Butterfly Snacks",
      "picture": "butterflysnacks-paradise-sprite.webp",
      "who": [
       "kuikuitchi",
       "poizutchi",
       "chameleotchi",
       "iguanatchi",
       "meertchi"
      ]
     },
     {
      "name": "Pellets",
      "picture": "01-pellets-paradise-sprite.webp",
      "who": [
       "yashikitchi",
       "tropical-potsunentchi",
       "ananatchi",
       "avovotchi"
      ]
     }
    ],
    "rare": "manapatchi"
   },
   {
    "name": "Ice Field",
    "foods": [
     {
      "name": "Frozen Meat",
      "picture": "frozenmeat-paradise-sprite.webp",
      "who": [
       "okojotchi",
       "wolftchi",
       "polakumatchi",
       "azaratchi",
       "yukitytchi"
      ]
     },
     {
      "name": "Northern Seafood",
      "picture": "northernseafood-paradise-sprite.webp",
      "who": [
       "icy-irukatchi",
       "ginjirotchi",
       "rakkotchi",
       "hoppentchi"
      ]
     },
     {
      "name": "Beets",
      "picture": "beet-paradise-sprite.webp",
      "who": [
       "lemmingtchi",
       "moosetchi",
       "raichotchi",
       "yukiusatchi",
       "mothmothtchi"
      ]
     },
     {
      "name": "Pellets",
      "picture": "01-pellets-paradise-sprite.webp",
      "who": [
       "nerinetchi",
       "dangouotchi",
       "yaytytchi",
       "yukiraratchi"
      ]
     }
    ],
    "rare": "hobohorntchi"
   },
   {
    "name": "Cosmic Planet",
    "foods": [
     {
      "name": "Sparkle Fruit",
      "picture": "sparklefruit-paradise-sprite.webp",
      "who": [
       "cosmitchi",
       "hoshimortchi",
       "uchutchi",
       "kumamutchi"
      ]
     },
     {
      "name": "Squiggle Ham",
      "picture": "squiggleham-paradise-sprite.webp",
      "who": [
       "ukiukitchi",
       "pochipotchi",
       "takonyatchi",
       "kumarstchi"
      ]
     },
     {
      "name": "Whirly Baumkuchen",
      "picture": "whirlybaumkuchen-paradise-sprite.webp",
      "who": [
       "hanawatchi",
       "nagarebotchi",
       "planetchi",
       "quepealetchi"
      ]
     },
     {
      "name": "Pellets",
      "picture": "01-pellets-paradise-sprite.webp",
      "who": [
       "mamerobotchi",
       "uchuhikotchi",
       "satelatchi",
       "parabolatchi",
       "flatoohtchi",
       "zatchi"
      ]
     }
    ],
    "rare": "mimimimitchi"
   },
   {
    "name": "Tamagotchi Planet",
    "foods": [
     {
      "name": "Matsutake",
      "picture": "matsutake-paradise-sprite.webp",
      "who": [
       "memetchi",
       "furawatchi",
       "makiko",
       "gozarutchi"
      ]
     },
     {
      "name": "TamaDonuts",
      "picture": "tamadonuts-paradise-sprite.webp",
      "who": [
       "lovelitchi",
       "melodytchi",
       "moriritchi",
       "kuromametchi"
      ]
     },
     {
      "name": "Rice Ball",
      "picture": "riceball-paradise-sprite.webp",
      "who": [
       "milktchi",
       "neliatchi",
       "unimarutchi",
       "weeptchi",
       "shykutchi"
      ]
     },
     {
      "name": "Cereal",
      "picture": "cereal-paradise-sprite.webp",
      "who": [
       "mametchi",
       "mimitchi",
       "kuchipatchi",
       "pochitchi",
       "omarutchi",
       "pooptchi"
      ]
     }
    ],
    "rare": null
   }
  ],
  "late": "bbmarutchi",
  "newcomers": [
   {
    "id": "shyontchi",
    "name": "Shyontchi",
    "on": "neon-planets",
    "planet": "New Tamagotchi Planet",
    "young": "land-young",
    "place": "Land Field",
    "food": "Big Meat",
    "picture": "shyontchi-my-lab.webp"
   },
   {
    "id": "t-retchi",
    "name": "T-retchi",
    "on": "neon-planets",
    "planet": "New Tamagotchi Planet",
    "young": "land-young",
    "place": "Land Field",
    "food": "Big Meat",
    "picture": "t-retchi-my-lab.webp"
   },
   {
    "id": "carbuclutchi",
    "name": "Carbuclutchi",
    "on": "neon-planets",
    "planet": "New Tamagotchi Planet",
    "young": "land-young",
    "place": "Land Field",
    "food": "Apples",
    "picture": "carbuclutchi-my-lab.webp"
   },
   {
    "id": "plesiotchi",
    "name": "Plesiotchi",
    "on": "neon-planets",
    "planet": "New Tamagotchi Planet",
    "young": "water-young",
    "place": "Water Field",
    "food": "Seafood",
    "picture": "plesiotchi-my-lab.webp"
   },
   {
    "id": "platyputchi",
    "name": "Platyputchi",
    "on": "neon-planets",
    "planet": "New Tamagotchi Planet",
    "young": "water-young",
    "place": "Water Field",
    "food": "Meal Shrimp",
    "picture": "platyputchi-my-lab.webp"
   },
   {
    "id": "ammonotchi",
    "name": "Ammonotchi",
    "on": "neon-planets",
    "planet": "New Tamagotchi Planet",
    "young": "water-young",
    "place": "Water Field",
    "food": "Meal Shrimp",
    "picture": "ammonotchi-my-lab.webp"
   },
   {
    "id": "griffintchi",
    "name": "Griffintchi",
    "on": "neon-planets",
    "planet": "New Tamagotchi Planet",
    "young": "sky-young",
    "place": "Sky Field",
    "food": "Whole Chicken",
    "picture": "griffintchi-my-lab.webp"
   },
   {
    "id": "ptetchi",
    "name": "Ptetchi",
    "on": "neon-planets",
    "planet": "New Tamagotchi Planet",
    "young": "sky-young",
    "place": "Sky Field",
    "food": "Whole Chicken",
    "picture": "ptetchi-my-lab.webp"
   },
   {
    "id": "phoenitchi",
    "name": "Phoenitchi",
    "on": "neon-planets",
    "planet": "New Tamagotchi Planet",
    "young": "sky-young",
    "place": "Sky Field",
    "food": "Pellets",
    "picture": "phoenitchi-my-lab.webp"
   },
   {
    "id": "kokokontchi",
    "name": "Kokokontchi",
    "on": "neon-planets",
    "planet": "New Tamagotchi Planet",
    "young": "forest-young",
    "place": "Forest Field",
    "food": "Chashu Pork",
    "picture": "kokokontchi-my-lab.webp"
   },
   {
    "id": "luvkappatchi",
    "name": "Luvkappatchi",
    "on": "neon-planets",
    "planet": "New Tamagotchi Planet",
    "young": "forest-young",
    "place": "Forest Field",
    "food": "Bamboo Grass",
    "picture": "luvkappatchi-my-lab.webp"
   },
   {
    "id": "qilintchi",
    "name": "Qilintchi",
    "on": "neon-planets",
    "planet": "New Tamagotchi Planet",
    "young": "forest-young",
    "place": "Forest Field",
    "food": "Pellets",
    "picture": "qilintchi-my-lab.webp"
   },
   {
    "id": "koalabutchi",
    "name": "Koalabutchi",
    "on": "neon-planets",
    "planet": "New Tamagotchi Planet",
    "young": "land-young",
    "place": "Tropical Field",
    "food": "Tropical Fruits",
    "picture": "koalabutchi-my-lab.webp"
   },
   {
    "id": "gorimatchi",
    "name": "Gorimatchi",
    "on": "neon-planets",
    "planet": "New Tamagotchi Planet",
    "young": "land-young",
    "place": "Tropical Field",
    "food": "Tropical Fruits",
    "picture": "gorimatchi-my-lab.webp"
   },
   {
    "id": "meertchi",
    "name": "Meertchi",
    "on": "neon-planets",
    "planet": "New Tamagotchi Planet",
    "young": "land-young",
    "place": "Tropical Field",
    "food": "Butterfly Snacks",
    "picture": "meertchi-my-lab.webp"
   },
   {
    "id": "yukitytchi",
    "name": "Yukitytchi",
    "on": "neon-planets",
    "planet": "New Tamagotchi Planet",
    "young": "land-young",
    "place": "Ice Field",
    "food": "Frozen Meat",
    "picture": "yukitytchi-my-lab.webp"
   },
   {
    "id": "mothmothtchi",
    "name": "Mothmothtchi",
    "on": "neon-planets",
    "planet": "New Tamagotchi Planet",
    "young": "land-young",
    "place": "Ice Field",
    "food": "Beets",
    "picture": "mothmothtchi-my-lab.webp"
   },
   {
    "id": "flatoohtchi",
    "name": "Flatoohtchi",
    "on": "neon-planets",
    "planet": "Cosmic Planet",
    "young": "slithr-young",
    "place": "Cosmic Planet",
    "food": "Pellets",
    "picture": "flatoohtchi-my-lab.webp"
   },
   {
    "id": "zatchi",
    "name": "Zatchi",
    "on": "neon-planets",
    "planet": "Cosmic Planet",
    "young": "piko-young",
    "place": "Cosmic Planet",
    "food": "Pellets",
    "picture": "zatchi-my-lab.webp"
   },
   {
    "id": "shykutchi",
    "name": "Shykutchi",
    "on": "neon-planets",
    "planet": "Tamagotchi Planet",
    "young": "fluffy-young",
    "place": "Tamagotchi Planet",
    "food": "Rice Ball",
    "picture": "shykutchi-my-lab.webp"
   },
   {
    "id": "omarutchi",
    "name": "Omarutchi",
    "on": "neon-planets",
    "planet": "Tamagotchi Planet",
    "young": "fluffy-young",
    "place": "Tamagotchi Planet",
    "food": "Cereal",
    "picture": "omarutchi-my-lab.webp"
   },
   {
    "id": "pooptchi",
    "name": "Pooptchi",
    "on": "neon-planets",
    "planet": "Tamagotchi Planet",
    "young": "fluffy-young",
    "place": "Tamagotchi Planet",
    "food": "Cereal",
    "picture": "pooptchi-my-lab.webp"
   }
  ],
  "readOn": "2026-12-20"
 }
};
