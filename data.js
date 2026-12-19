// Written by npm run import. Do not change it by hand.
window.TAMA = {
 "version": "1.0.0",
 "readOn": "2026-12-19",
 "versions": [
  {
   "id": "pink-land",
   "name": "Pink Land",
   "unlocks": "the planet levels up",
   "foodPoints": true,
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
    "picture": null
   },
   "fields": [
    {
     "name": "Land Field",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
        }
       ]
      }
     ]
    },
    {
     "name": "Sky Field",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
        }
       ]
      }
     ]
    },
    {
     "name": "Water Field",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
        }
       ]
      }
     ]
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
     "picture": null,
     "role": null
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
     "picture": null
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
      "picture": null,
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
      "picture": null,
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
      "picture": null,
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
    "picture": null,
    "role": null
   }
  },
  {
   "id": "blue-water",
   "name": "Blue Water",
   "unlocks": "the planet levels up",
   "foodPoints": true,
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
    "picture": null
   },
   "fields": [
    {
     "name": "Water Field",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
        }
       ]
      }
     ]
    },
    {
     "name": "Land Field",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
        }
       ]
      }
     ]
    },
    {
     "name": "Sky Field",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
        }
       ]
      }
     ]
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
     "picture": null,
     "role": null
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
     "picture": null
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
      "picture": null,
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
      "picture": null,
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
      "picture": null,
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
    "picture": null,
    "role": null
   }
  },
  {
   "id": "purple-sky",
   "name": "Purple Sky",
   "unlocks": "the planet levels up",
   "foodPoints": true,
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
    "picture": null
   },
   "fields": [
    {
     "name": "Sky Field",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
        }
       ]
      }
     ]
    },
    {
     "name": "Water Field",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
        }
       ]
      }
     ]
    },
    {
     "name": "Land Field",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
        }
       ]
      }
     ]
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
     "picture": null,
     "role": null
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
     "picture": null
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
      "picture": null,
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
      "picture": null,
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
      "picture": null,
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
    "picture": null,
    "role": null
   }
  },
  {
   "id": "jade-forest",
   "name": "Jade Forest",
   "unlocks": "the planet levels up",
   "foodPoints": false,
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
    "picture": null
   },
   "fields": [
    {
     "name": "Forest Field",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": "Prey"
        }
       ]
      }
     ]
    },
    {
     "name": "Land Field",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
        }
       ]
      }
     ]
    },
    {
     "name": "Water Field",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
        }
       ]
      }
     ]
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
     "picture": null,
     "role": null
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
     "picture": null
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
      "picture": null,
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
      "picture": null,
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
      "picture": null,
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
    "picture": null,
    "role": null
   }
  },
  {
   "id": "orange-tropics",
   "name": "Orange Tropics",
   "unlocks": "the planet levels up",
   "foodPoints": false,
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
    "picture": null
   },
   "fields": [
    {
     "name": "Tropical Field",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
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
         "picture": null,
         "role": null
        }
       ]
      }
     ]
    },
    {
     "name": "Ice Field",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
        }
       ]
      }
     ]
    },
    {
     "name": "Forest Field",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": "Prey"
        }
       ]
      }
     ]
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
     "picture": null,
     "role": null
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
     "picture": null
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
      "picture": null,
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
      "picture": null,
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
      "picture": null,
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
    "picture": null,
    "role": null
   }
  },
  {
   "id": "white-glacier",
   "name": "White Glacier",
   "unlocks": "the planet levels up",
   "foodPoints": false,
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
    "picture": null
   },
   "fields": [
    {
     "name": "Ice Field",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
        }
       ]
      }
     ]
    },
    {
     "name": "Tropical Field",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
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
         "picture": null,
         "role": null
        }
       ]
      }
     ]
    },
    {
     "name": "Forest Field",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": "Prey"
        }
       ]
      }
     ]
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
     "picture": null,
     "role": null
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
     "picture": null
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
      "picture": null,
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
      "picture": null,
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
      "picture": null,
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
    "picture": null,
    "role": null
   }
  },
  {
   "id": "neon-planets",
   "name": "Neon Planets",
   "unlocks": "the Tama Galaxy levels up",
   "foodPoints": false,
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
    "picture": null
   },
   "fields": [
    {
     "name": "Cosmic Planet",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
        }
       ]
      }
     ]
    },
    {
     "name": "New Tamagotchi Planet",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": "Prey"
        }
       ]
      }
     ]
    },
    {
     "name": "Tamagotchi Planet",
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
      "picture": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
        "picture": null,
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
         "picture": null,
         "role": null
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
         "picture": null,
         "role": null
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
         "picture": null,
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
         "picture": null,
         "role": null
        }
       ]
      }
     ]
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
     "picture": null,
     "role": null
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
     "picture": null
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
      "picture": null,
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
      "picture": null,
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
      "picture": null,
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
 ]
};
