class Bubble extends MovableObject {

    width = 30;
    height = this.width;
    speedX = 11;
    speedY = 0;
    hasHit = false;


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


    float() {
        setStoppableInterval(() => {
            this.x += this.speedX;
            this.speedX *= 0.96;
            this.speedY += 0.05;
            this.y -= this.speedY;
        }, 1000 / 60);
    }
}