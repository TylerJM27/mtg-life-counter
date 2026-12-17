import React from "react";
import { useGame } from "../../context/GameContext";
import CounterControls from "../common/CounterControls";

const CommanderDamagePanel = ({ player, index, fromPlayer }) => {
    const { updateCommanderDamage } = useGame();

    return (
        <div className="flex flex-col items-center gap-4 animate-slide-in bg-black bg-opacity-60 p-4 rounded-xl">
            <span className="font-mtg text-xl">
                Damage to Player {index + 1}
            </span>
            <CounterControls
                value={player.commanderDamage[fromPlayer] || 0}
                onChange={(damage) =>
                    updateCommanderDamage(index, fromPlayer, damage)
                }
                className="flex items-center gap-6"
                valueClassName="text-5xl font-bold font-mtg"
            >
                <span className="font-mtg text-lg text-red-400">
                    Total Life: {player.life}
                </span>
            </CounterControls>
        </div>
    );
};

export default CommanderDamagePanel;
