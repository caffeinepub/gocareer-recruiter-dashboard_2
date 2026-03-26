import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";
import { useState } from "react";
import { mockMessages } from "../mockData";

export function MessagesPage() {
  const [selected, setSelected] = useState(mockMessages[0]);
  const [input, setInput] = useState("");
  const [localMessages, setLocalMessages] = useState(mockMessages);

  const handleSend = () => {
    if (!input.trim()) return;
    const updated = localMessages.map((m) =>
      m.id === selected.id
        ? {
            ...m,
            messages: [
              ...m.messages,
              { text: input, fromRecruiter: true, time: "Now" },
            ],
            lastMessage: input,
          }
        : m,
    );
    setLocalMessages(updated);
    setSelected(updated.find((m) => m.id === selected.id)!);
    setInput("");
  };

  return (
    <div className="animate-fade-in" data-ocid="messages.page">
      <div className="mb-4">
        <h1 className="text-2xl font-bold" style={{ color: "#0F1C2B" }}>
          Messages
        </h1>
        <p className="text-sm mt-1" style={{ color: "#6B7A8D" }}>
          Stay in touch with your candidates
        </p>
      </div>

      <div
        className="bg-white rounded-2xl border overflow-hidden flex"
        style={{
          borderColor: "#E6E9EE",
          height: "calc(100vh - 240px)",
          minHeight: 500,
        }}
      >
        {/* Conversation list */}
        <div
          className="w-72 flex-shrink-0 border-r"
          style={{ borderColor: "#E6E9EE" }}
        >
          <div
            className="px-4 py-3 border-b"
            style={{ borderColor: "#E6E9EE" }}
          >
            <p className="font-semibold text-sm" style={{ color: "#0F1C2B" }}>
              Conversations
            </p>
          </div>
          <div className="overflow-y-auto h-full" data-ocid="messages.list">
            {localMessages.map((msg, idx) => (
              <button
                type="button"
                key={msg.id}
                onClick={() => setSelected(msg)}
                className="w-full flex items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-gray-50"
                style={selected.id === msg.id ? { background: "#EFF6FF" } : {}}
                data-ocid={`messages.item.${idx + 1}`}
              >
                <div className="relative flex-shrink-0">
                  <Avatar className="w-10 h-10">
                    <AvatarImage
                      src={msg.candidatePhoto}
                      alt={msg.candidateName}
                    />
                    <AvatarFallback>{msg.candidateName[0]}</AvatarFallback>
                  </Avatar>
                  {msg.unread && (
                    <div
                      className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white"
                      style={{ background: "#2F80ED" }}
                    />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p
                      className="text-sm font-semibold"
                      style={{ color: "#0F1C2B" }}
                    >
                      {msg.candidateName}
                    </p>
                    <span className="text-xs" style={{ color: "#9CA3AF" }}>
                      {msg.timestamp}
                    </span>
                  </div>
                  <p
                    className="text-xs truncate mt-0.5"
                    style={{ color: "#6B7A8D" }}
                  >
                    {msg.lastMessage}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat window */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div
            className="flex items-center gap-3 px-6 py-4 border-b"
            style={{ borderColor: "#E6E9EE" }}
          >
            <Avatar className="w-9 h-9">
              <AvatarImage
                src={selected.candidatePhoto}
                alt={selected.candidateName}
              />
              <AvatarFallback>{selected.candidateName[0]}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-sm" style={{ color: "#0F1C2B" }}>
                {selected.candidateName}
              </p>
              <p className="text-xs" style={{ color: "#22C55E" }}>
                Online
              </p>
            </div>
          </div>

          {/* Messages */}
          <div
            className="flex-1 overflow-y-auto px-6 py-4 space-y-3"
            data-ocid="messages.panel"
          >
            {selected.messages.map((msg, i) => (
              <div
                key={`${i}-${msg.time}`}
                className={`flex ${msg.fromRecruiter ? "justify-end" : "justify-start"}`}
              >
                <div
                  className="max-w-xs px-4 py-2.5 rounded-2xl text-sm"
                  style={
                    msg.fromRecruiter
                      ? {
                          background: "#2F80ED",
                          color: "white",
                          borderRadius: "18px 18px 4px 18px",
                        }
                      : {
                          background: "#F3F5F7",
                          color: "#0F1C2B",
                          borderRadius: "18px 18px 18px 4px",
                        }
                  }
                >
                  <p>{msg.text}</p>
                  <p className="text-xs mt-1 opacity-70">{msg.time}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div
            className="px-6 py-4 border-t flex gap-2"
            style={{ borderColor: "#E6E9EE" }}
          >
            <Input
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="flex-1 text-sm"
              data-ocid="messages.input"
            />
            <Button
              onClick={handleSend}
              size="sm"
              style={{ background: "#2F80ED", color: "white" }}
              data-ocid="messages.submit_button"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
