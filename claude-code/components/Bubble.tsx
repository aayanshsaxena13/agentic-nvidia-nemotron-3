import { type ReactNode } from "react"

export default function Bubble({ children, color, role }: {
    children?: ReactNode,
    color?: string,
    role?: string,
}) {
    const colorsMap = {
        "red": "bg-red-500",
        "blue": "bg-blue-500",
        "green": "bg-emerald-500",
        "pink": "bg-pink-500",
        "purple": "bg-purple-500",
        "yellow": "bg-amber-500",
        "sky": "bg-sky-500",
        "gray": "bg-gray-200/10",
        "black": "bg-black"
    };

    return (
        <>
            {role === "user-sent" ? <div style={{
                overflowWrap: "anywhere"
            }} className={`text-white ${colorsMap[color as keyof typeof colorsMap]} self-end rounded-tl-lg py-1 px-2 rounded-b-lg min-w-28 max-w-100 m-2 shadow-md shadow-slate-300/45`}>
                {children}
            </div> : <div style={{
                overflowWrap: "anywhere"
            }} className={`text-white ${colorsMap[color as keyof typeof colorsMap]} self-start rounded-tr-lg py-1 px-2 rounded-b-lg min-w-28 max-w-100 m-2 shadow-md shadow-slate-300/45`}>
                {children}
            </div>}
        </>
    )
}