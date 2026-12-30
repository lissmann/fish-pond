import {Application, Assets} from 'pixi.js';
import {addBackground} from './addBackground';
import {addDisplacementEffect} from './addDisplacementEffect';
import {addFishes, animateFishes, type Fish} from './addFishes';
import {addWaterOverlay, animateWaterOverlay} from './addWaterOverlay';

const app = new Application();
const fishes: Fish[] = [];

async function setup() {
    await app.init({resizeTo: window});

    document.body.appendChild(app.canvas);
}

async function preload() {
    const assets = [
        {alias: 'background', src: '/assets/images/pond-background.jpg'},
        {alias: 'fish1', src: '/assets/images/koi-1.png'},
        {alias: 'fish2', src: '/assets/images/koi-2.png'},
        {alias: 'fish3', src: '/assets/images/koi-3.png'},
        {alias: 'fish4', src: '/assets/images/koi-4.png'},
        {alias: 'fish5', src: '/assets/images/koi-5.png'},
        {alias: 'overlay', src: '/assets/images/wave-tile.png'},
        {alias: 'displacement', src: '/assets/images/displacement-map.jpg'},
    ];

    await Assets.load(assets);
}

(async () => {
    await setup();
    await preload();

    addBackground(app);
    addFishes(app, fishes);
    addWaterOverlay(app);
    addDisplacementEffect(app);

    app.ticker.add((time) => {
        animateFishes(app, fishes, time);
        animateWaterOverlay(time);
    });
})();
