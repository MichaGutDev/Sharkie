# Sharkie – Underwater Adventure

A 2D underwater game in the browser: swim through the sea as Sharkie, defeat jellyfish and puffer fish, collect coins and poison bottles and beat the Orca at the end of the level. Built with plain HTML, CSS and vanilla JavaScript on an HTML5 canvas – no framework, no build tools.


## Live Demo

[![Play Sharkie](https://img.shields.io/badge/%E2%96%B6%20Play%20Sharkie-0a7bbd?style=for-the-badge)](https://michagutdev.github.io/Sharkie/)

Play directly in the browser, no installation needed. Works with the keyboard on desktop and with touch controls on phones and tablets in landscape mode.

[![Preview](img/preview.png)](https://michagutdev.github.io/Sharkie/)

## Features

- Side-scrolling level with a camera that follows Sharkie
- Three attacks: bubble (D) against jellyfish, fin slap (Space) against puffer fish, poison bubble (F) against the Orca
- Enemies with their own behaviour: they start swimming when Sharkie comes close, jellyfish float up and down, puffer fish inflate and attack faster
- Boss fight: the Orca appears at the end of the level, attacks Sharkie and has to be hit with bubbles to win, his energy is shown in his own status bar
- Coins and poison bottles to collect, shown in status bars and as a result on the win screen
- Sharkie falls asleep after a few seconds without input
- Background music and sound effects, mute setting saved in the local storage
- Start, win and game over screens, "How to play" dialog and legal notice
- Fullscreen mode and touch controls for phones and tablets, with a hint to rotate the device in portrait mode
- Smooth movement on 60 Hz and 120 Hz screens (delta time)

## Project Structure

```
sharkie/
├── index.html        # Game page: canvas, screens, legal notice, touch controls, how to play dialog
├── style.css         # Base styles and game wrapper
├── styles/           # CSS, one file per area (screens, dialog, mobile, ...)
├── js/               # Game start and end, controls, sounds
├── classes/          # One class per game object (Sharkie, enemies, Orca, world, ...)
├── levels/           # Level setup with enemies, coins and poison
├── audio/            # Music and sound effects
├── fonts/            # Local fonts with their licenses
└── img/              # Graphics, icons and favicon
```

## Tech Stack

- **HTML** – semantic markup and canvas
- **CSS** – custom styling without a framework, responsive 3:2 game wrapper with container query units
- **JavaScript** – classes, no framework, no external dependencies
- No build pipeline, no package manager required

## Quick Start

Clone the repository:

```bash
git clone https://github.com/MichaGutDev/Sharkie.git
cd Sharkie
```

Since this is a static website, a simple local web server is enough:

```bash
# e.g. with VS Code Live Server, or:
npx serve .
```

Then open `index.html` or the displayed URL in your browser.

### Controls

| Key | Action |
|---|---|
| Arrow keys | Swim |
| Space | Fin slap |
| D | Bubble |
| F | Poison bubble |

On touch devices, the controls appear as buttons on the screen.

## How It Works (Overview)

- `js/game.js` starts the game: `levels/level1.js` builds the level, then a new `World` is created. The start screen stays visible until all images are loaded.
- `World` checks the game rules 60 times per second: attacks, collisions, collecting and the boss fight.
- `WorldRenderer` draws one frame per screen refresh with `requestAnimationFrame` and moves Sharkie, scaled by the frame time.
- All game objects inherit from `DrawableObject` and `MovableObject`, which handle images, animations, hitboxes and energy.
- Every interval is started with `setStoppableInterval()`, so the game can be stopped and restarted cleanly.

## License

> [!NOTE]
> This project is a practice project created for learning purposes at the Developer Akademie. The graphics are provided by the Developer Akademie, the sounds come from Pixabay and the fonts Luckiest Guy and Nunito are licensed under the SIL Open Font License. These assets are not covered by the MIT License of the code.

> [!IMPORTANT]
> See the [LICENSE](LICENSE) file for details.
