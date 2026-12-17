const SEARCH_URL = "https://api.scryfall.com/cards/search";
const MAX_RESULTS = 10;

export const searchCommanders = async (search, signal) => {
    // Without the parentheses, an "or" in the search skips the commander filter
    const params = new URLSearchParams({
        q: `(${search}) is:commander`,
        order: "name",
    });
    const res = await fetch(`${SEARCH_URL}?${params}`, { signal });

    // 404 means no matches, 400 is usually a half-typed search like "("
    if (res.status === 404 || res.status === 400) return [];
    if (!res.ok) throw new Error(`Scryfall search failed (${res.status})`);

    const { data } = await res.json();
    return data.slice(0, MAX_RESULTS);
};

// Double-faced cards keep their images on each face instead of on the card
export const getCardImage = (card, size) =>
    card?.image_uris?.[size] ?? card?.card_faces?.[0]?.image_uris?.[size];

// The card's own artist field lists both artists when the faces differ
export const getArtist = (card) => card?.card_faces?.[0]?.artist ?? card?.artist;
