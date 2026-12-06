/**
 * Base class for all enemies.
 *
 * @extends MovableObject
 */
class Enemy extends MovableObject {
    
    /**
     * Kills the enemy immediately, plays the death sound and starts its death animation from the first image.
     */
    die() {
        this.energy = 0;
        this.currentImage = 0;
        playSound(SOUNDS.enemyDie);
    }
}