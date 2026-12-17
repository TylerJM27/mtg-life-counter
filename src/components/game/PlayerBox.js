import React, { useState } from "react";
import { getCardImage } from "../../api/scryfall";
import { useGame } from "../../context/GameContext";
import { isPlayerDead } from "../../utils/gameRules";
import CounterControls from "../common/CounterControls";
import PoisonModal from "../modals/PoisonModal";
import ColorPicker from "./ColorPicker";
import CommanderDamagePanel from "./CommanderDamagePanel";
import StatusBar from "./StatusBar";

const getBackgroundStyle = (art) => ({
    backgroundImage: art ? `url(${art})` : "none",
    backgroundSize: "cover",
    backgroundPosition: "center",
});

const PlayerBox = ({
    player,
    index,
    showCommanderDamage,
    setShowCommanderDamage,
    openCommanderSearch,
}) => {
    const { updateLife } = useGame();
    const [showPoisonModal, setShowPoisonModal] = useState(false);
    const [showColorPicker, setShowColorPicker] = useState(false);

    const isDead = isPlayerDead(player);
    const isTracking = showCommanderDamage === index;
    const art = !isDead && getCardImage(player.commander, "art_crop");

    // While one player tracks commander damage, every other living player's
    // box turns into a counter for damage taken from that player
    if (showCommanderDamage !== null && !isTracking && !isDead) {
        return (
            <div
                className={`p-4 rounded-xl ${player.color} flex flex-col items-center justify-center h-full transition-all duration-500 transform hover:scale-105`}
                style={getBackgroundStyle(art)}
            >
                <CommanderDamagePanel
                    player={player}
                    index={index}
                    fromPlayer={showCommanderDamage}
                />
            </div>
        );
    }

    return (
        <div
            data-testid={`player-box-${index}`}
            className={`p-2 sm:p-4 rounded-xl ${
                isDead ? "bg-gray-700" : player.color
            } flex flex-col items-center justify-between h-full max-h-[90dvh] overflow-y-auto transition-all duration-500 transform hover:scale-105 relative`}
            style={getBackgroundStyle(art)}
        >
            {/* Overlay for better text readability */}
            {art && (
                <div className="absolute inset-0 bg-black bg-opacity-40 rounded-xl" />
            )}

            <div className="relative z-10 flex flex-col items-center justify-around h-full w-full">
                {isDead ? (
                    <div className="flex items-center justify-center">
                        <i className="relative fas fa-skull-crossbones text-9xl text-gray-400 animate-fade-in" />
                    </div>
                ) : isTracking ? (
                    <div className="flex flex-col items-center gap-4 animate-slide-in">
                        <button
                            onClick={() => setShowCommanderDamage(null)}
                            className="absolute top-2 right-2 text-2xl"
                        >
                            <i className="fas fa-times" />
                        </button>
                        <span className="font-mtg text-xl pt-5">
                            Tracking Commander Damage
                        </span>
                        <span className="font-mtg text-lg">
                            Adjust in other players' boxes
                        </span>
                    </div>
                ) : (
                    <>
                        {player.commander ? (
                            <div className="text-center bg-black bg-opacity-60 px-3 py-1 rounded-lg">
                                <span className="font-mtg text-sm text-white">
                                    {player.commander.name}
                                </span>
                            </div>
                        ) : (
                            <ColorPicker
                                player={player}
                                index={index}
                                isOpen={showColorPicker}
                                setIsOpen={setShowColorPicker}
                            />
                        )}

                        {/* Extra padding on the buttons makes them easier to tap */}
                        <CounterControls
                            value={player.life}
                            onChange={(life) => updateLife(index, life)}
                            className="flex items-center gap-6 my-4"
                            buttonClassName="text-4xl text-white drop-shadow-lg p-4 md:p-8"
                            valueClassName="text-5xl sm:text-7xl font-bold font-mtg text-white drop-shadow-lg"
                        />
                        <StatusBar
                            player={player}
                            index={index}
                            onOpenPoison={() => setShowPoisonModal(true)}
                            onTrackDamage={() => setShowCommanderDamage(index)}
                            onSearchCommander={() => openCommanderSearch(index)}
                        />
                    </>
                )}
            </div>

            {showPoisonModal && (
                <PoisonModal
                    player={player}
                    index={index}
                    onClose={() => setShowPoisonModal(false)}
                />
            )}
        </div>
    );
};

export default PlayerBox;
