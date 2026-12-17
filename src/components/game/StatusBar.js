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
            pressed: player.status.monarch,
            onClick: () => toggleStatus(index, "monarch"),
        },
        {
            key: "initiative",
            icon: "flag",
            title: "Initiative",
            color: player.status.initiative ? "text-white" : "text-gray-400",
            pressed: player.status.initiative,
            onClick: () => toggleStatus(index, "initiative"),
        },
        {
            key: "city",
            icon: "city",
            title: "City's Blessing",
            color: player.status.city ? "text-white" : "text-gray-400",
            pressed: player.status.city,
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
        <div className="status-bar">
            {statusIcons.map(
                ({ key, icon, title, color, pressed, onClick, testId }) => (
                    <button
                        key={key}
                        onClick={onClick}
                        className="status-button relative"
                        title={title}
                        aria-label={
                            key === "poison"
                                ? `${title}: ${player.poison}`
                                : title
                        }
                        aria-pressed={pressed}
                        data-testid={testId}
                    >
                        <i
                            aria-hidden="true"
                            className={`fas fa-${icon} ${color} drop-shadow-lg`}
                        />
                        {key === "poison" && player.poison > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-600 rounded-full w-4 h-4 text-xs flex items-center justify-center font-mtg">
                                {player.poison}
                            </span>
                        )}
                    </button>
                )
            )}
        </div>
    );
};

export default StatusBar;
