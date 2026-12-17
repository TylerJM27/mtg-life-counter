import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Rendered into <body> because "fixed" doesn't work inside a transformed
// element like PlayerBox. That means setting the font and color again here.
const Modal = ({ label, onClose, className, children }) => {
    const dialogRef = useRef(null);
    const [opener] = useState(() => document.activeElement);

    useEffect(() => {
        const dialog = dialogRef.current;
        // Go to the text box if there is one. Don't focus a button, or a
        // stray Enter could reset the game.
        (dialog.querySelector("input") ?? dialog).focus();

        return () => opener?.focus();
    }, [opener]);

    const handleKeyDown = (e) => {
        if (e.key === "Escape") onClose?.();
        if (e.key !== "Tab") return;

        // Loop Tab around inside the popup
        const items = dialogRef.current.querySelectorAll("button, input");
        const first = items[0];
        const last = items[items.length - 1];
        const current = document.activeElement;

        if (e.shiftKey && (current === first || current === dialogRef.current)) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && current === last) {
            e.preventDefault();
            first.focus();
        }
    };

    return createPortal(
        <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            tabIndex={-1}
            onKeyDown={handleKeyDown}
            className={`fixed inset-0 bg-black flex justify-center overflow-y-auto focus:outline-none animate-fade-in font-mtg text-white ${className}`}
        >
            {children}
        </div>,
        document.body
    );
};

export default Modal;
