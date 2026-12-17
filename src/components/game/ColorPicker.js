import React from "react";
import { PLAYER_COLORS } from "../../constants";
import { useGame } from "../../context/GameContext";

// "bg-red-500" -> "red"
const getColorName = (color) => color.split("-")[1];

const ColorPicker = ({ player, index, isOpen, setIsOpen }) => {
    const { updateColor } = useGame();

    return (
        <>
            {/* The plain CSS color is a different shade from the Tailwind one,
                so the swatch doesn't blend into the player's background */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Change color"
                aria-expanded={isOpen}
                className="player-swatch flex-shrink-0 rounded-full border-2 border-white"
                style={{ backgroundColor: getColorName(player.color) }}
            />
            {isOpen && (
                <div className="absolute inset-0 z-20 flex flex-wrap content-center items-center justify-center gap-2 bg-gray-800 rounded-xl animate-slide-in">
                    {PLAYER_COLORS.map((color) => (
                        <button
                            key={color}
                            onClick={() => {
                                updateColor(index, color);
                                setIsOpen(false);
                            }}
                            aria-label={getColorName(color)}
                            aria-pressed={player.color === color}
                            className={`w-6 h-6 rounded-full ${color} ${
                                player.color === color ? "ring-2 ring-white" : ""
                            }`}
                        />
                    ))}
                    <button
                        onClick={() => setIsOpen(false)}
                        aria-label="Close color picker"
                        className="w-6 h-6"
                    >
                        <i aria-hidden="true" className="fas fa-times" />
                    </button>
                </div>
            )}
        </>
    );
};

export default ColorPicker;
