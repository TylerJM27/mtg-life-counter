# Scry & Survive

A life counter for Magic: The Gathering that keeps track of life, poison and commander damage for up to six players on one screen.

**[Try it live](https://mtg-life-counter-tawny.vercel.app)**

![Four player game in dark mode](docs/screenshots/game-board.png)

<img src="docs/screenshots/commander-damage.png" alt="Tracking commander damage on a phone" width="280" />

## Features

- 1-6 players, starting at 20, 30, 40 or a custom life total
- Commander damage from each opponent, which also adjusts the life total
- Poison counters, monarch, initiative and city's blessing
- Elimination at 0 life, 10 poison or 21 damage from a single commander, with a winner or draw screen
- Commander search through the Scryfall API, with the card art as the player's background
- Six player colors and a light or dark theme
- Layouts for phones, tablets and desktops
- Keyboard-friendly popups and labeled controls

## Built with

- React 19 and Create React App
- Tailwind CSS 2 and Font Awesome 6, both loaded from a CDN
- CSS container queries to size each player's box
- [Scryfall API](https://scryfall.com/docs/api)
- Jest
- Hosted on Vercel

## Getting started

You'll need [Node.js](https://nodejs.org/) (tested with v22) and npm. No API key is needed.

```bash
git clone https://github.com/TylerJM27/mtg-life-counter.git
cd mtg-life-counter
npm install
npm start
```

The app runs at [localhost:3000](http://localhost:3000). It needs an internet connection for the styles, icons and card search.

To run the tests once:

```bash
npm test -- --watchAll=false
```

To create a production build in `build/`:

```bash
npm run build
```

## Project structure

```text
src/
  App.js          Switches between the setup screens and the game
  constants.js    Colors, life presets and rule limits
  api/            Scryfall requests
  components/
    common/       Modal, counter and theme toggle
    setup/        Starting life and player count screens
    game/         Game board and player boxes
    modals/       Poison, search, reset and winner popups
  context/        Game actions shared through React Context
  hooks/          Debounced commander search
  utils/          Game rules and board layouts
```

The game rules in `src/utils/gameRules.js` are plain functions, so they can be tested without rendering anything. The tests cover those rules and the Scryfall requests.

## Known limitations

- Games aren't saved, so refreshing the page starts over
- There's no undo, so an eliminated player can't be brought back
- Each player has one commander, so damage from partner commanders can't be tracked separately
- Monarch and initiative aren't exclusive and have to be turned off by hand
- A commander can be changed but not removed
- On smaller screens, the theme can only be changed before the game starts
- Needs Chrome 108, Safari 16, Firefox 110 or newer

## Credits

Scry & Survive is unofficial Fan Content permitted under the [Fan Content Policy](https://company.wizards.com/en/legal/fancontentpolicy). Not approved/endorsed by Wizards. Portions of the materials used are property of Wizards of the Coast. ©Wizards of the Coast LLC.

Card data and images come from [Scryfall](https://scryfall.com), which is not affiliated with this project. Card art belongs to Wizards of the Coast and the artists who created it.
