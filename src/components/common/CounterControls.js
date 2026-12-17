import React from "react";

const CounterControls = ({
    label,
    value,
    onChange,
    className,
    buttonClassName = "text-4xl text-white",
    valueClassName,
}) => (
    <div className={className}>
        <button
            onClick={() => onChange(value - 1)}
            aria-label={`Decrease ${label}`}
            className={buttonClassName}
        >
            -
        </button>
        <span className={valueClassName}>{value}</span>
        <button
            onClick={() => onChange(value + 1)}
            aria-label={`Increase ${label}`}
            className={buttonClassName}
        >
            +
        </button>
    </div>
);

export default CounterControls;
