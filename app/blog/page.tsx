import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog - Noor Scholar | Academic Writing Guides',
  description: 'Learn how to write, cite, and research better with our guides for students and researchers.',
};

const POSTS_PER_PAGE = 6;

const posts = [
  {
    slug: 'how-to-find-peer-reviewed-articles-for-free',
    title: 'How to Find Peer-Reviewed Articles for Free in 2026: Step-by-Step Guide',
    excerpt: 'Learn how to find peer-reviewed articles for free in 2026. Use Noor Scholar to search 250M+ papers, check peer review, and cite in APA or MLA.',
    date: 'December 13, 2026',
    readTime: '10 min read',
    category: 'Academic Writing',
    image: '/images/blog/how-to-find-peer-reviewed-articles-for-free.jpg',
  },
  {
    slug: 'how-to-write-a-research-proposal',
    title: 'How to Write a Research Proposal: Examples & 2026 Template',
    excerpt: 'Learn how to write a research proposal step by step. Includes a 2026 template, title page rules, examples, and free tools to find and cite sources.',
    date: 'December 13, 2026',
    readTime: '10 min read',
    category: 'Academic Writing',
    image: '/how-to-write-a-research-proposal.jpg',
  },
  {
    slug: 'how-to-write-an-annotated-bibliography',
    title: 'How to Write an Annotated Bibliography: Examples & 2026 Guide',
    excerpt: 'Learn how to write an annotated bibliography step by step. Includes APA 7 and MLA 9 examples, formatting rules, and free tools to summarize and cite.',
    date: 'December 12, 2026',
    readTime: '9 min read',
    category: 'Academic Writing',
    image: '/how-to-write-an-annotated-bibliography.jpg',
  },
  {
    slug: 'how-to-write-a-research-paper',
    title: 'How to Write a Research Paper: Step-by-Step Guide for Students (2026)',
    excerpt: 'Learn how to write a research paper step by step: choose a topic, find sources, write a thesis, outline, cite, and check your draft. Updated for 2026.',
    date: 'December 11, 2026',
    readTime: '10 min read',
    category: 'Academic Writing',
    image: '/how-to-write-a-research-paper.jpg',
  },
  {
    slug: 'how-to-paraphrase-without-plagiarizing',
    title: 'How to Paraphrase Without Plagiarizing (7 Rules Students Must Follow)',
    excerpt: 'Learn how to paraphrase without plagiarizing. Seven clear rules with good and bad examples, plus how to cite paraphrased text in APA and MLA.',
    date: 'December 10, 2026',
    readTime: '6 min read',
    category: 'Academic Writing',
    image: '/how-to-paraphrase-without-plagiarizing.jpg',
  },
  {
    slug: 'how-to-write-an-abstract-for-a-research-paper',
    title: 'How to Write an Abstract for a Research Paper: With Examples',
    excerpt: 'Learn how to write a clear, concise abstract in 5 steps. Includes good vs bad examples, word counts, and mistakes to avoid.',
    date: 'December 10, 2026',
    readTime: '7 min read',
    category: 'Academic Writing',
    image: '/abstract-writing.jpg',
  },
  {
    slug: 'how-to-find-research-papers-for-free',
    title: 'How to Find Research Papers for Free in 2026 (Without Paying for JSTOR)',
    excerpt: 'Learn how to find research papers for free in 2026 without JSTOR. 5 free tools, including Noor Scholar with 250M+ papers, instant citations and summarizer.',
    date: 'December 8, 2026',
    readTime: '7 min read',
    category: 'Research Tools',
    image: '/ww.jpg',
  },
  {
    slug: 'best-google-scholar-alternatives',
    title: 'Best Google Scholar Alternatives in 2026 (Free & Better Tools)',
    excerpt: 'Looking for a Google Scholar alternative? Compare the 7 best free tools in 2026: Noor Scholar, Semantic Scholar, OpenAlex, and more.',
    date: 'November 30, 2026',
    readTime: '9 min read',
    category: 'Research Tools',
    image: '/blog/google-scholar-alternatives-hero.jpg',
  },
  {
    slug: 'how-to-avoid-plagiarism',
    title: 'How to Avoid Plagiarism in Academic Writing (2026 Complete Guide)',
    excerpt: 'Learn how to avoid plagiarism with proper paraphrasing, citing, and checking strategies. Real examples for students.',
    date: 'November 29, 2026',
    readTime: '8 min read',
    category: 'Academic Writing',
    image: '/blog/plagiarism-hero.jpg',
  },
  {
    slug: 'mla-vs-apa-vs-【entity-chicago¦canonical_name=Chicago】',
    title: 'MLA vs APA vs 【entity-Chicago¦canonical_name=Chicago】: Which Citation Style Should You Use? (2026 Guide)',
    excerpt: 'Confused between MLA, APA, and 【entity-Chicago¦canonical_name=Chicago】? This complete guide compares formatting, citations, and when to use each style.',
    date: 'November 13, 2026',
    readTime: '8 min read',
    category: 'Citations & Style',
    image: '/blog/plagiarism-hero.jpg',
  },
  {
    slug: 'how-to-write-a-literature-review',
    title: 'How to Write a Literature Review: Step-by-Step Guide for Students',
    excerpt: 'Learn how to write a literature review step by step: find sources, organize themes, synthesize research, and avoid common mistakes. With examples for students.',
    date: 'December 9, 2026',
    readTime: '8 min read',
    category: 'Academic Writing',
    image: '/literature-review.jpg',
  },
  {
    slug: 'how-to-cite-research-paper-apa',
    title: 'How to Cite a Research Paper in APA 7th Edition',
    excerpt: 'Learn APA 7th edition citations with real examples for books, journals, and websites.',
    date: 'November 5, 2026',
    readTime: '7 min read',
    category: 'Citations & Style',
    image: '/blog/plagiarism-hero.jpg',
  },
  {
    slug: 'how-to-read-research-paper',
    title: 'How to Read a Research Paper in 2026 (Without Getting Lost)',
    excerpt: 'A simple step-by-step method to read any research paper fast: abstract, findings, then method. Perfect for students.',
    date: 'November 2, 2026',
    readTime: '6 min read',
    category: 'Research Skills',
    image: '/blog/plagiarism-hero.jpg',
  },
];

