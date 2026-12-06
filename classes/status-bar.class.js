/**
 * Status bar for life, coins, poison or the energy of the Orca.
 *
 * @extends DrawableObject
 */
class StatusBar extends DrawableObject {

    IMAGES_LIFE = [
        'img/4. Marcadores/orange/Life/0Life.png',
        'img/4. Marcadores/orange/Life/20Life.png',
        'img/4. Marcadores/orange/Life/40Life.png',
        'img/4. Marcadores/orange/Life/60Life.png',
        'img/4. Marcadores/orange/Life/80Life.png',
        'img/4. Marcadores/orange/Life/100Life.png'
    ];

    IMAGES_COIN = [
        'img/4. Marcadores/orange/Coin/0Coin.png',
        'img/4. Marcadores/orange/Coin/20Coin.png',
        'img/4. Marcadores/orange/Coin/40Coin.png',
        'img/4. Marcadores/orange/Coin/60Coin.png',
        'img/4. Marcadores/orange/Coin/80Coin.png',
        'img/4. Marcadores/orange/Coin/100Coin.png'
    ];

    IMAGES_POISON = [
        'img/4. Marcadores/orange/poisoned bubbles/0Bubbles.png',
        'img/4. Marcadores/orange/poisoned bubbles/20Bubbles.png',
        'img/4. Marcadores/orange/poisoned bubbles/40Bubbles.png',
        'img/4. Marcadores/orange/poisoned bubbles/60Bubbles.png',
        'img/4. Marcadores/orange/poisoned bubbles/80Bubbles.png',
        'img/4. Marcadores/orange/poisoned bubbles/100Bubbles.png'
    ];

    IMAGES_ORCA = [
        'img/4. Marcadores/purple/Orca/0Orca.png',
        'img/4. Marcadores/purple/Orca/20Orca.png',
        'img/4. Marcadores/purple/Orca/40Orca.png',
        'img/4. Marcadores/purple/Orca/60Orca.png',
        'img/4. Marcadores/purple/Orca/80Orca.png',
        'img/4. Marcadores/purple/Orca/100Orca.png'
    ];

    width = 200;
    height = this.width * 0.266;
    percentage = 100;


    /**
     * Creates a status bar.
     *
     * @param {string} type - 'life', 'coin', 'poison' or 'orca'.
     * @param {number} y - Y position on the canvas.
     * @param {number} percentage - Start value from 0 to 100.
     * @param {number} [x=10] - X position on the canvas.
     */
    constructor(type, y, percentage, x = 10) {
        super();
        this.IMAGES = this.getImages(type);
        this.loadImages(this.IMAGES);
        this.y = y;
        this.x = x;
        this.setPercentage(percentage);
    }


    /**
     * Sets the value and shows the matching image.
     *
     * @param {number} percentage - Value from 0 to 100.
     */
    setPercentage(percentage) {
        this.percentage = percentage;
        let path = this.IMAGES[this.resolveImageIndex()];
        this.img = this.imageCache[path];
    }


    /**
     * Returns the image index for the current value, rounded up so that the bar is only empty at 0.
     *
     * @returns {number} Index from 0 to 5.
     */
    resolveImageIndex() {
        return Math.ceil(this.percentage / 20);
    }


    /**
     * Returns the images for a type of status bar.
     *
     * @param {string} type - 'life', 'coin', 'poison' or 'orca'.
     * @returns {string[]} Paths of the images.
     */
    getImages(type) {
        if (type == 'life') {
            return this.IMAGES_LIFE;
        }
        if (type == 'coin') {
            return this.IMAGES_COIN;
        }
        if (type == 'poison') {
            return this.IMAGES_POISON;
        }
        if (type == 'orca') {
            return this.IMAGES_ORCA;
        }
    }
}
