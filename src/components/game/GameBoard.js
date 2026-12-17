import React, { useEffect, useState } from "react";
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
    const [winner, setWinner] = useState(null);

    useEffect(() => {
        const result = getWinner(players);
        if (result) setWinner(result);
    }, [players]);

    return (
        <div
            className={`full-viewport ${
                darkMode ? "bg-gray-900" : "bg-white"
            } flex flex-col items-center justify-center p-2 sm:p-4 font-mtg text-white`}
        >
            <ThemeToggle
                darkMode={darkMode}
                onToggle={onToggleTheme}
                className="hidden xl:block"
            />
            <h1
                className={`hidden xl:block ${
                    darkMode ? "text-white" : "text-black"
                } text-4xl font-bold sm:text-6xl sm:mb-8 w-full text-center py-2 sm:py-4 animate-slide-down`}
            >
                <i className="fa-brands fa-wizards-of-the-coast text-8xl p-4 text-yellow-300" />
                Magic The Gathering Life Counter
            </h1>
            <div className="bg-gray-800 p-2 sm:p-4 rounded-2xl shadow-xl h-full my-2 sm:my-8 w-full max-w-7xl animate-fade-in overflow-y-auto">
                <div
                    className={`grid ${getGridStyles(
                        players.length
                    )} gap-4 h-full`}
                >
                    {players.map((player, index) => (
                        <div
                            key={index}
                            className={`grid animate-slide-in ${getBoxStyles(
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
                className="bg-red-500 px-6 py-3 rounded-xl text-2xl animate-slide-up w-full max-w-7xl"
            >
                Reset Game
            </button>
        </div>
    );
};

export default GameBoard;
