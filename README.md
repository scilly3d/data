# data

The Isles of Scilly as data: the shape of the land and seabed, 3D models, scanned surfaces, sounds, the night sky, and the histories of places.
It is published at <https://scilly3d.github.io/data/>, where [Scilly Gigs](https://scilly3d.github.io/row/) and [Explore Scilly](https://scilly3d.github.io/explore/) fetch it as they need it. It uses no other repository.

## What is here

| Folder | What | Form |
|---|---|---|
| `public/scilly/` | heights of the land and seabed: the whole 18.4 km square at 8 m, closer squares at 2 m and 1 m, and the sea round about at 128 m | `.bin`: gzipped 16 bit heights, row by row from the north-west; `map.json` and `close.json` describe them |
| `public/models/close/` | buildings, boats, vehicles, people and things, each in full (`NAME.glb`) and light (`NAME-lite.glb`) | glTF, with meshopt compression and WebP pictures |
| `public/models/scillonians/`, `ferries/` | the Scillonian ships and the inter-island ferries | glTF |
| `public/models/air/` | the aircraft at St Mary's and Tresco | glTF |
| `public/models/animals/` | cow, horse and seal | `.bin` shapes, WebP pictures |
| `public/scenery/scans/` | scanned stone, sand, grass, timber and plaster: `-c` colour, `-s` the lie and roughness of the surface | WebP |
| `public/sound/` | sea, wind, birds, animals and engines | MP3 |
| `public/sky/` | stars, the Milky Way, the moon | `.bin`, WebP |
| `histories/` | the histories of 61 places and 11 chapters of the islands' story, every statement with its source | JSON: [histories/README.md](histories/README.md) |

Places are in metres east (x) and south (z) of SV 90000 10000 on the National Grid, and heights (y) in metres above mean sea level. The layout of the height files is in world's
[scilly-map.md](https://github.com/scilly3d/world/blob/main/docs/scilly-map.md), and of the models in its [scenery.md](https://github.com/scilly3d/world/blob/main/docs/scenery.md).

The tools that make these files are in [world](https://github.com/scilly3d/world), under `tools/`, as they read the islands' code. They write here when the two repositories stand side by side.
The buildings, paths, walls, trees and rocks that change along with that code are in world too, in `public/scenery/`.

## Working on it

```bash
npm test         # the histories: every source is listed, every link leads somewhere
npm run build    # what is published, in dist/: public/, the histories as one histories.json, and files.json
```

Node 22 or later; there is nothing to install. Every pull request is tested, and a merge to main is published within a few minutes. `files.json` gives a hash for every file: the pages keep what they have fetched, and by it they see what has changed. Pages already published read whatever is here, so give a file that changes its form a new name.

## Licences

The code is under the [MIT licence](LICENSE). The data comes from many sources, each with its own licence: Environment Agency and Ordnance Survey (Open Government Licence), OpenStreetMap (ODbL), EMODnet (CC BY), and recordings, scans and pictures
under CC0, CC BY or CC BY-SA. Each is listed, with its author, in world's [assets.md](https://github.com/scilly3d/world/blob/main/docs/assets.md). Not for navigation.
