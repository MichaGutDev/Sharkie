/**
 * Runs the game. Checks all game rules and draws everything on the canvas.
 */
class World {
    character = new Character();
    level = level1;
    canvas;
    ctx;
    keyboard;
    camera_x = 0;
    lifeBar = new StatusBar('life', 40, 100);
    coinBar = new StatusBar('coin', 80, 0);
    poisonBar = new StatusBar('poison', 0, 0);
    bubbles = [];
    lastBubble = 0;
    isBossFight = false;
    animationFrameId;
    lastTime = 0;


    /**
     * Creates the world and starts the draw loop and the game rules.
     *
     * @param {HTMLCanvasElement} canvas - The game canvas.
     * @param {Keyboard} keyboard - The keyboard state.
     */
    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext('2d');
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.setWorld();
        this.draw();
        this.run();
    }


    /**
     * Gives Sharkie access to the world.
     */
    setWorld() {
        this.character.world = this;
    }


    /**
     * Checks the game rules 60 times per second until Sharkie is dead.
     */
    run() {
        setStoppableInterval(() => {
            this.checkGameEnd();
            if (this.character.isDead()) {
                return;
            }
            this.checkFights();
            this.checkLevelEvents();
        }, 1000 / 60);
    }


    /**
     * Checks all attacks and collisions.
     */
    checkFights() {
        this.checkFinSlapHits();
        this.checkCollisions();
        this.checkBubble();
        this.checkPoisonBubble();
        this.checkBubbleHits();
        this.checkFinSlap();
        this.checkInflate();
    }


    /**
     * Checks the collecting and the intro and the attacks of the Orca.
     */
    checkLevelEvents() {
        this.checkCoinCollection();
        this.checkPoisonCollection();
        this.checkEndbossIntro();
        this.checkEndbossAttack();
    }


    /**
     * Starts a bubble attack when D is pressed and the last bubble was long enough ago.
     */
    checkBubble() {
        if (this.keyboard.D && !this.character.isShootingBubble && Date.now() - this.lastBubble > 600) {
            this.character.isShootingBubble = true;
            this.lastBubble = Date.now();
        }
    }


    /**
     * Starts a poison bubble attack when F is pressed and Sharkie has poison.
     */
    checkPoisonBubble() {
        if (this.keyboard.F && !this.character.isShootingBubble && Date.now() - this.lastBubble > 600 && this.character.poisons > 0) {
            this.character.isShootingBubble = true;
            this.character.isShootingPoison = true;
            this.lastBubble = Date.now();
            this.character.poisons -= 1;
            this.poisonBar.setPercentage(this.character.poisons * 10);
        }
    }


    /**
     * Lets normal bubbles kill jellyfish and all bubbles hurt the Orca. Removes bubbles that hit or left the screen.
     */
    checkBubbleHits() {
        this.bubbles.forEach((bubble) => {
            this.level.enemies.forEach((enemy) => {
                if (!bubble.isPoisoned && enemy instanceof JellyFish && !enemy.isDead() && bubble.isColliding(enemy)) {
                    enemy.die();
                    bubble.hasHit = true;
                }
                if (enemy instanceof Endboss && enemy.hasAppeared && !enemy.isDead() && bubble.isColliding(enemy)) {
                    enemy.hit(bubble.damage);
                    playSound(SOUNDS.orcaHurt);
                    bubble.hasHit = true;
                }
            });
        });
        this.bubbles = this.bubbles.filter((bubble) => !bubble.hasHit && bubble.y + bubble.height > 0);
    }


    /**
     * Collects the coins Sharkie touches and updates the coin bar.
     */
    checkCoinCollection() {
        this.level.coins.forEach((coin) => {
            if (!coin.isCollected && this.character.isColliding(coin)) {
                coin.isCollected = true;
                this.character.collectCoin();
                this.coinBar.setPercentage(this.character.coins * 10);
            }
        });
        this.level.coins = this.level.coins.filter((coin) => !coin.isCollected);
    }


    /**
     * Collects the poison bottles Sharkie touches and updates the poison bar.
     */
    checkPoisonCollection() {
        this.level.poisons.forEach((poison) => {
            if (!poison.isCollected && this.character.isColliding(poison)) {
                poison.isCollected = true;
                this.character.collectPoison();
                this.poisonBar.setPercentage(this.character.poisons * 10);
            }
        });
        this.level.poisons = this.level.poisons.filter((poison) => !poison.isCollected);
    }


    /**
     * Starts a fin slap when the space key is pressed.
     */
    checkFinSlap() {
        if (this.keyboard.SPACE && !this.character.isFinSlapping) {
            this.character.isFinSlapping = true;
            playSound(SOUNDS.slap);
        }
    }


    /**
     * Kills the puffer fish inside the fin slap zone.
     */
    checkFinSlapHits() {
        if (!this.character.isFinSlapping) {
            return;
        }

        let zone = this.character.getFinSlapZone();

        this.level.enemies.forEach((enemy) => {
            if (enemy instanceof PufferFish && !enemy.isDead() && this.character.isOverlapping(zone, enemy.getHitbox())) {
                enemy.die();
            }
        });
    }


    /**
     * Inflates puffer fish when Sharkie comes close and lets them aim at Sharkie.
     */
    checkInflate() {
        let hitbox = this.character.getHitbox();

        this.level.enemies.forEach((enemy) => {
            if (enemy instanceof PufferFish && !enemy.isDead() && this.character.isOverlapping(hitbox, enemy.getInflateZone()) && !enemy.isInflated) {
                enemy.isInflated = true;
                enemy.currentImage = 0;
            }
            if (enemy instanceof PufferFish && enemy.isInflated) {
                enemy.targetY = hitbox.y + hitbox.height / 2 - enemy.height / 2;
            }
        });
    }


    /**
     * Lets the Orca appear when Sharkie comes close and starts the boss fight.
     */
    checkEndbossIntro() {
        this.level.enemies.forEach((enemy) => {
            if (enemy instanceof Endboss && enemy.x - this.character.x < 300) {
                enemy.hasAppeared = true;
                this.isBossFight = true;
            }
        });
    }


    /**
     * Starts an attack of the Orca towards Sharkie after the attack pause.
     */
    checkEndbossAttack() {
        this.level.enemies.forEach((enemy) => {
            if (enemy instanceof Endboss && enemy.isIntroduced && !enemy.isDead() && !enemy.isAttacking && Date.now() - enemy.lastAttack > enemy.attackPause && enemy.x - this.character.x < 500) {
                let sharkie = this.character.getHitbox();
                let orca = enemy.getHitbox();
                enemy.targetY = enemy.y + (sharkie.y + sharkie.height / 2) - (orca.y + orca.height / 2);
                enemy.targetX = enemy.x + (sharkie.x + sharkie.width / 2) - orca.x;
                enemy.isAttacking = true;
                playSound(SOUNDS.orcaBite);
            }
        });
    }


    /**
     * Creates a bubble in front of Sharkie and plays its sound.
     */
    createBubble() {
        let character = this.character;
        let x = character.x + 190;
        if (character.otherDirection) {
            x = character.x + 30;
        }
        let bubble = new Bubble(x, character.y + 170, character.otherDirection, character.isShootingPoison);
        this.bubbles.push(bubble);
        if (character.isShootingPoison) {
            playSound(SOUNDS.poisonBubble);
        } else {
            playSound(SOUNDS.bubble);
        }
    }


    /**
     * Hurts Sharkie when he touches an enemy. The bite of the Orca does more damage.
     */
    checkCollisions() {
        this.level.enemies.forEach((enemy) => {
            if (!enemy.isDead() && this.character.isColliding(enemy) && !this.character.isHurt()) {
                let damage = enemy.damage;
                if (enemy instanceof Endboss && enemy.isAttacking) {
                    damage = 25;
                }
                this.character.hit(damage);
                playSound(SOUNDS.sharkieHurt);
                this.lifeBar.setPercentage(this.character.energy);
            }
        });
    }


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
     * Draws all level objects, shifted by the camera.
     */
    drawObjects() {
        this.ctx.translate(this.camera_x, 0);

        this.addObjectsToMap(this.level.backgroundObjects);
        this.addObjectsToMap(this.level.coins);
        this.addObjectsToMap(this.level.poisons);

        this.addToMap(this.character);
        this.addObjectsToMap(this.level.lights);
        this.addObjectsToMap(this.level.enemies);
        this.addObjectsToMap(this.bubbles);

        this.ctx.translate(-this.camera_x, 0);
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
        return mo.x + mo.width > -this.camera_x && mo.x < -this.camera_x + this.canvas.width;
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
     * Draws the status bars at a fixed position.
     */
    drawStatusBars() {
        this.addToMap(this.lifeBar);
        this.addToMap(this.coinBar);
        this.addToMap(this.poisonBar);
    }


    /**
     * Ends the game when the death animation of Sharkie or of the Orca is done.
     */
    checkGameEnd() {
        if (this.character.isDeathAnimationDone()) {
            endGame(false);
        }
        this.level.enemies.forEach((enemy) => {
            if (enemy instanceof Endboss) {
                if (enemy.isDeathAnimationDone()) {
                    endGame(true);
                }
            }
        });
    }
}
