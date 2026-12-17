import React from "react";

const ThemeToggle = ({ darkMode, onToggle, className = "" }) => (
    <button
        onClick={onToggle}
        className={`${className} fixed top-4 right-4 z-50 p-3`}
    >
        <i
            className={`${
                darkMode ? "text-white fa-sun" : "text-gray-900 fa-moon"
            } fas text-5xl`}
        />
    </button>
);

export default ThemeToggle;
