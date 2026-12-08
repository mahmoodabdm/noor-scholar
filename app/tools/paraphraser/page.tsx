'use client';

import React, { useState } from 'react';
import { RefreshCw, Copy, Check, Sparkles } from 'lucide-react';

type Mode = 'formal' | 'concise' | 'fluent';

const SYNONYM_POOLS: Record<string, string[]> = {
  'a lot of': ['numerous', 'a substantial number of', 'many'],
  'in order to': ['to', 'so as to'],
  'due to the fact that': ['because', 'since', 'given that'],
  'look at': ['examine', 'analyze', 'investigate'],
  'looks at': ['examines', 'analyzes', 'investigates'],
  'looked at': ['examined', 'analyzed', 'investigated'],
  'find out': ['determine', 'establish', 'ascertain'],
  'show': ['demonstrate', 'illustrate', 'indicate'],
  'shows': ['demonstrates', 'illustrates', 'indicates'],
  'showed': ['demonstrated', 'illustrated', 'indicated'],
  'use': ['employ', 'utilize', 'apply'],
  'uses': ['employs', 'utilizes', 'applies'],
  'used': ['employed', 'utilized', 'applied'],
  'using': ['employing', 'utilizing', 'applying'],
  'important': ['significant', 'essential', 'critical'],
  'big': ['substantial', 'considerable', 'major'],
  'small': ['limited', 'minor', 'modest'],
  'many': ['numerous', 'several', 'multiple'],
  'get': ['obtain', 'acquire', 'derive'],
  'got': ['obtained', 'acquired', 'derived'],
  'find': ['identify', 'observe', 'detect'],
  'found': ['identified', 'observed', 'detected'],
  'finds': ['identifies', 'observes', 'detects'],
  'need': ['require', 'necessitate'],
  'needs': ['requires', 'necessitates'],
  'needed': ['required', 'necessitated'],
  'make': ['generate', 'produce', 'create'],
  'makes': ['generates', 'produces', 'creates'],
  'made': ['generated', 'produced', 'created'],
  'about': ['regarding', 'concerning', 'with respect to'],
  'also': ['furthermore', 'additionally', 'moreover'],
  'but': ['however', 'nevertheless', 'conversely'],
  'so': ['therefore', 'consequently', 'thus'],
  'because': ['since', 'as', 'given that'],
  'very': ['highly', 'particularly', 'notably'],
  'really': ['substantially', 'notably', 'genuinely'],
  'good': ['effective', 'beneficial', 'favorable'],
  'bad': ['detrimental', 'problematic', 'adverse'],
  'thing': ['factor', 'element', 'aspect'],
  'things': ['factors', 'elements', 'aspects'],
  'way': ['approach', 'method', 'manner'],
  'ways': ['approaches', 'methods', 'strategies'],
  'people': ['individuals', 'participants', 'respondents'],
  'study': ['investigation', 'analysis', 'research'],
  'studies': ['investigations', 'analyses', 'research works'],
  'paper': ['article', 'manuscript', 'study'],
  'idea': ['concept', 'notion', 'proposition'],
  'ideas': ['concepts', 'notions', 'propositions'],
  'change': ['alter', 'modify', 'shift'],
  'changes': ['alters', 'modifies', 'shifts'],
  'changed': ['altered', 'modified', 'shifted'],
  'improve': ['enhance', 'strengthen', 'advance'],
  'improves': ['enhances', 'strengthens', 'advances'],
  'improved': ['enhanced', 'strengthened', 'advanced'],
};

const FORMAL_OPENERS = [
  'Evidence indicates that ',
  'Research suggests that ',
  'Notably, ',
  'In academic contexts, ',
];

