import React, { useState } from "react";
import { getCardImage } from "../../api/scryfall";
import { useGame } from "../../context/GameContext";
import useCommanderSearch from "../../hooks/useCommanderSearch";
import Modal from "../common/Modal";

const CommanderSearchModal = ({ index, onClose }) => {
    const { updateCommander } = useGame();
    const [search, setSearch] = useState("");
    const { results, isSearching, hasError } = useCommanderSearch(search);

    const selectCommander = (card) => {
        updateCommander(index, card);
        onClose();
    };

    const renderResults = () => {
        if (isSearching) {
            return <div className="text-center text-white">Searching...</div>;
        }

        if (hasError) {
            return (
                <div className="text-center text-red-400">
                    Search failed. Check your connection and try again.
                </div>
            );
        }

        if (results.length > 0) {
            return (
                <div className="space-y-2">
                    {results.map((card) => (
                        <button
                            key={card.id}
                            onClick={() => selectCommander(card)}
                            className="w-full p-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-left text-white flex items-center gap-3"
                        >
                            {getCardImage(card, "small") && (
                                <img
                                    src={getCardImage(card, "small")}
                                    alt={card.name}
                                    className="w-12 h-auto flex-shrink-0 rounded"
                                />
                            )}
                            <div>
                                <div className="font-mtg">{card.name}</div>
                                <div className="text-sm text-gray-300">
                                    {card.type_line}
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            );
        }

        return (
            <div className="text-center text-gray-400">
                {search.trim()
                    ? "No results found"
                    : "Start typing to search for a commander."}
            </div>
        );
    };

    return (
        <Modal
            label="Search commander"
            onClose={onClose}
            className="bg-opacity-50 items-start z-50"
        >
            <div className="bg-gray-800 my-8 p-6 rounded-xl w-11/12 max-w-3xl flex flex-col">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-mtg text-xl text-white">
                        Search Commander
                    </h3>
                    <button
                        onClick={onClose}
                        aria-label="Close"
                        className="text-white text-xl"
                    >
                        <i aria-hidden="true" className="fas fa-times" />
                    </button>
                </div>

                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search Commander..."
                    aria-label="Commander name"
                    className="w-full p-3 rounded-lg bg-gray-700 text-white mb-4"
                />

                <div aria-live="polite">{renderResults()}</div>
            </div>
        </Modal>
    );
};

export default CommanderSearchModal;
