import React from "react";
import { useGame } from "../../context/GameContext";

const StatusBar = ({
    player,
    index,
    onOpenPoison,
    onTrackDamage,
    onSearchCommander,
}) => {
    const { toggleStatus } = useGame();

    const statusIcons = [
        {
            key: "monarch",
            icon: "crown",
            title: "Monarch",
            color: player.status.monarch ? "text-white" : "text-gray-400",
            onClick: () => toggleStatus(index, "monarch"),
        },
        {
            key: "initiative",
            icon: "flag",
            title: "Initiative",
            color: player.status.initiative ? "text-white" : "text-gray-400",
            onClick: () => toggleStatus(index, "initiative"),
        },
        {
            key: "city",
            icon: "city",
            title: "City's Blessing",
            color: player.status.city ? "text-white" : "text-gray-400",
            onClick: () => toggleStatus(index, "city"),
        },
        {
            key: "poison",
            icon: "biohazard",
            title: "Poison Counters",
            color: "text-green-400",
            onClick: onOpenPoison,
        },
        {
            key: "commander",
            icon: "dragon",
            title: "Commander Damage",
            color: "text-red-400",
            onClick: onTrackDamage,
        },
        {
            key: "search",
            icon: "search",
            title: "Search Commander",
            color: "text-blue-400",
            onClick: onSearchCommander,
            testId: `commander-search-${index}`,
        },
    ];

    return (
        <div className="flex gap-4 flex-wrap justify-center">
            {statusIcons.map(({ key, icon, title, color, onClick, testId }) => (
                <button
                    key={key}
                    onClick={onClick}
                    className="relative group"
                    title={title}
                    data-testid={testId}
                >
                    <i
                        className={`fas fa-${icon} ${color} text-2xl drop-shadow-lg`}
                    />
                    {key === "poison" && player.poison > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 rounded-full w-6 h-6 text-sm flex items-center justify-center font-mtg">
                            {player.poison}
                        </span>
                    )}
                </button>
            ))}
        </div>
    );
};

export default StatusBar;
