# Project File Stucture
```
root/
    package.json, etc files
    components/
    src/
    public/
```

# components/Bubble.tsx
```tsx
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
        "gray": "bg-gray-200"
    };

    return (
        <>
            {role === "user-sent" ? <div className={`${colorsMap[color as keyof typeof colorsMap]} rounded-tl-lg py-1 px-2 rounded-b-lg min-w-28 max-w-100 m-2 shadow-sm shadow-slate-600/45`}>
                {children}
            </div> : <div className={`${colorsMap[color as keyof typeof colorsMap]} rounded-tr-lg py-1 px-2 rounded-b-lg min-w-28 max-w-100 m-2 shadow-sm shadow-slate-600/45`}>
                {children}
            </div>}
        </>
    )
}
```

# components/Button.tsx
```tsx
import type { MouseEventHandler } from "react";
import LiquidGlass from "./LiquidGlass";

export function Button({ children, margin, onClick, color, type }: { children?: React.ReactNode; margin?: number; onClick?: MouseEventHandler<HTMLButtonElement>; color?: string; type?: any; }) {
    return (
        <button onClick={onClick} type={type} className="px-2 py-0.5 rounded-xl font-semibold transition-all duration-200 ease-in-out hover:brightness-75 w-full" style={{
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
    return <button type={type} onClick={onClick} className={`w-full transition-all duration-500 ease-in-out active:scale-120 ${containerClassname}`}>
        <LiquidGlass className={`px-2 py-0.5 flex justify-center rounded-full items-center ${className}`}>
            {children}
        </LiquidGlass>
    </button>;
}
```

# components/ColorPicker.tsx
```tsx
export default function ColorPicker({
    setColor
}: {
    setColor?: any;
}) {
    const red = [
        "bg-red-500", "bg-red-300", "bg-red-100",
    ];
    const orange = [
        "bg-orange-500", "bg-orange-300", "bg-orange-100",
    ];
    const yellow = [
        "bg-yellow-500", "bg-yellow-300", "bg-yellow-100",
    ];
    const green = [
        "bg-green-500", "bg-green-300", "bg-green-100",
    ];
    const sky = [
        "bg-sky-500", "bg-sky-300", "bg-sky-100",
    ];
    const blue = [
        "bg-blue-700", "bg-blue-300", "bg-blue-100",
    ];
    const purple = [
        "bg-purple-500", "bg-purple-300", "bg-purple-100",
    ];
    const pink = [
        "bg-pink-500", "bg-pink-300", "bg-pink-100",
    ];
    const dark = [
        "bg-black", "bg-slate-500", "bg-slate-300",
    ];
    return (
        <div className="flex flex-row justify-center w-fit p-2 m-2 rounded-md bg-linear-to-br from-slate-600/30 via-slate-400/30 to-slate-200/30">
            <div className="flex flex-col">
                {red.map((shade, index) => (
                    <button onClick={() => setColor(shade)} className={`${shade} transition-all duration-300 ease-in-out p-2 active:bg-white`} key={index} />
                ))}
            </div>
            <div className="flex flex-col">
                {orange.map((shade, index) => (
                    <button onClick={() => setColor(shade)} className={`${shade} transition-all duration-300 ease-in-out p-2 active:bg-white`} key={index} />
                ))}
            </div>
            <div className="flex flex-col">
                {yellow.map((shade, index) => (
                    <button onClick={() => setColor(shade)} className={`${shade} transition-all duration-300 ease-in-out p-2 active:bg-white`} key={index} />
                ))}
            </div>
            <div className="flex flex-col">
                {green.map((shade, index) => (
                    <button onClick={() => setColor(shade)} className={`${shade} transition-all duration-300 ease-in-out p-2 active:bg-white`} key={index} />
                ))}
            </div>
            <div className="flex flex-col">
                {sky.map((shade, index) => (
                    <button onClick={() => setColor(shade)} className={`${shade} transition-all duration-300 ease-in-out p-2 active:bg-white`} key={index} />
                ))}
            </div>
            <div className="flex flex-col">
                {blue.map((shade, index) => (
                    <button onClick={() => setColor(shade)} className={`${shade} transition-all duration-300 ease-in-out p-2 active:bg-white`} key={index} />
                ))}
            </div>
            <div className="flex flex-col">
                {purple.map((shade, index) => (
                    <button onClick={() => setColor(shade)} className={`${shade} transition-all duration-300 ease-in-out p-2 active:bg-white`} key={index} />
                ))}
            </div>
            <div className="flex flex-col">
                {pink.map((shade, index) => (
                    <button onClick={() => setColor(shade)} className={`${shade} transition-all duration-300 ease-in-out p-2 active:bg-white`} key={index} />
                ))}
            </div>
            <div className="flex flex-col">
                {dark.map((shade, index) => (
                    <button onClick={() => setColor(shade)} className={`${shade} transition-all duration-300 ease-in-out p-2 active:bg-white`} key={index} />
                ))}
            </div>
        </div>
    );
}
```

