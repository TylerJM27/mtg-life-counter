export const getGridStyles = (count) => {
    if (count === 2) return "grid-rows-2 sm:grid-cols-2 sm:grid-rows-1";
    if (count === 3) return "grid-rows-3 sm:grid-cols-2 sm:grid-rows-2";
    if (count === 4) return "grid-rows-4 sm:grid-cols-2 sm:grid-rows-2";
    if (count === 5 || count === 6)
        return "grid-cols-2 grid-rows-3 sm:grid-cols-3 sm:grid-rows-2";
    return "grid-cols-1 grid-rows-1";
};

// With an odd number of players, one box stretches to fill the empty cell
export const getBoxStyles = (count, index) => {
    if (count === 3 && index === 2) return "sm:col-span-2";
    if (count === 5 && index === 2) return "sm:row-span-2";
    if (count === 5 && index === 4) return "col-span-2 sm:col-span-1";
    return "";
};
