import { withBase } from "@/lib/utils";

const projects = [
  {
    name: "Intelligent HVAC",
    repo: "github.com/JHenzi/IntelligentHVAC",
    href: withBase("/intelligent-hvac"),
    source: "https://github.com/JHenzi/IntelligentHVAC",
    status: "Public beta · GPL-3.0",
    description:
      "A Home Assistant integration that learns how your house heats and cools. It measures two numbers — how fast the house loses heat, how strong the furnace is — and works out when to start heating so you wake up warm, or when opening a window beats running the AC.",
    bullets: [
      "4.3 min average timing error, down from 128",
      "Runs locally — no cloud, no account",
      "Installable through HACS",
    ],
    accentBg: "bg-brand-green",
    accentText: "text-brand-green",
  },
  {
    name: "Health and Discovery Companion",
    repo: "github.com/JHenzi/healthlog-ml",
    href: withBase("/health-companion"),
    source: "https://github.com/JHenzi/healthlog-ml",
    status: "Early access \u00b7 AGPL-3.0",
    description:
      "Your iPhone already records sleep, heart rate, HRV, steps and mood. The Companion pulls all of it onto your own server, adds what you log yourself and the world outside \u2014 weather, daylight, holidays \u2014 and compares everything with everything. What survives a strict statistics bar comes back as a plain sentence with the evidence attached. No theory of what's good for you. Just what your own data shows.",
    bullets: [
      "106 daily series, each tested against every other, both directions",
      "Runs locally \u2014 no cloud, no account, no AI APIs",
      "Every deploy proves health data can't reach the internet",
    ],
    accentBg: "bg-brand-blue",
    accentText: "text-brand-blue",
  },
  {
    name: "Deja Vu for Obsidian",
    repo: "github.com/JHenzi/obsidian-deja-vu",
    href: withBase("/deja-vu"),
    source: "https://github.com/JHenzi/obsidian-deja-vu",
    status: "Version 1.0.2 \u00b7 MIT",
    description:
      "You've thought this before \u2014 maybe in a daily note months ago, or in entirely different words. Deja Vu is a free Obsidian plugin that brings those sentences back while you write. As you type, a side panel shows the sentences from across your vault that mean something similar to the one your cursor is in, each with the lines around it. It compares meaning, not keywords, a sentence at a time rather than whole notes.",
    bullets: [
      "In Obsidian's Community Plugins directory",
      "Runs locally \u2014 no server, no account, no API key",
      "Nothing leaves your device but a one-time 23 MB model download",
    ],
    accentBg: "bg-brand-purple",
    accentText: "text-brand-purple",
  },
];

export function OpenSource() {
  return (
    <section
      id="open-source"
      className="border-t-[3px] border-line bg-paper-2"
    >
      <div className="mx-auto max-w-[1180px] px-4 py-[70px] md:px-7">
        <div className="mx-auto mb-11 max-w-[660px] text-center">
          <div className="mono-label text-xs text-ink-soft">
            [ Open source · built for my own house ]
          </div>
          <h2 className="mt-3.5 text-[clamp(32px,4.4vw,50px)] font-extrabold leading-none tracking-[-0.02em]">
            Some of it isn't a product.
            <br />
            <span className="serif-accent text-brand-green">
              It's just published.
            </span>
          </h2>
          <p className="mt-4 text-[17px] text-ink-soft">
            Projects that started as something I needed at home, kept honest by
            running in my own house before anyone else's.
          </p>
        </div>

        <div className="grid gap-6">
          {projects.map((p) => (
            <div
              key={p.name}
              className="relative border-[3px] border-line bg-card p-6 shadow-hard-xl md:p-8"
            >
              <div
                className={`-mx-6 -mt-6 mb-6 h-2.5 border-b-[3px] border-line md:-mx-8 md:-mt-8 ${p.accentBg}`}
              />
              <div className="grid gap-7 lg:grid-cols-[1.4fr_1fr] lg:items-start">
                <div>
                  <div
                    className={`mono-label text-[11px] tracking-[0.12em] ${p.accentText}`}
                  >
                    {p.status}
                  </div>
                  <div className="mb-1 mt-3 font-serif text-[clamp(30px,3.6vw,40px)] leading-none">
                    {p.name}
                  </div>
                  <p className="mt-3 max-w-[58ch] text-[16.5px] leading-relaxed text-ink-soft">
                    {p.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={p.href}
                      className={`mono-label inline-block border-[3px] border-line px-4 py-2.5 text-xs tracking-[0.06em] text-on-accent no-underline shadow-hard transition-transform hover:translate-x-px hover:translate-y-px hover:shadow-hard-xs ${p.accentBg}`}
                    >
                      Read the write-up →
                    </a>
                    <a
                      href={p.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono-label inline-block border-[3px] border-line bg-card px-4 py-2.5 text-xs tracking-[0.06em] text-ink no-underline shadow-hard transition-transform hover:translate-x-px hover:translate-y-px hover:shadow-hard-xs"
                    >
                      Source
                    </a>
                  </div>
                </div>

                <div className="border-[3px] border-line bg-paper p-5 shadow-hard">
                  <div className="mono-label text-[11px] text-ink-soft">
                    [ At a glance ]
                  </div>
                  <ul className="mt-3 flex list-none flex-col gap-2.5 p-0 font-mono text-xs leading-relaxed text-ink">
                    {p.bullets.map((b) => (
                      <li key={b}>✦ {b}</li>
                    ))}
                  </ul>
                  <div className="mono-label mt-4 border-t-2 border-line/30 pt-3 text-[10px] text-ink-soft">
                    {p.repo}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
