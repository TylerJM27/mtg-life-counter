import React, { useState } from "react";
import { STARTING_LIFE_OPTIONS } from "../../constants";
import { parseStartingLife } from "../../utils/gameRules";
import Modal from "../common/Modal";
import ThemeToggle from "../common/ThemeToggle";
import FanContentNotice from "./FanContentNotice";

const StartingLifeScreen = ({
    darkMode,
    onToggleTheme,
    customLife,
    setCustomLife,
    onSelect,
}) => {
    const [error, setError] = useState(null);

    const handleCustomLifeSubmit = () => {
        const life = parseStartingLife(customLife);
        if (life === null) {
            setError(
                "Starting life must be a whole number greater than or equal to 1."
            );
            return;
        }
        onSelect(life);
    };

    return (
        <div className="relative">
            <ThemeToggle darkMode={darkMode} onToggle={onToggleTheme} />
            <div
                className={`full-viewport ${
                    darkMode ? "bg-gray-900" : "bg-white"
                } flex flex-col items-center justify-center p-4 font-mtg text-white`}
            >
                <h1
                    className={` ${
                        darkMode ? "text-white" : "text-black"
                    } app-title text-5xl sm:text-6xl font-bold mb-8 w-full text-center py-4 animate-slide-down`}
                >
                    Scry &amp; Survive
                </h1>

                <div className="bg-gray-800 p-6 rounded-xl shadow-lg animate-fade-in">
                    <h2 className="text-3xl mb-4 flex items-center justify-center">
                        Select Starting Life
                    </h2>
                    <div className="flex gap-4 flex-wrap justify-center">
                        {STARTING_LIFE_OPTIONS.map((life) => (
                            <button
                                key={life}
                                onClick={() => onSelect(life)}
                                className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-xl text-2xl"
                            >
                                {life}
                            </button>
                        ))}
                        <input
                            type="number"
                            value={customLife}
                            onChange={(e) => setCustomLife(e.target.value)}
                            placeholder="Custom Life"
                            aria-label="Custom starting life"
                            className="bg-gray-700 px-4 py-3 rounded-xl text-white w-40 text-xl text-center"
                            min="1"
                            step="1"
                        />
                        {customLife && (
                            <button
                                onClick={handleCustomLifeSubmit}
                                className="bg-blue-500 px-6 py-3 rounded-xl text-2xl"
                            >
                                Set
                            </button>
                        )}
                    </div>
                </div>
                <FanContentNotice darkMode={darkMode} />
                {error && (
                    <Modal
                        label="Invalid starting life"
                        onClose={() => setError(null)}
                        className="bg-opacity-50 items-center z-50"
                    >
                        <div className="my-auto flex flex-col bg-red-600 p-6 rounded-xl shadow-lg items-center">
                            <p className="text-xl mb-4">{error}</p>
                            <button
                                onClick={() => setError(null)}
                                className="bg-gray-700 px-6 py-2 rounded-xl"
                            >
                                Close
                            </button>
                        </div>
                    </Modal>
                )}
            </div>
        </div>
    );
};

export default StartingLifeScreen;
