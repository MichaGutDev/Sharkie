/**
 * Background layer of one level section.
 *
 * @extends MovableObject
 */
class BackgroundObject extends MovableObject {

    width = 720;
    height = 480;


    /**
     * Creates a background layer at the bottom of the canvas.
     *
     * @param {string} imagePath - Path of the image.
     * @param {number} x - X position of the section.
     */
    constructor(imagePath, x) {
        super().loadImage(imagePath);
        this.x = x;
        this.y = 480 - this.height;
    }
}
