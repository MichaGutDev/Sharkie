let canvas;
let world;
let keyboard = new Keyboard();
let intervalIds = [];
let gameImages = [];
let isLoading = false;


async function init() {
    isLoading = true;
    gameImages = [];
    canvas = document.getElementById('canvas');
    initLevel();
    world = new World(canvas, keyboard);
    await waitForImages();
    playSound(SOUNDS.background);
    document.getElementById('touchControls').classList.remove('d-none');
    isLoading = false;
}


function waitForImages() {
    let loading = gameImages.map((img) => img.decode().catch(() => {}));
    return Promise.all(loading);
}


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

function setTouchKey(key, isPressed) {
    keyboard[key] = isPressed;
}


function setStoppableInterval(fn, time) {
    let id = setInterval(fn, time);
    intervalIds.push(id);
}


function stopGame() {
    intervalIds.forEach(clearInterval);
    intervalIds = [];
    cancelAnimationFrame(world.animationFrameId);
    stopAllSounds();
}


async function startGame() {
    if (isLoading) {
        return;
    }
    await init();
    document.getElementById('startScreen').classList.add('d-none');
}


function endGame(hasWon) {
    stopGame();
    if (hasWon) {
        document.getElementById('winScreen').classList.remove('d-none');
        playSound(SOUNDS.victory);
    } else {
        document.getElementById('gameOverScreen').classList.remove('d-none');
        playSound(SOUNDS.gameOver);
    }
    document.getElementById('touchControls').classList.add('d-none');
}


async function restartGame() {
    if (isLoading) {
        return;
    }
    await init();
    hideEndScreens();
}


function goHome() {
    hideEndScreens();
    document.getElementById('startScreen').classList.remove('d-none');
}


function hideEndScreens() {
    document.getElementById('winScreen').classList.add('d-none');
    document.getElementById('gameOverScreen').classList.add('d-none');
}


function toggleFullscreen() {
    if (document.fullscreenElement) {
        document.exitFullscreen();
    } else {
        document.documentElement.requestFullscreen();
    }
    document.activeElement.blur();
}


function hideUnsupportedFullscreen() {
    if (!document.fullscreenEnabled) {
        document.getElementById('fullscreenButton').classList.add('d-none');
    }
}


function openHowTo() {
    const dialog = document.getElementById('howToDialog');
    dialog.showModal();
}


function closeHowTo() {
    const dialog = document.getElementById('howToDialog');
    dialog.close();
}


function closeOnBackdrop(event) {
    if (event.target === event.currentTarget) {
        closeHowTo();
    }
}


window.addEventListener('keydown', (event) => setKey(event, true));
window.addEventListener('keyup', (event) => setKey(event, false));
