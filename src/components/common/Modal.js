import React from "react";
import { createPortal } from "react-dom";

// Rendered into <body> because "fixed" doesn't work inside a transformed
// element like PlayerBox. That means setting the font and color again here.
const Modal = ({ className, children }) =>
    createPortal(
        <div
            className={`fixed inset-0 bg-black flex justify-center animate-fade-in font-mtg text-white ${className}`}
        >
            {children}
        </div>,
        document.body
    );

export default Modal;
