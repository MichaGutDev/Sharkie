/**
 * Base class for all enemies.
 *
 * @extends MovableObject
 */
class Enemy extends MovableObject {
    isActive = false;


    /**
     * Moves the enemy slowly to the left once it is active and while it is alive.
     */
    moveLeft() {
        setStoppableInterval(() => {
            if (this.isActive && !this.isDead()) {
                this.x -= this.speed;
            }
        }, 1000 / 60);
    }


    /**
     * Kills the enemy immediately, plays the death sound and starts its death animation from the first image.
     */
    die() {
        this.energy = 0;
        this.currentImage = 0;
        playSound(SOUNDS.enemyDie);
    }
}
