import React from "react";
import Modal from "../common/Modal";

const WinnerModal = ({ winner, onNewGame }) => {
    const commander = winner.player?.commander;

    return (
        <Modal className="bg-opacity-75 items-center z-50">
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 p-8 rounded-2xl shadow-2xl text-center max-w-md animate-slide-in">
                {winner.draw ? (
                    <>
                        <h2 className="text-4xl font-bold font-mtg text-black mb-4">
                            It's a Draw!
                        </h2>
                        <p className="text-xl text-black mb-6">
                            All players have been eliminated
                        </p>
                    </>
                ) : (
                    <>
                        <h2 className="text-4xl font-bold font-mtg text-black mb-4">
                            🎉 Victory! 🎉
                        </h2>
                        <p className="text-2xl text-black mb-4">
                            Player {winner.index + 1} Wins!
                        </p>
                        {commander && (
                            <div className="mb-4">
                                <img
                                    src={
                                        commander.image_uris?.normal ||
                                        commander.image_uris?.large
                                    }
                                    alt={commander.name}
                                    className="w-48 h-auto rounded-lg mx-auto mb-2 shadow-lg"
                                />
                                <p className="text-lg font-mtg text-black">
                                    with {commander.name}
                                </p>
                            </div>
                        )}
                        <div className="text-lg text-black mb-6">
                            <p>Life: {winner.player.life}</p>
                            <p>Poison: {winner.player.poison}</p>
                        </div>
                    </>
                )}
                <button
                    onClick={onNewGame}
                    className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl text-xl font-mtg transition-colors"
                >
                    New Game
                </button>
            </div>
        </Modal>
    );
};

export default WinnerModal;
