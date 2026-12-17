import React from "react";

const CounterControls = ({
    value,
    onChange,
    className,
    buttonClassName = "text-4xl text-white",
    valueClassName,
    children,
}) => (
    <div className={className}>
        <button onClick={() => onChange(value - 1)} className={buttonClassName}>
            -
        </button>
        <span className={valueClassName}>{value}</span>
        <button onClick={() => onChange(value + 1)} className={buttonClassName}>
            +
        </button>
        {children}
    </div>
);

export default CounterControls;
