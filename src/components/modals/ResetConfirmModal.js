import React from "react";
import Modal from "../common/Modal";

const ResetConfirmModal = ({ onConfirm, onCancel }) => (
    <Modal
        label="Reset game"
        onClose={onCancel}
        className="bg-opacity-50 items-center z-50"
    >
        <div className="my-auto bg-gray-800 p-8 rounded-xl shadow-lg text-center">
            <h3 className="text-2xl font-mtg text-white mb-4">Reset Game?</h3>
            <p className="text-white mb-6">
                Are you sure? This will end the current game and return to the
                main menu.
            </p>
            <div className="flex gap-4 justify-center">
                <button
                    onClick={onConfirm}
                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-mtg transition-colors"
                >
                    Yes, Reset
                </button>
                <button
                    onClick={onCancel}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-xl font-mtg transition-colors"
                >
                    Cancel
                </button>
            </div>
        </div>
    </Modal>
);

export default ResetConfirmModal;
