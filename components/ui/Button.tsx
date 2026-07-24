import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
}

export default function Button({
    className,
    children,
    ...props
}: ButtonProps) {
    const base =
        "border border-cyan-400 text-cyan-400 px-6 py-3 rounded-lg transition-all duration-300";

    return (
        <button
            className={`${base} ${className ?? ""}`}
            {...props}
        >
            {children}
        </button>
    );
}