import React, { useState } from "react";
import { STARTING_LIFE_OPTIONS } from "../../constants";
import Modal from "../common/Modal";
import ThemeToggle from "../common/ThemeToggle";

const StartingLifeScreen = ({
    darkMode,
    onToggleTheme,
    customLife,
    setCustomLife,
    onSelect,
}) => {
    const [error, setError] = useState(null);

    const validateCustomLife = (value) => {
        const num = parseFloat(value);
        if (isNaN(num) || !Number.isInteger(num) || num < 1) {
            setError(
                "Starting life must be a whole number greater than or equal to 1."
            );
            return false;
        }
        setError(null);
        return true;
    };

    const handleCustomLifeSubmit = () => {
        if (validateCustomLife(customLife)) {
            onSelect(Math.max(1, parseInt(customLife)));
        }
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
                    } text-6xl font-bold mb-8 w-full text-center py-4 animate-slide-down`}
                >
                    <i className="hidden fa-brands fa-wizards-of-the-coast text-8xl p-4 text-yellow-400" />
                    Magic The Gathering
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
                                className="bg-yellow-400 px-8 py-3 rounded-xl text-2xl"
                            >
                                {life}
                            </button>
                        ))}
                        <input
                            type="number"
                            value={customLife}
                            onChange={(e) => setCustomLife(e.target.value)}
                            placeholder="Custom Life"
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
                {error && (
                    <Modal className="bg-opacity-50 items-center">
                        <div className="flex flex-col bg-red-600 p-6 rounded-xl shadow-lg items-center">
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
