import { useState } from 'react';

const SENTENCES = [
  { role: 'Topic Sentence', text: 'Preventive maintenance significantly reduces unexpected machine downtime.', note: 'Memperkenalkan klaim utama paragraf.' },
  { role: 'Evidence / Example', text: 'For example, replacing worn bearings ahead of schedule lowers repair costs.', note: 'Memberi bukti konkret menggunakan penanda "For example".' },
  { role: 'Contrast', text: 'However, ignoring early vibration alerts can halt an entire assembly line.', note: 'Menunjukkan konsekuensi sebaliknya lewat kata "However".' },
  { role: 'Conclusion', text: 'Therefore, proactive scheduling strengthens operational reliability.', note: 'Menarik kesimpulan dari hubungan sebab-akibat sebelumnya.' },
];

const TENSES = [
  { key: 'past', label: 'Past Simple', pos: 20, formula: 'S + V2', example: 'The team analyzed the data yesterday.', desc: 'Selesai pada waktu spesifik di masa lampau.' },
  { key: 'present_perfect', label: 'Present Perfect', pos: 45, formula: 'S + have/has + V3', example: 'The team has completed three audits.', desc: 'Terjadi di masa lampau dan berdampak pada saat ini.' },
  { key: 'present', label: 'Present Simple', pos: 55, formula: 'S + V1(s/es)', example: 'Sensors monitor temperature continuously.', desc: 'Fakta umum, kebiasaan, atau rutinitas tetap.' },
  { key: 'future', label: 'Future Simple', pos: 82, formula: 'S + will + V1', example: 'The plant will expand next quarter.', desc: 'Rencana atau prediksi di masa depan.' },
];

const TONES = [
  { key: 'critical', label: 'Critical / Skeptical', score: 15, quote: '“While the proposal sounds appealing, little evidence supports its timeline.”', clue: 'little evidence supports' },
  { key: 'objective', label: 'Objective / Neutral', score: 50, quote: '“The report records a 12% rise in output across three shifts.”', clue: 'records a 12% rise' },
  { key: 'optimistic', label: 'Supportive / Optimistic', score: 85, quote: '“This promising redesign delivers remarkable efficiency gains.”', clue: 'promising, remarkable' },
];

