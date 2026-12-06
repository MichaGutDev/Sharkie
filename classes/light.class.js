/**
 * Light rays over one level section.
 *
 * @extends MovableObject
 */
class Light extends MovableObject {
    y = 0;
    width = 720;
    height = 480;


    /**
     * Creates the light rays of a section.
     *
     * @param {string} imagePath - Path of the image.
     * @param {number} x - X position of the section.
     */
    constructor(imagePath, x) {
        super().loadImage(imagePath);
        this.x = x;
    }
}
