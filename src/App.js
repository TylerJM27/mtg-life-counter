import React, { useState } from "react";
import { GameProvider } from "./context/GameContext";
import GameBoard from "./components/game/GameBoard";
import PlayerCountScreen from "./components/setup/PlayerCountScreen";
import StartingLifeScreen from "./components/setup/StartingLifeScreen";
import { createPlayers } from "./utils/gameRules";

const App = () => {
    const [gameState, setGameState] = useState(null);
    const [startingLife, setStartingLife] = useState(null);
    // Lives here so the last custom value is still filled in for the next game
    const [customLife, setCustomLife] = useState("");
    const [darkMode, setDarkMode] = useState(false);

    const toggleTheme = () => setDarkMode(!darkMode);

    const startGame = (count) =>
        setGameState({ players: createPlayers(startingLife, count) });

    const newGame = () => {
        setGameState(null);
        setStartingLife(null);
    };

    if (startingLife === null) {
        return (
            <StartingLifeScreen
                darkMode={darkMode}
                onToggleTheme={toggleTheme}
                customLife={customLife}
                setCustomLife={setCustomLife}
                onSelect={setStartingLife}
            />
        );
    }

    if (!gameState) {
        return (
            <PlayerCountScreen
                darkMode={darkMode}
                onToggleTheme={toggleTheme}
                onSelect={startGame}
            />
        );
    }

    return (
        <GameProvider setGameState={setGameState}>
            <GameBoard
                players={gameState.players}
                darkMode={darkMode}
                onToggleTheme={toggleTheme}
                onNewGame={newGame}
            />
        </GameProvider>
    );
};

export default App;
