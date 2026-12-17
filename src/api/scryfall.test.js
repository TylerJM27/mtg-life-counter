import { getArtist, getCardImage, searchCommanders } from "./scryfall";

const mockResponse = (status, body = {}) =>
    global.fetch.mockResolvedValue({
        status,
        ok: status === 200,
        json: () => Promise.resolve(body),
    });

beforeEach(() => {
    global.fetch = jest.fn();
});

afterEach(() => {
    delete global.fetch;
});

describe("searchCommanders", () => {
    test("only searches commanders, even if the search contains 'or'", async () => {
        mockResponse(200, { data: [] });
        await searchCommanders("jeska or atraxa");

        const url = new URL(global.fetch.mock.calls[0][0]);
        expect(url.searchParams.get("q")).toBe(
            "(jeska or atraxa) is:commander"
        );
    });

    test("passes the abort signal to fetch", async () => {
        mockResponse(200, { data: [] });
        const { signal } = new AbortController();
        await searchCommanders("atraxa", signal);

        expect(global.fetch).toHaveBeenCalledWith(expect.any(String), {
            signal,
        });
    });

    test("returns the first 10 cards", async () => {
        const data = Array.from({ length: 12 }, (_, id) => ({ id }));
        mockResponse(200, { data });

        expect(await searchCommanders("a")).toEqual(data.slice(0, 10));
    });

    test.each([400, 404])("treats a %d as no results", async (status) => {
        mockResponse(status);
        expect(await searchCommanders("zzz")).toEqual([]);
    });

    test.each([429, 500])("throws on a %d", async (status) => {
        mockResponse(status);
        await expect(searchCommanders("atraxa")).rejects.toThrow();
    });
});

describe("getCardImage", () => {
    test("uses the card's own image", () => {
        const card = { image_uris: { small: "card.jpg" } };
        expect(getCardImage(card, "small")).toBe("card.jpg");
    });

    test("uses the front of a double-faced card", () => {
        const card = {
            card_faces: [
                { image_uris: { small: "front.jpg" } },
                { image_uris: { small: "back.jpg" } },
            ],
        };
        expect(getCardImage(card, "small")).toBe("front.jpg");
    });

    test("handles a player without a commander", () => {
        expect(getCardImage(null, "small")).toBeUndefined();
    });
});

describe("getArtist", () => {
    it("reads the artist from a normal card", () => {
        expect(getArtist({ artist: "Kieran Yanner" })).toBe("Kieran Yanner");
    });

    it("credits the front face, since that's the art we show", () => {
        const card = {
            artist: "Front Artist & Back Artist",
            card_faces: [{ artist: "Front Artist" }, { artist: "Back Artist" }],
        };
        expect(getArtist(card)).toBe("Front Artist");
    });
});
