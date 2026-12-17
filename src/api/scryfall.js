const SEARCH_URL = "https://api.scryfall.com/cards/search";
const MAX_RESULTS = 10;

export const searchCommanders = (search) =>
    fetch(
        `${SEARCH_URL}?q=${encodeURIComponent(
            search
        )}+type:legendary+type:creature&order=name`
    )
        .then((res) => res.json())
        .then((data) => (data.data ? data.data.slice(0, MAX_RESULTS) : []));
