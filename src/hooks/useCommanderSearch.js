import { useEffect, useState } from "react";
import { searchCommanders } from "../api/scryfall";

const DEBOUNCE_MS = 300;

const useCommanderSearch = (search) => {
    const [results, setResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [hasError, setHasError] = useState(false);
    const query = search.trim();

    useEffect(() => {
        setResults([]);
        setHasError(false);
        setIsSearching(query !== "");
        if (!query) return;

        const controller = new AbortController();

        // Wait for a pause in typing so we don't call Scryfall on every key press
        const timer = setTimeout(async () => {
            try {
                setResults(await searchCommanders(query, controller.signal));
            } catch {
                if (controller.signal.aborted) return;
                setHasError(true);
            }
            setIsSearching(false);
        }, DEBOUNCE_MS);

        // Cancel the old request so it can't overwrite newer results
        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [query]);

    return { results, isSearching, hasError };
};

export default useCommanderSearch;
