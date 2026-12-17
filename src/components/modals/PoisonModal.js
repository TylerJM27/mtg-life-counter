import React from "react";
import { useGame } from "../../context/GameContext";
import CounterControls from "../common/CounterControls";
import Modal from "../common/Modal";

const PoisonModal = ({ player, index, onClose }) => {
    const { updatePoison } = useGame();

    return (
        <Modal
            label="Poison counters"
            onClose={onClose}
            className="bg-opacity-50 items-center z-50"
        >
            <div className="my-auto bg-gray-800 p-8 rounded-xl flex flex-col gap-6 w-96 max-w-full">
                <div className="flex justify-center w-full gap-4 font-mtg text-2xl">
                    <span>Poison Counters</span>
                    <button onClick={onClose} aria-label="Close">
                        <i aria-hidden="true" className="fas fa-times text-2xl" />
                    </button>
                </div>
                <CounterControls
                    label="poison"
                    value={player.poison}
                    onChange={(poison) => updatePoison(index, poison)}
                    className="flex gap-6 items-center justify-center"
                    valueClassName="text-3xl font-mtg"
                />
            </div>
        </Modal>
    );
};

export default PoisonModal;
