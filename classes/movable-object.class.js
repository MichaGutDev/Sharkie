/**
 * Animation that an object can play.
 *
 * @typedef {object} AnimationInfo
 * @property {string[]} images - Paths of the animation images.
 * @property {number} speed - Time per image in milliseconds.
 * @property {boolean} [once] - Whether the animation plays only once.
 */

/**
 * Rectangle for hitboxes and zones.
 *
 * @typedef {object} Box
 * @property {number} x - Left edge.
 * @property {number} y - Top edge.
 * @property {number} width - Width.
 * @property {number} height - Height.
 */

/**
 * Base class for objects that move, animate and collide.
 *
 * @extends DrawableObject
 */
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


    /**
     * Shows the next image of a looping animation.
     *
     * @param {string[]} images - Paths of the animation images.
     */
    playAnimation(images) {
        let index = this.currentImage % images.length;
        let path = images[index];
        this.img = this.imageCache[path];
        this.currentImage++;
    }


    /**
     * Shows the next image of an animation that plays only once and marks it as done at the last image.
     *
     * @param {string[]} images - Paths of the animation images.
     */
    playAnimationOnce(images) {
        let path = images[this.currentImage];
        this.img = this.imageCache[path];
        if (this.currentImage < images.length - 1) {
            this.currentImage++;
        } else {
            this.isAnimationDone = true;
        }
    }


    /**
     * Shows the next image of an animation, once or in a loop.
     *
     * @param {AnimationInfo} animation - The animation to play.
     */
    playFrame(animation) {
        if (animation.once) {
            this.playAnimationOnce(animation.images);
        } else {
            this.playAnimation(animation.images);
        }
    }


    /**
     * Starts an animation from its first image when it changes.
     *
     * @param {AnimationInfo} animation - The current animation.
     */
    checkAnimationChange(animation) {
        if (animation.images != this.currentAnimation) {
            this.currentImage = 0;
            this.isAnimationDone = false;
            this.currentAnimation = animation.images;
        }
    }


    /**
     * Checks whether the object is dead and its death animation has finished.
     *
     * @returns {boolean} True when the death animation is done.
     */
    isDeathAnimationDone() {
        return this.isDead() &&
            this.currentAnimation == this.IMAGES_DEAD &&
            this.isAnimationDone;
    }


    /**
     * Moves the object slowly to the left while it is alive.
     */
    moveLeft() {
        setStoppableInterval(() => {
            if (!this.isDead()) {
                this.x -= this.speed;
            }
        }, 1000 / 60);
    }


    /**
     * Checks whether the hitbox of this object touches the hitbox of another object.
     *
     * @param {MovableObject} mo - The other object.
     * @returns {boolean} True when the hitboxes overlap.
     */
    isColliding(mo) {
        return this.isOverlapping(this.getHitbox(), mo.getHitbox());
    }


    /**
     * Reduces the energy by the damage, not below 0, and remembers the time of the hit.
     *
     * @param {number} damage - Energy to subtract.
     */
    hit(damage) {
        this.energy -= damage;
        if (this.energy < 0) {
            this.energy = 0;
        }
        this.lastHit = Date.now();
    }


    /**
     * Moves the object one step up or down towards a target.
     *
     * @param {number} target - Target y position.
     * @param {number} speed - Step size in pixels.
     */
    moveToY(target, speed) {
        if (Math.abs(this.y - target) > speed) {
            if (this.y < target) {
                this.y += speed;
            } else {
                this.y -= speed;
            }
        }
    }


    /**
     * Checks whether the object was hit within the last second.
     *
     * @returns {boolean} True while the object is hurt.
     */
    isHurt() {
        return Date.now() - this.lastHit < 1000;
    }


    /**
     * Checks whether the energy is used up.
     *
     * @returns {boolean} True when the energy is 0.
     */
    isDead() {
        return this.energy == 0;
    }


    /**
     * Returns the left offset. When the object is mirrored, left and right are swapped.
     *
     * @returns {number} The left offset in pixels.
     */
    getOffsetLeft() {
        if (this.otherDirection) {
            return this.offset.right;
        }
        return this.offset.left;
    }


    /**
     * Returns the right offset. When the object is mirrored, left and right are swapped.
     *
     * @returns {number} The right offset in pixels.
     */
    getOffsetRight() {
        if (this.otherDirection) {
            return this.offset.left;
        }
        return this.offset.right;
    }


    /**
     * Returns the hitbox of the object without the transparent border of the image.
     *
     * @returns {Box} The hitbox.
     */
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


    /**
     * Checks whether two boxes overlap.
     *
     * @param {Box} a - First box.
     * @param {Box} b - Second box.
     * @returns {boolean} True when the boxes overlap.
     */
    isOverlapping(a, b) {
        return a.x + a.width > b.x &&
            a.y + a.height > b.y &&
            a.x < b.x + b.width &&
            a.y < b.y + b.height;
    }


    /**
     * Checks whether the hitbox reaches the bottom of the canvas.
     *
     * @returns {boolean} True at the bottom.
     */
    isAtBottom() {
        return this.y + this.height - this.offset.bottom >= canvas.height;
    }

}
