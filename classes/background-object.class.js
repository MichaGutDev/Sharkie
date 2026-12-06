/**
 * Background layer or light rays of one level section.
 *
 * @extends MovableObject
 */
class BackgroundObject extends MovableObject {
    width = 720;
    height = 480;


    /**
     * Creates a background layer or light rays of a section.
     *
     * @param {string} imagePath - Path of the image.
     * @param {number} x - X position of the section.
     * @param {number} [y=0] - Y position, 0 for all layers of the level.
     */
    constructor(imagePath, x, y = 0) {
        super().loadImage(imagePath);
        this.x = x;
        this.y = y;
    }
}
