# Hold the Line

An auto-battler built with React 19 and Vite. Pick your factions, buy and place units in the shop, and survive 20 waves of enemy armies in turn-based battles that play out automatically.

The project was built as a portfolio project to practise React state management, routing, game logic separated from the UI, and animation in the browser.

**Play it on itch.io:** https://rugbyman91.itch.io/hold-the-line

## Screenshots

### Faction Selection

Choose the factions you want to recruit units from. The enemy is always a faction you did not choose.

![Faction selection](Screenshots/faction-selection.png)

### Shop

Buy units, place them in formation and keep spare units on the bench. Three of the same unit evolve into a stronger golden unit.

![Shop](Screenshots/shop.png)

### Battle

Your army (bottom) against the enemy wave (top). The battle resolves automatically at 1x, 2x or 3x speed.

![Battle](Screenshots/battle.png)

## Features

- **Faction selection:** Play with 1 to 5 of the 7 factions (human, elf, dwarf, orc, beast, undead, dragon).
- **Shop:** 3 random units from your factions, with a free first reroll every round.
- **Drag and drop:** Buy, move, swap and sell units between the shop, your army (8 spots) and your bench (5 spots).
- **Evolution:** Three of the same unit combine into one evolved unit with higher stats.
- **Formation:** A frontline and a backline. The backline can only be attacked once the frontline has fallen.
- **Automatic battles:** Turn-based combat with attack and hit animations and adjustable speed.
- **20 waves:** Enemy armies grow stronger every wave, with evolved enemies in the later waves.
- **How to play:** An in-game guide with annotated screenshots.

## Game Rules

All game rules live in plain JavaScript in `src/game` and `src/Data`, separate from the React components.

- **Economy:** A run starts with 4 gold. A unit costs 2 to 5 gold depending on its tier, plus a surcharge for some factions. Selling returns 1 gold, or 3 for an evolved unit. A reroll costs 1 gold after the free one. Unspent gold carries over to the next round.
- **Tiers:** Stronger unit classes unlock as you progress: tier 2 from wave 3, tier 3 from wave 6 and tier 4 from wave 9. In tier 1 the shop always contains at least one knight.
- **Evolution:** As soon as you own 3 copies of the same base unit (army and bench combined), they merge into one evolved unit. It is placed in the army if one of the copies was there. Evolved units do not evolve again.
- **Combat:** The player always attacks first. Units take turns one at a time: frontline from left to right, then the backline. Every attack targets a random enemy in the frontline; only when the whole frontline is defeated can the backline be targeted. Only the defender loses health, and all your units are back at full health after a battle.
- **Waves:** Each won battle pays out 4 to 14 gold depending on the wave. Defeating wave 20 wins the game; losing a battle ends the run, after which you can restart with the same factions or start over.

## Tech Stack

| Frontend | Tooling |
| --- | --- |
| React 19 | Vite 8 |
| JavaScript (ES modules) | Vitest |
| React Router (hash router) | ESLint |
| CSS (custom properties, animations) | itch.io (HTML5 hosting) |

## Project Structure

```
Portfolio/
├── public/
│   ├── cardimages/         # Unit artwork
│   ├── HowToPlay/          # Screenshots used in the in-game guide
│   └── images/             # Icons (gold, heart, shield, reroll)
├── Screenshots/            # Screenshots for this README
└── src/
    ├── components/         # Layout, header, unit slots, overlays, result screens
    ├── context/            # GameContext and the useGame() hook
    ├── Data/               # Unit stats, factions, wave blueprints, constants
    ├── game/               # Pure game logic (shop, battle, animations) + tests
    ├── hooks/              # useGameState, useRunNavigation
    ├── pages/              # Home, Organiser (shop), Battle
    ├── styles/             # CSS per part of the game
    └── main.jsx            # Router setup (routes wrapped in route guards)
```

## Technical Choices

- **Game state in one hook:** `useGameState` holds the state of a run (army, bench, wallet, wave, factions). The layout shares it through a React context, so every page reads it with `useGame()`.
- **Pure game logic:** The shop roll, evolution check, target selection and battle loop are plain functions that do not depend on React. That keeps the components small and makes the rules testable.
- **Cancellable battle loop:** The battle runs as an async loop with a cancel flag, so it stops cleanly when you leave the page mid-fight. Animations and timing are passed in, which lets the tests run a full battle instantly.
- **Route guards:** The shop and battle pages can only be opened with a valid run. The result screens navigate first and reset the run afterwards, so a guard never sees a half-reset state.
- **Built for itch.io:** The game runs in an iframe in a subfolder, so it uses a hash router and relative asset paths (`base: "./"` in Vite).

## Getting Started

### Prerequisites

- Node.js and npm

### 1. Clone the repository

```
git clone https://github.com/Rugbyman91/Hold_the_line-React_Portfolio-Original.git
cd Hold_the_line-React_Portfolio-Original
```

### 2. Install the dependencies

```
npm install
```

### 3. Start the development server

```
npm run dev
```

Open your browser at the address Vite shows (by default http://localhost:5173).

### Build for production

```
npm run build
```

The `dist` folder can be zipped and uploaded to itch.io as an HTML5 game.

## Running the Tests

```
npm test
```

The Vitest tests cover the shop roll, tiers, evolution, target selection, enemy faction choice, all 20 waves for every faction and the outcome of a battle.

```
npm run lint
```

## Known Limitations

- **Desktop only:** Units are moved with HTML5 drag and drop, which does not work on touch screens.
- **No save:** A run lives in memory only. Refreshing the page or clicking the title starts over.
- **No unit abilities:** Units differ only in health and strength; every class fights the same way.
- **Balance:** Prices, stats and waves were tuned by playtesting, not with simulations. Results depend heavily on the random shop and targeting.
- **Animations via the DOM:** Attack and hit animations add and remove CSS classes on DOM elements directly instead of going through React state.

## Development

This project is a learning and portfolio project. An expanded version with unit skills, a reworked visual style, touch controls and balance simulations is developed in a separate repository: [Hold_the_line-React_Portfolio](https://github.com/Rugbyman91/Hold_the_line-React_Portfolio).
