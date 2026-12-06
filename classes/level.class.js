/**
 * Holds all objects of a level.
 */
class Level {
     enemies;
     lights;
     coins;
     poisons;
     backgroundObjects;
     level_end_x;

     /**
      * Creates a level.
      *
      * @param {Enemy[]} enemies - Enemies including the Orca.
      * @param {BackgroundObject[]} lights - Light rays.
      * @param {Coin[]} coins - Coins.
      * @param {Poison[]} poisons - Poison bottles.
      * @param {BackgroundObject[]} backgroundObjects - Background layers.
      * @param {number} levelEndX - How far Sharkie can swim.
      */
     constructor(enemies, lights, coins, poisons, backgroundObjects, levelEndX){
        this.enemies = enemies;
        this.lights = lights;
        this.coins = coins;
        this.poisons = poisons;
        this.backgroundObjects = backgroundObjects;
        this.level_end_x = levelEndX;
     }
}
