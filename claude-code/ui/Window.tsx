import LiquidGlass from "../components/LiquidGlass";
import { SFBubbleLeftAndBubbleRight, SFClock, SFChevronLeftForwardslashChevronRight as SFCode, SFMagnifyingglass, SFPaintpalette, SFPlus } from "sf-symbols-lib";
import { useState } from "react";
import Typography from "../components/Typography";
import ChatWindow from "./ChatWindow";

export default function Window() {
    const [selectedOption, setSelectedOption] = useState<"chat" | "code">("chat");
    return (
        <div className="relative rounded-2xl bg-black/95 w-full h-full">
            <div className="absolute w-[25%] h-full flex flex-col gap-2 p-2 rounded-tl-2xl bg-white/5 border-r border-gray-100/5">
                <div className="flex flex-row justify-between items-center">
                    <div className="flex flex-row gap-2">
                        <div className="bg-red-500 w-fit h-fit p-2 rounded-full transition-all duration-300 ease-in-out hover:brightness-75" />
                        <div className="bg-yellow-500 w-fit h-fit p-2 rounded-full transition-all duration-300 ease-in-out hover:brightness-75" />
                        <div onClick={() => alert("hi")} className="bg-green-500 w-fit h-fit p-2 rounded-full transition-all duration-300 ease-in-out hover:brightness-75" />
                    </div>

                    {selectedOption === "chat" ? <LiquidGlass className="flex flex-row gap-1 rounded-lg">
                        <LiquidGlass className="px-2 py-1 rounded-lg">
                            <SFBubbleLeftAndBubbleRight color="white" size={16} />
                        </LiquidGlass>
                        <button onClick={() => setSelectedOption("code")} className="px-2 py-1 rounded-lg">
                            <SFCode color="white" size={16} />
                        </button>
                    </LiquidGlass> : <LiquidGlass className="flex flex-row-reverse gap-1 rounded-lg">
                        <LiquidGlass className="px-2 py-1 rounded-lg">
                            <SFCode color="white" size={16} />
                        </LiquidGlass>
                        <button onClick={() => setSelectedOption("chat")} className="px-2 py-1 rounded-lg">
                            <SFBubbleLeftAndBubbleRight color="white" size={16} />
                        </button>
                    </LiquidGlass>}
                </div>

                <div className="flex flex-col gap-1">
                    <div className="w-full h-fit px-2 py-1 bg-gray-200/10 rounded-lg flex flex-row items-center gap-2">
                        <SFPlus color="white" size={16} />
                        <Typography color="white" margin={0}>New</Typography>
                    </div>
                    <div className="w-full h-fit px-2 py-1 bg-gray-200/0 rounded-lg flex flex-row items-center gap-2">
                        <SFMagnifyingglass color="white" size={16} />
                        <Typography color="white" margin={0}>Search</Typography>
                    </div>
                    <div className="w-full h-fit px-2 py-1 bg-gray-200/0 rounded-lg flex flex-row items-center gap-2">
                        <SFClock color="white" size={16} />
                        <Typography color="white" margin={0}>Scheduled</Typography>
                    </div>
                    <div className="w-full h-fit px-2 py-1 bg-gray-200/0 rounded-lg flex flex-row items-center gap-2">
                        <SFPaintpalette color="white" size={16} />
                        <Typography color="white" margin={0}>Design</Typography>
                    </div>
                </div>
            </div>
            <ChatWindow />
        </div>
    )
}