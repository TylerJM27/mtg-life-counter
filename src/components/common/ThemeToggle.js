import React from "react";

const ThemeToggle = ({ darkMode, onToggle, className = "" }) => (
    <button
        onClick={onToggle}
        aria-label={darkMode ? "Use light mode" : "Use dark mode"}
        className={`${className} theme-toggle fixed top-4 right-4 z-50 p-3`}
    >
        <i
            aria-hidden="true"
            className={`${
                darkMode ? "text-white fa-sun" : "text-gray-900 fa-moon"
            } fas text-5xl`}
        />
    </button>
);

export default ThemeToggle;
