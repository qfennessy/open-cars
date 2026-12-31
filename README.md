# Open Cars

Created 2026-12-31. Edited 2026-12-31.

Fourteen everyday cars for walkable 3D cities and other 3D worlds, free for anyone to use for anything under [CC0 1.0](LICENSE). No credit is needed.

![The fourteen cars from the front](pictures/front.jpg)

![The same cars from behind](pictures/back.jpg)

They are our own generic shapes, at ordinary sizes for their type. No maker's car was traced, and none has a maker's name or badge.

| File | Kind | Style of | Length | Height | Wheelbase | Triangles near | Triangles far |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `city14` | Tiny city car | 2014 | 3.62 m | 1.51 m | 2.36 m | 35,912 | 5,448 |
| `hatch16` | Compact hatchback | 2016 | 4.24 m | 1.48 m | 2.62 m | 21,545 | 5,944 |
| `evhatch22` | Tall electric hatchback | 2022 | 4.41 m | 1.58 m | 2.76 m | 21,943 | 6,910 |
| `sedan98` | Older four-door sedan | 1998 | 4.76 m | 1.43 m | 2.70 m | 26,043 | 4,945 |
| `sedan18` | Midsize sedan | 2018 | 4.89 m | 1.45 m | 2.82 m | 25,283 | 5,800 |
| `wagon15` | Station wagon | 2015 | 4.82 m | 1.53 m | 2.76 m | 37,114 | 6,240 |
| `coupe19` | Two-door sports coupe | 2019 | 4.79 m | 1.37 m | 2.72 m | 23,956 | 5,335 |
| `roadster95` | Small open two-seater | 1995 | 3.97 m | 1.18 m | 2.27 m | 25,434 | 4,600 |
| `crossover21` | Compact crossover | 2021 | 4.65 m | 1.74 m | 2.69 m | 38,488 | 7,094 |
| `suv20` | Large SUV | 2020 | 5.22 m | 1.94 m | 3.07 m | 33,403 | 6,373 |
| `minivan22` | Minivan | 2022 | 5.12 m | 1.93 m | 3.06 m | 29,247 | 7,409 |
| `pickup94` | Older two-door pickup | 1994 | 5.15 m | 1.72 m | 3.00 m | 22,013 | 4,239 |
| `pickup22` | Crew cab pickup | 2022 | 5.52 m | 1.92 m | 3.35 m | 29,127 | 5,924 |
| `van19` | Tall delivery van | 2019 | 5.57 m | 2.53 m | 3.45 m | 28,549 | 4,671 |

The same list is in [`cars.json`](cars.json) for programs. The order in the pictures is the order of the table.

## Use

- `cars/<name>.glb` is for close by (543 to 859 KB). `cars/<name>.far.glb` is for the distance (153 to 241 KB).
- The files are glTF 2.0, in metres. The front points to -Z, and the wheels stand on the ground at 0. They are left-hand drive.
- They need the extension `KHR_mesh_quantization`, which three.js, Babylon.js and Blender read. They have no textures.
- Each wheel is a node of its own that turns about its x axis: `<car>.wheel.front.left` and so on. Everything else is one part, so doors do not open.
- Paint a car by the names of its materials: `paint` is the body. The others include `glass`, `headlamp`, `tail`, `turn`, `reverse`, `rubber`, `chrome`, `trim`, `interior` and `seat`. `whitewall` is the number plate, which is blank.
- Make `glass` see-through in your own program: opacity 0.45 is what the pictures use.

In three.js:

```js
const car = (await new GLTFLoader().loadAsync("cars/sedan18.glb")).scene;
car.traverse(o => { if (o.isMesh && o.material.name === "paint") o.material.color.set("#7a1f2b"); });
scene.add(car);
```

`node check.mjs` reads every file and compares it with `cars.json`.

## Known gaps

- Some shapes are simple up close. The van has a small open corner behind each cab window.
- There are no people in them, no lights that shine and no damage.
- There is no truck, bus, motorcycle or bicycle yet.

## How they were made

On 2026-12-31 in Blender 5.3.1 with [blender-vehicles](https://github.com/mcfletch/blender-vehicles/tree/729850699941bc641c798d1437df8554d34609e1) by Mike C. Fletcher, from side views that we drew ourselves from ordinary sizes. That project's scripts are GPL-3.0 and are not in this repository. Thank you to its author.

The cars were first made for [Open Charlottesville](https://opencharlottesville.org).

Made with Claude Code (model: Opus 5.6).
