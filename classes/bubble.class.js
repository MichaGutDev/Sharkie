/**
 * Bubble that Sharkie shoots, normal or poisoned.
 *
 * @extends MovableObject
 */
class Bubble extends MovableObject {

    width = 30;
    height = this.width;
    speedX = 11;
    speedY = 0;
    hasHit = false;


    /**
     * Creates a bubble and lets it float.
     *
     * @param {number} x - Start x position.
     * @param {number} y - Start y position.
     * @param {boolean} otherDirection - Whether Sharkie looks to the left.
     * @param {boolean} isPoisoned - Whether it is a poison bubble.
     */
    constructor(x, y, otherDirection, isPoisoned) {
        super();
        this.setType(isPoisoned);
        this.x = x;
        this.y = y;
        if (otherDirection) {
            this.speedX = -this.speedX;
        }
        this.float();
    }


    /**
     * Sets the image and the damage of a normal or a poison bubble.
     *
     * @param {boolean} isPoisoned - Whether it is a poison bubble.
     */
    setType(isPoisoned) {
        this.isPoisoned = isPoisoned;
        if (isPoisoned) {
            this.loadImage('img/1.Sharkie/4.Attack/Bubble trap/Poisoned Bubble (for whale).png');
            this.damage = 20;
        } else {
            this.loadImage('img/1.Sharkie/4.Attack/Bubble trap/Bubble.png');
            this.damage = 5;
        }
    }


    /**
     * Moves the bubble forward while it slows down and rises.
     */
    float() {
        setStoppableInterval(() => {
            this.x += this.speedX;
            this.speedX *= 0.96;
            this.speedY += 0.05;
            this.y -= this.speedY;
        }, 1000 / 60);
    }
}
