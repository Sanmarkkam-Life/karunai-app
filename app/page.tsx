"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import { ask, dailyLimit, loadChat, renderAnswer, saveChat, usedToday, type Msg } from "@/lib/karunai";
import { T, detectLang, saveLang, type Lang } from "@/lib/i18n";

export default function KarunAI() {
  const [lang, setLang] = useState<Lang>("en");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [used, setUsed] = useState(0);
  const [limit, setLimit] = useState(10);
  const end = useRef<HTMLDivElement>(null);
  const t = T[lang];

  useEffect(() => {
    setLang(detectLang());
    setMsgs(loadChat());
    setUsed(usedToday());
    setLimit(dailyLimit());
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs, busy]);

  const left = Math.max(0, limit - used);

  const send = async (text: string) => {
    const q = text.trim();
    if (!q || busy || left === 0) return;
    const next: Msg[] = [...msgs, { role: "user", content: q }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    const r = await ask(next, { resting: t.resting, offline: t.offline });
    const done: Msg[] = [...next, { role: "assistant", content: r.text, sources: r.sources }];
    // a failed answer is shown but not kept in the conversation sent next time
    setMsgs(done);
    saveChat(r.ok ? done : next);
    setUsed(usedToday());
    setBusy(false);
  };

  const switchLang = () => {
    const l: Lang = lang === "en" ? "it" : "en";
    setLang(l);
    saveLang(l);
  };

  return (
    <div className="flex h-[100dvh] flex-col">
      {/* header: the KarunAI bar of the website */}
      <header className="shrink-0 bg-card shadow-sm" style={{ paddingTop: "env(safe-area-inset-top)" }}>
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/karunai-mark.svg" alt="" className="h-10 w-10 shrink-0" />
          <div className="min-w-0 flex-1">
            <h1 className="font-read text-xl font-bold leading-tight">
              Karun<span className="text-flame">AI</span>
            </h1>
            <p className="truncate font-read text-xs italic text-flame">{t.sub}</p>
          </div>
          <button onClick={switchLang} className="rounded-full border border-line px-2.5 py-1 text-xs font-bold text-muted" aria-label="Language / Lingua">
            {lang === "en" ? "IT" : "EN"}
          </button>
          {msgs.length > 0 && (
            <button
              onClick={() => {
                setMsgs([]);
                saveChat([]);
              }}
              className="rounded-full border border-line px-2.5 py-1 text-xs font-bold text-muted"
            >
              {t.newChat}
            </button>
          )}
          <a href={t.donateUrl} target="_blank" rel="noopener" className="rounded-full bg-[#f5c125] px-3 py-1 text-xs font-bold text-[#1a1a1a] no-underline">
            {t.donate}
          </a>
        </div>
        <div className="truncate bg-[#1a1a1a] px-4 py-1.5 text-center font-read text-xs italic text-[#f5c125]">
          Arut Perum Jothi · Arut Perum Jothi · Tani Perum Karunai · Arut Perum Jothi
        </div>
      </header>

      {/* conversation */}
      <main className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-3xl space-y-4 px-4 py-4">
          {msgs.length === 0 && (
            <section className="card border-[#f5c125]/60 p-5">
              <h2 className="font-read text-xl font-bold">
                {t.welcome}
              </h2>
              <p className="reading mt-2 font-read">{t.intro}</p>
              <p className="mt-3 font-read text-sm italic text-flame">{t.purpose}</p>
              <p className="label mt-4">{t.try}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {t.starters.map((s) => (
                  <button key={s} onClick={() => send(s)} className="rounded-full border border-flame/40 bg-card px-3 py-1.5 text-left text-sm text-flame">
                    {s}
                  </button>
                ))}
              </div>
            </section>
          )}

          {msgs.map((m, i) =>
            m.role === "user" ? (
              <div key={i} className="ml-10 rounded-2xl rounded-br-md bg-gold-soft px-4 py-3 font-read sm:ml-24">
                {m.content}
              </div>
            ) : (
              <div key={i} className="mr-2 sm:mr-12">
                <div className="mb-1 flex items-center gap-1 text-xs font-bold text-flame">
                  <Icon name="flame" className="h-3.5 w-3.5" filled /> KarunAI
                </div>
                <div className="reading space-y-3 font-read [&_li]:ml-5 [&_li]:list-disc" dangerouslySetInnerHTML={{ __html: renderAnswer(m.content) }} />
                {m.sources && m.sources.length > 0 && (
                  <details className="mt-2 text-xs text-muted">
                    <summary className="cursor-pointer">
                      {t.sources} ({m.sources.length})
                    </summary>
                    <ul className="mt-1 space-y-0.5">
                      {Array.from(new Set(m.sources)).map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </details>
                )}
              </div>
            ),
          )}
          {busy && (
            <p className="flex items-center gap-2 text-sm text-muted">
              <Icon name="flame" className="h-4 w-4 animate-pulse text-flame" filled /> {t.thinking}
            </p>
          )}
          <div ref={end} />
        </div>
      </main>

      {/* question box */}
      <footer className="shrink-0 border-t border-line bg-card" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <form
          className="mx-auto flex max-w-3xl items-end gap-2 px-4 pt-2"
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            rows={input.length > 80 ? 4 : 1}
            maxLength={1500}
            disabled={left === 0}
            placeholder={left === 0 ? t.done : t.placeholder}
            className="max-h-32 min-h-[2.75rem] flex-1 resize-none rounded-2xl border border-[#f5c125]/70 bg-page px-4 py-2.5 text-ink outline-none focus:border-flame"
            aria-label={t.placeholder}
          />
          <button type="submit" disabled={busy || !input.trim() || left === 0} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-flame text-white transition active:scale-95 disabled:opacity-40" aria-label={t.send}>
            <Icon name="next" className="h-5 w-5" />
          </button>
        </form>
        <p className="mx-auto max-w-3xl px-4 pb-2 pt-1.5 text-center text-[0.68rem] leading-snug text-muted">
          {t.left(left, limit)} · {t.note} · {t.by}
        </p>
      </footer>
    </div>
  );
}
