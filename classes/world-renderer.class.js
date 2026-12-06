/**
 * Draws the world on the canvas. World extends it with the game rules.
 */
class WorldRenderer {
    animationFrameId;
    lastTime = 0;


    /**
     * Moves Sharkie, draws one frame and requests the next one.
     *
     * @param {number} [time] - Time from requestAnimationFrame in milliseconds.
     */
    draw(time) {
        this.character.moveCharacter(this.getFactor(time));
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.drawObjects();

        this.drawStatusBars();

        this.animationFrameId = requestAnimationFrame((time) => this.draw(time));
    }


    /**
     * Draws all level objects, shifted by the camera. The camera is rounded to whole pixels, so the sections join without a line.
     */
    drawObjects() {
        let roundedCameraX = Math.round(this.cameraX);
        this.ctx.translate(roundedCameraX, 0);

        this.addObjectsToMap(this.level.backgroundObjects);
        this.addObjectsToMap(this.level.coins);
        this.addObjectsToMap(this.level.poisons);

        this.addToMap(this.character);
        this.addObjectsToMap(this.level.lights);
        this.addObjectsToMap(this.level.enemies);
        this.addObjectsToMap(this.bubbles);

        this.ctx.translate(-roundedCameraX, 0);
    }


    /**
     * Returns how long the last frame took compared to 60 fps, at most 3.
     *
     * @param {number} [time] - Time from requestAnimationFrame in milliseconds.
     * @returns {number} About 1 at 60 Hz and 0.5 at 120 Hz.
     */
    getFactor(time) {
        if (!this.lastTime || !time) {
            this.lastTime = time;
            return 1;
        }
        let factor = (time - this.lastTime) / (1000 / 60);
        this.lastTime = time;
        return Math.min(factor, 3);
    }


    /**
     * Draws all visible objects of a list.
     *
     * @param {DrawableObject[]} objects - Objects to draw.
     */
    addObjectsToMap(objects) {
        objects.forEach(o => {
            if (this.isVisible(o)) {
                this.addToMap(o);
            }
        });
    }


    /**
     * Checks whether an object is inside the camera view.
     *
     * @param {DrawableObject} mo - The object.
     * @returns {boolean} True when at least a part of it is visible.
     */
    isVisible(mo) {
        return mo.x + mo.width > -this.cameraX && mo.x < -this.cameraX + this.canvas.width;
    }


    /**
     * Draws one object, mirrored when it looks to the left.
     *
     * @param {DrawableObject} mo - The object to draw.
     */
    addToMap(mo) {
        if (mo.otherDirection) {
            this.flipImage(mo);
        }
        mo.draw(this.ctx);
        if (mo.otherDirection) {
            this.flipImageBack(mo);
        }
    }


    /**
     * Mirrors the canvas, so the object is drawn looking to the left.
     *
     * @param {MovableObject} mo - The object to mirror.
     */
    flipImage(mo) {
        this.ctx.save();
        this.ctx.translate(mo.width, 0);
        this.ctx.scale(-1, 1);
        mo.x = mo.x * -1;
    }


    /**
     * Undoes the mirroring after drawing.
     *
     * @param {MovableObject} mo - The mirrored object.
     */
    flipImageBack(mo) {
        mo.x = mo.x * -1;
        this.ctx.restore();
    }


    /**
     * Draws the status bars at a fixed position. The bar of the Orca only appears during the boss fight.
     */
    drawStatusBars() {
        this.addToMap(this.lifeBar);
        this.addToMap(this.coinBar);
        this.addToMap(this.poisonBar);
        if (this.isBossFight) {
            this.addToMap(this.orcaBar);
        }
    }
}
