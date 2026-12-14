import type { Metadata } from "next";
import { ArrowRight, Check, X } from "lucide-react";
import { Mark, Logo } from "@/components/brand-mark";
import { Eyebrow, LedgerRow, Plate, Stamp } from "@/components/signature";
import { brand } from "@/lib/brand";
import { getDictionary } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.footer.brand };
}

type Step = [token: string, hex: string, note?: string];

const ramps: { name: string; role: string; steps: Step[] }[] = [
  {
    name: "Tea",
    role: "Interactive colour: links, primary buttons, focus, success. Named for the hill-country estates.",
    steps: [
      ["10", "#e6f4ee"], ["20", "#c2e3d4"], ["30", "#93cdb3"], ["40", "#5fb08e"], ["50", "#2f9170"],
      ["60", "#0f7356", "interactive"], ["70", "#0b5a43", "hover"], ["80", "#084332"], ["90", "#052e22"], ["100", "#031c15", "UI shell"],
    ],
  },
  {
    name: "Marigold",
    role: "Signature highlight: the road line, active states, the sell callout, rear plates. Named for three-wheeler canopies and temple flowers.",
    steps: [["10", "#fff6e0"], ["20", "#ffe6a8"], ["30", "#fdd06b"], ["40", "#f7b52c", "signature"], ["50", "#d9960b"], ["60", "#8f6004", "text on light"]],
  },
  {
    name: "Graphite",
    role: "Neutrals with a hint of green, replacing cool grey: backgrounds, borders, body text.",
    steps: [
      ["10", "#f3f5f4", "background"], ["20", "#d4dad7", "borders"], ["30", "#b9c1bd"], ["40", "#929c98"], ["50", "#626c68", "secondary text"],
      ["60", "#535c58"], ["70", "#3e4643"], ["80", "#2a312e"], ["90", "#181d1b", "text"], ["100", "#0f1312"],
    ],
  },
  { name: "Lanka red", role: "Errors, price drops, low inspection scores. Used sparingly.", steps: [["10", "#fdecea"], ["50", "#e0483f"], ["60", "#c8312a", "error"], ["70", "#a1241e"]] },
];

function lum(hex: string) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

const names = [
  { name: "Ratha", verdict: "Chosen", why: "රථ is the everyday Sinhala word inside “මෝටර් රථ” and “ත්‍රිරෝද රථ”; ரதம் is the Tamil chariot. Two syllables, easy in English, and it covers bikes to lorries." },
  { name: "Yathra", verdict: "Considered", why: "“Journey” in both languages and warm, but already common across travel and transport businesses." },
  { name: "Chakra", verdict: "Considered", why: "“Wheel” is strong, but generic and heavily used, with religious and political associations." },
  { name: "Thirasara", verdict: "Considered", why: "“Sustainable” suits a second-hand marketplace, but it is long and hard to say in Tamil and English." },
];

// Sinhala and Tamil are written, not translated: literal first drafts vs. what people actually say.
const localise: { lang: "si" | "ta"; literal: string; natural: string; why: string }[] = [
  { lang: "si", literal: "භාවිත කළ වාහන. අවංකව පරීක්ෂා කළ.", natural: "හැම වාහනයකටම කතාවක් තියෙනවා. අපි කිසිම දෙයක් හංගන්නේ නෑ.", why: "A promise in everyday spoken Sinhala, not a label in formal written Sinhala." },
  { lang: "si", literal: "ලක්ෂ්‍ය 150ක පරීක්ෂාව · දින 7ක හුවමාරුව", natural: "තැන් 150ක පරීක්ෂාව · හිත වෙනස් වුණොත් දවස් 7ක්", why: "“තැන්” and “හිත වෙනස් වුණොත්” are how a mechanic or a friend would say it." },
  { lang: "si", literal: "තහවුරු කළ ලේඛන", natural: "ලියකියවිලි නිරවුල්", why: "“නිරවුල්” is the word buyers already use for a clean title." },
  { lang: "ta", literal: "பயன்படுத்திய வாகனங்கள். நேர்மையாகப் பரிசோதித்தவை.", natural: "ஒவ்வொரு வாகனத்துக்கும் ஒரு கதை உண்டு. நாங்கள் எதையும் மறைப்பதில்லை.", why: "Same idea as the Sinhala, written as natural Tamil, not a word swap." },
  { lang: "ta", literal: "பயன்படுத்திய · காப்பீடு · வருமான உரிமம்", natural: "பாவித்த · காப்புறுதி · வருமான அனுமதிப்பத்திரம்", why: "Sri Lankan Tamil terms, as used in local classifieds and at the RMV." },
];

