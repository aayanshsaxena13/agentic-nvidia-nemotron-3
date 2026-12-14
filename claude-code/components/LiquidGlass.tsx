export default function LiquidGlass({ children, className }: {
    children?: any;
    className?: string;
}) {
    return (
        <div className={`
        bg-linear-to-br from-slate-400/20 via-slate-400/10 to-slate-400/5
        backdrop-blur-md
        border
        border-gray-100/5
        shadow-none
        transition-all
        duration-300
        ease-in-out
        active:shadow-lg
        active:shadow-white/10
        focus:shadow-lg
        focus:shadow-white/10
 ${className}`
        }>
            {children}
        </div>
    );
}