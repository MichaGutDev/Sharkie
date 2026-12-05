class MovableObject extends DrawableObject {
    speed = 0.15;
    otherDirection = false;
    offset = {
        top: 0,
        left: 0,
        right: 0,
        bottom: 0
    };
    energy = 100;
    lastHit = 0;
    isAnimationDone = false;
    lastFrameTime = 0;
    currentAnimation;


    playAnimation(images) {
        let index = this.currentImage % images.length;
        let path = images[index];
        this.img = this.imageCache[path];
        this.currentImage++;
    }


    playAnimationOnce(images) {
        let path = images[this.currentImage];
        this.img = this.imageCache[path];
        if (this.currentImage < images.length - 1) {
            this.currentImage++;
        } else {
            this.isAnimationDone = true;
        }
    }


    playFrame(animation) {
        if (animation.once) {
            this.playAnimationOnce(animation.images);
        } else {
            this.playAnimation(animation.images);
        }
    }


    checkAnimationChange(animation) {
        if (animation.images != this.currentAnimation) {
            this.currentImage = 0;
            this.isAnimationDone = false;
            this.currentAnimation = animation.images;
        }
    }


    isDeathAnimationDone() {
        return this.isDead() &&
            this.currentAnimation == this.IMAGES_DEAD &&
            this.isAnimationDone;
    }


    moveLeft() {
        setStoppableInterval(() => {
            if (!this.isDead()) {
                this.x -= this.speed;
            }
        }, 1000 / 60);
    }


    isColliding(mo) {
        return this.isOverlapping(this.getHitbox(), mo.getHitbox());
    }


    hit(damage) {
        this.energy -= damage;
        if (this.energy < 0) {
            this.energy = 0;
        }
        this.lastHit = Date.now();
    }


    moveToY(target, speed) {
        if (Math.abs(this.y - target) > speed) {
            if (this.y < target) {
                this.y += speed;
            } else {
                this.y -= speed;
            }
        }
    }


    isHurt() {
        return Date.now() - this.lastHit < 1000;
    }


    isDead() {
        return this.energy == 0;
    }


    getOffsetLeft() {
        if (this.otherDirection) {
            return this.offset.right;
        }
        return this.offset.left;
    }


    getOffsetRight() {
        if (this.otherDirection) {
            return this.offset.left;
        }
        return this.offset.right;
    }


    getHitbox() {
        let left = this.x + this.getOffsetLeft();
        let right = this.x + this.width - this.getOffsetRight();

        return {
            x: left,
            y: this.y + this.offset.top,
            width: right - left,
            height: this.height - this.offset.top - this.offset.bottom
        };
    }


    isOverlapping(a, b) {
        return a.x + a.width > b.x &&
            a.y + a.height > b.y &&
            a.x < b.x + b.width &&
            a.y < b.y + b.height;
    }


    isAtBottom() {
        return this.y + this.height - this.offset.bottom >= canvas.height;
    }

}