import React, { useState } from "react";
import { getCardImage } from "../../api/scryfall";
import { useGame } from "../../context/GameContext";
import { isPlayerDead } from "../../utils/gameRules";
import CounterControls from "../common/CounterControls";
import PoisonModal from "../modals/PoisonModal";
import ArtCredit from "./ArtCredit";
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
                className={`player-padding rounded-xl ${player.color} flex flex-col items-center justify-center h-full transition-all duration-500 transform hover:scale-105`}
                style={getBackgroundStyle(art)}
            >
                <CommanderDamagePanel
                    player={player}
                    index={index}
                    fromPlayer={showCommanderDamage}
                />
                {art && <ArtCredit card={player.commander} />}
            </div>
        );
    }

    return (
        <div
            data-testid={`player-box-${index}`}
            className={`player-padding rounded-xl ${
                isDead ? "bg-gray-700" : player.color
            } flex flex-col items-center justify-between h-full overflow-y-auto transition-all duration-500 transform hover:scale-105 relative`}
            style={getBackgroundStyle(art)}
        >
            {/* Overlay for better text readability */}
            {art && (
                <div className="absolute inset-0 bg-black bg-opacity-40 rounded-xl" />
            )}

            <div className="relative z-10 flex flex-col items-center justify-around flex-1 min-h-0 w-full">
                {isDead ? (
                    <div className="flex items-center justify-center">
                        <i
                            role="img"
                            aria-label="Eliminated"
                            className="player-skull relative fas fa-skull-crossbones text-gray-400 animate-fade-in"
                        />
                    </div>
                ) : isTracking ? (
                    <div className="damage-text flex flex-col items-center gap-1 text-center animate-slide-in bg-black bg-opacity-75 p-2 rounded-xl">
                        <button
                            onClick={() => setShowCommanderDamage(null)}
                            aria-label="Stop tracking commander damage"
                            className="absolute top-0 right-0 w-6 h-6"
                        >
                            <i aria-hidden="true" className="fas fa-times" />
                        </button>
                        <span className="font-mtg">
                            Tracking Commander Damage
                        </span>
                        <span className="font-mtg">
                            Adjust in other players' boxes
                        </span>
                    </div>
                ) : (
                    <>
                        {player.commander ? (
                            <span
                                title={player.commander.name}
                                className="player-name block max-w-full flex-shrink-0 truncate text-center bg-black bg-opacity-60 px-2 rounded-lg font-mtg text-white"
                            >
                                {player.commander.name}
                            </span>
                        ) : (
                            <ColorPicker
                                player={player}
                                index={index}
                                isOpen={showColorPicker}
                                setIsOpen={setShowColorPicker}
                            />
                        )}

                        <CounterControls
                            label="life"
                            value={player.life}
                            onChange={(life) => updateLife(index, life)}
                            className="flex items-center justify-center max-w-full"
                            buttonClassName="life-button text-white drop-shadow-lg"
                            valueClassName="life-total font-bold font-mtg text-white drop-shadow-lg"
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
            {art && <ArtCredit card={player.commander} />}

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
