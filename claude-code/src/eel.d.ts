/// <reference types="vite/client" />

// Define your exposed Python functions here for autocomplete & type safety
interface EelInterface {
  expose: (fn: (...args: any[]) => any, name?: string) => void;
  set_host: (hostname: string) => void;
  // Eel functions return a function that returns a Promise
  agentic_ai: (p: string) => () => Promise<string>;
}

declare global {
  interface Window {
    eel?: EelInterface;
  }
}

export {};