function applyGrammarSafePhrases(text: string): string {
  let s = text;
  // "help(s/ed) [pronoun/noun] [base verb]" -> "assist(s/ed) [pronoun/noun] in [verb-ing]"
  s = s.replace(
    /\b(help|helps|helped)\s+(them|us|students|researchers|authors|writers|users|individuals)\s+(write|learn|understand|find|create|analyze|develop|improve)\b/gi,
    (_, verb, obj, action) => {
      const v =
        verb.toLowerCase() === 'helps'
          ? 'assists'
          : verb.toLowerCase() === 'helped'
            ? 'assisted'
            : 'assist';
      const gerund = action.toLowerCase().endsWith('e')
        ? `${action.toLowerCase().slice(0, -1)}ing`
        : `${action.toLowerCase()}ing`;
      const formattedVerb = verb[0] === verb[0].toUpperCase() ? v[0].toUpperCase() + v.slice(1) : v;
      return `${formattedVerb} ${obj} in ${gerund}`;
    }
  );
  // Remaining standalone "help" -> "support"
  s = s.replace(/\bhelp\b/gi, (m) => (m[0] === 'H' ? 'Support' : 'support'));
  s = s.replace(/\bhelps\b/gi, (m) => (m[0] === 'H' ? 'Supports' : 'supports'));
  s = s.replace(/\bhelped\b/gi, (m) => (m[0] === 'H' ? 'Supported' : 'supported'));
  return s;
}

function restructureClause(sentence: string, mode: Mode): string {
  let s = sentence;

  // First-person academic conversions
  s = s.replace(/^We\s+(demonstrate|show|identify|find|observe|argue)\s+that\s+/i, (_, v) => {
    return `This investigation ${v.toLowerCase().endsWith('s') ? v.toLowerCase() : `${v.toLowerCase()}s`} that `;
  });
  s = s.replace(/^I\s+think\s+(that\s+)?/i, 'It is argued that ');
  s = s.replace(/^It\s+is\s+important\s+to\s+/i, mode === 'concise' ? 'Researchers must ' : 'It is essential to ');

  // Flip "X because Y." -> "Because Y, X." in formal/fluent modes when clean single clause
  if (mode !== 'concise' && !s.includes(',') && /\bbecause\b/i.test(s)) {
    const match = s.match(/^(.+?)\s+because\s+(.+?)([.!?])$/i);
    if (match && match[1].split(' ').length >= 3 && match[2].split(' ').length >= 3) {
      const mainClause = match[1][0].toLowerCase() + match[1].slice(1);
      const reasonClause = match[2];
      const punct = match[3];
      s = `Given that ${reasonClause}, ${mainClause}${punct}`;
    }
  }

  return s;
}