export function LanguageVisualizer({ vizType }: { vizType: string }) {
  const [sentIdx, setSentIdx] = useState(0);
  const [ideaPick, setIdeaPick] = useState(0);
  const [toneKey, setToneKey] = useState('critical');
  const [vocabKey, setVocabKey] = useState<'volatile' | 'efficient' | 'mitigate'>('volatile');
  const [voiceMode, setVoiceMode] = useState<'active' | 'passive'>('active');
  const [turnIdx, setTurnIdx] = useState(1);
  const [tenseKey, setTenseKey] = useState('present_perfect');
  const [clauseType, setClauseType] = useState<'simple' | 'compound' | 'complex'>('complex');
  const [figKey, setFigKey] = useState<'metaphor' | 'simile' | 'personification'>('metaphor');

  if (vizType === 'lang_paragraph') {
    const active = SENTENCES[sentIdx];
    return (
      <div className="space-y-4">
        <div className="rounded-lg border border-slate-200 bg-white p-5 leading-relaxed text-sm text-slate-800 space-x-1">
          {SENTENCES.map((s, i) => (
            <button
              key={s.role}
              onClick={() => setSentIdx(i)}
              className={`inline rounded px-1.5 py-0.5 text-left transition-colors ${sentIdx === i ? 'bg-emerald-100 text-emerald-950 font-medium underline decoration-emerald-600' : 'hover:bg-slate-100'}`}
            >
              {s.text}
            </button>
          ))}
        </div>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-emerald-950">
          <div className="font-semibold">{active.role}</div>
          <p className="mt-1 text-emerald-900">{active.note}</p>
        </div>
      </div>
    );
  }

  if (vizType === 'lang_mainidea') {
    const options = [
      { label: 'Preventive maintenance strengthens operational reliability.', status: 'Tepat (Main Idea)', desc: 'Merangkum keseluruhan klaim paragraf tanpa terlalu sempit.' },
      { label: 'Bearings must be replaced before failure.', status: 'Too Narrow (Detail)', desc: 'Hanya mengutip satu contoh spesifik dari kalimat pendukung.' },
      { label: 'All global factories face bankruptcy without engineers.', status: 'Too Broad / Unsupported', desc: 'Membuat klaim berlebihan di luar cakupan teks.' },
    ];
    const picked = options[ideaPick];
    return (
      <div className="space-y-3">
        <div className="grid gap-2">
          {options.map((o, i) => (
            <button key={o.label} onClick={() => setIdeaPick(i)} className={`rounded-lg border p-3 text-left text-xs transition-colors ${ideaPick === i ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-medium' : 'border-slate-200 bg-white text-slate-700'}`}>
              {o.label}
            </button>
          ))}
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs">
          <div className="font-semibold text-slate-900">{picked.status}</div>
          <p className="mt-1 text-slate-600">{picked.desc}</p>
        </div>
      </div>
    );
  }

  if (vizType === 'lang_tone') {
    const active = TONES.find((t) => t.key === toneKey) ?? TONES[0];
    return (
      <div className="space-y-4">
        <div className="flex gap-2 flex-wrap">
          {TONES.map((t) => (
            <button key={t.key} onClick={() => setToneKey(t.key)} className={`rounded-md px-3 py-1.5 text-xs font-medium ${toneKey === t.key ? 'bg-emerald-700 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>
              {t.label}
            </button>
          ))}
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
          <div className="relative h-3 rounded-full bg-gradient-to-r from-amber-500 via-slate-300 to-emerald-600">
            <div className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-slate-900 shadow" style={{ left: `${active.score}%` }} />
          </div>
          <div className="flex justify-between text-[10px] text-slate-500"><span>Critical</span><span>Objective</span><span>Supportive</span></div>
          <blockquote className="text-sm italic text-slate-800">{active.quote}</blockquote>
          <div className="text-xs text-slate-600">Kata kunci bukti: <span className="font-semibold text-emerald-800">“{active.clue}”</span></div>
        </div>
      </div>
    );
  }

  if (vizType === 'lang_vocab') {
    const map = {
      volatile: { syn: 'unstable, unpredictable, fluctuating', ant: 'stable, steady, constant', ctx: 'Unlike the volatile market last year, this quarter was stable.' },
      efficient: { syn: 'productive, streamlined, optimal', ant: 'wasteful, sluggish, inefficient', ctx: 'An efficient workflow completes orders with minimal waste.' },
      mitigate: { syn: 'reduce, alleviate, lessen', ant: 'worsen, aggravate, intensify', ctx: 'Backup generators mitigate the risk of power outages.' },
    };
    const item = map[vocabKey];
    return (
      <div className="space-y-4">
        <div className="flex gap-2">
          {(['volatile', 'efficient', 'mitigate'] as const).map((k) => (
            <button key={k} onClick={() => setVocabKey(k)} className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize ${vocabKey === k ? 'bg-emerald-700 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>
              {k}
            </button>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2 text-xs">
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3"><div className="font-semibold text-emerald-900">Sinonim</div><p className="mt-1 text-emerald-800">{item.syn}</p></div>
          <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-3"><div className="font-semibold text-amber-900">Antonim</div><p className="mt-1 text-amber-800">{item.ant}</p></div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-700"><span className="font-semibold">Context clue:</span> {item.ctx}</div>
      </div>
    );
  }

  if (vizType === 'lang_voice') {
    return (
      <div className="space-y-4">
        <div className="inline-flex gap-1 rounded-md bg-slate-200/70 p-1">
          <button onClick={() => setVoiceMode('active')} className={`rounded px-4 py-1.5 text-xs font-medium ${voiceMode === 'active' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}>Active Voice</button>
          <button onClick={() => setVoiceMode('passive')} className={`rounded px-4 py-1.5 text-xs font-medium ${voiceMode === 'passive' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}>Passive Voice</button>
        </div>
        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-white p-5 text-sm">
          {voiceMode === 'active' ? (
            <>
              <div className="rounded border border-blue-200 bg-blue-50 px-3 py-2"><div className="text-[10px] text-blue-700">Subject (Pelaku)</div><div className="font-semibold">The engineers</div></div>
              <div className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2"><div className="text-[10px] text-emerald-700">Verb (Past)</div><div className="font-semibold">tested</div></div>
              <div className="rounded border border-amber-200 bg-amber-50 px-3 py-2"><div className="text-[10px] text-amber-700">Object (Penerima)</div><div className="font-semibold">the prototype</div></div>
            </>
          ) : (
            <>
              <div className="rounded border border-amber-200 bg-amber-50 px-3 py-2"><div className="text-[10px] text-amber-700">New Subject</div><div className="font-semibold">The prototype</div></div>
              <div className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2"><div className="text-[10px] text-emerald-700">be + V3 (Past)</div><div className="font-semibold">was tested</div></div>
              <div className="rounded border border-blue-200 bg-blue-50 px-3 py-2"><div className="text-[10px] text-blue-700">by Agent</div><div className="font-semibold">by the engineers</div></div>
            </>
          )}
        </div>
      </div>
    );
  }

  if (vizType === 'lang_conversation') {
    const turns = [
      { who: 'Speaker A', line: '“Are you joining the simulation lab at 1 PM?”', intent: 'Invitation / Inquiry' },
      { who: 'Speaker B', line: '“I still have an optimization report due at noon.”', intent: 'Indirect Refusal (menyebut hambatan waktu)' },
      { who: 'Speaker A', line: '“No problem, I will share the notes afterward.”', intent: 'Understanding & Offer' },
    ];
    return (
      <div className="space-y-2.5">
        {turns.map((t, i) => (
          <button key={i} onClick={() => setTurnIdx(i)} className={`w-full rounded-lg border p-3.5 text-left transition-colors ${turnIdx === i ? 'border-emerald-600 bg-emerald-50' : 'border-slate-200 bg-white'}`}>
            <div className="text-[11px] font-semibold text-emerald-800">{t.who}</div>
            <div className="text-sm text-slate-900">{t.line}</div>
            {turnIdx === i && <div className="mt-1.5 text-xs text-emerald-900">Intensi komunikasi: <strong>{t.intent}</strong></div>}
          </button>
        ))}
      </div>
    );
  }

  if (vizType === 'lang_tenses') {
    const active = TENSES.find((t) => t.key === tenseKey) ?? TENSES[0];
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {TENSES.map((t) => (
            <button key={t.key} onClick={() => setTenseKey(t.key)} className={`rounded-md px-3 py-1.5 text-xs font-medium ${tenseKey === t.key ? 'bg-emerald-700 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>
              {t.label}
            </button>
          ))}
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
          <div className="relative h-2 rounded bg-slate-200">
            <div className="absolute left-1/2 top-1/2 h-4 w-0.5 -translate-y-1/2 bg-slate-700" />
            <div className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-700 shadow" style={{ left: `${active.pos}%` }} />
          </div>
          <div className="flex justify-between text-[10px] text-slate-500"><span>PAST</span><span>NOW</span><span>FUTURE</span></div>
          <div className="text-xs space-y-1">
            <div className="font-mono font-semibold text-emerald-800">{active.formula}</div>
            <div className="text-sm text-slate-900 italic">{active.example}</div>
            <div className="text-slate-600">{active.desc}</div>
          </div>
        </div>
      </div>
    );
  }

  if (vizType === 'lang_structure') {
    const map = {
      simple: { title: 'Simple Sentence', parts: [{ label: 'Independent Clause', text: 'The analyst reviewed the monthly forecast.', cls: 'bg-emerald-50 border-emerald-200 text-emerald-950' }] },
      compound: {
        title: 'Compound Sentence (FANBOYS)',
        parts: [
          { label: 'Independent Clause 1', text: 'Demand rose sharply,', cls: 'bg-emerald-50 border-emerald-200 text-emerald-950' },
          { label: 'Coordinator', text: 'so', cls: 'bg-amber-50 border-amber-200 text-amber-900' },
          { label: 'Independent Clause 2', text: 'the plant added an extra shift.', cls: 'bg-emerald-50 border-emerald-200 text-emerald-950' },
        ],
      },
      complex: {
        title: 'Complex Sentence',
        parts: [
          { label: 'Dependent Clause (Subordinator)', text: 'Although raw material prices increased,', cls: 'bg-blue-50 border-blue-200 text-blue-950' },
          { label: 'Independent Clause (Main)', text: 'profit margins remained steady.', cls: 'bg-emerald-50 border-emerald-200 text-emerald-950' },
        ],
      },
    };
    const active = map[clauseType];
    return (
      <div className="space-y-4">
        <div className="flex gap-2">
          {(['simple', 'compound', 'complex'] as const).map((k) => (
            <button key={k} onClick={() => setClauseType(k)} className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize ${clauseType === k ? 'bg-emerald-700 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>{k}</button>
          ))}
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
          <div className="text-xs font-semibold text-slate-700">{active.title}</div>
          <div className="flex flex-wrap gap-2">
            {active.parts.map((p) => (
              <div key={p.label} className={`rounded-md border px-3 py-2 text-xs ${p.cls}`}>
                <div className="text-[10px] opacity-80">{p.label}</div>
                <div className="font-medium text-sm">{p.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // lang_figurative
  const figs = {
    metaphor: { expr: '“Time is a thief that steals our focus.”', literal: 'Waktu yang tidak dikelola membuat perhatian dan kesempatan hilang.', note: 'Menyamakan langsung tanpa kata like/as.' },
    simile: { expr: '“The assembly line flows like a calm river.”', literal: 'Aliran lini perakitan berjalan sangat lancar dan teratur.', note: 'Membandingkan eksplisit dengan kata like atau as.' },
    personification: { expr: '“The outdated server refused to cooperate.”', literal: 'Server lama sering mengalami gangguan dan tidak merespons.', note: 'Memberi sifat manusia pada benda mati.' },
  };
  const f = figs[figKey];
  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        {(['metaphor', 'simile', 'personification'] as const).map((k) => (
          <button key={k} onClick={() => setFigKey(k)} className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize ${figKey === k ? 'bg-emerald-700 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>{k}</button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2 text-xs">
        <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-4"><div className="font-semibold text-emerald-900">Ungkapan Figuratif</div><div className="mt-1 text-sm italic text-slate-900">{f.expr}</div></div>
        <div className="rounded-lg border border-slate-200 bg-white p-4"><div className="font-semibold text-slate-800">Makna Literal</div><div className="mt-1 text-slate-700">{f.literal}</div><div className="mt-2 text-emerald-800">{f.note}</div></div>
      </div>
    </div>
  );
}
