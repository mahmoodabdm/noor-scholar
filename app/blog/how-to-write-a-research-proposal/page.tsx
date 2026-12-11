import type { Metadata } from "next";
import Link from "next/link";

const SITE = "https://noor-scholar.vercel.app";
const SLUG = "how-to-write-a-research-proposal";
const URL = `${SITE}/blog/${SLUG}`;
const IMAGE = `${SITE}/${SLUG}.jpg`;
const TITLE = "How to Write a Research Proposal: Examples & 2026 Template";
const DESCRIPTION =
  "Learn how to write a research proposal step by step. Includes a 2026 template, title page rules, examples, and free tools to find and cite sources.";
const PUBLISHED = "2026-12-13";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Noor Scholar",
    type: "article",
    publishedTime: PUBLISHED,
    images: [
      {
        url: IMAGE,
        width: 1200,
        height: 630,
        alt: "How to Write a Research Proposal: Examples & 2026 Template",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

const faqs = [
  {
    q: "Do I need a hypothesis in my research proposal?",
    a: "Only if your study tests a prediction, which is common in science and social science projects. Humanities and qualitative proposals usually state a research question or a guiding argument instead. Check your assignment.",
  },
  {
    q: "Should I write a research proposal in future tense?",
    a: "Yes. A proposal describes work you have not done yet, so use phrases such as “this study will survey” and “participants will complete.” Switch to past tense when you write the finished paper.",
  },
  {
    q: "How many sources do I need in a research proposal?",
    a: "Follow the number in your assignment. If none is given, include enough scholarly sources to show what is already known and where your question fits. Quality and relevance matter more than count.",
  },
  {
    q: "Can I change my topic after my proposal is approved?",
    a: "Small changes are normal, such as adjusting your sample or narrowing the question. A major change, like a new topic or method, usually needs your instructor’s or advisor’s approval, so ask before you switch.",
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  image: [IMAGE],
  datePublished: PUBLISHED,
  dateModified: PUBLISHED,
  inLanguage: "en-US",
  mainEntityOfPage: { "@type": "WebPage", "@id": URL },
  author: { "@type": "Organization", name: "Noor Scholar", url: SITE },
  publisher: { "@type": "Organization", name: "Noor Scholar", url: SITE },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const toc: [string, string][] = [
  ["what-is", "What a research proposal is"],
  ["length", "Length"],
  ["parts", "Key parts"],
  ["format", "Formatting (APA & MLA)"],
  ["steps", "Step-by-step process"],
  ["template", "Outline template"],
  ["example", "Full example"],
  ["vs-paper", "Proposal vs. paper"],
  ["mistakes", "Common mistakes"],
  ["faq", "FAQ"],
];

const parts = [
  ["Title", "Names your topic, population, and approach in one specific line."],
  ["Introduction", "Gives background, states the problem, and explains why your study matters."],
  ["Research Question", "Defines the single question your project will answer, with a hypothesis if required."],
  ["Literature Review", "Summarizes what existing research says and shows the gap your study fills."],
  ["Methodology", "Explains who or what you will study, how you will collect data, and how you will analyze it."],
  ["Timeline", "Lays out the tasks you will finish and when, so readers can see the plan is realistic."],
  ["References", "Lists every source you cited, in the style your instructor assigned."],
];

const template = `[Title: A Specific Title That Names Your Topic and Population]

1. Introduction
   - Background: [Why Your Topic Matters]
   - Problem: [What Is Unknown or Unresolved]
   - Purpose: This proposal plans a study of [Your Topic] to [Your Goal].

2. Research Question
   - Main question: [Your Research Question]
   - Hypothesis (if required): [Your Prediction and Reason]

3. Literature Review
   - Theme 1: [What Sources Say About Subtopic A]
   - Theme 2: [What Sources Say About Subtopic B]
   - Gap: [What Your Study Adds]

4. Methodology
   - Design: [Survey, Experiment, Interviews, or Content Analysis]
   - Participants or Materials: [Who or What You Will Study, and How Many]
   - Data Collection: [Tools and Procedure]
   - Analysis: [How You Will Analyze the Data]
   - Ethics: [Consent, Privacy, Approval]

5. Timeline
   - Weeks 1-2: [Task]
   - Weeks 3-4: [Task]
   - Weeks 5-6: [Task]
   - Final week: [Task]

6. References
   - [Source 1 in APA 7 or MLA 9]
   - [Source 2 in APA 7 or MLA 9]`;

const comparison = [
  ["Purpose", "Convinces readers your study is worth doing", "Reports what you found and what it means"],
  ["Timing", "Written before the research", "Written after the research"],
  ["Tense", "Future (“will survey”)", "Past (“surveyed”)"],
  ["Results", "None yet", "Central section"],
  ["Focus", "Question, method, and plan", "Argument and evidence"],
  ["Typical length", "Shorter, often 1,000 to 3,000 words", "Longer, set by the assignment"],
];

const mistakes = [
  ["A topic that is too broad", "Narrow it to one population, setting, and question."],
  ["A vague research question", "Rewrite it so it names the variables or concepts you will examine."],
  ["A literature review that only lists sources", "Group sources by theme and end with the gap your study fills."],
  ["A methodology without details", "State your sample, tools, and analysis plan."],
  ["An unrealistic timeline", "Match the scope to the weeks you actually have."],
  ["Writing results in the proposal", "Describe what you will do, not what you expect to prove."],
  ["Ignoring ethics", "Mention consent, privacy, and any required approval."],
  ["Citation and formatting errors", "Use the assigned style and proofread every entry."],
];

const link = "text-blue-600 underline underline-offset-2 hover:text-blue-700";
const h2 = "mt-14 scroll-mt-24 text-2xl font-bold text-gray-900 sm:text-3xl";
const p = "mt-4 leading-8 text-gray-700";
const exampleBadge =
  "inline-block rounded-full bg-blue-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <main className="bg-white">
        <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/blog" className="hover:text-blue-600">Blog</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-700">Research Proposal</span>
          </nav>

          <header className="mt-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">Academic Writing</p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl">
              How to Write a Research Proposal: Examples &amp; 2026 Template
            </h1>
            <p className="mt-4 text-sm text-gray-500">
              <time dateTime={PUBLISHED}>December 13, 2026</time> · 10 min read
            </p>
          </header>

          <p className={`${p} mt-8 text-lg`}>
            Many students searching for how to write a research proposal are staring at an assignment that asks them to
            plan a study they have not done yet. That is the hard part: you have to sound confident about work that does
            not exist. A strong proposal solves this by answering three questions clearly. What will you study, why does
            it matter, and how will you do it? This guide breaks the process into steps, explains each part, and includes
            a copy-and-paste template and a full example proposal. Free tools are linked along the way to help you find,
            summarize, and cite sources.
          </p>

          <nav aria-label="In this guide" className="mt-8 rounded-xl border border-gray-200 bg-gray-50 p-5">
            <p className="text-sm font-semibold text-gray-900">In this guide</p>
            <ol className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
              {toc.map(([id, label], i) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-blue-600 hover:underline">
                    {i + 1}. {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* 1 */}
          <section id="what-is">
            <h2 className={h2}>What Is a Research Proposal and Why Is It Required?</h2>
            <p className={p}>
              A research proposal is a document that explains what you plan to study, why it matters, and how you will
              carry it out, before you start. It is a plan and an argument at the same time: you are asking your
              instructor, committee, or funder to approve the project.
            </p>
            <p className={p}>
              Proposals are required for three reasons. They show that your question is clear and your topic is
              manageable. They let a reader catch problems early, such as a method that cannot answer the question.
              And they save you time, because rewriting a plan is much easier than redoing a finished study.
            </p>
            <p className={p}>
              Your reader is usually a busy instructor or committee member who wants quick answers. Is the question
              clear? Is the plan realistic? Does the student know the existing research? A good proposal lets them say
              yes to all three without hunting through your pages.
            </p>
          </section>

          {/* 2 */}
          <section id="length">
            <h2 className={h2}>How Long Should a Research Proposal Be?</h2>
            <p className={p}>Typical lengths by level:</p>
            <ul className="mt-3 list-disc space-y-1 pl-6 leading-8 text-gray-700">
              <li><strong>Undergraduate:</strong> 1,000 to 1,500 words.</li>
              <li><strong>Graduate (master’s):</strong> 2,000 to 3,000 words.</li>
              <li><strong>PhD:</strong> 3,000 to 5,000 words.</li>
            </ul>
            <p className={p}>
              These are common ranges, not rules. The assignment, department, or funder sets the real limit, and some
              ask for a single page. Always follow the written guidelines, and ask your instructor if they do not give a
              length. A shorter limit means each section gets only a few sentences, so cut background first and keep
              the question and method. A longer limit leaves room for a fuller literature review and a more detailed
              analysis plan. Do not pad to hit a number. Readers notice, and a tight
              proposal almost always reads better than a stretched one.
            </p>
          </section>

          {/* 3 */}
          <section id="parts">
            <h2 className={h2}>What Are the Key Parts of a Research Proposal?</h2>
            <p className={p}>
              Most proposals contain the same seven parts. Your{" "}
              <Link href="/blog/how-to-write-a-literature-review" className={link}>literature review</Link> is usually
              the longest. If your instructor assigns an{" "}
              <Link href="/blog/how-to-write-an-annotated-bibliography" className={link}>annotated bibliography</Link>{" "}
              first, use it: the notes you wrote on each source become the raw material for your review.
            </p>
            <div className="mt-6 overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full min-w-[32rem] text-left text-sm">
                <thead className="bg-gray-50 text-gray-900">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Part</th>
                    <th className="px-4 py-3 font-semibold">What it does</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {parts.map(([a, b]) => (
                    <tr key={a}>
                      <td className="px-4 py-3 font-medium text-gray-900">{a}</td>
                      <td className="px-4 py-3">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4 */}
          <section id="format">
            <h2 className={h2}>How Do You Format a Research Proposal (APA &amp; MLA)?</h2>
            <p className={p}>Use the style your instructor assigns. The basics:</p>
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-8 text-gray-700">
              <li>
                <strong>APA 7 title page:</strong> a bold, centered title in the upper half of the page, followed by your
                name, department and university, course number and name, instructor, and due date. Put a page number in
                the top right corner of every page.
              </li>
              <li>
                <strong>MLA 9:</strong> no separate title page unless your instructor requests one. Put your name,
                instructor, course, and date at the top left of the first page, then the centered title.
              </li>
              <li>Use 12-point Times New Roman or a similarly readable font, with one-inch margins and double spacing.</li>
              <li>Start the reference list on a new page, with a hanging indent and alphabetical order.</li>
            </ul>
            <p className={p}>
              The <Link href="/tools/citation-generator" className={link}>citation generator</Link> can format your
              reference entries in APA, MLA, and Chicago. Check each entry against your style guide before you submit.
            </p>
            <p className={p}>
              Headings help readers scan. In APA, use a bold, centered heading for each main section, such as
              Introduction or Methodology. In MLA, headings are optional, so use them only if your instructor allows
              them, and keep the style consistent. Whichever style you follow, the section order should match the
              template below.
            </p>
          </section>

          {/* 5 */}
          <section id="steps">
            <h2 className={h2}>How to Write a Research Proposal Step by Step</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-6 leading-8 text-gray-700">
              <li>
                <strong>Narrow your topic.</strong> Move from a broad subject to a specific group and a specific
                relationship, such as “nighttime social media use and sleep in first-year students.”
              </li>
              <li>
                <strong>Find sources.</strong> Our guide on{" "}
                <Link href="/blog/how-to-find-research-papers-for-free" className={link}>
                  how to find research papers for free
                </Link>{" "}
                shows where to look. Save each source and its link as you go, and look for
                work that supports your idea as well as work that challenges it.
              </li>
              <li>
                <strong>Preview and read.</strong> Use the{" "}
                <Link href="/tools/summarizer" className={link}>summarizer</Link> to get an overview of a long paper and
                decide what deserves a close read. Then read the introduction, methods, and conclusion yourself.
              </li>
              <li>
                <strong>Write your research question.</strong> Make it specific and answerable with the time and
                resources you have. A good test is whether a classmate could tell, from the question alone, what data you
                would need to collect.
              </li>
              <li>
                <strong>Draft the literature review.</strong> Group sources by theme and finish with the gap your study
                fills. Our guide on{" "}
                <Link href="/blog/how-to-write-a-literature-review" className={link}>how to write a literature review</Link>{" "}
                explains the process.
              </li>
              <li>
                <strong>Plan the method and timeline.</strong> Describe your sample, tools, and analysis, then assign
                realistic dates to each task. Leave a buffer week for delays, since recruiting participants and getting
                approval often take longer than planned.
              </li>
              <li>
                <strong>Write the introduction last.</strong> By now you know exactly what the proposal argues. Then
                add the title, references, and a final proofread.
              </li>
            </ol>
          </section>

          {/* 6 */}
          <section id="template">
            <h2 className={h2}>Research Proposal Outline Template (Copy &amp; Paste)</h2>
            <p className={p}>
              Copy this outline into your document and replace each bracketed placeholder with your own content. Delete any
              section your assignment does not require, and keep the order your instructor specifies. If the guidelines
              name different headings, such as “Aims” instead of “Research Question,” use theirs.
            </p>
            <pre className="mt-6 overflow-x-auto whitespace-pre-wrap rounded-xl border border-blue-100 bg-blue-50/50 p-5 text-sm leading-7 text-gray-800">
              {template}
            </pre>
          </section>

          {/* 7 */}
          <section id="example">
            <h2 className={h2}>Research Proposal Example for College Students</h2>
            <p className={p}>
              The proposal below follows the template. It is fictional and was written for this guide, so its study,
              authors, and sources do not exist.
            </p>
            <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/50 p-5 text-gray-800">
              <p className={exampleBadge}>Example only · fictional study</p>
              <p className="mt-4 text-center font-bold">
                Nighttime Social Media Use and Sleep Duration Among First-Year College Students: A Survey Proposal
              </p>

              <p className="mt-5 font-semibold">Introduction</p>
              <p className="mt-1 leading-7">
                Sleep supports attention and memory, two skills first-year students rely on during exams. Many students
                report using social media late at night, yet the advice they receive about it is often vague. This
                proposal plans a study of nighttime social media use to learn whether the time students stop using it is
                related to how long they sleep.
              </p>

              <p className="mt-4 font-semibold">Research Question</p>
              <p className="mt-1 leading-7">
                Is the time first-year students stop using social media at night related to the number of hours they
                sleep on weekdays? The hypothesis is that students who stop later will report shorter sleep.
              </p>

              <p className="mt-4 font-semibold">Literature Review</p>
              <p className="mt-1 leading-7">
                A fictional study by Alvarez and Chen (2024) reported that late-night use was linked to shorter sleep in
                first-year students, with notifications as a proposed cause. This proposal builds on that idea by
                focusing on the time students stop using social media rather than on total screen time. A real proposal
                would review five to ten sources here, grouped by theme, and compare what they found.
              </p>

              <p className="mt-4 font-semibold">Methodology</p>
              <p className="mt-1 leading-7">
                The study will use an anonymous online survey of about 150 first-year students recruited through first-year
                seminar classes. Participants will report their usual weekday bedtime, wake time, and the time they last
                use social media, along with work hours and caffeine use. The analysis will compare average sleep hours
                across groups and use regression to control for work hours and caffeine. Participation will be voluntary,
                with informed consent, and the study will be submitted for instructor approval before data collection.
              </p>

              <p className="mt-4 font-semibold">Timeline</p>
              <p className="mt-1 leading-7">
                Weeks 1 and 2: finalize the survey and obtain approval. Weeks 3 and 4: recruit participants and collect
                responses. Week 5: analyze the data. Weeks 6 and 7: write the report. Week 8: revise and submit.
              </p>

              <p className="mt-4 font-semibold">References</p>
              <p className="mt-1 leading-7" style={{ paddingLeft: "2rem", textIndent: "-2rem" }}>
                Alvarez, M. R., &amp; Chen, T. L. (2024). Nighttime social media use and sleep duration among first-year
                college students. <em>Journal of Student Health and Behavior, 18</em>(2), 112–128. (Fictional source.)
              </p>
            </div>
          </section>

          {/* 8 */}
          <section id="vs-paper">
            <h2 className={h2}>Research Proposal vs. Research Paper: What Is the Difference?</h2>
            <p className={p}>
              A proposal argues that a study should happen. A research paper reports the study after it has happened.
              That difference changes the tense, the content, and the length. Once your proposal is approved, our full
              guide on{" "}
              <Link href="/blog/how-to-write-a-research-paper" className={link}>how to write a research paper</Link>{" "}
              covers the next stage.
            </p>
            <div className="mt-6 overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full min-w-[36rem] text-left text-sm">
                <thead className="bg-gray-50 text-gray-900">
                  <tr>
                    <th className="px-4 py-3 font-semibold" />
                    <th className="px-4 py-3 font-semibold">Research proposal</th>
                    <th className="px-4 py-3 font-semibold">Research paper</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {comparison.map(([a, b, c]) => (
                    <tr key={a}>
                      <td className="px-4 py-3 font-medium text-gray-900">{a}</td>
                      <td className="px-4 py-3">{b}</td>
                      <td className="px-4 py-3">{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={p}>
              A quick test: if your draft reports findings or says “the results showed,” it is a paper. If it explains
              what you will do and why, it is a proposal.
            </p>
          </section>

          {/* 9 */}
          <section id="mistakes">
            <h2 className={h2}>Common Research Proposal Mistakes That Get Rejected</h2>
            <p className={p}>
              Most rejected proposals fail for the same few reasons. Check your draft against this list before you
              submit it.
            </p>
            <div className="mt-6 overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full min-w-[34rem] text-left text-sm">
                <thead className="bg-gray-50 text-gray-900">
                  <tr>
                    <th className="w-10 px-4 py-3 font-semibold">#</th>
                    <th className="px-4 py-3 font-semibold">Mistake</th>
                    <th className="px-4 py-3 font-semibold">Fix</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {mistakes.map(([m, f], i) => (
                    <tr key={m}>
                      <td className="px-4 py-3">{i + 1}</td>
                      <td className="px-4 py-3 font-medium text-gray-900">{m}</td>
                      <td className="px-4 py-3">{f}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 10 */}
          <section id="faq">
            <h2 className={h2}>Frequently Asked Questions About Research Proposals</h2>
            <div className="mt-6 space-y-6">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="text-lg font-semibold text-gray-900">{f.q}</h3>
                  <p className="mt-2 leading-8 text-gray-700">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 11 */}
          <section id="conclusion">
            <h2 className={h2}>Conclusion: How to Write a Research Proposal That Gets Approved</h2>
            <p className={p}>
              Knowing how to write a research proposal comes down to a clear question, a literature review that shows the
              gap, and a method and timeline a reader can believe. Use the template above, follow your assignment’s
              length and format, and write the introduction last. Then
              read the whole document once as if you were the instructor, and ask whether you would approve it. When the proposal is approved, our guide on{" "}
              <Link href="/blog/how-to-write-a-research-paper" className={link}>how to write a research paper</Link>{" "}
              will help you with the full draft, and the{" "}
              <Link href="/tools/citation-generator" className={link}>citation generator</Link> will keep your references
              in order.
            </p>
            <div className="mt-8 rounded-2xl bg-blue-600 p-6 text-center text-white sm:p-8">
              <p className="text-xl font-bold">Ready to format your sources?</p>
              <p className="mt-2 text-blue-100">Create APA, MLA, and Chicago citations in a few clicks.</p>
              <Link
                href="/tools/citation-generator"
                className="mt-5 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-blue-700 hover:bg-blue-50"
              >
                Open the Citation Generator
              </Link>
            </div>
          </section>
        </article>
      </main>
    </>
  );
}
