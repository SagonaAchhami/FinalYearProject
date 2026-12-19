
import { useState } from "react";

function Counsellor() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);

  const suggestedQuestion =
    "Which scholarships fit my 3.7 GPA in the UK?";

  const sendMessage = () => {
    if (!message.trim()) return;

    setMessages([...messages, message.trim()]);
    setMessage("");
  };

  const newSession = () => {
    setMessages([]);
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-[#FFFEFA] text-[#493A2D]">
      {/* Header */}
      <header className="flex h-11 items-center justify-between border-b border-[#E5DED3] px-5">
        <h1 className="text-sm font-semibold">AI Counsellor</h1>

        <button
          onClick={newSession}
          className="rounded-md bg-[#718044] px-4 py-1.5 text-xs text-white hover:bg-[#5E6D38]"
        >
          + New Session
        </button>
      </header>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-[435px_210px]">

        {/* Chat Box */}
        <section className="flex h-[412px] flex-col overflow-hidden rounded-xl border border-[#DCD6CC] bg-white">

          <div className="flex h-10 items-center justify-between border-b border-[#E5DED3] px-4">
            <h2 className="text-xs font-semibold">
              Fall 2026 Shortlist & Budget Strategy
            </h2>

            <span className="rounded-full bg-[#718044] px-2.5 py-1 text-[10px] text-white">
              Profile Synced
            </span>
          </div>

          {/* Messages */}
          <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
            {messages.length === 0 ? (
              <div className="flex flex-1 items-center justify-center text-xs text-gray-500">
                Start a conversation below.
              </div>
            ) : (
              messages.map((msg, index) => (
                <div
                  key={index}
                  className="ml-auto max-w-[85%] rounded-lg bg-[#F3E8D5] px-3 py-2 text-xs"
                >
                  {msg}
                </div>
              ))
            )}
          </div>

          {/* Message Input */}
          <div className="flex gap-2 border-t border-[#E5DED3] p-3">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              placeholder="Ask about tuition, scholarships, SOPs, or visa timelines..."
              className="min-w-0 flex-1 rounded-lg border border-[#DCD6CC] px-3 py-2 text-xs outline-none focus:border-[#718044]"
            />

            <button
              onClick={sendMessage}
              className="rounded-lg bg-[#543416] px-4 text-xs text-white hover:bg-[#402710]"
            >
              Send
            </button>
          </div>
        </section>

        {/* Suggested Questions */}
        <aside className="h-fit rounded-xl border border-[#DCD6CC] bg-white p-4">
          <h2 className="mb-3 text-xs font-semibold">
            Suggested questions
          </h2>

          <button
            onClick={() => setMessage(suggestedQuestion)}
            className="w-full rounded-lg border border-[#DCD6CC] bg-[#F8F3EA] p-2 text-left text-[11px] hover:bg-[#F3E8D5]"
          >
            {suggestedQuestion}
          </button>
        </aside>

      </div>
    </div>
  );
}

export default Counsellor;
