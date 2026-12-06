const LAYERS = ['5. Water', '4.Fondo 2', '3.Fondo 1', '2. Floor'];
const SECTIONS = 6;
const SECTION_WIDTH = 719;
const WORLD_WIDTH = SECTIONS * SECTION_WIDTH;   // 4314
const LEVEL_END_X = WORLD_WIDTH - 450;   // how far Sharkie can swim
let level1;


/**
 * Returns the part for even or odd sections, so the background images alternate.
 *
 * @param {number} index - Index of the section.
 * @param {string} evenPart - Part for even sections.
 * @param {string} oddPart - Part for odd sections.
 * @returns {string} The matching part.
 */
function getSectionPart(index, evenPart, oddPart) {
    if (index % 2 == 0) {
        return evenPart;
    }
    return oddPart;
}


/**
 * Creates the background layers for all sections.
 *
 * @param {number} sections - Number of sections.
 * @returns {BackgroundObject[]} The background layers.
 */
function createBackground(sections) {
    let objects = [];
    for (let index = 0; index < sections; index++) {
        let part = getSectionPart(index, 'L1', 'L2');
        LAYERS.forEach(layer => {
            objects.push(new BackgroundObject(`img/3. Background/Layers/${layer}/${part}.png`, index * SECTION_WIDTH));
        });
    }
    return objects;
}


/**
 * Creates one light layer per section.
 *
 * @param {number} sections - Number of sections.
 * @returns {Light[]} The light layers.
 */
function createLights(sections) {
    let lights = [];
    for (let index = 0; index < sections; index++) {
        let part = getSectionPart(index, '1', '2');
        lights.push(new Light(`img/3. Background/Layers/1. Light/${part}.png`, index * SECTION_WIDTH));
    }
    return lights;
}


/**
 * Creates five coins in an arc.
 *
 * @param {number} startX - X position of the center of the arc.
 * @returns {Coin[]} The coins.
 */
function createCoins(startX) {
    let coins = [];
    for (let index = 0; index < 5; index++) {
        let degrees = 160 - index * 35;
        let angle = degrees * Math.PI / 180;
        let x = startX + Math.cos(angle) * 140;
        let y = 350 - Math.sin(angle) * 150;
        coins.push(new Coin(x, y));
    }
    return coins;
}


/**
 * Creates the poison bottles, alternately leaning to the left and to the right.
 *
 * @param {number[]} positions - X positions of the bottles.
 * @returns {Poison[]} The poison bottles.
 */
function createPoisons(positions) {
    let poisons = [];
    positions.forEach((x, index) => {
        let side = getSectionPart(index, 'Left', 'Right');
        poisons.push(new Poison(`img/4. Marcadores/Posión/Light - ${side}.png`, x));
    });
    return poisons;
}


/**
 * Creates jellyfish at fixed positions.
 *
 * @param {number[][]} positions - X and y position of each jellyfish.
 * @returns {JellyFish[]} The jellyfish.
 */
function createJellyFish(positions) {
    return positions.map(([x, y]) => new JellyFish(x, y));
}


/**
 * Creates puffer fish at fixed positions.
 *
 * @param {number[][]} positions - X and y position of each puffer fish.
 * @returns {PufferFish[]} The puffer fish.
 */
function createPufferFish(positions) {
    return positions.map(([x, y]) => new PufferFish(x, y));
}


/**
 * Creates all enemies at fixed positions and the Orca.
 *
 * @returns {Enemy[]} The enemies.
 */
function createEnemies() {
    let jellyFish = createJellyFish([
        [850, 150], [1450, 90], [2050, 270], [2500, 90], [2900, 120], [3250, 280], [3450, 120]
    ]);
    let pufferFish = createPufferFish([
        [1250, 320], [1950, 60], [2150, 330], [2550, 320], [3100, 250], [3500, 300]
    ]);
    return jellyFish.concat(pufferFish, [new Endboss()]);
}


/**
 * Creates level 1 with all its objects.
 */
function initLevel() {
    level1 = new Level(
        createEnemies(),
        createLights(SECTIONS),
        createCoins(600).concat(createCoins(2500)),
        createPoisons([250, 900, 1250, 1600, 1950, 2250, 2850, 3200, 3500, 3750]),
        createBackground(SECTIONS), LEVEL_END_X
    );
}
