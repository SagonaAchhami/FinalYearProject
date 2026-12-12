
import { useState } from "react";
import Sidebar from "../components/Sidebar";

type Message = {
  id: number;
  sender: "user" | "assistant";
  text: string;
};

const suggestedQuestions = [
  "Which scholarships fit my 3.7 GPA in the UK?",
  "How much should I budget for studying in Australia?",
  "What IELTS score do I need for a Master's degree?",
  "When should I start my Fall 2026 applications?",
];

function Counsellor() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "user",
      text: "Which scholarships fit my 3.7 GPA in the UK?",
    },
  ]);

  const [input, setInput] = useState("");
  const [sessionTitle, setSessionTitle] = useState(
    "Fall 2026 Shortlist & Budget Strategy"
  );

  const sendMessage = () => {
    const trimmedInput = input.trim();

    if (!trimmedInput) return;

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        sender: "user",
        text: trimmedInput,
      },
    ]);

    setInput("");
  };

  const startNewSession = () => {
    setMessages([]);
    setInput("");
    setSessionTitle("New Counselling Session");
  };

  const chooseQuestion = (question: string) => {
    setInput(question);
  };

  return (
    <div className="flex min-h-screen bg-[#FFFEFA] text-[#493A2D]">
      <Sidebar />

      <main className="flex min-w-0 flex-1 flex-col">
        {/* Top header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DED3] px-5 py-4 sm:px-7">
          <h1 className="text-lg font-bold text-[#543416]">
            AI Counsellor
          </h1>

          <div className="flex flex-wrap items-center gap-4">
            <p className="text-xs text-[#766D62]">
              Target: Fall 2026 • MSc Computer Science
            </p>

            <button
              onClick={startNewSession}
              className="rounded-lg bg-[#718044] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#5E6D35]"
            >
              + New Session
            </button>
          </div>
        </header>

        {/* Main content */}
        <div className="grid flex-1 content-start gap-5 p-5 lg:grid-cols-[minmax(0,1fr)_205px] lg:p-7">

          {/* Conversation panel */}
          <section className="flex min-h-[620px] flex-col overflow-hidden rounded-xl border border-[#E5DED3] bg-white">

            {/* Conversation heading */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DED3] px-5 py-4">
              <h2 className="text-sm font-semibold text-[#543416]">
                {sessionTitle}
              </h2>

              <span className="rounded-full bg-[#718044] px-3 py-1 text-[10px] font-semibold text-white">
                Profile Synced
              </span>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              {messages.length === 0 && (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#F3E8D5] text-2xl text-[#543416]">
                    ✦
                  </div>

                  <h3 className="font-semibold text-[#543416]">
                    What would you like help with?
                  </h3>

                  <p className="mt-2 max-w-sm text-xs leading-5 text-[#887E72]">
                    Ask about universities, scholarships, tuition fees,
                    applications or your study-abroad plans.
                  </p>
                </div>
              )}

              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.sender === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-3 text-xs leading-5 sm:max-w-[70%] ${
                      message.sender === "user"
                        ? "rounded-br-sm bg-[#F3E8D5] text-[#493A2D]"
                        : "rounded-bl-sm bg-[#F8F6F1] text-[#493A2D]"
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Message composer */}
            <div className="border-t border-[#E5DED3] p-4">
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  sendMessage();
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask about tuition, scholarships, SOPs, or visa timelines..."
                  className="min-w-0 flex-1 rounded-lg border border-[#DED6CA] bg-white px-3 py-3 text-xs text-[#493A2D] outline-none placeholder:text-[#A49A8E] focus:border-[#718044]"
                />

                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="rounded-lg bg-[#543416] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#704923] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Send
                </button>
              </form>

              <p className="mt-3 text-center text-[10px] text-[#A49A8E]">
                Abroguide AI responses will be enabled when the backend is connected.
              </p>
            </div>
          </section>

          {/* Suggested questions */}
          <aside className="h-fit rounded-xl border border-[#E5DED3] bg-white p-4">
            <h2 className="mb-4 text-sm font-semibold text-[#543416]">
              Suggested questions
            </h2>

            <div className="space-y-3">
              {suggestedQuestions.map((question) => (
                <button
                  key={question}
                  onClick={() => chooseQuestion(question)}
                  className="w-full rounded-lg border border-[#E5DED3] bg-[#F8F3E9] p-3 text-left text-[11px] leading-5 text-[#543416] transition hover:border-[#718044] hover:bg-[#F3E8D5]"
                >
                  {question}
                </button>
              ))}
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default Counsellor;
