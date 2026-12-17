import React from "react";

const Modal = ({ className, children }) => (
    <div
        className={`fixed inset-0 bg-black flex justify-center animate-fade-in ${className}`}
    >
        {children}
    </div>
);

export default Modal;
