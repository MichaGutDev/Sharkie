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


    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext('2d');
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.setWorld();
        this.draw();
        this.run();
    }


    setWorld() {
        this.character.world = this;
    }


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


    checkFights() {
        this.checkFinSlapHits();
        this.checkCollisions();
        this.checkBubble();
        this.checkPoisonBubble();
        this.checkBubbleHits();
        this.checkFinSlap();
        this.checkInflate();
    }


    checkLevelEvents() {
        this.checkCoinCollection();
        this.checkPoisonCollection();
        this.checkEndbossIntro();
        this.checkEndbossAttack();
    }


    checkBubble() {
        if (this.keyboard.D && !this.character.isShootingBubble && Date.now() - this.lastBubble > 600) {
            this.character.isShootingBubble = true;
            this.lastBubble = Date.now();
        }
    }


    checkPoisonBubble() {
        if (this.keyboard.F && !this.character.isShootingBubble && Date.now() - this.lastBubble > 600 && this.character.poisons > 0) {
            this.character.isShootingBubble = true;
            this.character.isShootingPoison = true;
            this.lastBubble = Date.now();
            this.character.poisons -= 1;
            this.poisonBar.setPercentage(this.character.poisons * 10);
        }
    }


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


    checkFinSlap() {
        if (this.keyboard.SPACE && !this.character.isFinSlapping) {
            this.character.isFinSlapping = true;
            playSound(SOUNDS.slap);
        }
    }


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


    checkEndbossIntro() {
        this.level.enemies.forEach((enemy) => {
            if (enemy instanceof Endboss && enemy.x - this.character.x < 300) {
                enemy.hasAppeared = true;
                this.isBossFight = true;
            }
        });
    }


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


    draw(time) {
        this.character.moveCharacter(this.getFactor(time));
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.drawObjects();

        this.drawStatusBars();

        this.animationFrameId = requestAnimationFrame((time) => this.draw(time));
    }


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


    getFactor(time) {
        if (!this.lastTime || !time) {
            this.lastTime = time;
            return 1;
        }
        let factor = (time - this.lastTime) / (1000 / 60);
        this.lastTime = time;
        return Math.min(factor, 3);
    }


    addObjectsToMap(objects) {
        objects.forEach(o => {
            if (this.isVisible(o)) {
                this.addToMap(o);
            }
        });
    }


    isVisible(mo) {
        return mo.x + mo.width > -this.camera_x && mo.x < -this.camera_x + this.canvas.width;
    }


    addToMap(mo) {
        if (mo.otherDirection) {
            this.flipImage(mo);
        }
        mo.draw(this.ctx);
        if (mo.otherDirection) {
            this.flipImageBack(mo);
        }
    }


    flipImage(mo) {
        this.ctx.save();
        this.ctx.translate(mo.width, 0);
        this.ctx.scale(-1, 1);
        mo.x = mo.x * -1;
    }


    flipImageBack(mo) {
        mo.x = mo.x * -1;
        this.ctx.restore();
    }


    drawStatusBars() {
        this.addToMap(this.lifeBar);
        this.addToMap(this.coinBar);
        this.addToMap(this.poisonBar);
    }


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
