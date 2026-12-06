/**
 * Base class for everything that is drawn on the canvas.
 */
class DrawableObject {
    img;
    imageCache = {};
    currentImage = 0;
    x = 120;
    y = 250;
    height = 114;
    width = 80;


    /**
     * Loads a single image and adds it to the game images.
     *
     * @param {string} path - Path of the image.
     */
    loadImage(path) {
        this.img = new Image();
        this.img.src = path;
        gameImages.push(this.img);
    }


    /**
     * Draws the current image on the canvas.
     *
     * @param {CanvasRenderingContext2D} ctx - The canvas context.
     */
    draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
    }


    /**
     * Loads several images into the image cache and adds them to the game images.
     *
     * @param {string[]} arr - Paths of the images.
     */
    loadImages(arr) {
        arr.forEach((path) => {
            let img = new Image();
            img.src = path;
            this.imageCache[path] = img;
            gameImages.push(img);
        });
    }
}
