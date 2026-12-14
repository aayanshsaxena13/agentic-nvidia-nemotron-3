export default function Typography({ type, children, color, alignment, margin = 2 }: {
    type?: string,
    children?: string,
    color?: string,
    alignment?: string,
    margin?: number,
}) {
    const align = {
        "center": "text-center",
        "right": "text-right",
        "left": "text-left",
    }

    return (
        <>
            {type === "heading" ? <h1 style={{ color }} className={`${align[alignment as keyof typeof align]} text-[28pt] font-extrabold m-${margin}`}>{children}</h1> : <p style={{ color }} className={`${align[alignment as keyof typeof align]} text-[12pt] m-${margin}`}>{children}</p>}
        </>
    )
}