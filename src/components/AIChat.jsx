import { useState } from "react";
import { Bot, Send, Mic, Sparkles } from "lucide-react";

const initial = [
  { from: "ai", text: "Hi 👋 I'm your MediSync assistant. How can I help today?" },
];
const chips = ["Today's medicines", "Side effects of Metformin", "Refill reminder", "Log a symptom"];

export default function AIChat({ embedded = true }) {
  const [msgs, setMsgs] = useState(initial);
  const [val, setVal] = useState("");
  const [typing, setTyping] = useState(false);

  const send = (text) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { from: "user", text }]);
    setVal("");
    setTyping(true);
    setTimeout(() => {
      setMsgs((m) => [...m, { from: "ai", text: "Got it — here's what I found based on your schedule and history." }]);
      setTyping(false);
    }, 900);
  };

  return (
    <div className={`flex h-[600px] flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft ${embedded ? "" : ""}`}>
      <div className="flex items-center gap-3 border-b border-border bg-gradient-to-r from-primary/10 to-accent/30 p-4">
        <div className="grid h-10 w-10 place-items-center rounded-full gradient-primary text-primary-foreground">
          <Bot className="h-5 w-5" />
        </div>
        <div>
          <div className="font-semibold">MediSync Assistant</div>
          <div className="text-xs text-muted-foreground flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-success" /> Online · AI powered
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${m.from === "user" ? "gradient-primary text-primary-foreground rounded-br-sm" : "bg-muted text-foreground rounded-bl-sm"}`}>
              {m.text}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex gap-1 px-3 text-muted-foreground">
            <span className="h-2 w-2 animate-bounce rounded-full bg-current" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-current [animation-delay:120ms]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-current [animation-delay:240ms]" />
          </div>
        )}
      </div>

      <div className="border-t border-border p-3">
        <div className="mb-2 flex flex-wrap gap-2">
          {chips.map((c) => (
            <button key={c} onClick={() => send(c)} className="flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium hover:bg-muted">
              <Sparkles className="h-3 w-3 text-primary" /> {c}
            </button>
          ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); send(val); }} className="flex items-center gap-2">
          <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-border hover:bg-muted" aria-label="Voice">
            <Mic className="h-4 w-4" />
          </button>
          <input value={val} onChange={(e) => setVal(e.target.value)} placeholder="Ask about your medications..."
            className="flex-1 rounded-full border border-border bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring" />
          <button type="submit" className="grid h-10 w-10 place-items-center rounded-full gradient-primary text-primary-foreground shadow-soft" aria-label="Send">
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
