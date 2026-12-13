'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';
import { sendAssistantMessage } from '@/app/lib/api';
import type { AssistantMessage } from '@/types';

const SUGGESTIONS = [
  'What projects has she built?',
  'What are her main skills?',
  'How to get in touch?',
];

const WELCOME = "Hello! I'm Vedha's engineering assistant. I can answer questions about her education at Woxsen, projects (School Management, EcoLoop, PhishLens, LSM Engine and more), skills, and contact details. What would you like to know?";

function TypingIndicator() {
  return (
    <div className="flex gap-1.5 p-3 rounded-2xl rounded-bl-sm bg-white"
      style={{ border: '1px solid rgba(0,0,0,0.08)', width: 'fit-content', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
      {[0, 0.22, 0.44].map((d, i) => (
        <span key={i} className="w-[5px] h-[5px] rounded-full"
          style={{ background: '#D1D5DB', animation: `pulse-dot 1s ${d}s ease-in-out infinite` }} aria-hidden />
      ))}
    </div>
  );
}

export default function VedhaAssistant() {
  const [open,    setOpen]    = useState(false);
  const [init,    setInit]    = useState(false);
  const [msgs,    setMsgs]    = useState<AssistantMessage[]>([]);
  const [input,   setInput]   = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef  = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs, loading]);

  useEffect(() => {
    if (open && !init) {
      setInit(true);
      setMsgs([{ id: crypto.randomUUID(), role: 'assistant', content: WELCOME, ts: Date.now() }]);
    }
    if (open) setTimeout(() => inputRef.current?.focus(), 340);
  }, [open, init]);

  const handleSendDirect = useCallback(async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: AssistantMessage = { id: crypto.randomUUID(), role: 'user', content: text.trim(), ts: Date.now() };
    setMsgs((prev) => [...prev, userMsg]);
    setLoading(true);
    try {
      const history = msgs.slice(-6).map((m) => ({ role: m.role, content: m.content }));
      const res = await sendAssistantMessage({ message: text.trim(), history });
      const reply = res.inScope
        ? res.reply
        : "I'm scoped to answer only about Vedha Sri's portfolio — projects, skills, education, and contact details.";
      setMsgs((prev) => [...prev, { id: crypto.randomUUID(), role: 'assistant', content: reply, ts: Date.now() }]);
    } catch {
      setMsgs((prev) => [...prev, { id: crypto.randomUUID(), role: 'assistant', content: "Sorry, I couldn't connect. Please try again shortly.", ts: Date.now() }]);
    } finally {
      setLoading(false);
    }
  }, [loading, msgs]);

  function handleSend() {
    if (!input.trim()) return;
    const text = input.trim();
    setInput('');
    handleSendDirect(text);
  }

  const showSuggestions = msgs.length <= 1 && !loading;

  return (
    <>
      {/* Floating button */}
      <motion.button
        className="fixed bottom-6 right-6 z-[200] w-[52px] h-[52px] rounded-2xl flex items-center justify-center text-[24px]"
        style={{
          background: open ? '#FFFFFF' : '#111111',
          border:     open ? '1px solid rgba(0,0,0,0.1)' : '1px solid #111111',
          boxShadow:  open ? '0 4px 16px rgba(0,0,0,0.1)' : '0 4px 20px rgba(0,0,0,0.25)',
          color:      open ? '#111111' : '#FFFFFF',
          lineHeight: 1,
        }}
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label={open ? 'Close Vedha Assistant' : 'Open Vedha Assistant'}
        aria-expanded={open}
      >
        {open ? <X size={20} aria-hidden /> : '🤖'}
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1,    y: 0  }}
            exit={{ opacity: 0,   scale: 0.94,  y: 14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-[86px] right-6 z-[200] w-[340px] max-h-[500px] flex flex-col rounded-2xl overflow-hidden bg-white"
            style={{ border: '1px solid rgba(0,0,0,0.1)', boxShadow: '0 20px 60px rgba(0,0,0,0.15), 0 4px 16px rgba(0,0,0,0.08)' }}
            role="dialog" aria-modal="true" aria-label="Vedha Assistant"
          >
            {/* Header */}
            <div className="flex items-center gap-2.5 px-4 py-3.5 flex-shrink-0"
              style={{ borderBottom: '1px solid rgba(0,0,0,0.07)', background: '#FAFAFA' }}>
              <div className="w-8 h-8 rounded-[9px] flex items-center justify-center text-base"
                style={{ background: '#F4F4F5', border: '1px solid rgba(0,0,0,0.07)' }} aria-hidden>🤖</div>
              <div>
                <p className="text-[13px] font-semibold" style={{ fontFamily: 'Space Grotesk', color: '#0A0A0A' }}>Vedha Assistant</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-[5px] h-[5px] rounded-full pulse-dot flex-shrink-0" style={{ background: '#10B981' }} aria-hidden />
                  <span className="text-[10px]" style={{ color: '#9CA3AF', fontFamily: 'JetBrains Mono' }}>Online · Portfolio scope</span>
                </div>
              </div>
              <button onClick={() => setOpen(false)}
                className="ml-auto w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
                style={{ color: '#9CA3AF', background: 'transparent', border: 'none', cursor: 'pointer' }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#F4F4F5')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                aria-label="Close">
                <X size={14} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-2.5"
              role="log" aria-live="polite" aria-label="Conversation"
              style={{ background: '#F8F9FA' }}>
              {msgs.map((m) => (
                <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className="max-w-[85%] px-3.5 py-2.5 text-[12px] leading-[1.65] whitespace-pre-wrap"
                    style={m.role === 'user' ? {
                      background: '#111111', color: '#FFFFFF',
                      borderRadius: '13px 13px 3px 13px',
                    } : {
                      background: '#FFFFFF', color: '#374151',
                      border: '1px solid rgba(0,0,0,0.08)',
                      borderRadius: '13px 13px 13px 3px',
                      boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
                    }}>
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && <div className="flex justify-start"><TypingIndicator /></div>}
              {showSuggestions && (
                <div className="flex flex-col gap-1.5 mt-1">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} onClick={() => handleSendDirect(s)}
                      className="text-left px-3 py-2 rounded-xl text-[12px] transition-all bg-white"
                      style={{ border: '1px solid rgba(0,0,0,0.09)', color: '#374151', fontFamily: 'DM Sans', cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
                      onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(0,0,0,0.2)')}
                      onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(0,0,0,0.09)')}>
                      {s}
                    </button>
                  ))}
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="flex items-center gap-2 px-3 py-3 flex-shrink-0 bg-white"
              style={{ borderTop: '1px solid rgba(0,0,0,0.07)' }}>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                placeholder="Ask a question..."
                aria-label="Message"
                className="flex-1 px-3 py-2 rounded-xl text-[12px] outline-none transition-all"
                style={{ background: '#F8F9FA', border: '1px solid rgba(0,0,0,0.09)', color: '#111111', fontFamily: 'DM Sans' }}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(0,0,0,0.25)')}
                onBlur={(e)  => (e.currentTarget.style.borderColor = 'rgba(0,0,0,0.09)')}
              />
              <button onClick={handleSend} disabled={!input.trim() || loading}
                className="w-8 h-8 rounded-xl flex items-center justify-center transition-all flex-shrink-0"
                style={{
                  background: input.trim() && !loading ? '#111111' : '#F4F4F5',
                  border:     '1px solid transparent',
                  color:      input.trim() && !loading ? '#FFFFFF' : '#D1D5DB',
                  cursor:     input.trim() && !loading ? 'pointer' : 'not-allowed',
                }}
                aria-label="Send message">
                <Send size={13} aria-hidden />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}