# components/DataViews.tsx
```tsx
import type { ReactNode } from "react";
import Typography from "./Typography";

type ListProps<ITEM> = { data: ITEM[], renderItem: (i: ITEM) => ReactNode };

export function List<ITEM>({ data, renderItem }: ListProps<ITEM>) {
  return (
    <div className="m-2">
      {data?.map((item: any, index: number) => (
        <div key={index} className="bg-[#2e2e2e] p-px text-white min-w-50 max-w-150" style={{
          borderBottomWidth: data.length - 1 !== index ? 1.6 : 0,
          borderColor: "rgb(116, 116, 116)",
          borderTopRightRadius: index === 0 ? 12 : 0,
          borderTopLeftRadius: index === 0 ? 12 : 0,
          borderBottomLeftRadius: data.length - 1 === index ? 12 : 0,
          borderBottomRightRadius: data.length - 1 === index ? 12 : 0,
          overflow: "hidden",
        }}>
          {renderItem?.(item)}
        </div>
      ))}
    </div>
  );
};

interface TableProps<T extends Record<string, any[]>> {
  data: T;
  alignment?: 'center' | 'start' | 'end';
}

export function Table<T extends Record<string, any[]>>({
  data,
  alignment
}: TableProps<T>) {
  // Extract keys with proper typing
  const keys = Object.keys(data) as Array<keyof T & string>;
  const values = Object.values(data);

  const alignMap: Record<string, string> = {
    center: 'self-center',
    start: 'self-start',
    end: 'self-end',
  };

  return (
    <div
      className={`flex flex-row ${alignment ? alignMap[alignment] : ''} m-2`}
    >
      {/* Keys Column (Labels) */}
      <div className="flex flex-col">
        {keys.map((item, index) => (
          <div
            key={item}
            className={`
              bg-[#2e2e2e] flex items-center justify-center border-gray-500
              min-[450px]:w-30 max-[450px]:w-40
              p-px min-[450px]:p-px
              ${index === 0 ? 'rounded-tl-xl' : ''}
              ${index === keys.length - 1 ? 'rounded-bl-xl border-b-0' : 'border-b-[1.6px] min-[450px]:border-b-[1.6px]'}
              border-r-[1.6px] min-[450px]:border-r-[1.6px]
            `}
          >
            <Typography color="white" alignment="center" margin={2} type="paragraph">{item}</Typography>
          </div>
        ))}
      </div>

      {/* Values Column */}
      <div className="flex flex-col">
        {values.map((item, index) => (
          <div
            key={index}
            className={`
              bg-[#2e2e2e] border-gray-500
              ${index === 0 ? 'rounded-tr-xl' : ''}
              ${index === values.length - 1 ? 'rounded-br-xl border-b-0' : 'border-b-[1.6px] min-[450px]:border-b-[1.6px]'}
            `}
          >
            <div className="flex flex-row">
              {item.map((subItem, subIndex) => (
                <div
                  key={subIndex}
                  className={`
                    flex items-center justify-center overflow-hidden mx-1
                    min-[450px]:w-50 max-[450px]:w-150
                    p-px min-[450px]:p-px
                    border-[#c7c7c7]/70
                    ${subIndex !== item.length - 1 ? 'border-r-[1.6px] min-[450px]:border-r-[1.6px]' : 'border-r-0'}
                  `}
                >
                  <Typography color="white" alignment="center" margin={2} type="paragraph">{String(subItem)}</Typography>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
```

# components/Dropdown.tsx
```tsx
import { useEffect, useState } from "react";
import { SFChevronUpChevronDown, SFCheckmark } from "sf-symbols-lib";

export default function Dropdown(props: {
    options: string[];
    setOption: (i: string) => void;
    option: string;
}) {
    const [isOpen, setIsOpen] = useState(false);

    function formatLabel(input: string) {
        if (!input.trim()) return "";
        return input[0].toUpperCase() + input.slice(1);
    }

    useEffect(() => {
        props.setOption(props.options[0]);
    }, []);

    return (
        <div className="relative">
            <button onClick={() => setIsOpen((prev) => !prev)} className="bg-slate-900/90 flex flex-row justify-between items-center w-27 text-white px-1 rounded-md border border-white/20">
                {formatLabel(props.option)}
                <div className="active:brightness-50 transition-all duration-300 ease-in-out">
                    <SFChevronUpChevronDown color="white" style={{ width: "12pt", height: "12pt", padding: "2pt", alignSelf: "center", backgroundColor: "#007aff", borderRadius: 4 }} />
                </div>
            </button>
            {isOpen && <div className="flex flex-col left-0 top-full z-50 w-fit h-fit absolute py-1 bg-slate-900/90 rounded-md">
                {props.options.map((o: string, i: number) => (
                    <button onClick={() => {
                        props.setOption(o);
                        setIsOpen(false);
                    }} key={i.toString()} className={`px-1`}>
                        <div className={`w-27 flex px-1 flex-row justify-between text-white/80 ${props.option !== o ? "hover:text-white" : "bg-blue-500 text-white"} rounded-md`}>
                            {props.option === o && <SFCheckmark style={{ color: "white", width: "12pt", height: "12pt", alignSelf: "center", padding: "2pt" }} />}
                            <p>{formatLabel(o)}</p>
                        </div>
                    </button>
                ))}
            </div>}
        </div>
    );
}
```

# components/Input.tsx
```tsx
import LiquidGlass from "./LiquidGlass";

export default function Input({ type, placeholder, value, onChange, margin, button }: {
    type?: any;
    placeholder?: string;
    value?: string;
    onChange?: (e: any) => void;
    margin?: number;
    button?: any;
}) {
    return (
        <LiquidGlass className={`px-0.5 py-px h-10 w-full rounded-full flex flex-row justify-between items-center`}>
            <input
                className="w-full focus:outline-none focus:ring-0 text-white text-[12pt] font-semibold bg-red-500/1"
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
```

# components/LiquidGlass.tsx
```tsx
export default function LiquidGlass({ children, className }: {
    children?: any;
    className?: string;
}) {
    return (
        <div className={`
        bg-linear-to-br from-slate-400/20 via-slate-400/10 to-slate-400/5
        backdrop-blur-md
        shadow-none
        transition-all
        duration-300
        ease-in-out
        active:shadow-lg
        active:shadow-white/10
 ${className}`
        }>
            {children}
        </div>
    );
}
```

# components/Slider.tsx
```tsx
export default function Slider({
  minimumValue = 0,
  maximumValue = 100,
  value = 50,
  onValueChange,
  width
}: any) {
  // Calculate percentage for the blue fill
  const percentage = ((value - minimumValue) / (maximumValue - minimumValue)) * 100;

  return (
    <div className="py-6 px-4 bg-transparent" style={{ width: width || "100%" }}>
      <input
        type="range"
        min={minimumValue}
        max={maximumValue}
        value={value}
        onChange={(e) => onValueChange(Number(e.target.value))}
        style={{
          background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${percentage}%, rgba(55, 65, 81, 0.3) ${percentage}%, rgba(55, 65, 81, 0.3) 100%)`
        }}
        className="
          w-full h-2 rounded-full appearance-none cursor-pointer outline-none transition-all duration-700 ease-in-out
          
          /* iOS 26 Refractive Glass Thumb */
          [&::-webkit-slider-thumb]:appearance-none

          [&::-webkit-slider-thumb]:h-6
          active:[&::-webkit-slider-thumb]:h-8
          [&::-webkit-slider-thumb]:w-10
          active:[&::-webkit-slider-thumb]:w-13

          [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:bg-white
          active:[&::-webkit-slider-thumb]:bg-transparent
          [&::-webkit-slider-thumb]:backdrop-blur-3xl
          [&::-webkit-slider-thumb]:border-[0.5px]
          [&::-webkit-slider-thumb]:border-white/60
          [&::-webkit-slider-thumb]:shadow-[0_8px_32px_rgba(0,0,0,0.2),inset_0_4px_4px_rgba(255,255,255,0.4),inset_0_-2px_8px_rgba(255,255,255,0.1),0_0_15px_rgba(255,255,255,0.1)]
          [&::-webkit-slider-thumb]:transition-transform
          [&::-webkit-slider-thumb]:duration-300
          active:[&::-webkit-slider-thumb]:scale-130
          hover:[&::-webkit-slider-thumb]:from-white/50
        "
      />
    </div>
  );
}
```

# components/Toggle.tsx
```tsx
import { useState } from "react";

