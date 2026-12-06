let canvas;
let world;
let keyboard = new Keyboard();
let intervalIds = [];
let gameImages = [];
let isLoading = false;


/**
 * Builds the level, resets the keys and builds the world, waits until all images are ready, then starts the music and shows the touch controls.
 *
 * @returns {Promise<void>} Resolves when the game is ready.
 */
async function init() {
    isLoading = true;
    gameImages = [];
    canvas = document.getElementById('canvas');
    initLevel();
    keyboard = new Keyboard();
    world = new World(canvas, keyboard);
    await waitForImages();
    playSound(SOUNDS.background);
    document.getElementById('touchControls').classList.remove('d-none');
    isLoading = false;
}


/**
 * Waits until every image of the game is decoded or has failed, so a broken image cannot stop the start.
 *
 * @returns {Promise<PromiseSettledResult[]>} Resolves when all images are settled.
 */
function waitForImages() {
    let loading = gameImages.map((img) => img.decode());
    return Promise.allSettled(loading);
}


/**
 * Updates the keyboard state for a pressed or released key.
 *
 * @param {KeyboardEvent} event - The keydown or keyup event.
 * @param {boolean} isPressed - Whether the key is pressed.
 */
function setKey(event, isPressed) {
    switch (event.code) {
        case 'ArrowRight': keyboard.RIGHT = isPressed; break;
        case 'ArrowLeft': keyboard.LEFT = isPressed; break;
        case 'ArrowUp': keyboard.UP = isPressed; break;
        case 'ArrowDown': keyboard.DOWN = isPressed; break;
        case 'Space': keyboard.SPACE = isPressed; break;
        case 'KeyD': keyboard.D = isPressed; break;
        case 'KeyF': keyboard.F = isPressed; break;
    }
}


/**
 * Updates the keyboard state for a touch button.
 *
 * @param {string} key - Keyboard property to set, e.g. 'LEFT'.
 * @param {boolean} isPressed - Whether the button is pressed.
 */
function setTouchKey(key, isPressed) {
    keyboard[key] = isPressed;
}


/**
 * Starts an interval and remembers its id, so stopGame() can clear it.
 *
 * @param {Function} fn - Function to run.
 * @param {number} time - Delay between the runs in milliseconds.
 */
function setStoppableInterval(fn, time) {
    let id = setInterval(fn, time);
    intervalIds.push(id);
}


/**
 * Stops all intervals, the draw loop and all sounds.
 */
function stopGame() {
    intervalIds.forEach(clearInterval);
    intervalIds = [];
    cancelAnimationFrame(world.animationFrameId);
    stopAllSounds();
}


/**
 * Starts a new game from the start screen. The start screen stays visible until the game is ready.
 *
 * @returns {Promise<void>} Resolves when the game has started.
 */
async function startGame() {
    if (isLoading) {
        return;
    }
    await init();
    document.getElementById('startScreen').classList.add('d-none');
    document.activeElement.blur();
}


/**
 * Stops the game and shows the win or the game over screen.
 *
 * @param {boolean} hasWon - Whether the player defeated the Orca.
 */
function endGame(hasWon) {
    stopGame();
    if (hasWon) {
        showScore();
        document.getElementById('winScreen').classList.remove('d-none');
        playSound(SOUNDS.victory);
    } else {
        document.getElementById('gameOverScreen').classList.remove('d-none');
        playSound(SOUNDS.gameOver);
    }
    document.getElementById('touchControls').classList.add('d-none');
}


/**
 * Shows the collected coins and the poison bottles left on the win screen.
 */
function showScore() {
    let coins = world.character.coins;
    let totalCoins = coins + world.level.coins.length;
    let poisons = world.character.poisons;
    let bottles = poisons == 1 ? 'bottle' : 'bottles';
    document.getElementById('coinScore').textContent = `${coins} / ${totalCoins} coins`;
    document.getElementById('poisonScore').textContent = `${poisons} ${bottles} left`;
}


/**
 * Starts a new game from an end screen. The end screen stays visible until the game is ready.
 *
 * @returns {Promise<void>} Resolves when the game has started.
 */
async function restartGame() {
    if (isLoading) {
        return;
    }
    await init();
    hideEndScreens();
    document.activeElement.blur();
}


/**
 * Hides the end screens and shows the start screen.
 */
function goHome() {
    hideEndScreens();
    document.getElementById('startScreen').classList.remove('d-none');
    document.activeElement.blur();
}


/**
 * Hides the win and the game over screen.
 */
function hideEndScreens() {
    document.getElementById('winScreen').classList.add('d-none');
    document.getElementById('gameOverScreen').classList.add('d-none');
}


/**
 * Switches the fullscreen mode on or off and removes the focus from the button.
 */
function toggleFullscreen() {
    if (document.fullscreenElement) {
        document.exitFullscreen();
    } else {
        document.documentElement.requestFullscreen();
    }
    document.activeElement.blur();
}


/**
 * Hides the fullscreen button on devices without fullscreen support, e.g. iPhone.
 */
function hideUnsupportedFullscreen() {
    if (!document.fullscreenEnabled) {
        document.getElementById('fullscreenButton').classList.add('d-none');
    }
}


/**
 * Opens the how to play dialog.
 */
function openHowTo() {
    const dialog = document.getElementById('howToDialog');
    dialog.showModal();
}


/**
 * Closes the how to play dialog.
 */
function closeHowTo() {
    const dialog = document.getElementById('howToDialog');
    dialog.close();
}


/**
 * Closes the how to play dialog when the backdrop outside the box is clicked.
 *
 * @param {MouseEvent} event - The click event on the dialog.
 */
function closeOnBackdrop(event) {
    if (event.target === event.currentTarget) {
        closeHowTo();
    }
}


/**
 * Shows the legal notice over the start screen.
 */
function openLegal() {
    document.getElementById('legalScreen').classList.remove('d-none');
}


/**
 * Hides the legal notice and removes the focus from the button.
 */
function closeLegal() {
    document.getElementById('legalScreen').classList.add('d-none');
    document.activeElement.blur();
}


window.addEventListener('keydown', (event) => setKey(event, true));
window.addEventListener('keyup', (event) => setKey(event, false));
