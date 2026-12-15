import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { robots: { index: false, follow: true } };

export default async function ReadPage({
  searchParams,
}: {
  searchParams: Promise<{ pdf?: string; title?: string }>;
}) {
  const params = await searchParams;
  const pdf = (params.pdf ?? '').trim();
  const title = (params.title ?? 'Free PDF').trim().slice(0, 200);

  if (!pdf || !pdf.startsWith('http')) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-10">
        <p className="text-slate-600">No free PDF was provided.</p>
        <Link href="/search" className="text-blue-600 font-semibold hover:underline">← Back to search</Link>
      </main>
    );
  }

  const viewer = `https://docs.google.com/viewer?url=${encodeURIComponent(pdf)}&embedded=true`;

  return (
    <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-6">
      <Link href="/search" className="text-sm font-semibold text-blue-600 hover:underline">← Back to search</Link>
      <h1 className="mt-3 text-xl sm:text-2xl font-black text-slate-900 leading-snug">{title}</h1>
      <p className="mt-2 text-sm text-slate-500">Read the free PDF below. If it does not load, use the download button.</p>

      <div className="mt-4 flex flex-wrap gap-3">
        <a href={pdf} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm">
          Download Free PDF →
        </a>
        <Link href="/tools/citation-generator" className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl font-bold text-sm">
          Cite this paper
        </Link>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
        <iframe src={viewer} title={title} className="w-full h-" loading="lazy" />
      </div>
    </main>
  );
}
