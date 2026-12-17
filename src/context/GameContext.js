import React, { createContext, useContext, useMemo } from "react";
import { applyCommanderDamage } from "../utils/gameRules";

const GameContext = createContext();

export const useGame = () => useContext(GameContext);

export const GameProvider = ({ setGameState, children }) => {
    const gameActions = useMemo(() => {
        const updatePlayer = (index, update) =>
            setGameState((prev) => ({
                ...prev,
                players: prev.players.map((p, i) =>
                    i === index ? update(p) : p
                ),
            }));

        return {
            updateLife: (index, life) =>
                updatePlayer(index, (p) => ({ ...p, life: Math.max(0, life) })),
            updateColor: (index, color) =>
                updatePlayer(index, (p) => ({ ...p, color })),
            toggleStatus: (index, key) =>
                updatePlayer(index, (p) => ({
                    ...p,
                    status: { ...p.status, [key]: !p.status[key] },
                })),
            updatePoison: (index, poison) =>
                updatePlayer(index, (p) => ({
                    ...p,
                    poison: Math.max(0, poison),
                })),
            updateCommanderDamage: (index, fromPlayer, damage) =>
                updatePlayer(index, (p) =>
                    applyCommanderDamage(p, fromPlayer, damage)
                ),
            updateCommander: (index, commander) =>
                updatePlayer(index, (p) => ({ ...p, commander })),
        };
    }, [setGameState]);

    return (
        <GameContext.Provider value={gameActions}>
            {children}
        </GameContext.Provider>
    );
};
