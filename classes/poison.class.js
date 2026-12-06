/**
 * Poison bottle that Sharkie can collect for poison bubbles.
 *
 * @extends MovableObject
 */
class Poison extends MovableObject {
    y = 363;
    width = 55;
    height = this.width * 1.36;
    isCollected = false;


    /**
     * Creates a poison bottle on the ground.
     *
     * @param {string} imagePath - Path of the image.
     * @param {number} x - X position.
     */
    constructor(imagePath, x) {
        super().loadImage(imagePath);
        this.x = x;
    }
}
