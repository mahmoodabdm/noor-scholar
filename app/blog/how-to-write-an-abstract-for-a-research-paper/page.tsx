import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, Calendar, User, ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'How to Write an Abstract for a Research Paper: With Examples | Noor Scholar',
  description:
    'Learn how to write a clear, concise abstract in 5 steps. Includes good vs bad examples, word counts, and mistakes to avoid.',
  alternates: {
    canonical: 'https://noor-scholar.vercel.app/blog/how-to-write-an-abstract-for-a-research-paper',
  },
  openGraph: {
    type: 'article',
    url: 'https://noor-scholar.vercel.app/blog/how-to-write-an-abstract-for-a-research-paper',
    siteName: 'Noor Scholar',
    title: 'How to Write an Abstract for a Research Paper: With Examples | Noor Scholar',
    description:
      'Learn how to write a clear, concise abstract in 5 steps. Includes good vs bad examples, word counts, and mistakes to avoid.',
    images: [
      {
        url: 'https://noor-scholar.vercel.app/abstract-writing.jpg',
        width: 1200,
        height: 630,
        alt: 'How to write an abstract for a research paper',
      },
    ],
  },
};

export default function AbstractPage() {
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
        How to Write an Abstract for a Research Paper: With Examples
      </h1>

      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mb-6">
        <span className="flex items-center gap-1">
          <User className="w-4 h-4" /> Noor Scholar Team
        </span>
        <span className="flex items-center gap-1">
          <Calendar className="w-4 h-4" /> December 10, 2026
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-4 h-4" /> 7 min read
        </span>
      </div>

      <div className="rounded-3xl overflow-hidden mb-8 border border-slate-200">
        <img
          src="/abstract-writing.jpg"
          alt="How to write an abstract for a research paper"
          className="w-full h-auto object-cover"
        />
      </div>

      <article className="space-y-6">
        <p className="text-gray-700 leading-relaxed">
          Your professor will read your abstract before anything else. In many cases, it is the only part of your paper that other students, reviewers, and researchers will read before deciding whether your work is worth their time. A strong abstract can get your paper noticed. A weak one can make even good research look unfocused.
        </p>

        <p className="text-gray-700 leading-relaxed">
          An abstract is not an introduction, and it is not a summary written at the last minute. It is a short, self-contained version of your whole paper in 150 to 250 words. This guide shows you exactly what to include, how to structure it, and what mistakes to avoid, with a real good vs bad example you can copy as a model.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          What Is an Abstract?
        </h2>
        <p className="text-gray-700 leading-relaxed">
          An abstract is a single paragraph, usually placed at the top of your paper, right after the title and before the introduction. Its job is to tell the reader four things in a few sentences: what problem you studied, what question you asked, how you studied it, and what you found.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Think of it like a movie trailer. It should give enough detail to help the reader decide if they want to read the full paper, without revealing every detail or adding new information that is not in the paper itself. In databases like Google Scholar and OpenAlex, the abstract is what appears in search results. If you are still learning how to evaluate papers quickly, read our guide on{' '}
          <Link href="/blog/how-to-read-research-paper" className="text-blue-600 font-semibold hover:underline">
            how to read a research paper
          </Link>{' '}
          after this one.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Most US universities follow APA style for abstracts: one block paragraph, no indentation, no citations, no headings, and no bullet points inside the abstract itself. Some journals ask for a structured abstract with headings like Background, Methods, Results, and Conclusion. Always check your assignment rubric or the journal guidelines first.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          The 4 Parts of a Strong Abstract
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Every strong abstract, whether it is for a class paper or a journal submission, contains the same four parts. Keep them in this order:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed">
          <li>
            <strong>1. Background (1-2 sentences):</strong> Why does this topic matter? What is the problem or gap you are addressing? Example: Sleep loss is common among college students, but its effect on GPA is still debated.
          </li>
          <li>
            <strong>2. Purpose / Research Question (1 sentence):</strong> What did you try to find out? Example: This study examines how nightly sleep duration relates to semester GPA among undergraduates.
          </li>
          <li>
            <strong>3. Methods (1-2 sentences):</strong> How did you study it? Include sample, data, and method. Example: We surveyed 320 undergraduates and analyzed sleep diaries and official GPA records.
          </li>
          <li>
            <strong>4. Results / Conclusion (2 sentences):</strong> What did you find, and what does it mean? Include your main number if you have one. Example: Students who slept less than 6 hours had a GPA 0.35 points lower on average. The findings suggest sleep duration is a practical target for academic support programs.
          </li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          If you are writing a literature review rather than an original study, your abstract changes slightly. Instead of methods and results, you summarize the themes you reviewed and the main conclusion across studies. See our guide on{' '}
          <Link href="/blog/how-to-write-a-literature-review" className="text-blue-600 font-semibold hover:underline">
            literature review
          </Link>{' '}
          for how to structure that type of paper.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          How to Write an Abstract Step by Step
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Do not write your abstract first. Write it last, after your paper is finished. Then follow these five steps:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed">
          <li>
            <strong>Step 1: Write one sentence for each section.</strong> Take your introduction, methods, results, and conclusion, and write one clear sentence for each. You now have a rough draft of 4 to 5 sentences.
          </li>
          <li>
            <strong>Step 2: Remove background details.</strong> Delete any sentence that only gives general context. Keep only what the reader needs to understand your specific study.
          </li>
          <li>
            <strong>Step 3: Use precise verbs.</strong> Replace vague words like “looked at” or “dealt with” with strong verbs: examined, measured, compared, found, showed.
          </li>
          <li>
            <strong>Step 4: Check the word count.</strong> Most class assignments ask for 150 to 250 words. If you are over, cut adjectives and examples first, not results.
          </li>
          <li>
            <strong>Step 5: Read it alone.</strong> Give your abstract to a friend who has not read your paper. If they can explain your question, method, and main finding back to you, your abstract works.
          </li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          A useful trick is to search for similar papers on your topic through{' '}
          <Link href="/" className="text-blue-600 font-semibold hover:underline">
            Noor Scholar&apos;s academic search engine
          </Link>{' '}
          and read 3 to 4 abstracts in your field. Notice how they start, how long they are, and how they phrase results. You will quickly see the pattern.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Abstract Example - Good vs Bad
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Both examples below are about the same topic: Impact of Sleep on Student GPA. Notice how the second one is shorter, clearer, and more useful.
        </p>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-rose-600 mb-1">
              Weak Abstract
            </p>
            <p className="text-gray-700 leading-relaxed text-sm">
              This paper is about sleep and students. Sleep is very important for everyone and many students do not sleep enough because of phones and studying. In this paper we will talk about sleep and GPA and why sleep matters. We think sleep affects grades and students should sleep more. This topic is interesting and more research is needed in the future.
            </p>
          </div>
          <div className="border-t border-slate-200 pt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
              Strong Abstract
            </p>
            <p className="text-gray-700 leading-relaxed text-sm">
              Sleep loss is common among US undergraduates, yet its link to academic performance remains unclear. This study examines the relationship between nightly sleep duration and semester GPA among 320 undergraduates at a public university. Participants completed 14-day sleep diaries, and GPA data were collected from official records. Students who averaged less than 6 hours of sleep had a GPA 0.35 points lower than students who averaged 7 to 8 hours, after controlling for study time and major. The results suggest that sleep duration is a practical target for academic support programs.
            </p>
          </div>
        </div>

        <p className="text-gray-700 leading-relaxed">
          Why does the second one work? It has all four parts in 95 words: background, question, methods with a real sample size, and a result with a specific number. The first one has no method, no sample, no result, and no clear question.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Abstract Word Count by Type
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Word count depends on your assignment type. Use this as a guide and always follow your rubric if it gives a different number:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed">
          <li>
            <strong>Descriptive Abstract (50-100 words):</strong> Only describes what the paper is about, without results. Common for humanities essays and book reviews.
          </li>
          <li>
            <strong>Informative Abstract (150-250 words):</strong> The most common type. Includes purpose, methods, results, and conclusion. Used for most research papers and lab reports.
          </li>
          <li>
            <strong>Structured Abstract (200-300 words):</strong> Uses headings like Background, Methods, Results, Conclusion. Common in medical and psychology journals.
          </li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          If your professor says “150 words maximum,” do not write 280 words. Cutting to the limit is part of the skill. Remove one background sentence first, then remove adjectives.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Common Mistakes Students Make
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed">
          <li>
            <strong>Writing too long:</strong> An abstract is not a second introduction. If it is longer than 250 words for a class paper, you are including too much detail.
          </li>
          <li>
            <strong>Adding citations:</strong> Do not put (Smith, 2022) or [1] in your abstract. The abstract should stand alone without references.
          </li>
          <li>
            <strong>Adding new info not in the paper:</strong> If a claim is in your abstract, it must also be in your paper. Never promise a result you did not discuss.
          </li>
          <li>
            <strong>Using vague verbs:</strong> Avoid “this paper discusses” or “this study looks at.” Use “examines,” “measures,” “compares,” or “finds.”
          </li>
          <li>
            <strong>Copying the introduction:</strong> Do not copy-paste your first paragraph. Rewrite it in a tighter, result-focused form.
          </li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              How long should an abstract be?
            </h3>
            <p className="text-gray-700 leading-relaxed mt-1">
              For most undergraduate papers, 150 to 250 words. For a thesis or journal submission, check the guidelines. Some journals allow up to 300 words for structured abstracts.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Do I cite sources in an abstract?
            </h3>
            <p className="text-gray-700 leading-relaxed mt-1">
              No. In APA and most other styles, abstracts do not include in-text citations. If you need to mention a previous study, describe it without a citation and cite it in the main paper.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              What tense should I use?
            </h3>
            <p className="text-gray-700 leading-relaxed mt-1">
              Use past tense for methods and results - “We surveyed 320 students” - and present tense for conclusions - “The results suggest.” Background can be in present tense.
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 pt-4">Conclusion</h2>
        <p className="text-gray-700 leading-relaxed">
          A good abstract is not hard once you follow the formula: background, question, methods, results. Write it last, keep it under 250 words, include one concrete number, and avoid citations and vague language. If a stranger can read only your abstract and still understand your paper, you did it right.
        </p>

        <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl mt-8">
          <h3 className="font-bold text-slate-900 mb-2">
            Tighten your abstract before submitting
          </h3>
          <p className="text-sm text-gray-700 mb-4 leading-relaxed">
            Paste your draft abstract to check length, cut filler words, and make your sentences clearer - completely free.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/tools/summarizer"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-bold transition-colors"
            >
              Try Paper Summarizer
            </Link>
            <Link
              href="/tools/paraphraser"
              className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 px-4 py-2 rounded-full text-sm font-bold transition-colors"
            >
              Try Academic Paraphraser
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
