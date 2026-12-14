import { useState, type SetStateAction } from "react";
import Input from "../components/Input";
import Bubble from "../components/Bubble";
import { SFPaperplaneFill, SFSquareFill } from "sf-symbols-lib";

type Message = {
    type: "ai-sent" | "user-sent";
    content: string;
}

async function postPrompt(setMessages: React.Dispatch<SetStateAction<Message[]>>, prompt: string, setDisabled: (i: boolean) => void, setPrompt: (i: string) => void) {
    try {
        if (!window.eel) return;
        setDisabled(true);
        setPrompt("");
        setMessages((i) => [...i, { type: "user-sent", content: prompt }]);
        const response = await window.eel.agentic_ai(prompt)();
        setMessages((i) => [...i, { type: "ai-sent", content: response }]);
    } catch (error: any) {
        alert(error?.message);
    } finally {
        setDisabled(false);
    }
}

export default function ChatWindow() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [prompt, setPrompt] = useState<string>("");
    const [disabled, setDisabled] = useState<boolean>(false);
    return (
        <div className="flex justify-end w-full h-full">
            {messages.length === 0 && <div className="flex flex-col justify-center items-center w-[75%] h-full rounded-tr-2xl p-2">
                <div className="flex flex-row items-center gap-2 m-2">
                    <img src="/claude.png" width={36} height={36} />
                    <h1 className="font-serif text-white m-0 text-4xl">Good morning, user</h1>
                </div>
                <Input value={prompt} onChange={(e) => setPrompt(e.target.value)} variant="squircle" placeholder="Type / for commands" margin={8} button={<button onClick={() => postPrompt(setMessages, prompt, setDisabled, setPrompt)} disabled={disabled} className="w-fit h-fit p-2 rounded-xl transition-all duration-300 ease-in-out hover:brightness-90 active:brightness-75 disabled:brightness-50" style={{ backgroundColor: "rgb(193, 95, 60)" }}>
                    {!disabled ? <SFPaperplaneFill color="white" size={20} /> : <SFSquareFill color="white" size={20} />}
                </button>} />
            </div>}
            {messages.length !== 0 && <div className="flex flex-col justify-between items-center w-[75%] h-full rounded-tr-2xl p-2">
                <div className="no-scrollbar w-full flex flex-col gap-2 h-full overflow-y-scroll">
                    {messages.map((i, ind) => {
                        if (i.type === "user-sent") return <Bubble key={ind.toString()} role="user-sent" color="gray">{i.content}</Bubble>;
                        return <p key={ind.toString()} className="font-serif text-white text-[12pt] self-start">{i.content}</p>;
                    })}
                </div>
                <Input value={prompt} onChange={(e) => setPrompt(e.target.value)} variant="squircle" placeholder="Type / for commands" margin={8} button={<button onClick={() => postPrompt(setMessages, prompt, setDisabled, setPrompt)} disabled={disabled} className="w-fit h-fit p-2 rounded-xl transition-all duration-300 ease-in-out hover:brightness-90 active:brightness-75 disabled:brightness-50" style={{ backgroundColor: "rgb(193, 95, 60)" }}>
                    {!disabled ? <SFPaperplaneFill color="white" size={20} /> : <SFSquareFill color="white" size={20} />}
                </button>} />
            </div>}
        </div>
    );
}