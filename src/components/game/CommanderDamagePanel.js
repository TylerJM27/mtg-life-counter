import React from "react";
import { useGame } from "../../context/GameContext";
import CounterControls from "../common/CounterControls";

const CommanderDamagePanel = ({ player, index, fromPlayer }) => {
    const { updateCommanderDamage } = useGame();

    return (
        <div className="damage-text flex flex-col items-center gap-1 text-center animate-slide-in bg-black bg-opacity-60 p-2 rounded-xl">
            <span className="font-mtg">
                Damage to Player {index + 1}
            </span>
            <CounterControls
                label="commander damage"
                value={player.commanderDamage[fromPlayer] || 0}
                onChange={(damage) =>
                    updateCommanderDamage(index, fromPlayer, damage)
                }
                className="flex items-center gap-3"
                buttonClassName="damage-button text-white"
                valueClassName="damage-value font-bold font-mtg"
            />
            <span className="font-mtg text-red-400">
                Total Life: {player.life}
            </span>
        </div>
    );
};

export default CommanderDamagePanel;
