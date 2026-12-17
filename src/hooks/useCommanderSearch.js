import { useEffect, useState } from "react";
import { searchCommanders } from "../api/scryfall";

const DEBOUNCE_MS = 300;

const useCommanderSearch = (search) => {
    const [results, setResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);

    useEffect(() => {
        // Wait for a pause in typing so we don't call Scryfall on every key press
        const timer = setTimeout(() => {
            if (!search.trim()) {
                setResults([]);
                return;
            }

            setIsSearching(true);
            searchCommanders(search)
                .then(setResults)
                .catch(() => setResults([]))
                .finally(() => setIsSearching(false));
        }, DEBOUNCE_MS);

        return () => clearTimeout(timer);
    }, [search]);

    return { results, isSearching };
};

export default useCommanderSearch;
