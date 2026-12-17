import {
    LETHAL_COMMANDER_DAMAGE,
    LETHAL_POISON,
    PLAYER_COLORS,
} from "../constants";

export const createPlayers = (life, count) =>
    Array(count)
        .fill()
        .map((_, i) => ({
            life,
            color: PLAYER_COLORS[i],
            status: { monarch: false, initiative: false, city: false },
            poison: 0,
            commander: null,
            // Keyed by the player dealing the damage
            commanderDamage: Array(count)
                .fill(0)
                .reduce(
                    (acc, _, idx) => ({
                        ...acc,
                        [idx]: idx === i ? null : 0,
                    }),
                    {}
                ),
        }));

export const isPlayerDead = (player) => {
    // 21 has to come from a single commander, so don't add them together
    const hasLethalCommanderDamage = Object.values(player.commanderDamage).some(
        (damage) => damage >= LETHAL_COMMANDER_DAMAGE
    );

    return (
        player.life <= 0 ||
        player.poison >= LETHAL_POISON ||
        hasLethalCommanderDamage
    );
};

export const getWinner = (players) => {
    // Solo games are just life tracking, there's nobody to win against
    if (players.length === 1) return null;

    const alivePlayers = players.filter((player) => !isPlayerDead(player));

    if (alivePlayers.length === 0) return { draw: true };
    if (alivePlayers.length > 1) return null;

    const [player] = alivePlayers;
    return { player, index: players.indexOf(player) };
};

// Commander damage is also life loss, so lowering it gives the life back
export const applyCommanderDamage = (player, fromPlayer, damage) => {
    const current = player.commanderDamage[fromPlayer] || 0;
    if (current === 0 && damage < 0) return player;

    const clamped = Math.max(0, damage);

    return {
        ...player,
        commanderDamage: { ...player.commanderDamage, [fromPlayer]: clamped },
        life: player.life - (clamped - current),
    };
};

export const parseStartingLife = (value) => {
    // Number() instead of parseInt, which reads "1e3" as 1
    const life = Number(value);
    return Number.isInteger(life) && life >= 1 ? life : null;
};
