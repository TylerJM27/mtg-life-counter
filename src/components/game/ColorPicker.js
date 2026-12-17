import React from "react";
import { PICKER_COLORS } from "../../constants";
import { useGame } from "../../context/GameContext";

const ColorPicker = ({ player, index, isOpen, setIsOpen }) => {
    const { updateColor } = useGame();

    return (
        <div className="flex items-center justify-center">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-12 h-12 rounded-full"
                style={{ backgroundColor: player.color.split("-")[1] }}
            >
                <div className="w-12 h-12 rounded-full border-2 border-white" />
            </button>
            {isOpen && (
                <div className="flex items-center justify-center top-20 left-1/2 -translate-x-1/2 gap-2 bg-gray-800 p-2 rounded-xl animate-slide-in">
                    {PICKER_COLORS.map((color) => (
                        <button
                            key={color}
                            onClick={() => {
                                updateColor(index, color);
                                setIsOpen(false);
                            }}
                            className={`w-6 h-6 rounded-full ${color} ${
                                player.color === color ? "ring-2 ring-white" : ""
                            }`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ColorPicker;
