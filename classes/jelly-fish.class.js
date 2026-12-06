/**
 * Jellyfish that floats up and down. Only bubbles can defeat it.
 *
 * @extends Enemy
 */
class JellyFish extends Enemy {

    offset = {
        top: 20,
        left: 5,
        right: 5,
        bottom: 20
    };
    speedY = 0.5;
    floatRange = 60;
    riseSpeed = 1;
    damage = 10;

    IMAGES_MOVE = [
        'img/2.Enemy/2 Jelly fish/Regular damage/Lila 1.png',
        'img/2.Enemy/2 Jelly fish/Regular damage/Lila 2.png',
        'img/2.Enemy/2 Jelly fish/Regular damage/Lila 3.png',
        'img/2.Enemy/2 Jelly fish/Regular damage/Lila 4.png'
    ];

    IMAGES_DEAD = [
        'img/2.Enemy/2 Jelly fish/Dead/Lila/L1.png',
        'img/2.Enemy/2 Jelly fish/Dead/Lila/L2.png',
        'img/2.Enemy/2 Jelly fish/Dead/Lila/L3.png',
        'img/2.Enemy/2 Jelly fish/Dead/Lila/L4.png'
    ];


    /**
     * Creates a jellyfish and starts its movement.
     *
     * @param {number} x - Start x position.
     * @param {number} y - Center of the up and down movement.
     */
    constructor(x, y) {
        super().loadImage('img/2.Enemy/2 Jelly fish/Regular damage/Lila 1.png');
        this.loadImages(this.IMAGES_MOVE);
        this.loadImages(this.IMAGES_DEAD);
        this.currentImage = Math.floor(Math.random() * this.IMAGES_MOVE.length);

        this.x = x;
        this.y = y;
        this.startY = y;
        this.speed = 0.15 + Math.random() * 0.25;
        this.animate();
    }


    /**
     * Starts the movement and the images of the jellyfish.
     */
    animate() {
        this.moveLeft();
        this.floatUpDown();
        this.riseWhenDead();
        setStoppableInterval(() => {
            if (this.isDead()) {
                this.playAnimationOnce(this.IMAGES_DEAD);
            } else {
                this.playAnimation(this.IMAGES_MOVE);
            }
        }, 350);
    }


    /**
     * Moves the jellyfish up and down around its start position while it is alive.
     */
    floatUpDown() {
        setStoppableInterval(() => {
            if (!this.isDead()) {
                this.y += this.speedY;
                if (this.y > this.startY + this.floatRange || this.y < this.startY - this.floatRange) {
                    this.speedY = -this.speedY;
                }
            }
        }, 1000 / 60);
    }


    /**
     * Lets the defeated jellyfish rise in its bubble until it has left the canvas.
     */
    riseWhenDead() {
        setStoppableInterval(() => {
            if (this.isDead() && this.y + this.height > 0) {
                this.y -= this.riseSpeed;
            }
        }, 1000 / 60);
    }
}
