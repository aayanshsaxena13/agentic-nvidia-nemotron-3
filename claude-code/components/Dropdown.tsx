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