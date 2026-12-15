import { type FormEvent, useRef, useState } from 'react';
import { Send, ThumbsDown, ThumbsUp, X } from 'lucide-react';
import { useM4State } from '../context/M4StateContext';
import { querySportsAssistant } from '../services/ragService';
import type { RagMessage } from '../types';

const QUICK_PROMPTS = [
  'How does NIC verification work?',
  'Explain 10% commission & refunds',
  'How is coach match score calculated?',
  'What is the stock price of Apple?',
];

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<RagMessage[]>([
    {
      id: 'welcome-msg',
      role: 'assistant',
      text: 'Good morning Sanujaya,\nHow Can I Help You?',
      timestamp: 'Now',
      sources: ['Sporteo Admin Knowledge Base'],
      feedback: null,
    },
  ]);

  const { recordAiFeedback } = useM4State();
  const scrollRef = useRef<HTMLDivElement>(null);

  const sendQuestion = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: RagMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const reply = await querySportsAssistant(trimmed);
      const botMsg: RagMessage = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        ...reply,
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setLoading(false);
      setTimeout(() => {
        scrollRef.current?.scrollTo({
          top: scrollRef.current.scrollHeight,
          behavior: 'smooth',
        });
      }, 60);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const handleFeedback = (messageId: string, rating: 'up' | 'down') => {
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, feedback: rating } : m)),
    );
    recordAiFeedback(messageId, rating);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          className="flex h-[460px] w-[368px] max-w-[92vw] flex-col justify-between rounded-[36px] border-2 border-[#10b981] bg-[#111828] p-4 shadow-2xl"
          role="dialog"
          aria-label="Sporteo AI Sports Assistant"
        >
          {/* Header bar */}
          <div className="flex items-center justify-between px-2 pb-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#10b981]">
                AI Sports Assistant
              </p>
              <p className="text-[11px] text-[#96a4bb]">
                Grounded RAG · Read-only Admin Docs
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chatbot"
              className="rounded-full border border-[#263246] bg-[#090d16] p-1.5 text-[#96a4bb] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto px-1 py-1"
          >
            {messages.map((msg) => {
              const isAssistant = msg.role === 'assistant';
              const isWelcome = msg.id === 'welcome-msg';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    isAssistant ? 'items-start' : 'items-end'
                  }`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-line rounded-[18px] px-4 py-3 text-[14px] leading-snug ${
                      isWelcome
                        ? 'bg-[#10b981] font-medium text-white'
                        : isAssistant
                          ? msg.outOfScope
                            ? 'border border-amber-500/40 bg-[#090d16] text-amber-100'
                            : 'border border-[#263246] bg-[#172234] text-[#f3f7ff]'
                          : 'bg-[#05594a] text-[#f3f7ff]'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Sources + Thumbs up/down feedback */}
                  {isAssistant && !isWelcome && (
                    <div className="mt-1 flex w-full max-w-[88%] items-center justify-between gap-2 px-1">
                      <span className="truncate text-[10px] text-[#96a4bb]">
                        {msg.outOfScope
                          ? 'Out-of-scope declined'
                          : msg.sources?.join(', ')}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleFeedback(msg.id, 'up')}
                          aria-label="Helpful response"
                          className={`rounded p-1 transition ${
                            msg.feedback === 'up'
                              ? 'bg-[#10b981]/20 text-[#10b981]'
                              : 'text-[#96a4bb] hover:text-[#10b981]'
                          }`}
                        >
                          <ThumbsUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleFeedback(msg.id, 'down')}
                          aria-label="Unhelpful response"
                          className={`rounded p-1 transition ${
                            msg.feedback === 'down'
                              ? 'bg-rose-500/20 text-rose-400'
                              : 'text-[#96a4bb] hover:text-rose-400'
                          }`}
                        >
                          <ThumbsDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="inline-block rounded-[18px] border border-[#263246] bg-[#172234] px-4 py-2.5 text-xs italic text-[#96a4bb]">
                Searching S3 Vectors knowledge base...
              </div>
            )}
          </div>

          {/* Quick prompts */}
          <div className="my-2 flex gap-1.5 overflow-x-auto pb-1">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void sendQuestion(q)}
                className="shrink-0 rounded-full border border-[#263246] bg-[#090d16] px-2.5 py-1 text-[11px] text-[#96a4bb] transition hover:border-[#10b981] hover:text-[#f3f7ff]"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input pill matching Figma 230:196 */}
          <form
            onSubmit={handleSubmit}
            className="flex h-[52px] items-center gap-2 rounded-full border border-[#263246] bg-[#090d16] px-4 focus-within:border-[#10b981]"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="........Ask Questions......."
              className="flex-1 bg-transparent text-center text-[15px] italic text-white placeholder:text-[#96a4bb] focus:text-left focus:not-italic focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send question"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#10b981] text-[#090d16] transition hover:bg-[#14cf91] disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Chatbot FAB matching Figma Group 47 */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Minimize AI Sports Assistant' : 'Open AI Sports Assistant'}
        className="group relative flex h-[56px] w-[56px] items-center justify-center rounded-full shadow-lg shadow-[#10b981]/20 transition hover:scale-105 active:scale-95"
      >
        <img
          src="/assets/m4/chatbot-fab.svg"
          alt="AI Sports Assistant"
          width={67.2751}
          height={67.2751}
          className="h-[56px] w-[56px]"
        />
      </button>
    </div>
  );
}
