import { useMemo, useState } from 'react';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import type { MenuItem } from '../types';

type Props = { menu: MenuItem[] };

export default function CafeAI({ menu }: Props) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [reply, setReply] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const suggestions = useMemo(() => ['Veg meal under ₹150', 'What is quick?', 'Suggest something popular'], []);

  async function ask(text = message) {
    const prompt = text.trim();
    if (!prompt || busy) return;
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/cafe-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: prompt, menu }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'CafeAI is unavailable.');
      setReply(data.reply || 'I could not find a recommendation.');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'CafeAI is unavailable.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {open && (
        <section className="fixed bottom-40 right-4 z-[70] w-[min(380px,calc(100vw-2rem))] overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-2xl sm:bottom-28 sm:right-6">
          <header className="flex items-center justify-between bg-[#2D342E] px-4 py-3 text-white">
            <div className="flex items-center gap-2"><Bot className="h-5 w-5 text-[#D4A373]" /><div><p className="font-semibold">CafeAI</p><p className="text-[11px] text-stone-300">Recommendations from the live menu</p></div></div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close CafeAI"><X className="h-5 w-5" /></button>
          </header>
          <div className="max-h-80 space-y-3 overflow-y-auto p-4">
            {!reply && <div className="rounded-2xl bg-stone-50 p-3 text-sm text-stone-600">Ask me what to eat, set a budget, or tell me a preference. I only recommend items from Tech Cafe's available menu.</div>}
            {reply && <div className="rounded-2xl bg-emerald-50 p-3 text-sm leading-6 text-stone-700">{reply}</div>}
            {error && <div className="rounded-2xl bg-red-50 p-3 text-sm text-red-700">{error}</div>}
            <div className="flex flex-wrap gap-2">{suggestions.map((item) => <button key={item} type="button" onClick={() => void ask(item)} className="rounded-full border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-600 hover:bg-stone-50">{item}</button>)}</div>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); void ask(); }} className="flex gap-2 border-t border-stone-100 p-3">
            <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Ask CafeAI…" aria-label="Ask CafeAI" className="min-w-0 flex-1 rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#4A5D4E]" />
            <button disabled={busy || !message.trim()} type="submit" aria-label="Send" className="rounded-xl bg-[#4A5D4E] px-3 text-white disabled:opacity-50"><Send className="h-4 w-4" /></button>
          </form>
        </section>
      )}
      <button type="button" onClick={() => setOpen((value) => !value)} className="fixed bottom-24 right-4 z-[69] flex items-center gap-2 rounded-full bg-[#2D342E] px-4 py-3 text-sm font-bold text-white shadow-xl transition hover:scale-[1.02] sm:bottom-6 sm:right-6" aria-label="Open CafeAI"><Sparkles className="h-4 w-4 text-[#D4A373]" /> CafeAI</button>
    </>
  );
}
