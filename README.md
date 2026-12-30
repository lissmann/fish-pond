# Fish Pond

An animated koi pond in the browser, built with [PixiJS](https://pixijs.com/) v8, TypeScript and [Vite](https://vite.dev/).

20 koi swim across the pond floor, topped with a wave texture and a displacement filter for the water effect.

## Quick Start

```bash
git clone https://github.com/lissmann/fish-pond.git
cd fish-pond
npm install
npm run dev
```

Then open the URL shown by Vite.

## Scripts

| Command           | Description                                    |
|-------------------|------------------------------------------------|
| `npm run dev`     | Start the dev server                           |
| `npm run build`   | Lint, type-check and build for production (`dist/`) |
| `npm run preview` | Preview the production build locally           |
| `npm run lint`    | Lint the code with oxlint                      |
| `npm run format`  | Format the code with oxfmt                     |

## Project Structure

```
src/
├── main.ts                   # Setup, asset loading, ticker
├── addBackground.ts          # Pond background
├── addFishes.ts              # Create and animate the fish
├── addWaterOverlay.ts        # Wave overlay
└── addDisplacementEffect.ts  # Water distortion
public/assets/images/         # Sprites and textures
```

## License

[MIT](LICENSE) © Kristof Lißmann
