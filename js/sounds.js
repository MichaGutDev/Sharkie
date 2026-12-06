const SOUNDS = {
    background: new Audio('./audio/background.mp3'),
    bubble: new Audio('./audio/bubble-pop.mp3'),
    poisonBubble: new Audio('./audio/bubble-poison.mp3'),
    slap: new Audio('./audio/slap.mp3'),
    coin: new Audio('./audio/coin.mp3'),
    bottle: new Audio('./audio/bottle-collect.mp3'),
    sharkieHurt: new Audio('./audio/sharkie-hurt.mp3'),
    snore: new Audio('./audio/snore.mp3'),
    orcaHurt: new Audio('./audio/orca-hurt.mp3'),
    orcaBite: new Audio('./audio/orca-bite.mp3'),
    enemyDie: new Audio('./audio/enemy-die.mp3'),
    victory: new Audio('./audio/victory.mp3'),
    gameOver: new Audio('./audio/game-over.mp3')
};

SOUNDS.background.loop = true;
SOUNDS.snore.loop = true;
SOUNDS.background.volume = 0.3;
let isMuted = false;


/**
 * Plays a sound from the beginning. Ignores the error when the sound is stopped before it starts.
 *
 * @param {HTMLAudioElement} sound - The sound to play.
 */
function playSound(sound) {
    sound.currentTime = 0;
    sound.play().catch(() => {});
}


/**
 * Stops all sounds and rewinds them.
 */
function stopAllSounds() {
    Object.values(SOUNDS).forEach(sound => {
        sound.pause();
        sound.currentTime = 0;
    });
}


/**
 * Mutes or unmutes all sounds according to isMuted.
 */
function applyMute() {
    Object.values(SOUNDS).forEach(sound => {
        sound.muted = isMuted;
    });
}


/**
 * Shows the matching sound icon and updates the button label for screen readers.
 */
function updateMuteButton() {
    document.getElementById('soundOnIcon').classList.toggle('d-none', isMuted);
    document.getElementById('soundOffIcon').classList.toggle('d-none', !isMuted);
    if (isMuted) {
        document.getElementById('muteButton').setAttribute('aria-label', 'Unmute sound');
    } else {
        document.getElementById('muteButton').setAttribute('aria-label', 'Mute sound');
    }
}


/**
 * Switches the sound on or off, saves the setting in the local storage and removes the focus from the button.
 */
function toggleMute() {
    isMuted = !isMuted;
    localStorage.setItem('isMuted', isMuted);
    applyMute();
    updateMuteButton();
    document.activeElement.blur();
}


/**
 * Loads the saved sound setting from the local storage.
 */
function loadMuteState() {
    isMuted = localStorage.getItem('isMuted') === 'true';
    applyMute();
    updateMuteButton();
}

