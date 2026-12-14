import type { MouseEventHandler } from "react";
import LiquidGlass from "./LiquidGlass";

export function Button({ children, margin, onClick, color, type }: { children?: React.ReactNode; margin?: number; onClick?: MouseEventHandler<HTMLButtonElement>; color?: string; type?: any; }) {
    return (
        <button onClick={onClick} type={type} className="px-2 py-0.5 rounded-xl font-semibold transition-all duration-200 ease-in-out hover:brightness-75" style={{
            margin: margin ?? 0,
            fontSize: "12pt",
            backgroundColor: color ?? "dodgerblue",
        }}>
            {children}
        </button>
    )
}

export function GlassButton({ children, containerClassname, type, onClick, className }: {
    children?: React.ReactNode;
    containerClassname?: string;
    type?: any;
    onClick?: (e?: any) => void;
    className?: string;
}) {
    return <button type={type} onClick={onClick} className={`transition-all duration-500 ease-in-out active:scale-120 ${containerClassname}`}>
        <LiquidGlass className={`px-2 py-0.5 flex justify-center rounded-full items-center ${className}`}>
            {children}
        </LiquidGlass>
    </button>;
}