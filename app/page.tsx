import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  Quote,
  Shield,
  Zap,
  Globe2,
  FileText,
  Layers,
  ChevronDown,
  Search,
  BookOpen,
  Brain,
  Stethoscope,
  Leaf,
  Users,
  DollarSign,
  GraduationCap,
} from 'lucide-react';
import SearchBox from '@/components/SearchBox';

export const metadata: Metadata = {
  title: { absolute: 'Noor Scholar - Free Academic Search Engine' },
  alternates: { canonical: 'https://noor-scholar.vercel.app/' },
  openGraph: {
    type: 'website',
    url: 'https://noor-scholar.vercel.app/',
    siteName: 'Noor Scholar',
    locale: 'en_US',
    title: 'Noor Scholar - Free Academic Search Engine',
    description:
      'Search 250M+ papers, read free PDFs, save to your library, and generate APA, MLA, and 【entity-Chicago¦canonical_name=Chicago】 citations — no account needed.',
    images: [
      {
        url: 'https://noor-scholar.vercel.app/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Noor Scholar - free academic search engine',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Noor Scholar - Free Academic Search Engine',
    description:
      'Search 250M+ papers, read free PDFs, save to your library, and generate APA, MLA, and 【entity-Chicago¦canonical_name=Chicago】 citations — no account needed.',
    images: ['https://noor-scholar.vercel.app/og-image.jpg'],
  },
};

const POPULAR_SEARCHES = [
  'Deep Learning Transformers',
  'CRISPR Gene Editing',
  'Quantum Computing Algorithms',
  'Renewable Energy Storage',
  'Microplastics in Marine Biology',
  'Alzheimer Disease Biomarkers',
];

const BROWSE_TOPICS = [
  { title: 'Deep Learning', desc: 'AI, neural networks & transformers', query: 'Deep Learning', icon: Brain, color: 'bg-blue-50 text-blue-600' },
  { title: 'Cancer Research', desc: 'Oncology, treatment & biomarkers', query: 'Cancer Research', icon: Stethoscope, color: 'bg-rose-50 text-rose-600' },
  { title: 'Climate Change', desc: 'Energy, environment & sustainability', query: 'Climate Change', icon: Leaf, color: 'bg-emerald-50 text-emerald-600' },
  { title: 'Psychology', desc: 'Behavior, mind & mental health', query: 'Psychology', icon: Users, color: 'bg-violet-50 text-violet-600' },
  { title: 'Economics', desc: 'Markets, finance & policy', query: 'Economics', icon: DollarSign, color: 'bg-amber-50 text-amber-600' },
  { title: 'Education', desc: 'Learning, teaching & curriculum', query: 'Education Research', icon: GraduationCap, color: 'bg-sky-50 text-sky-600' },
];

const LATEST_GUIDES = [
  {
    href: '/blog/how-to-find-peer-reviewed-articles-for-free',
    title: 'How to find peer-reviewed articles for free',
    blurb: 'Five free methods, a peer-review checklist, and APA and MLA examples.',
  },
  {
    href: '/blog/how-to-write-a-research-proposal',
    title: 'How to write a research proposal',
    blurb: 'Step-by-step structure, a copy-and-paste template, and a full example.',
  },
  {
    href: '/blog/how-to-write-an-annotated-bibliography',
    title: 'How to write an annotated bibliography',
    blurb: 'APA 7 and MLA 9 examples, with descriptive vs evaluative annotations.',
  },
  {
    href: '/blog/how-to-write-a-research-paper',
    title: 'How to write a research paper',
    blurb: 'From choosing a topic to the final reference list, in order.',
  },
];

const FAQS = [
  {
    q: 'What is Noor Scholar?',
    a: 'Noor Scholar is a free academic search engine built on OpenAlex, an open catalog of more than 250 million scholarly works including journal articles, conference papers, preprints, and datasets.',
  },
  {
    q: 'How is Noor Scholar different from Google Scholar?',
    a: 'Noor Scholar searches the open OpenAlex catalog and only shows results with a free PDF, so you can read the paper before you download it. It also includes a citation generator. It is an independent project and is not affiliated with Google Scholar or OpenAlex.',
  },
  {
    q: 'Is Noor Scholar free to use?',
    a: 'Yes. Searching, reading free PDFs, saving papers to your library, and generating citations are completely free, with no account or registration required.',
  },
  {
    q: 'How many research papers are indexed in Noor Scholar?',
    a: 'Search results come from OpenAlex, which currently lists more than 250 million scholarly works. Coverage and metadata quality vary by field and publisher, and the catalog is updated on OpenAlex’s own schedule.',
  },
  {
    q: 'Can I read and download full-text PDFs directly?',
    a: 'Yes, when a free open-access PDF is available. Search results only show papers with a free PDF. You read the abstract first, then read the full PDF inside Noor Scholar, then download it if you want to keep it.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
};

export default function HomePage() {
  return (
    <div className="flex-1 flex flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
        }}
      />

      <section id="search" className="pt-16 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center scroll-mt-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-6">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span>Your complete research assistant — Free.</span>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-tight mb-4">
          Find, Read & Cite Research
          <span className="block text-blue-600">All in One Place</span>
        </h1>
        <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Search 250M+ papers, read free PDFs before you download, save to your library,
          and generate APA, MLA, and Chicago citations — no account needed.
        </p>
        <SearchBox variant="hero" />
        <p className="mt-6 mb-6 text-sm text-slate-500">
          Free to use, no account required.{' '}
          <Link href="/tools/citation-generator" className="text-blue-600 font-medium hover:underline">
            Or generate a citation
          </Link>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          <Link href="/tools/plagiarism-checker" className="inline-flex items-center gap-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold rounded-full transition-colors">
            <Shield className="w-4 h-4" /> Check Plagiarism →
          </Link>
          <Link href="/tools/summarizer" className="inline-flex items-center gap-1.5 px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-slate-900 text-sm font-bold rounded-full transition-colors shadow-sm">
            Try Summarizer →
          </Link>
          <Link href="/tools/citation-generator" className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-800 hover:bg-amber-900 text-white text-sm font-bold rounded-full transition-colors shadow-sm">
            Citation Generator →
          </Link>
          <Link href="/tools/paraphraser" className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-full transition-colors">
            <FileText className="w-4 h-4" /> Paraphrase Text →
          </Link>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <span className="text-xs font-semibold text-slate-400">Popular Searches:</span>
          {POPULAR_SEARCHES.map((topic) => (
            <Link key={topic} href={`/search?q=${encodeURIComponent(topic)}`} className="px-3 py-1 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-600 rounded-full text-xs font-medium transition-colors border border-transparent hover:border-blue-200">
              {topic}
            </Link>
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-200">
          <div>
            <div className="text-3xl font-black text-blue-600">250M+</div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Scholarly Works</div>
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900">90M+</div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Authors</div>
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900">100K+</div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Institutions</div>
          </div>
          <div>
            <div className="text-3xl font-black text-emerald-600">Free</div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">To Search &amp; Cite</div>
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-400">Figures are approximate and may change over time.</p>
      </section>

      <section className="py-14 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Browse by Topic</h2>
            <p className="text-slate-600 mt-2">Not sure what to search? Start here — tap a topic and explore free papers instantly.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {BROWSE_TOPICS.map((topic) => (
              <Link key={topic.title} href={`/search?q=${encodeURIComponent(topic.query)}`} className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-blue-300 hover:shadow-md transition-all group">
                <div className={`w-11 h-11 rounded-xl ${topic.color} flex items-center justify-center mb-3`}>
                  <topic.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 group-hover:text-blue-600">{topic.title}</h3>
                <p className="text-sm text-slate-500 mt-1">{topic.desc}</p>
                <span className="text-sm font-semibold text-blue-600 mt-3 inline-block">Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="text-3xl font-extrabold text-slate-900">Latest guides</h2>
            <Link href="/blog" className="text-sm font-semibold text-blue-600 hover:underline">All articles</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LATEST_GUIDES.map((post) => (
              <Link key={post.href} href={post.href} className="rounded-2xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-md transition-all block overflow-hidden">
                <div className="p-6">
                  <BookOpen className="w-5 h-5 text-blue-600 mb-3" />
                  <h3 className="font-bold text-slate-900 mb-1">{post.title}</h3>
                  <p className="text-sm text-slate-600">{post.blurb}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Supported citation styles" className="border-t border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-sm">
          <span className="text-slate-500">Cite in the styles your professors ask for:</span>
          <ul className="flex flex-wrap items-center justify-center gap-2 font-semibold text-slate-700">
            {['APA 7th', 'MLA 9th', 'Chicago'].map((style) => (
              <li key={style} className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200">{style}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-3">How it works</h2>
            <p className="text-slate-600">From a search to a finished reference list in three steps.</p>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <li className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
              <div className="p-6">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4"><Search className="w-5 h-5" /></div>
                <h3 className="font-bold text-slate-900 mb-1">1. Search</h3>
                <p className="text-sm text-slate-600 leading-relaxed">Find papers by topic, title, or author. Only results with a free PDF are shown.</p>
              </div>
            </li>
            <li className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
              <div className="p-6">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4"><BookOpen className="w-5 h-5" /></div>
                <h3 className="font-bold text-slate-900 mb-1">2. Read</h3>
                <p className="text-sm text-slate-600 leading-relaxed">Read the abstract first, then read the full free PDF inside Noor Scholar before you download it.</p>
              </div>
            </li>
            <li className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
              <div className="p-6">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4"><Quote className="w-5 h-5" /></div>
                <h3 className="font-bold text-slate-900 mb-1">3. Cite</h3>
                <p className="text-sm text-slate-600 leading-relaxed">Click Cite on any result to generate APA, MLA, or Chicago. Check it against your style guide before you submit.</p>
              </div>
            </li>
          </ol>
          <div className="mt-6">
            <Link href="/tools/plagiarism-checker" className="flex flex-col sm:flex-row items-center justify-between gap-3 p-5 rounded-2xl border-2 border-dashed border-rose-200 bg-rose-50/50 hover:bg-rose-50 hover:border-rose-300 transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0"><Shield className="w-5 h-5" /></div>
                <div className="text-left">
                  <h3 className="font-bold text-slate-900">4. Check Originality</h3>
                  <p className="text-sm text-slate-600">Paste your draft and check for repeated sentences before you submit.</p>
                </div>
              </div>
              <span className="text-sm font-bold text-rose-600 whitespace-nowrap">Check Plagiarism →</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">Why Noor Scholar</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 mb-4">Built for Students, Academics, and Scientists</h2>
            <p className="text-slate-600">Tools to help you find literature and keep track of your sources.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-8 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5"><Globe2 className="w-6 h-6" /></div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">250M+ Scholarly Works</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Search articles, conference papers, preprints, and more across medicine, computer science, physics, economics, and the humanities.</p>
            </div>
            <div className="p-8 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-5"><Quote className="w-6 h-6" /></div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Citation Generator</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Generate APA 7th, MLA 9th, and Chicago citations from paper metadata. Always check the result against your style guide before submitting.</p>
            </div>
            <div className="p-8 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5"><FileText className="w-6 h-6" /></div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Only Free PDFs</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Search results only show papers with a free PDF. Read the abstract, read the full paper inside the site, then download it.</p>
            </div>
            <div className="p-8 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-5"><Layers className="w-6 h-6" /></div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Citation Counts</h3>
              <p className="text-sm text-slate-600 leading-relaxed">See how often a work has been cited, based on OpenAlex data, to help you gauge its reach. Counts differ between databases.</p>
            </div>
            <div className="p-8 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-5"><Zap className="w-6 h-6" /></div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Paper Summarizer</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Paste a DOI or an abstract to extract key findings, methods, and core insights in seconds.{' '}
                <Link href="/tools/summarizer" className="text-blue-600 font-medium hover:underline">Try it →</Link>
              </p>
            </div>
            <Link href="/tools/plagiarism-checker" className="block p-8 bg-white rounded-2xl border-2 border-rose-200 hover:border-rose-400 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-5"><Shield className="w-6 h-6" /></div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Plagiarism Checker</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Paste your draft to detect repeated sentences and phrasing with an instant browser-based self-check and zero data stored. <span className="text-rose-600 font-medium">Try it →</span></p>
            </Link>
            <Link href="/tools/paraphraser" className="block p-8 bg-white rounded-2xl border-2 border-emerald-200 hover:border-emerald-400 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5"><FileText className="w-6 h-6" /></div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Academic Paraphraser</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Rewrite your draft into formal academic English to improve clarity, tone, and flow while preserving your original meaning. <span className="text-emerald-600 font-medium">Try it →</span></p>
            </Link>
            <div className="p-8 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-5"><Shield className="w-6 h-6" /></div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Privacy</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We respect your privacy. See our{' '}
                <Link href="/privacy" className="text-blue-600 underline hover:text-blue-800">Privacy Policy</Link>{' '}
                for what data is collected and how it is used.
              </p>
            </div>
            <div className="p-8 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center mb-5"><BookOpen className="w-6 h-6" /></div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">My Library</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Save papers you find and come back to them later. No account needed, saved in your browser.{' '}
                <Link href="/my-library" className="text-blue-600 font-medium hover:underline">View my library →</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">Frequently Asked Questions</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">Everything You Need to Know</h2>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <details key={faq.q} open={i === 0} className="group bg-white border border-slate-200 rounded-2xl overflow-hidden">
                <summary className="w-full p-5 font-bold text-slate-900 flex items-center justify-between cursor-pointer list-none hover:bg-slate-50 transition-colors [&::-webkit-details-marker]:hidden">
                  <span className="text-base">{faq.q}</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 group-open:text-blue-600" />
                </summary>
                <div className="p-5 pt-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold mb-4">Ready to Search the Literature?</h2>
          <p className="text-blue-100 text-sm sm:text-base max-w-xl mx-auto mb-8">Search 250M+ scholarly works for free. No registration required.</p>
          <a href="#search" className="px-8 py-3.5 bg-white text-blue-600 hover:bg-blue-50 font-bold rounded-full shadow-lg transition-colors inline-flex items-center gap-2">
            <span>Search Papers Now</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
