import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, X } from 'lucide-react';

const SLUG = 'how-to-paraphrase-without-plagiarizing';
const URL = `https://noor-scholar.vercel.app/blog/${SLUG}`;
const IMAGE = 'https://noor-scholar.vercel.app/how-to-paraphrase-without-plagiarizing.jpg';
const TITLE = 'How to Paraphrase Without Plagiarizing (7 Rules Students Must Follow)';
const DESCRIPTION =
  'Learn how to paraphrase without plagiarizing. Seven clear rules with good and bad examples, plus how to cite paraphrased text in APA and MLA.';
const PUBLISHED = '2026-12-10';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: 'article',
    url: URL,
    siteName: 'Noor Scholar',
    locale: 'en_US',
    title: TITLE,
    description: DESCRIPTION,
    publishedTime: PUBLISHED,
    images: [
      {
        url: IMAGE,
        width: 1200,
        height: 630,
        alt: 'How to Paraphrase Without Plagiarizing - 7 rules for students',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

const FAQS = [
  {
    q: 'Is paraphrasing without a citation plagiarism?',
    a: 'Yes. A paraphrase uses your own words, but the idea still belongs to the original author. Without a citation, you are presenting their thinking as yours, and most schools treat that as plagiarism.',
  },
  {
    q: 'How much do I have to change the original?',
    a: 'There is no safe percentage or word count. What matters is that both the sentence structure and the wording are your own, and that the meaning is accurate. If you copy a run of several words in a row, either rewrite it or put it in quotation marks.',
  },
  {
    q: 'Can I use a paraphrasing tool?',
    a: 'Check your instructor’s and school’s policy first. If tools are allowed, treat the output as a draft. Compare it with the source for accuracy, make sure the structure is not a close copy, and cite the original author.',
  },
  {
    q: 'What is the difference between a paraphrase and a summary?',
    a: 'A paraphrase restates one passage in about the same length. A summary condenses a longer section, or a whole work, into its main points. Both need a citation.',
  },
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE,
  description: DESCRIPTION,
  image: IMAGE,
  datePublished: PUBLISHED,
  dateModified: PUBLISHED,
  mainEntityOfPage: URL,
  author: { '@type': 'Organization', name: 'Noor Scholar' },
  publisher: { '@type': 'Organization', name: 'Noor Scholar' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

function Bad({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 my-3">
      <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-700 mb-1">
        <X className="w-4 h-4" /> Bad paraphrase
      </p>
      <p className="text-slate-800 leading-relaxed">{children}</p>
    </div>
  );
}

function Good({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 my-3">
      <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
        <Check className="w-4 h-4" /> Good paraphrase
      </p>
      <p className="text-slate-800 leading-relaxed">{children}</p>
    </div>
  );
}

export default function Page() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 text-slate-700 leading-relaxed">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
        }}
      />

      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-6">
        <Link href="/blog" className="hover:underline text-blue-600">
          Blog
        </Link>{' '}
        / Academic Writing
      </nav>

      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
          How to Paraphrase Without Plagiarizing (7 Rules Students Must Follow)
        </h1>
        <p className="text-sm text-slate-500">
          Academic Writing · 6 min read · Published December 10, 2026
        </p>
      </header>

      <p className="mb-4">
        Most plagiarism cases in college are not students copying whole essays.
        They are paragraphs where someone kept the original sentence structure
        and swapped a few words, or used a good idea without saying where it
        came from. Both count as plagiarism at nearly every university, and
        both are easy to avoid once you know what a real paraphrase looks like.
      </p>
      <p className="mb-4">
        This guide gives you seven rules you can apply to any assignment, with a
        bad and a good example for each. It also covers the mistakes that trip
        students up most and how to cite paraphrased material in APA and MLA.
        For the bigger picture, see our guide on{' '}
        <Link
          href="/blog/how-to-avoid-plagiarism"
          className="text-blue-600 hover:underline"
        >
          how to avoid plagiarism
        </Link>
        .
      </p>

      <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-3">
        What is paraphrasing?
      </h2>
      <p className="mb-4">
        Paraphrasing means restating someone else’s idea in your own words and
        your own sentence structure, while keeping the meaning the same. A
        paraphrase is about as long as the original passage. It is different
        from a summary, which condenses a larger section into its main points,
        and from a quotation, which repeats the exact words inside quotation
        marks.
      </p>
      <p className="mb-4">
        Here is the part students often miss: changing the words does not make
        the idea yours. A paraphrase still needs a citation because the finding,
        argument, or claim came from another person. Your wording is new. The
        source of the thinking is not.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-3">
        7 rules for paraphrasing without plagiarizing
      </h2>
      <p className="mb-3">
        Every example below uses the same source passage so you can compare the
        versions side by side. The study and authors are invented for
        illustration.
      </p>
      <blockquote className="border-l-4 border-blue-600 bg-slate-50 p-4 mb-6 text-slate-800">
        “Students who spread their study sessions across several weeks remember
        more material on exams than students who study the same total hours in a
        single night. This held true in a sample of 340 undergraduates.”
        <span className="block text-sm text-slate-500 mt-2">
          Rivera and Chen (2021), hypothetical source
        </span>
      </blockquote>

      <h3 className="text-xl font-bold text-slate-900 mt-8 mb-2">
        Rule 1: Read first, then write from memory
      </h3>
      <p>
        Read the passage until you can explain it out loud. Then close the tab
        or turn the page over and write what you learned. If you write with the
        source open, you will follow its sentence order without noticing.
      </p>
      <Bad>
        Students who spread their study sessions over several weeks remember
        more material on exams than students who study the same hours in one
        night.
      </Bad>
      <Good>
        Rivera and Chen (2021) found that studying a little at a time over weeks
        beat one long session, even when total study hours matched.
      </Good>

      <h3 className="text-xl font-bold text-slate-900 mt-8 mb-2">
        Rule 2: Change the structure, not just the words
      </h3>
      <p>
        Swapping words for synonyms is the most common way students get flagged.
        Instead, change how the sentence is built: start with a different part
        of the idea, split it in two, or combine it with a related point.
      </p>
      <Bad>
        Learners who distribute their revision periods across multiple weeks
        retain more content on tests than learners who revise the identical
        hours in a single evening.
      </Bad>
      <Good>
        Cramming lost to spacing. In the Rivera and Chen (2021) study,
        undergraduates who split the same hours across several weeks remembered
        more material on exams.
      </Good>

      <h3 className="text-xl font-bold text-slate-900 mt-8 mb-2">
        Rule 3: Keep the meaning accurate
      </h3>
      <p>
        A paraphrase that distorts the source is a different kind of problem.
        Do not make a finding stronger, weaker, or broader than the author did.
      </p>
      <Bad>Rivera and Chen (2021) proved that cramming never works.</Bad>
      <Good>
        Rivera and Chen (2021) found that spaced study led to better exam recall
        than cramming in a sample of 340 undergraduates.
      </Good>

      <h3 className="text-xl font-bold text-slate-900 mt-8 mb-2">
        Rule 4: Keep technical terms and exact figures
      </h3>
      <p>
        You can reword an explanation, but not a number, a name, or a field
        term that has no good substitute. Inventing a synonym there makes your
        writing vaguer and sometimes wrong.
      </p>
      <Bad>
        Rivera and Chen (2021) found that a few hundred young people did better
        when they studied in separated blocks.
      </Bad>
      <Good>
        Rivera and Chen (2021) tested 340 undergraduates and found better exam
        recall among those who spaced their studying.
      </Good>

      <h3 className="text-xl font-bold text-slate-900 mt-8 mb-2">
        Rule 5: Quote when the exact wording matters
      </h3>
      <p>
        Some sentences cannot be reworded without changing their meaning, such
        as a definition or a legal phrase. Use a short quotation, with quotation
        marks and a page number. Suppose the authors also define their key term:
      </p>
      <Bad>
        Distributed practice means study sessions that are about a day apart
        (Rivera & Chen, 2021).
      </Bad>
      <Good>
        Rivera and Chen (2021) define distributed practice as “study sessions
        separated by at least 24 hours” (p. 4).
      </Good>
      <p>
        The bad version turns “at least 24 hours” into “about a day,” which
        changes the definition.
      </p>

      <h3 className="text-xl font-bold text-slate-900 mt-8 mb-2">
        Rule 6: Cite every paraphrase
      </h3>
      <p>
        Put the citation in the same sentence or the one right after it. If you
        paraphrase three sentences from the same source in a row, make clear
        the whole stretch is theirs, for example by naming the authors at the
        start.
      </p>
      <Bad>
        Spacing study sessions over several weeks leads to better exam recall
        than studying everything in one night.
      </Bad>
      <Good>
        Spacing study sessions over several weeks leads to better exam recall
        than studying everything in one night (Rivera & Chen, 2021).
      </Good>

      <h3 className="text-xl font-bold text-slate-900 mt-8 mb-2">
        Rule 7: Compare your version with the original
      </h3>
      <p>
        When you finish, put the two side by side. If more than a few words in
        a row match, or the order of ideas is identical, revise it. Your
        school’s similarity checker can show you the same overlap your
        instructor would see.
      </p>
      <Bad>
        Students who spread their study sessions across weeks recalled more on
        exams than crammers (Rivera & Chen, 2021).
      </Bad>
      <Good>
        Spacing study over several weeks led to better exam recall than
        cramming (Rivera & Chen, 2021).
      </Good>
      <p>
        The first draft opens with the same seven words as the source. The
        revision does not.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-3">
        Common paraphrasing mistakes
      </h2>
      <ul className="list-disc pl-6 space-y-2 mb-4">
        <li>
          <strong>Patchwriting.</strong> Keeping the original structure and
          replacing words one at a time.
        </li>
        <li>
          <strong>Paraphrasing a source you only skimmed.</strong> You end up
          guessing at the meaning, and the paraphrase drifts.
        </li>
        <li>
          <strong>Citing once, then continuing without a cue.</strong> A reader
          cannot tell where the source’s ideas end and yours begin.
        </li>
        <li>
          <strong>Skipping the citation on statistics.</strong> Rewording a
          number or a finding does not make it common knowledge.
        </li>
        <li>
          <strong>Trusting a tool’s output blindly.</strong> This applies to any
          paraphrasing software. Check the meaning against the source every
          time.
        </li>
        <li>
          <strong>Relying on a low similarity score.</strong> A clean report
          does not mean you cited correctly. It only means the wording differs.
        </li>
      </ul>

      <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-3">
        How to cite paraphrased text in APA and MLA
      </h2>
      <p className="mb-3">
        Both styles require a citation for a paraphrase. The examples below use
        the invented source from above.
      </p>

      <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">APA 7th edition</h3>
      <p className="mb-2">
        Use the author’s last name and the year. A page number is optional for a
        paraphrase, but helpful when you point to a specific passage.
      </p>
      <ul className="list-disc pl-6 space-y-1 mb-3">
        <li>Narrative: Rivera and Chen (2021) found that…</li>
        <li>Parenthetical: …better exam recall (Rivera & Chen, 2021).</li>
      </ul>
      <p className="mb-2">Reference list entry (invented example):</p>
      <p className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm mb-4">
        Rivera, M., & Chen, L. (2021). Spacing study sessions and exam recall in
        undergraduates. <em>Journal of Learning Research, 12</em>(3), 201–219.
      </p>

      <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">MLA 9th edition</h3>
      <p className="mb-2">
        Use the author’s last name and a page number, with no year and no comma
        between them. If the source has no page numbers, use the author alone.
      </p>
      <ul className="list-disc pl-6 space-y-1 mb-3">
        <li>Narrative: Rivera and Chen found that… (204).</li>
        <li>Parenthetical: …better exam recall (Rivera and Chen 204).</li>
      </ul>
      <p className="mb-2">Works Cited entry (invented example):</p>
      <p className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm mb-4">
        Rivera, Maria, and Li Chen. “Spacing Study Sessions and Exam Recall in
        Undergraduates.” <em>Journal of Learning Research</em>, vol. 12, no. 3,
        2021, pp. 201–19.
      </p>
      <p className="mb-4">
        Our{' '}
        <Link
          href="/tools/citation-generator"
          className="text-blue-600 hover:underline"
        >
          citation generator
        </Link>{' '}
        can build these entries from a paper’s metadata. Always check the result
        against your style guide, and see our guide to{' '}
        <Link
          href="/blog/how-to-cite-research-paper-apa"
          className="text-blue-600 hover:underline"
        >
          citing a research paper in APA
        </Link>{' '}
        for more formats.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-3">
        Frequently asked questions
      </h2>
      <div className="space-y-5 mb-4">
        {FAQS.map((f) => (
          <div key={f.q}>
            <h3 className="font-bold text-slate-900 mb-1">{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-3">
        Conclusion
      </h2>
      <p className="mb-6">
        A good paraphrase comes from understanding the source, rebuilding the
        idea in your own structure, keeping the meaning accurate, and citing the
        author. If you want help seeing alternate ways to phrase a sentence,
        the Noor Scholar paraphraser can give you a starting draft. You still
        need to check it against the original and add the citation yourself.
      </p>
      <Link
        href="/tools/paraphraser"
        className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full transition-colors"
      >
        Try the Academic Paraphraser <ArrowRight className="w-4 h-4" />
      </Link>
    </article>
  );
}
