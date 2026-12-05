/**
 * Coin that Sharkie can collect.
 *
 * @extends MovableObject
 */
class Coin extends MovableObject {

    width = 30;
    height = this.width * 0.94;
    isCollected = false;

    IMAGES_MOVE = [
        'img/4. Marcadores/1. Coins/1.png',
        'img/4. Marcadores/1. Coins/2.png',
        'img/4. Marcadores/1. Coins/3.png',
        'img/4. Marcadores/1. Coins/4.png'
    ];


    /**
     * Creates a coin and starts its animation.
     *
     * @param {number} x - X position.
     * @param {number} y - Y position.
     */
    constructor(x, y) {
        super().loadImage('img/4. Marcadores/1. Coins/1.png');
        this.loadImages(this.IMAGES_MOVE);
        this.x = x;
        this.y = y;

        this.animate();
    }


    /**
     * Plays the coin animation in a loop.
     */
    animate() {
        setStoppableInterval(() => {
            this.playAnimation(this.IMAGES_MOVE);
        }, 350);
    }
}
