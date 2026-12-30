import {Application, Container, Sprite, Ticker} from 'pixi.js';

export type Fish = Sprite & {
    direction: number;
    speed: number;
    turnSpeed: number;
};

export function addFishes(app: Application, fishes: Fish[]) {
    const fishContainer = new Container();

    app.stage.addChild(fishContainer);

    const fishCount = 20;
    const fishAssets = ['fish1', 'fish2', 'fish3', 'fish4', 'fish5'];

    for (let i = 0; i < fishCount; i++) {
        const fishAsset = fishAssets[i % fishAssets.length];
        const fish = Object.assign(Sprite.from(fishAsset), {
            direction: Math.random() * Math.PI * 2,
            speed: 1 + Math.random(),
            turnSpeed: Math.random() - 0.8,
        });

        fish.anchor.set(0.5);
        fish.x = Math.random() * app.screen.width;
        fish.y = Math.random() * app.screen.height;
        fish.scale.set(0.4 + Math.random() * 0.3);

        fishContainer.addChild(fish);

        fishes.push(fish);
    }
}

export function animateFishes(app: Application, fishes: Fish[], time: Ticker) {
    const delta = time.deltaTime;
    const stagePadding = 200;
    const boundWidth = app.screen.width + stagePadding * 2;
    const boundHeight = app.screen.height + stagePadding * 2;

    fishes.forEach((fish) => {
        fish.direction += fish.turnSpeed * 0.01 * delta;

        fish.x += Math.sin(fish.direction) * fish.speed * delta;
        fish.y += Math.cos(fish.direction) * fish.speed * delta;

        fish.rotation = -fish.direction - Math.PI / 2;

        // Wrap the fish position when it goes out of bounds.
        if (fish.x < -stagePadding) {
            fish.x += boundWidth;
        }

        if (fish.x > app.screen.width + stagePadding) {
            fish.x -= boundWidth;
        }

        if (fish.y < -stagePadding) {
            fish.y += boundHeight;
        }
        
        if (fish.y > app.screen.height + stagePadding) {
            fish.y -= boundHeight;
        }
    });
}