export default function Toggle({
    checked = false,
    onChange,
    label = "",
}: {
    checked: boolean;
    onChange: (val: boolean) => void;
    label?: string;
}) {
    const [dragging, setDragging] = useState(false);

    return (
        <label
            className="flex items-center gap-3 cursor-pointer group m-2 select-none"
            onMouseUp={() => setDragging(false)}
            onMouseLeave={() => setDragging(false)}
            onTouchEnd={() => setDragging(false)}
        >
            {label && (
                <span className="text-white/80 text-sm font-medium">
                    {label}
                </span>
            )}

            <div className="grid relative">
                <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={checked}
                    onChange={(e) => onChange(e.target.checked)}
                />

                {/* Track */}
                <div
                    className="
                        col-start-1 row-start-1
                        w-16 h-6 rounded-full
                        bg-gray-800/30 border border-white/10
                        transition-all duration-300
                        peer-checked:bg-emerald-600
                        backdrop-blur-xl
                    "
                />

                {/* Thumb */}
                <div
                    onMouseDown={() => setDragging(true)}
                    onTouchStart={() => setDragging(true)}
                    className={`
                        col-start-1 row-start-1
                        h-6 w-10 rounded-full
                        bg-linear-to-br from-white/40 to-white/5
                        backdrop-blur-3xl
                        border-[0.5px] border-white/60
                        shadow-[0_4px_12px_rgba(0,0,0,0.2),inset_0_2px_4px_rgba(255,255,255,0.4)]
                        transition-all duration-300
                        ease-[cubic-bezier(0.34,1.56,0.64,1)]
                        peer-checked:translate-x-6
                        active:scale-130
                        peer-checked:scale-100

                        before:absolute
                        before:inset-0
                        before:rounded-full
                        before:bg-white/10
                        before:blur-xs
                        before:opacity-0
                        before:transition-opacity
                    ${dragging
                            ? `
                            scale-105
                            before:opacity-100
                            shadow-[0_4px_12px_rgba(255,255,255,0.1),0_6px_14px_rgba(0,0,0,0.2)]
                            backdrop-blur-[32px]
                        `
                            : "scale-100"
                        }
                    `}
                    style={{
                        transformOrigin: checked ? "right center" : "left center",
                    }}
                />
            </div>
        </label>
    );
}
```

# components/Typography.tsx
```tsx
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
            {type === "heading" ? <h1 style={{ color }} className={`${align[alignment as keyof typeof align]} text-4xl font-extrabold m-${margin}`}>{children}</h1> : <p style={{ color }} className={`${align[alignment as keyof typeof align]} text-[12pt] font-medium m-${margin}`}>{children}</p>}
        </>
    )
}
```