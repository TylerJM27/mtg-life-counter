export const getGridStyles = (count) => {
    if (count === 1) return "grid-cols-1";
    if (count === 2) return "grid-rows-2 sm:grid-cols-2 sm:grid-rows-4";
    if (count === 3) return " grid-rows-3 sm:grid-rows-1";
    if (count === 4) return "sm:grid-cols-2 sm:grid-rows-2";
    if (count === 5)
        return "grid-cols-2 grid-rows-[1fr_1fr_1fr] sm:grid-cols-3 sm:grid-rows-[1fr_1fr]";
    if (count === 6)
        return "grid-cols-2 grid-rows-3 sm:grid-cols-3 sm:grid-rows-2";
    return "grid-cols-1";
};

// With an odd number of players, one box stretches to fill the empty cell
export const getBoxStyles = (count, index) => {
    if (count === 2) return "sm:row-span-full";
    if (count === 3 && index === 2)
        return "col-span-1 sm:col-span-2 row-span-2";
    if (count === 5 && index === 2) return "sm:row-span-2";
    if (count === 5 && index === 4)
        return "col-span-2 sm:col-span-1 row-span-1";
    return "";
};
