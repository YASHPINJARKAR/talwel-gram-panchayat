import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const botResponses: Record<string, string> = {
  "birth certificate": "You can apply for a birth certificate in the Citizen Services section above.",
  "gram sabha": "The next Gram Sabha is scheduled for March 25, 2026. Check the News section.",
  "complaint": "You can register a complaint using the Online Complaint System section.",
  "schemes": "Visit the Government Schemes section for PM Awas Yojana, PM Kisan, and more.",
  "tax": "Visit the Online Tax System section to pay property tax, water tax, and more.",
  "water": "For water related issues, use the Complaint System or New Water Connection in Citizen Services.",
  "agriculture": "Check the Agriculture Support section for crop prices, weather alerts, and farmer schemes.",
};

const getResponse = (input: string, fallback: string) => {
  const lower = input.toLowerCase();
  for (const [key, val] of Object.entries(botResponses)) {
    if (lower.includes(key)) return val;
  }
  return fallback;
};

const ChatbotUI = () => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ from: "bot" | "user"; text: string }[]>([
    { from: "bot", text: t.chatbotWelcome },
  ]);
  const [input, setInput] = useState("");

  const send = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((m) => [...m, { from: "user", text: userMsg }]);
    setInput("");
    
    // Add temporary loading indicator message
    setMessages((m) => [...m, { from: "bot", text: "..." }]);

    try {
      const res = await fetch("http://localhost:5000/api/chatbot/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: userMsg }),
      });
      const data = await res.json();
      if (data.success) {
        setMessages((m) => {
          const updated = [...m];
          if (updated.length > 0 && updated[updated.length - 1].text === "...") {
            updated[updated.length - 1] = { from: "bot", text: data.answer };
          } else {
            updated.push({ from: "bot", text: data.answer });
          }
          return updated;
        });
      } else {
        throw new Error("Failed to get answer");
      }
    } catch (err) {
      console.error(err);
      setMessages((m) => {
        const updated = [...m];
        if (updated.length > 0 && updated[updated.length - 1].text === "...") {
          updated[updated.length - 1] = { from: "bot", text: t.chatbotDefault };
        } else {
          updated.push({ from: "bot", text: t.chatbotDefault });
        }
        return updated;
      });
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full gradient-blue text-accent-foreground shadow-lg flex items-center justify-center hover:opacity-90 transition-opacity"
        aria-label="Open chatbot"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 bg-card border border-border rounded-lg shadow-xl flex flex-col overflow-hidden" style={{ height: 400 }}>
          <div className="gradient-saffron text-primary-foreground px-4 py-3 font-heading font-semibold">{t.chatbotTitle}</div>
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] text-sm px-3 py-2 rounded-lg ${m.from === "user" ? "bg-accent text-accent-foreground" : "bg-muted text-foreground"}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-border p-2 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder={t.chatbotPlaceholder}
              className="flex-1 text-sm px-3 py-2 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button onClick={send} className="gradient-blue text-accent-foreground p-2 rounded-md hover:opacity-90">
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatbotUI;