export default function BlogPage({ searchParams }: { searchParams?: { page?: string } }) {
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const currentPage = Math.max(1, Math.min(totalPages, Number(searchParams?.page) || 1));
  const start = (currentPage - 1) * POSTS_PER_PAGE;
  const pagePosts = posts.slice(start, start + POSTS_PER_PAGE);

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-black text-slate-900 mb-2">Blog</h1>
      <p className="text-slate-500 mb-10">Guides for students and researchers to write, cite, and research better. Page {currentPage} of {totalPages} — {posts.length} guides.</p>
      <div className="grid md:grid-cols-2 gap-8">
        {pagePosts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="border rounded-3xl overflow-hidden hover:shadow-lg transition bg-white">
            <div className="h-48 bg-slate-100 overflow-hidden">
              <Image src={post.image} alt={post.title} width={800} height={400} className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <span className="font-bold px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs">{post.category}</span>
              <h2 className="text-xl font-bold text-slate-900 mt-3 leading-snug">{post.title}</h2>
              <p className="text-slate-500 text-sm mt-2 line-clamp-2">{post.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-slate-400 mt-4">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <nav aria-label="Blog pagination" className="mt-12 flex items-center justify-center gap-2">
          {currentPage > 1 ? (
            <Link href={`/blog?page=${currentPage - 1}`} className="inline-flex items-center gap-1 px-4 py-2 rounded-full border border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-600">
              <ChevronLeft className="w-4 h-4" /> Previous
            </Link>
          ) : (
            <span className="inline-flex items-center gap-1 px-4 py-2 rounded-full border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-400 cursor-not-allowed">
              <ChevronLeft className="w-4 h-4" /> Previous
            </span>
          )}

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <Link
              key={page}
              href={page === 1 ? `/blog` : `/blog?page=${page}`}
              aria-current={page === currentPage ? "page" : undefined}
              className={page === currentPage
                ? "w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white text-sm font-bold"
                : "w-10 h-10 flex items-center justify-center rounded-full border border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-600"
              }
            >
              {page}
            </Link>
          ))}

          {currentPage < totalPages ? (
            <Link href={`/blog?page=${currentPage + 1}`} className="inline-flex items-center gap-1 px-4 py-2 rounded-full border border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-600">
              Next <ChevronRight className="w-4 h-4" />
            </Link>
          ) : (
            <span className="inline-flex items-center gap-1 px-4 py-2 rounded-full border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-400 cursor-not-allowed">
              Next <ChevronRight className="w-4 h-4" />
            </span>
          )}
        </nav>
      )}
    </div>
  );
}
