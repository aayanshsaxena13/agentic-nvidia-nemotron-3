import LiquidGlass from "./LiquidGlass";

export default function Input({ type, placeholder, value, onChange, margin, button, variant }: {
    type?: any;
    placeholder?: string;
    value?: string;
    onChange?: (e: any) => void;
    margin?: number;
    button?: any;
    variant?: "rounded-full" | "squircle";
}) {
    if (variant === "rounded-full") return (
        <LiquidGlass className={`px-0.5 py-px h-10 w-full rounded-full flex flex-row justify-between items-center`}>
            <input
                className="w-full focus:outline-none focus:ring-0 text-white text-[12pt] bg-red-500/1"
                placeholder={placeholder}
                onChange={onChange}
                value={value}
                type={type}
                style={{
                    margin
                }}
            />
            {button}
        </LiquidGlass>
    );
    if (variant === "squircle") return (
        <LiquidGlass className={`px-0.5 py-px h-10 w-full rounded-xl flex flex-row justify-between items-center`}>
            <input
                className="w-full focus:outline-none focus:ring-0 text-white text-[12pt] bg-red-500/1"
                placeholder={placeholder}
                onChange={onChange}
                value={value}
                type={type}
                style={{
                    margin
                }}
            />
            {button}
        </LiquidGlass>
    );
}