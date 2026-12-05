class DrawableObject {
    img;
    imageCache = {};
    currentImage = 0;
    x = 120;
    y = 250;
    height = 114;
    width = 80;


    loadImage(path) {
        this.img = new Image();
        this.img.src = path;
        gameImages.push(this.img);
    }


    draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
    }


    loadImages(arr) {
        arr.forEach((path) => {
            let img = new Image();
            img.src = path;
            this.imageCache[path] = img;
            gameImages.push(img);
        });
    }
}