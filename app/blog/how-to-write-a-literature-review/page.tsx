import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, Calendar, User, ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'How to Write a Literature Review: Step-by-Step Guide for Students | Noor Scholar',
  description:
    'Learn how to write a literature review step by step: find sources, organize themes, synthesize research, and avoid common mistakes. With examples for students.',
  alternates: {
    canonical: 'https://noor-scholar.vercel.app/blog/how-to-write-a-literature-review',
  },
  openGraph: {
    type: 'article',
    url: 'https://noor-scholar.vercel.app/blog/how-to-write-a-literature-review',
    siteName: 'Noor Scholar',
    title: 'How to Write a Literature Review: Step-by-Step Guide for Students | Noor Scholar',
    description:
      'Learn how to write a literature review step by step: find sources, organize themes, synthesize research, and avoid common mistakes. With examples for students.',
    images: [
      {
        url: 'https://noor-scholar.vercel.app/literature-review.jpg',
        width: 1200,
        height: 630,
        alt: 'How to write a literature review step by step',
      },
    ],
  },
};

export default function LiteratureReviewPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 mb-8"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Blog
      </Link>

      <span className="font-bold px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs">
        Academic Writing
      </span>

      <h1 className="text-4xl font-black text-slate-900 mt-4 mb-4 leading-tight">
        How to Write a Literature Review: Step-by-Step Guide for Students
      </h1>

      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mb-6">
        <span className="flex items-center gap-1">
          <User className="w-4 h-4" /> Noor Scholar Team
        </span>
        <span className="flex items-center gap-1">
          <Calendar className="w-4 h-4" /> December 9, 2026
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-4 h-4" /> 8 min read
        </span>
      </div>

      <div className="rounded-3xl overflow-hidden mb-8 border border-slate-200">
        <img
          src="/literature-review.jpg"
          alt="How to write a literature review step by step"
          className="w-full h-auto object-cover"
        />
      </div>

      <article className="space-y-6">
        <p className="text-gray-700 leading-relaxed">
          If you have been assigned a literature review for a college seminar, honors thesis, or
          graduate proposal, you might feel unsure where to start. Unlike a standard research paper
          where you collect new data or argue a personal opinion, a literature review asks you to
          step back and map out what scholars already know about a topic. Professors assign
          literature reviews to test whether you can find credible peer-reviewed studies, spot
          patterns across multiple authors, and identify unanswered questions in your field.
        </p>

        <p className="text-gray-700 leading-relaxed">
          The biggest mistake students make is treating a literature review like a book report—listing
          one article after another without connecting them. This step-by-step guide walks you
          through the exact process used at US universities, from narrowing your research question
          to structuring and citing your final draft.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          What Is a Literature Review? (And Why It Is Not a Summary)
        </h2>
        <p className="text-gray-700 leading-relaxed">
          A literature review is a critical survey of scholarly sources—such as peer-reviewed journal
          articles, academic books, and conference proceedings—on a specific research question. Its
          purpose is to give your reader a clear picture of the current state of knowledge: what
          researchers agree on, where they disagree, what methods they use, and what gaps remain.
        </p>
        <p className="text-gray-700 leading-relaxed">
          An annotated bibliography summarizes each source in isolation. A literature review, by
          contrast, puts sources in conversation with one another. Instead of writing &ldquo;Paper A
          found X, Paper B found Y, and Paper C found Z,&rdquo; you group studies by theme and explain
          how their findings support, contradict, or build upon each other.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Step 1: Define Your Research Question
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Before searching any database, narrow your topic down to a focused question. A broad
          topic like &ldquo;social media and mental health&rdquo; will return hundreds of thousands
          of papers and leave you overwhelmed. A tighter question gives you clear criteria for which
          studies belong in your review and which ones to skip.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Aim for a question that specifies a population, an intervention or variable, and an
          outcome. For example: <em>&ldquo;How does late-night smartphone use affect sleep quality
          and academic performance among undergraduate college students?&rdquo;</em> Notice how every
          keyword in that question tells you exactly what to look for in the literature.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Step 2: Find Peer-Reviewed Sources
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Once you have your research question, break it into 3 to 5 core search terms and synonyms.
          Start with open academic databases so you can inspect citation counts, publication years,
          and open-access PDFs without hitting paywalls immediately. You can search over 250 million
          scholarly works indexed in OpenAlex directly through{' '}
          <Link href="/" className="text-blue-600 font-semibold hover:underline">
            Noor Scholar&apos;s academic search engine
          </Link>
          .
        </p>
        <p className="text-gray-700 leading-relaxed">
          As you gather sources, use two proven discovery habits: check the reference lists of recent
          high-impact papers to find foundational studies (backward citation tracking), and look at
          newer papers that cite those landmark works (forward citation tracking). If you want more
          strategies for locating full-text articles without paying publisher fees, read our guide on{' '}
          <Link
            href="/blog/how-to-find-research-papers-for-free"
            className="text-blue-600 font-semibold hover:underline"
          >
            how to find research papers for free
          </Link>
          .
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Step 3: Organize Sources by Theme, Not by Paper
        </h2>
        <p className="text-gray-700 leading-relaxed">
          After collecting 10 to 25 relevant papers (depending on your assignment length), read
          their abstracts, introductions, and conclusions carefully. Create a simple synthesis matrix
          in a spreadsheet with columns for Author/Year, Sample/Method, Key Findings, Limitations,
          and Theme.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Look across your spreadsheet rows to spot recurring patterns. Most literature reviews
          organize their body paragraphs in one of three ways:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed">
          <li>
            <strong>Thematic organization (most common):</strong> Group studies around shared topics,
            mechanisms, or debates (e.g., circadian disruption, cognitive load, and academic GPA).
          </li>
          <li>
            <strong>Chronological organization:</strong> Trace how scholarly understanding of a
            problem evolved over time when historical progression matters.
          </li>
          <li>
            <strong>Methodological organization:</strong> Compare results produced by different
            research designs, such as longitudinal surveys versus controlled lab experiments.
          </li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Step 4: Synthesize, Don&apos;t Just Summarize
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Synthesis is what separates an A-grade literature review from an average one. When you
          synthesize, you combine evidence from multiple authors inside a single paragraph to make a
          clear analytical point, rather than dedicating one paragraph per paper. Compare the two
          examples below:
        </p>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-rose-600 mb-1">
              Weak (Paper-by-Paper Summary)
            </p>
            <p className="text-gray-700 leading-relaxed text-sm">
              Smith (2022) surveyed 300 college freshmen and found that using phones after midnight
              reduced sleep duration by 45 minutes. Lee (2023) studied 450 undergraduates and
              reported that poor sleep lowered semester GPA. Patel (2024) conducted an experiment
              showing blue light delayed melatonin release.
            </p>
          </div>
          <div className="border-t border-slate-200 pt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
              Strong (Thematic Synthesis)
            </p>
            <p className="text-gray-700 leading-relaxed text-sm">
              Multiple studies link nocturnal smartphone use to sleep loss and lower academic
              outcomes among undergraduates. Experimental evidence indicates that evening screen
              exposure delays melatonin onset (Patel, 2024), while survey data shows this
              disruption translates into roughly 45 fewer minutes of nightly sleep (Smith, 2022)
              and measurable drops in semester GPA (Lee, 2023).
            </p>
          </div>
        </div>

        <p className="text-gray-700 leading-relaxed">
          Notice how the second paragraph leads with a topic sentence, cites three papers together to
          support a unified claim, and explains how the mechanism connects to the academic outcome.
          When restating findings in your own words, make sure you avoid patchwriting—you can use
          our{' '}
          <Link
            href="/tools/paraphraser"
            className="text-blue-600 font-semibold hover:underline"
          >
            Academic Paraphraser
          </Link>{' '}
          to help refine sentence structure while keeping your original citations intact.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Step 5: Write With a Clear Structure
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Like any academic essay, a standalone literature review needs a clear beginning, middle,
          and end:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed">
          <li>
            <strong>Introduction (10–15% of length):</strong> Introduce your research topic, explain
            why it matters, define the scope of your review (time period, databases, inclusion
            criteria), and state your overarching thesis or synthesis statement.
          </li>
          <li>
            <strong>Body Sections (75–80% of length):</strong> Divide the body into 3 to 4 thematic
            subheadings. Within each section, compare agreements, contradictions, sample sizes,
            and methodological strengths or weaknesses across studies.
          </li>
          <li>
            <strong>Conclusion (10% of length):</strong> Summarize the major consensus in the
            literature, highlight unresolved gaps or understudied populations, and explain what
            future research should investigate next.
          </li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Common Mistakes Students Make
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed">
          <li>
            <strong>Starting every paragraph with an author&apos;s name:</strong> Writing
            &ldquo;Jones (2021) said... Brown (2022) said...&rdquo; turns your review into a list.
            Lead paragraphs with concepts and themes instead.
          </li>
          <li>
            <strong>Relying only on abstracts:</strong> Abstracts omit critical details about sample
            bias, control groups, and limitations. Always read the full text of key studies.
          </li>
          <li>
            <strong>Ignoring contradictory evidence:</strong> If two studies disagree, do not hide
            the conflict—explain why their results differ (for instance, different age groups or
            measurement tools).
          </li>
          <li>
            <strong>Including outdated or non-peer-reviewed sources:</strong> Unless you are
            writing a historical overview, prioritize peer-reviewed studies from the last 5 to 10
            years alongside seminal classic papers.
          </li>
          <li>
            <strong>Leaving citations until the last minute:</strong> Missing page numbers or
            mismatched DOIs cost easy points. Format every citation as you add the paper to your
            outline.
          </li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Literature Review Example Outline
        </h2>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-sm text-gray-700 space-y-3 font-mono">
          <p className="font-bold text-slate-900">
            Topic: Late-Night Smartphone Use and Undergraduate Academic Performance
          </p>
          <p>
            <strong>I. Introduction</strong>
            <br />- Hook &amp; context: Prevalence of smartphone ownership among US college students
            <br />- Scope: Peer-reviewed studies published between 2018 and 2026
            <br />- Thesis: Evening smartphone use undermines GPA primarily through sleep
            fragmentation and daytime cognitive fatigue, though self-regulation moderates risk.
          </p>
          <p>
            <strong>II. Theme 1: Physiological Impact on Sleep Architecture</strong>
            <br />- Blue-light melatonin suppression and delayed sleep onset
            <br />- Comparison of actigraphy experiments vs. self-report sleep diaries
          </p>
          <p>
            <strong>III. Theme 2: Cognitive Fatigue and Classroom Attention</strong>
            <br />- Effects of sleep debt on working memory, lecture retention, and exam scores
          </p>
          <p>
            <strong>IV. Theme 3: Moderating Factors and Contradictory Findings</strong>
            <br />- Studies showing educational app use has neutral or positive effects
            <br />- Methodological gaps: Over-reliance on cross-sectional surveys
          </p>
          <p>
            <strong>V. Conclusion &amp; Future Directions</strong>
            <br />- Summary of consensus and call for longitudinal, multi-campus studies
          </p>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              How long should a literature review be?
            </h3>
            <p className="text-gray-700 leading-relaxed mt-1">
              Length depends on your course and degree level. A standalone undergraduate class
              assignment is typically 1,500 to 3,000 words (around 10 to 15 sources), a master&apos;s
              thesis chapter runs 4,000 to 8,000 words, and a doctoral dissertation review can exceed
              10,000 words. Always check your rubric first.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Do I need to cite every paper I read?
            </h3>
            <p className="text-gray-700 leading-relaxed mt-1">
              No. You should only cite sources that directly inform your research question and appear
              in your written review. Focus on quality and relevance rather than padding your
              reference list with tangentially related papers.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Can I use AI tools when writing a literature review?
            </h3>
            <p className="text-gray-700 leading-relaxed mt-1">
              Most US universities allow you to use search and organizational tools to discover
              papers, screen abstracts, and format citations, while prohibiting submitting
              AI-generated prose as your own writing. Always verify every citation against the
              original PDF and follow your professor&apos;s syllabus policy.
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">Conclusion</h2>
        <p className="text-gray-700 leading-relaxed">
          Writing a strong literature review comes down to asking a focused question, grouping
          studies by shared themes, and synthesizing evidence rather than summarizing one paper at a
          time. Start with a clear matrix, build your outline around key debates, and double-check
          every reference before submitting.
        </p>

        <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl mt-8">
          <h3 className="font-bold text-slate-900 mb-2">
            Speed up your literature review workflow
          </h3>
          <p className="text-sm text-gray-700 mb-4 leading-relaxed">
            Screen paper abstracts for research questions and key findings, then generate clean
            APA, MLA, or Chicago citations in seconds—completely free.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/tools/summarizer"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-bold transition-colors"
            >
              Try Paper Summarizer
            </Link>
            <Link
              href="/tools/citation-generator"
              className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 px-4 py-2 rounded-full text-sm font-bold transition-colors"
            >
              Open Citation Generator
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
