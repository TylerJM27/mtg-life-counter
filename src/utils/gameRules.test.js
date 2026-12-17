import {
    applyCommanderDamage,
    createPlayers,
    getWinner,
    isPlayerDead,
    parseStartingLife,
} from "./gameRules";

describe("createPlayers", () => {
    test("gives every player the starting life and no counters", () => {
        createPlayers(30, 4).forEach((player) => {
            expect(player.life).toBe(30);
            expect(player.poison).toBe(0);
            expect(player.commander).toBeNull();
        });
    });

    test("gives six players six different colors", () => {
        const colors = createPlayers(40, 6).map((player) => player.color);
        expect(new Set(colors).size).toBe(6);
    });

    test("tracks damage from everyone except the player", () => {
        const players = createPlayers(40, 3);
        expect(players[1].commanderDamage).toEqual({ 0: 0, 1: null, 2: 0 });
    });
});

describe("parseStartingLife", () => {
    test.each([
        ["1", 1],
        ["25", 25],
        ["007", 7],
        ["1e3", 1000],
    ])("reads %j as %d", (value, expected) => {
        expect(parseStartingLife(value)).toBe(expected);
    });

    test.each(["", "0", "-5", "1.5", "abc", "12abc"])("rejects %j", (value) => {
        expect(parseStartingLife(value)).toBeNull();
    });
});

describe("isPlayerDead", () => {
    const [player] = createPlayers(40, 3);

    test.each([
        [1, false],
        [0, true],
        [-1, true],
    ])("at %d life: %s", (life, expected) => {
        expect(isPlayerDead({ ...player, life })).toBe(expected);
    });

    test.each([
        [9, false],
        [10, true],
    ])("with %d poison: %s", (poison, expected) => {
        expect(isPlayerDead({ ...player, poison })).toBe(expected);
    });

    test.each([
        [20, false],
        [21, true],
    ])("with %d damage from one commander: %s", (damage, expected) => {
        const commanderDamage = { ...player.commanderDamage, 1: damage };
        expect(isPlayerDead({ ...player, commanderDamage })).toBe(expected);
    });

    test("doesn't add damage from different commanders together", () => {
        const commanderDamage = { 0: null, 1: 15, 2: 15 };
        expect(isPlayerDead({ ...player, commanderDamage })).toBe(false);
    });
});

describe("applyCommanderDamage", () => {
    const [player] = createPlayers(40, 3);

    test("also takes the damage off the player's life", () => {
        const hit = applyCommanderDamage(player, 1, 5);
        expect(hit.commanderDamage[1]).toBe(5);
        expect(hit.life).toBe(35);
    });

    test("gives life back when damage is lowered", () => {
        const hit = applyCommanderDamage(player, 1, 5);
        expect(applyCommanderDamage(hit, 1, 2).life).toBe(38);
    });

    test("can't go below zero damage", () => {
        expect(applyCommanderDamage(player, 1, -1)).toEqual(player);
    });

    test("keeps each commander's damage separate", () => {
        const hit = applyCommanderDamage(player, 1, 5);
        const hitAgain = applyCommanderDamage(hit, 2, 3);
        expect(hitAgain.commanderDamage).toEqual({ 0: null, 1: 5, 2: 3 });
        expect(hitAgain.life).toBe(32);
    });

    test("doesn't change the original player", () => {
        applyCommanderDamage(player, 1, 5);
        expect(player.life).toBe(40);
        expect(player.commanderDamage[1]).toBe(0);
    });
});

describe("getWinner", () => {
    const eliminate = (player) => ({ ...player, life: 0 });

    test("has no winner while two or more players are alive", () => {
        const [first, second, third] = createPlayers(40, 3);
        expect(getWinner([eliminate(first), second, third])).toBeNull();
    });

    test("picks the last player standing", () => {
        const [first, second, third] = createPlayers(40, 3);
        const players = [eliminate(first), second, eliminate(third)];
        expect(getWinner(players)).toEqual({ player: second, index: 1 });
    });

    test("is a draw when nobody is left", () => {
        const players = createPlayers(40, 2).map(eliminate);
        expect(getWinner(players)).toEqual({ draw: true });
    });

    test("never ends a solo game", () => {
        const [player] = createPlayers(40, 1);
        expect(getWinner([player])).toBeNull();
        expect(getWinner([eliminate(player)])).toBeNull();
    });
});
