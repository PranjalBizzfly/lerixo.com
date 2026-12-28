import { useEffect, useRef, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GREETING, QUICK_REPLIES, replyTo, type BotReply } from '../../content/askMe';
import { parseKnowledge, type Knowledge } from '../../lib/knowledge';

const REPLY_DELAY = 350;

/** Loaded when the chat is first opened, then kept. A failed load is tried again with the next message. */
let loading: Promise<Knowledge | null> | null = null;
const loadKnowledge = () => loading ??= fetch(`${import.meta.env.BASE_URL}knowledge-base.md`)
  .then(async (res) => {
    const text = res.ok ? await res.text() : '';
    if (!text.startsWith('# Lerixo')) throw new Error('knowledge-base.md is missing: run npm run kb');
    return parseKnowledge(text);
  })
  .catch((e) => { console.warn(e); loading = null; return null; });

type Message = BotReply & { id: number; from: 'bot' | 'user' };

export function AskMe({ open, setOpen, hidden }: { open: boolean; setOpen: (open: boolean) => void; hidden: boolean }) {
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: 'bot', ...GREETING }]);
  const [draft, setDraft] = useState('');
  const nextId = useRef(1);
  const timers = useRef<number[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const pill = useRef<HTMLButtonElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  useEffect(() => { if (open) void loadKnowledge(); }, [open]);
  useEffect(() => { if (open) input.current?.focus({ preventScroll: true }); }, [open]);
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [messages, open]);

  const add = (from: Message['from'], reply: BotReply) => {
    const id = nextId.current++;
    setMessages((m) => [...m, { id, from, ...reply }]);
  };
  const send = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    add('user', { text });
    const knowledge = loadKnowledge();
    timers.current.push(window.setTimeout(() => { void knowledge.then((k) => add('bot', replyTo(text, k))); }, REPLY_DELAY));
  };
  const submit = (e: FormEvent) => { e.preventDefault(); send(draft); setDraft(''); };
  const close = () => { setOpen(false); pill.current?.focus({ preventScroll: true }); };

  return (
    <div className="hw-ask" hidden={hidden}>
      {open && (
        <div id="hw-chat" className="hw-chat" role="dialog" aria-labelledby="hw-chat-title" onKeyDown={(e) => { if (e.key === 'Escape') close(); }}>
          <div className="hw-chat-head">
            <div>
              <h2 id="hw-chat-title">Ask Me Assistant</h2>
              <p><i aria-hidden />Online · automated replies</p>
            </div>
            <button type="button" className="hw-x" onClick={close} aria-label="Close chat"><X size={18} aria-hidden /></button>
          </div>
          <div ref={log} className="hw-log" role="log" aria-label="Chat messages" tabIndex={0}>
            {messages.map((m) => (
              <div key={m.id} className={`hw-msg hw-msg-${m.from}`}>
                <span className="sr-only">{m.from === 'bot' ? 'Assistant: ' : 'You: '}</span>
                {m.title && <strong className="hw-msg-title">{m.title}</strong>}
                {m.text}
                {!!m.list?.length && <ul>{m.list.map((t) => <li key={t}>{t}</li>)}</ul>}
                {m.link && (m.link.to.startsWith('mailto:')
                  ? <a href={m.link.to}>{m.link.label}</a>
                  : <Link to={m.link.to}>{m.link.label}</Link>)}
              </div>
            ))}
            {messages.length === 1 && (
              <div className="hw-quick" role="group" aria-label="Suggested questions">
                {QUICK_REPLIES.map((q) => <button key={q} type="button" onClick={() => { send(q); input.current?.focus({ preventScroll: true }); }}>{q}</button>)}
              </div>
            )}
          </div>
          <form className="hw-form" onSubmit={submit}>
            <input ref={input} value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={300} placeholder="Type a message" aria-label="Your message" autoComplete="off" />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
      <button ref={pill} type="button" className="hw-pill" onClick={() => (open ? close() : setOpen(true))} aria-expanded={open} aria-controls={open ? 'hw-chat' : undefined} aria-haspopup="dialog">
        <span aria-hidden>💬</span> Ask Me
      </button>
    </div>
  );
}