const voice = [
  { do: "This Aqua has 88% battery health — tested on 12 Nov.", dont: "Amazing hybrid in mint condition!!!" },
  { do: "Lease from Rs 41,200 a month over 5 years at 14.5%.", dont: "Low monthly payments available*" },
  { do: "One scratch on the rear bumper. Photo below.", dont: "Minor cosmetic imperfections may exist." },
];

export default async function BrandBook() {
  const { lang, t } = await getDictionary();
  return (
    <div lang="en">
      {/* Leadspace */}
      <section className="bg-brand-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
          {t.blueprint.notice && <p lang={lang} className="mb-8 border-l-4 border-accent-400 bg-white/5 px-4 py-3 text-sm text-slate-200">{t.blueprint.notice}</p>}
          <p className="font-mono text-xs text-accent-300">Brand book · v0.1 · working name</p>
          <div className="mt-8 flex flex-wrap items-end gap-x-10 gap-y-6">
            <Mark className="size-24 sm:size-32" />
            <div>
              <p className="text-6xl leading-none font-light sm:text-8xl">{brand.wordmark}</p>
              <p className="mt-4 font-mono text-sm text-accent-400">
                <span lang="si">{brand.native.si}</span> · <span lang="ta">{brand.native.ta}</span> · vehicle · chariot
              </p>
            </div>
          </div>
          <p className="mt-10 max-w-2xl text-lg text-slate-300 sm:text-xl">
            A used-vehicle dealership for Sri Lanka that tells the truth about every bike, three-wheeler and car it sells. The brand is a checked wheel and a
            road-marking yellow line, set on IBM&rsquo;s open-source Carbon design language with a palette of our own.
          </p>
        </div>
        <div className="road-line" aria-hidden />
      </section>

      <div className="mx-auto max-w-7xl space-y-20 px-4 py-14">
        {/* 01 Name */}
        <section>
          <Eyebrow n={1}>Name</Eyebrow>
          <h2 className="mt-3 text-3xl font-light">One word, in three languages</h2>
          <div className="mt-8 grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-3">
            {[
              { w: brand.native.si, l: "si", m: "ratha — vehicle, carriage", e: "මෝටර් රථ · ත්‍රිරෝද රථ" },
              { w: brand.native.ta, l: "ta", m: "ratham — chariot", e: "தேர் · ரதம்" },
              { w: brand.wordmark, l: "en", m: "Ratha — the name customers say", e: "ratha.lk (pending check)" },
            ].map((n) => (
              <div key={n.l} className="bg-sheet p-6">
                <p lang={n.l} className="text-5xl font-light text-brand-700">{n.w}</p>
                <p className="mt-6 text-sm">{n.m}</p>
                <p lang={n.l} className="mt-1 font-mono text-xs text-slate-500">{n.e}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[560px] border border-slate-200 bg-sheet text-sm">
              <thead>
                <tr><th className="th w-40">Name</th><th className="th w-32">Status</th><th className="th">Reasoning</th></tr>
              </thead>
              <tbody>
                {names.map((n) => (
                  <tr key={n.name}>
                    <td className="td text-ink">{n.name}</td>
                    <td className="td">
                      <span className={`chip ${n.verdict === "Chosen" ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-700"}`}>{n.verdict}</span>
                    </td>
                    <td className="td">{n.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 border-l-4 border-stamp bg-sheet px-4 py-3 text-sm text-slate-700">
            <b className="font-semibold">Working name.</b> Trademark searches (NIPO Sri Lanka, WIPO Global Brand Database), the .lk domain and social handles
            are not cleared yet. Every brand value lives in <code className="font-mono text-xs">src/lib/brand.ts</code> and the dictionaries, so a rename is a small change.
          </p>
        </section>

        {/* 02 Mark */}
        <section>
          <Eyebrow n={2}>Mark</Eyebrow>
          <h2 className="mt-3 text-3xl font-light">A wheel that has been checked</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            A ring for the wheel, with a Marigold inspection tick that leaves the rim like a road. It reads as “vehicle” and “checked” at 16px and works for
            every vehicle type, from bikes to lorries.
          </p>
          <div className="mt-8 grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            <figure className="grid place-items-center bg-sheet p-10"><Mark className="size-28" /><figcaption className="mt-6 font-mono text-xs text-slate-500">App icon · Tea 60 tile</figcaption></figure>
            <figure className="grid place-items-center bg-brand-950 p-10 text-white"><Logo dark className="scale-150" /><figcaption className="mt-10 font-mono text-xs text-slate-400">Logo on UI shell</figcaption></figure>
            <figure className="grid place-items-center bg-sheet p-10"><Logo className="scale-150" /><figcaption className="mt-10 font-mono text-xs text-slate-500">Logo on light</figcaption></figure>
            <figure className="grid place-items-center bg-accent-400 p-10 text-brand-950"><Mark tile={false} className="size-28" /><figcaption className="mt-6 font-mono text-xs text-brand-900">Single colour · no tile</figcaption></figure>
          </div>
          <ul className="mt-6 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
            <li className="flex gap-2"><Check className="size-4 shrink-0 text-brand-600" aria-hidden /> Minimum size 16px; clear space equal to the ring&rsquo;s stroke on every side.</li>
            <li className="flex gap-2"><Check className="size-4 shrink-0 text-brand-600" aria-hidden /> Square tile only: no rounded corners, outlines, shadows or gradients.</li>
            <li className="flex gap-2"><X className="size-4 shrink-0 text-stamp" aria-hidden /> Don&rsquo;t recolour the tick, rotate the mark or set the wordmark in another typeface.</li>
            <li className="flex gap-2"><X className="size-4 shrink-0 text-stamp" aria-hidden /> Don&rsquo;t put the mark on photos without a solid tile behind it.</li>
          </ul>
        </section>

        {/* 03 Colour */}
        <section>
          <Eyebrow n={3}>Colour</Eyebrow>
          <h2 className="mt-3 text-3xl font-light">Tea, Marigold and Graphite</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Carbon&rsquo;s 10–100 step structure with our own hues in place of IBM blue and cool grey. Interactive is Tea 60 (5.8:1 on white); every text step used on Graphite 10 passes 4.5:1; Marigold is for
            highlights, never for text on white.
          </p>
          <div className="mt-8 space-y-8">
            {ramps.map((r) => (
              <div key={r.name}>
                <div className="flex flex-wrap items-baseline gap-x-4">
                  <h3 className="text-xl">{r.name}</h3>
                  <p className="text-sm text-slate-500">{r.role}</p>
                </div>
                <ol className="mt-3 grid grid-cols-2 border border-slate-200 sm:grid-cols-5 lg:grid-cols-10">
                  {r.steps.map(([s, hex, note]) => (
                    <li key={s} className={`flex min-h-28 flex-col justify-between p-3 font-mono text-xs ${lum(hex) > 0.3 ? "text-ink" : "text-white"}`} style={{ background: hex }}>
                      <span>{r.name} {s}</span>
                      <span>
                        {note && <span className="block font-sans">{note}</span>}
                        {hex}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* 04 Type */}
        <section>
          <Eyebrow n={4}>Type</Eyebrow>
          <h2 className="mt-3 text-3xl font-light">IBM Plex, with Noto for Sinhala and Tamil</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Plex Sans for everything Latin, Plex Mono for numbers that matter (stock numbers, scores, overlines), Noto Sans Sinhala and Noto Sans Tamil as
            matched fallbacks. All are open-source (SIL Open Font Licence) and self-hosted.
          </p>
          <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
            {[
              { meta: "Plex Sans Light · 60/1.1", el: <p className="text-5xl leading-[1.1] font-light sm:text-6xl">Every vehicle has a story.</p> },
              { meta: "Plex Sans SemiBold · Marigold", el: <p className="text-3xl font-semibold text-accent-600 sm:text-4xl">We tell you all of it.</p> },
              { meta: "Plex Sans Regular · 16/1.5", el: <p className="max-w-2xl">Before you even ask, our mechanics check 150 points and put every scratch, repair and past owner in writing.</p> },
              { meta: "Plex Mono · numbers", el: <p className="font-mono text-2xl">CMB-1004 · 96/100 · Rs 8,950,000</p> },
              { meta: "Noto Sans Sinhala", el: <p lang="si" className="text-3xl font-light">හැම වාහනයකටම කතාවක් තියෙනවා.</p> },
              { meta: "Noto Sans Tamil", el: <p lang="ta" className="text-3xl font-light">ஒவ்வொரு வாகனத்துக்கும் ஒரு கதை உண்டு.</p> },
            ].map((s) => (
              <div key={s.meta} className="grid gap-2 py-6 md:grid-cols-[14rem_1fr] md:items-baseline">
                <p className="font-mono text-xs text-slate-500">{s.meta}</p>
                <div className="min-w-0">{s.el}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 05 Signature elements */}
        <section>
          <Eyebrow n={5}>Signature elements</Eyebrow>
          <h2 className="mt-3 text-3xl font-light">Borrowed from the road</h2>
          <div className="mt-8 grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-sheet p-6">
              <div className="flex flex-wrap gap-3"><Plate>CMB-1004</Plate><Plate rear>CAx-••21</Plate></div>
              <p className="mt-6 text-lg">Number plates</p>
              <p className="mt-1 text-sm text-slate-600">Stock numbers on a white front plate, registration numbers on a yellow rear plate.</p>
            </div>
            <div className="bg-sheet p-6">
              <div className="flex gap-2"><Stamp score={96} label="checked" /><Stamp score={84} label="checked" /><Stamp score={72} label="checked" /></div>
              <p className="mt-6 text-lg">Score tile</p>
              <p className="mt-1 text-sm text-slate-600">The 150-point inspection score: Tea from 90, Marigold from 80, Lanka red below.</p>
            </div>
            <div className="bg-sheet p-6">
              <div className="road-line mt-5" aria-hidden />
              <p className="mt-9 text-lg">The road line</p>
              <p className="mt-1 text-sm text-slate-600">A 4px Marigold bar, like a road edge marking. It closes the UI shell and marks active tabs and key panels.</p>
            </div>
            <div className="bg-sheet p-6">
              <Eyebrow n={1} />
              <p className="mt-6 text-lg">Numbered overline</p>
              <p className="mt-1 text-sm text-slate-600">Mono section numbers with a short Marigold rule, like kilometre posts.</p>
            </div>
            <div className="bg-sheet p-6">
              <dl className="border-t border-slate-200">
                <LedgerRow label="Mileage" value="42,100 km" />
                <LedgerRow label="Registration" value={<Plate rear>CAx-••21</Plate>} />
              </dl>
              <p className="mt-6 text-lg">Structured list</p>
              <p className="mt-1 text-sm text-slate-600">Specs read like a ledger: label, value, hairline. No cards inside cards.</p>
            </div>
            <div className="bg-sheet p-6">
              <div className="flex flex-col gap-px">
                <span className="btn-primary">Reserve online <ArrowRight className="size-4" aria-hidden /></span>
                <span className="btn-accent">Sell your vehicle <ArrowRight className="size-4" aria-hidden /></span>
              </div>
              <p className="mt-6 text-lg">48px buttons</p>
              <p className="mt-1 text-sm text-slate-600">Square, with the label on the left and an arrow on the right. Tea for actions, Marigold for the one signature CTA per page.</p>
            </div>
          </div>
        </section>

        {/* 06 Voice */}
        <section>
          <Eyebrow n={6}>Voice</Eyebrow>
          <h2 className="mt-3 text-3xl font-light">Specific, plain, trilingual</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            We sound like a mechanic you trust: numbers over adjectives, faults stated before they&rsquo;re found, and every customer-facing line written in
            Sinhala, Tamil and English (not translated from English at the last minute).
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[560px] border border-slate-200 bg-sheet text-sm">
              <thead><tr><th className="th">We say</th><th className="th">We don&rsquo;t say</th></tr></thead>
              <tbody>
                {voice.map((v) => (
                  <tr key={v.do}>
                    <td className="td"><span className="flex gap-2"><Check className="size-4 shrink-0 text-brand-600" aria-hidden />{v.do}</span></td>
                    <td className="td text-slate-500"><span className="flex gap-2"><X className="size-4 shrink-0 text-stamp" aria-hidden />{v.dont}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Writing in Sinhala and Tamil */}
        <section className="-mt-12">
          <h3 className="text-xl">Write it, don&rsquo;t translate it</h3>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Each language gets the same idea in the words its own speakers would use. Native-speaker review is still required before launch.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] border border-slate-200 bg-sheet text-sm">
              <thead><tr><th className="th">Word for word</th><th className="th">Natural</th><th className="th w-[30%]">Why</th></tr></thead>
              <tbody>
                {localise.map((l) => (
                  <tr key={l.natural}>
                    <td lang={l.lang} className="td text-slate-500"><span className="flex gap-2"><X className="size-4 shrink-0 text-stamp" aria-hidden />{l.literal}</span></td>
                    <td lang={l.lang} className="td text-ink"><span className="flex gap-2"><Check className="size-4 shrink-0 text-brand-600" aria-hidden />{l.natural}</span></td>
                    <td className="td text-slate-500">{l.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 07 System */}
        <section>
          <Eyebrow n={7}>Design system</Eyebrow>
          <h2 className="mt-3 text-3xl font-light">Carbon, re-coloured</h2>
          <dl className="mt-6 max-w-3xl border-t border-slate-200">
            <LedgerRow label="Foundation" value="Carbon Design System (open source, Apache 2.0): 2x grid, 48px controls, flat tiles, square corners" />
            <LedgerRow label="Our layer" value="Tea / Marigold / Graphite / Lanka red ramps, plates, score tiles, road line" />
            <LedgerRow label="Not used" value="IBM logos, IBM Blue, IBM product names or imagery" />
            <LedgerRow label="Tokens" value={<code className="font-mono text-xs">src/app/globals.css · src/lib/brand.ts</code>} />
            <LedgerRow label="Accessibility" value="WCAG 2.2 AA contrast for text, 2px focus ring, 48px touch targets" />
          </dl>
        </section>
      </div>
    </div>
  );
}
