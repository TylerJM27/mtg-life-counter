import React from "react";
import { DICE_FACES } from "../../constants";
import ThemeToggle from "../common/ThemeToggle";

const PlayerCountScreen = ({ darkMode, onToggleTheme, onSelect }) => (
    <div
        className={`full-viewport ${
            darkMode ? "bg-gray-900" : "bg-white"
        } flex flex-col items-center justify-center p-4 font-mtg text-white`}
    >
        <ThemeToggle darkMode={darkMode} onToggle={onToggleTheme} />
        <h1
            className={` ${
                darkMode ? "text-white" : "text-black"
            } app-title text-5xl sm:text-6xl font-bold mb-8 w-full text-center py-4 animate-slide-down`}
        >
            Scry &amp; Survive
        </h1>
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg animate-fade-in">
            <h2 className="text-3xl mb-4 flex items-center justify-center">
                Select Number of Players
            </h2>
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
                {DICE_FACES.map((face, i) => (
                    <button
                        key={face}
                        onClick={() => onSelect(i + 1)}
                        aria-label={i === 0 ? "1 player" : `${i + 1} players`}
                        className="dice py-1 sm:px-2 rounded-xl text-yellow-400"
                    >
                        {face}
                    </button>
                ))}
            </div>
        </div>
    </div>
);

export default PlayerCountScreen;
