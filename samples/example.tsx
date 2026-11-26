import React, { useState, useEffect } from "react";
import "./example.css";

// * Props públicas del componente
interface ButtonProps {
    label: string;
    onClick: () => void;
    disabled?: boolean;
}

const CustomButton: React.FC<ButtonProps> = ({
    label,
    onClick,
    disabled = false,
}) => {
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        // ! Este efecto corre una sola vez, no agregar dependencias
        console.log("Button mounted");
        // // console.log({ label, disabled });
    }, []);

    // TODO: agregar variantes (primary, ghost, danger)
    return (
        <button
            className={`btn ${isHovered ? "hover" : ""}`}
            onClick={onClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            disabled={disabled}
        >
            {/* ? ¿Mostrar un spinner mientras carga? */}
            {label}
        </button>
    );
};

// NOTE: se usa en el header y en el modal de login
export default CustomButton;
