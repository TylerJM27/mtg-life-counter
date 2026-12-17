import React, { useState } from "react";
import { getWinner } from "../../utils/gameRules";
import { getBoxStyles, getGridStyles } from "../../utils/layout";
import ThemeToggle from "../common/ThemeToggle";
import CommanderSearchModal from "../modals/CommanderSearchModal";
import ResetConfirmModal from "../modals/ResetConfirmModal";
import WinnerModal from "../modals/WinnerModal";
import PlayerBox from "./PlayerBox";

const GameBoard = ({ players, darkMode, onToggleTheme, onNewGame }) => {
    // Both of these hold a player index, or null when closed
    const [showCommanderDamage, setShowCommanderDamage] = useState(null);
    const [showCommanderSearch, setShowCommanderSearch] = useState(null);
    const [showResetConfirm, setShowResetConfirm] = useState(false);
    const winner = getWinner(players);

    return (
        <div
            className={`full-viewport ${
                darkMode ? "bg-gray-900" : "bg-white"
            } game-screen flex flex-col items-center justify-center p-2 sm:p-4 font-mtg text-white`}
        >
            <ThemeToggle
                darkMode={darkMode}
                onToggle={onToggleTheme}
                className="hidden xl:block"
            />
            <h1
                className={`app-title hidden xl:block ${
                    darkMode ? "text-white" : "text-black"
                } text-4xl font-bold sm:text-6xl sm:mb-8 w-full text-center py-2 sm:py-4 animate-slide-down`}
            >
                Scry &amp; Survive
            </h1>
            <div className="game-board bg-gray-800 p-2 sm:p-4 rounded-2xl shadow-xl flex-1 min-h-0 my-2 sm:my-8 w-full max-w-7xl animate-fade-in overflow-hidden">
                <div
                    className={`grid ${getGridStyles(
                        players.length
                    )} gap-4 h-full`}
                >
                    {players.map((player, index) => (
                        <div
                            key={index}
                            role="group"
                            aria-label={`Player ${index + 1}`}
                            className={`player-slot animate-slide-in ${getBoxStyles(
                                players.length,
                                index
                            )}`}
                        >
                            <PlayerBox
                                player={player}
                                index={index}
                                showCommanderDamage={showCommanderDamage}
                                setShowCommanderDamage={setShowCommanderDamage}
                                openCommanderSearch={setShowCommanderSearch}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {winner && <WinnerModal winner={winner} onNewGame={onNewGame} />}

            {showCommanderSearch !== null && (
                <CommanderSearchModal
                    index={showCommanderSearch}
                    onClose={() => setShowCommanderSearch(null)}
                />
            )}

            {showResetConfirm && (
                <ResetConfirmModal
                    onConfirm={onNewGame}
                    onCancel={() => setShowResetConfirm(false)}
                />
            )}

            <button
                onClick={() => setShowResetConfirm(true)}
                className="reset-button bg-red-600 px-6 py-3 rounded-xl text-2xl animate-slide-up w-full max-w-7xl"
            >
                Reset Game
            </button>
        </div>
    );
};

export default GameBoard;