function replaceSynonymsWithRotation(text: string, mode: Mode, usageCounts: Record<string, number>): string {
  let out = text;
  const keys = Object.keys(SYNONYM_POOLS).sort((a, b) => b.length - a.length);

  for (const key of keys) {
    if (mode === 'concise' && ['also', 'but', 'so', 'because', 'many'].includes(key)) {
      continue;
    }
    const regex = new RegExp(`\\b${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
    out = out.replace(regex, (match) => {
      const pool = SYNONYM_POOLS[key];
      const count = usageCounts[key] || 0;
      usageCounts[key] = count + 1;
      const replacement = pool[count % pool.length];

      if (match[0] === match[0].toUpperCase()) {
        return replacement[0].toUpperCase() + replacement.slice(1);
      }
      return replacement;
    });
  }
  return out;
}

function paraphraseUserText(input: string, mode: Mode): string {
  const sentences = input
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const usageCounts: Record<string, number> = {};

  const transformed = sentences.map((sentence, idx) => {
    let s = applyGrammarSafePhrases(sentence);
    s = restructureClause(s, mode);
    s = replaceSynonymsWithRotation(s, mode, usageCounts);

    if (mode === 'formal') {
      if (
        idx === 0 &&
        !/^(This|It|The|Furthermore|However|Therefore|In|According|Based|Given|Research|Evidence|Notably)/i.test(s)
      ) {
        const opener = FORMAL_OPENERS[idx % FORMAL_OPENERS.length];
        s = `${opener}${s[0].toLowerCase() + s.slice(1)}`;
      }
    }

    if (mode === 'concise') {
      s = s.replace(/\b(in order to)\b/gi, 'to');
      s = s.replace(/\b(due to the fact that)\b/gi, 'because');
      s = s.replace(/\b(a substantial number of)\b/gi, 'many');
      s = s.replace(/\b(with respect to)\b/gi, 'regarding');
      s = s.replace(/\b(it is evident that|it is important to note that)\b/gi, '');
      s = s.replace(/\s{2,}/g, ' ').trim();
      if (s.length > 0) {
        s = s[0].toUpperCase() + s.slice(1);
      }
    }

    if (mode === 'fluent') {
      s = s.replace(/^This investigation /i, 'In this investigation, ');
      if (idx > 0 && !/^(However|Therefore|Furthermore|Additionally|Given|In|Thus|Consequently)/i.test(s)) {
        s = `Additionally, ${s[0].toLowerCase() + s.slice(1)}`;
      }
    }

    return s.trim();
  });

  return transformed.join(' ');
}

export default function ParaphraserPage() {
  const [inputText, setInputText] = useState('');
  const [mode, setMode] = useState<Mode>('formal');
  const [outputText, setOutputText] = useState('');
  const [copied, setCopied] = useState(false);
  const [wordCount, setWordCount] = useState(0);

  const sampleText =
    'Many studies show that students use AI tools to help them write. It is important to cite sources because plagiarism is bad for academic work.';

  const handleParaphrase = () => {
    const textToUse = inputText.trim() || sampleText;
    const result = paraphraseUserText(textToUse, mode);
    setOutputText(result);
    setWordCount(result.split(/\s+/).filter(Boolean).length);
  };

  const handleCopy = async () => {
    if (!outputText) return;
    try {
      await navigator.clipboard.writeText(outputText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold mb-4">
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Scientific Writing Assistant</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Free Academic Paraphraser for Researchers
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600">
          Paste your own sentences to restructure clauses and refine academic vocabulary directly in your browser.
        </p>
        <p className="mt-2 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
          Rule-based academic rewriting helper. Always verify meaning and cite your original source.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs mb-10 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tone &amp; Mode:</span>
            <div className="flex gap-1.5 p-1 bg-slate-100 rounded-xl">
              {(['formal', 'concise', 'fluent'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition-all capitalize cursor-pointer ${
                    mode === m ? 'bg-emerald-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {m === 'formal' ? 'Formal Academic' : m === 'concise' ? 'Concise / Tight' : 'Fluent / Natural'}
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setInputText(sampleText)}
            className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
          >
            Insert Sample Text
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-500">
              <span className="font-semibold">Your Original Text</span>
              <span>{inputText.length} chars</span>
            </div>
            <textarea
              rows={7}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste YOUR draft sentences here..."
              className="w-full p-4 text-sm bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:border-emerald-500 focus:outline-none transition-all resize-none leading-relaxed"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-500">
              <span className="font-semibold text-emerald-700">Paraphrased Version {wordCount > 0 && `• ${wordCount} words`}</span>
              {outputText && (
                <button onClick={handleCopy} className="inline-flex items-center gap-1 text-slate-600 hover:text-emerald-700 font-semibold cursor-pointer">
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              )}
            </div>
            <div className="w-full min-h-[176px] p-4 text-sm bg-emerald-50/40 border border-emerald-200 rounded-2xl text-slate-800 leading-relaxed overflow-y-auto">
              {outputText ? (
                <p>{outputText}</p>
              ) : (
                <span className="text-slate-400 italic">
                  Paste your text, choose a mode, and click Paraphrase My Text.
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={handleParaphrase}
            className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Paraphrase My Text</span>
          </button>
        </div>
      </div>

      <article className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-sm sm:text-base space-y-6 pt-6 border-t border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900">The Role of Academic Paraphrasing</h2>
        <p>True academic paraphrasing is not substituting synonyms mechanically. You must absorb the idea, then re-articulate it with clarity and precision, and always cite the original source.</p>
        <h3 className="text-xl font-bold text-slate-900">Ethical Paraphrasing vs. Academic Misconduct</h3>
        <p>Paraphrasing an idea still requires a citation. Restating findings in your own words without a citation remains plagiarism under university ethics codes.</p>
      </article>
    </div>
  );
}
