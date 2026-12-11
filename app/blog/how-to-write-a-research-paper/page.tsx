import type { Metadata } from "next";
import Link from "next/link";

const SITE = "https://noor-scholar.vercel.app";
const SLUG = "how-to-write-a-research-paper";
const URL = `${SITE}/blog/${SLUG}`;
const IMAGE = `${SITE}/${SLUG}.jpg`;
const TITLE = "How to Write a Research Paper: Step-by-Step Guide for Students (2026)";
const DESCRIPTION =
  "Learn how to write a research paper step by step: choose a topic, find sources, write a thesis, outline, cite, and check your draft. Updated for 2026.";
const PUBLISHED = "2026-12-11";

// Set to true once /blog/how-to-find-peer-reviewed-articles-for-free is live.
const HAS_PEER_REVIEWED_GUIDE = false;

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
    images: [{ url: IMAGE, width: 1200, height: 630, alt: "How to Write a Research Paper: Step-by-Step Guide for Students" }],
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
    q: "How long should a research paper be?",
    a: "Length depends on the assignment and your level. Many undergraduate papers fall between 5 and 15 pages, but your instructor’s rubric always comes first. If no length is given, ask. A paper that fully supports its thesis in fewer pages is better than one padded to reach a number.",
  },
  {
    q: "How many sources do I need?",
    a: "Follow the number in your assignment. If none is given, use enough scholarly sources to support every major claim, and add at least one that disagrees with your position so you can respond to it. Quality matters more than count.",
  },
  {
    q: "How long does it take to write a research paper?",
    a: "Plan backward from the due date. A common split is about one-quarter of your time for topic, sources, and reading, one-quarter for the outline and thesis, one-third for drafting, and the rest for revision and citations. Starting with the outline saves the most time.",
  },
  {
    q: "What is the difference between a research paper and an essay?",
    a: "An essay can rest mostly on your own reasoning. A research paper must support its argument with evidence from outside sources, and it documents those sources with citations and a reference list.",
  },
  {
    q: "Should I write the abstract first or last?",
    a: "Write it last. An abstract summarizes your question, method, findings, and conclusion, so you can only write it accurately once the paper is finished.",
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

const toc = [
  ["topic", "Choose a topic"],
  ["sources", "Find sources"],
  ["thesis", "Write a thesis statement"],
  ["outline", "Create an outline"],
  ["introduction", "Write the introduction"],
  ["body", "Write the body paragraphs"],
  ["literature-review", "Write the literature review"],
  ["abstract", "Write an abstract"],
  ["citations", "Cite correctly"],
  ["paraphrase", "Paraphrase without plagiarizing"],
  ["check", "Check your draft"],
  ["mistakes", "Common mistakes"],
  ["faq", "FAQ"],
];

const topicExamples = [
  {
    label: "Too broad",
    topic: "Social media",
    note: "Thousands of studies and no clear focus. You could write a book on it.",
    style: "border-rose-200 bg-rose-50 text-rose-800",
  },
  {
    label: "Too narrow",
    topic: "Sleep habits of students in one dorm during finals week",
    note: "Almost no published research to draw on, and the findings would not apply beyond one building.",
    style: "border-amber-200 bg-amber-50 text-amber-800",
  },
  {
    label: "Just right",
    topic: "How nighttime social media use affects sleep duration in U.S. college students",
    note: "A specific group, a clear relationship, and enough research to build an argument.",
    style: "border-emerald-200 bg-emerald-50 text-emerald-800",
  },
];

const thesisExamples = [
  {
    bad: "Social media affects sleep.",
    good: "Nighttime social media use shortens sleep for college students because notifications and endless scrolling push bedtime later.",
  },
  {
    bad: "Sleep is important for students.",
    good: "First-year seminars should teach sleep habits because poor sleep makes it harder for students to keep up with coursework.",
  },
  {
    bad: "This paper will discuss phones and bedtime.",
    good: "Keeping phones out of the bedroom is the most practical way for students to protect their sleep, because checking them in bed is a hard habit to resist.",
  },
];

const outline: { h: string; items: string[] }[] = [
  {
    h: "Working thesis",
    items: [
      "Nighttime social media use shortens sleep for college students, and simple limits on evening use reduce the harm.",
    ],
  },
  {
    h: "I. Introduction",
    items: [
      "A. Hook: scrolling past midnight before an early class",
      "B. Background: how college students use social media and why sleep matters for learning",
      "C. Thesis statement",
    ],
  },
  {
    h: "II. Literature review",
    items: [
      "A. Research linking screen time to sleep duration",
      "B. Research on sleep quality and daytime functioning",
      "C. The gap your paper addresses: which specific habits matter most",
    ],
  },
  {
    h: "III. Body section 1: How social media delays bedtime",
    items: [
      "A. Point: endless feeds remove natural stopping points",
      "B. Evidence: findings from two or three peer-reviewed studies",
      "C. Explanation and link to the next section",
    ],
  },
  {
    h: "IV. Body section 2: How notifications interrupt sleep",
    items: [
      "A. Point: alerts wake students or pull them back online",
      "B. Evidence: studies on phone use during the night",
      "C. Explanation and link",
    ],
  },
  {
    h: "V. Body section 3: What students can change",
    items: [
      "A. Evening limits and keeping phones out of reach",
      "B. Campus-level options such as sleep education",
    ],
  },
  {
    h: "VI. Counterargument",
    items: [
      "A. Other causes of poor sleep: work hours, stress, caffeine",
      "B. Response: why social media still deserves attention",
    ],
  },
  {
    h: "VII. Conclusion",
    items: [
      "A. Restate the thesis in new words",
      "B. Summarize the three main points",
      "C. Practical implications and questions for future research",
    ],
  },
  { h: "VIII. References", items: ["All sources in one style, such as APA 7"] },
];

const mistakes = [
  ["Choosing a topic that is too broad", "Narrow it by population, place, or a specific question."],
  ["Writing a thesis that states a fact", "Make a claim a reasonable reader could disagree with."],
  ["Drafting before reading enough", "Collect and read your sources first, with notes."],
  ["Summarizing sources instead of using them", "After each source, explain what it means for your argument."],
  ["Skipping the outline", "Outline first, then adjust it as you learn more."],
  ["Relying on random websites", "Use peer-reviewed articles and credible institutional sources."],
  ["Changing a few words and calling it paraphrase", "Rewrite from memory in your own structure, then cite."],
  ["Missing or inconsistent citations", "Cite as you write and stick to one style."],
  ["Filling pages with long quotes", "Quote only when the exact wording matters. Paraphrase the rest."],
  ["Skipping revision", "Rest a day, reread against the assignment, then edit."],
];

const link = "text-blue-600 underline underline-offset-2 hover:text-blue-700";
const h2 = "mt-14 scroll-mt-24 text-2xl font-bold text-gray-900 sm:text-3xl";
const p = "mt-4 leading-8 text-gray-700";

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
            <span className="text-gray-700">Research Paper Guide</span>
          </nav>

          <header className="mt-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">Academic Writing</p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl">
              How to Write a Research Paper: Step-by-Step Guide for Students (2026)
            </h1>
            <p className="mt-4 text-sm text-gray-500">
              <time dateTime={PUBLISHED}>December 11, 2026</time> · 10 min read
            </p>
          </header>

          <p className={`${p} mt-8 text-lg`}>
            Learning how to write a research paper is hard because nobody teaches it as a sequence. Most students get a
            prompt and a due date, then jump straight to drafting. They pick a topic that is too big, collect sources at
            random, and write an introduction before they know what they are arguing. This guide fixes that by breaking
            the work into clear steps, from choosing a topic to checking your final draft. Each step includes examples
            you can copy, plus links to our deeper guides and free tools. Work through it in order, or jump to the step
            where you are stuck.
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

          {/* 1. Topic */}
          <section id="topic">
            <h2 className={h2}>How to Choose a Research Paper Topic?</h2>
            <p className={p}>
              A good topic is narrow enough to cover in your page limit and broad enough to find real sources. Start with
              your assignment sheet, then ask three questions. Does it interest me? Can I find at least ten scholarly
              sources on it? Can I make a claim about it, not just describe it? Narrow the topic in steps: subject, then
              a specific group, then a specific relationship or question. Here is one topic at three levels.
            </p>
            <div className="mt-6 grid gap-4">
              {topicExamples.map((t) => (
                <div key={t.label} className={`rounded-xl border p-4 ${t.style}`}>
                  <p className="text-xs font-bold uppercase tracking-wide">{t.label}</p>
                  <p className="mt-1 font-semibold">{t.topic}</p>
                  <p className="mt-1 text-sm opacity-90">{t.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Sources */}
          <section id="sources">
            <h2 className={h2}>How to Find Sources for a Research Paper?</h2>
            <p className={p}>
              Start with peer-reviewed articles, because instructors expect them. Search with specific phrases such as
              “screen time” and “sleep quality” instead of a broad word like “technology.” Filter by year so most of your
              sources are recent, but keep older papers that other authors cite again and again. Save every source in one
              list as you go, with its link or DOI, so you never have to hunt for it twice.
            </p>
            <p className={p}>
              You can search millions of papers for free with <Link href="/search" className={link}>Noor Scholar search</Link>.
              For a walkthrough, read our guide on{" "}
              <Link href="/blog/how-to-find-research-papers-for-free" className={link}>how to find research papers for free</Link>
              {HAS_PEER_REVIEWED_GUIDE && (
                <>
                  {" "}and our companion guide on{" "}
                  <Link href="/blog/how-to-find-peer-reviewed-articles-for-free" className={link}>finding peer-reviewed articles</Link>
                </>
              )}
              , or compare options in our list of{" "}
              <Link href="/blog/best-google-scholar-alternatives" className={link}>Google Scholar alternatives</Link>.
              Read the abstract, introduction, and conclusion first. If a paper still looks useful, read the rest. The{" "}
              <Link href="/tools/summarizer" className={link}>summarizer</Link> can help you decide whether a long paper is
              worth your time.
            </p>
          </section>

          {/* 3. Thesis */}
          <section id="thesis">
            <h2 className={h2}>How to Write a Thesis Statement (With Examples)?</h2>
            <p className={p}>
              A thesis statement is one or two sentences that state your main claim and the reason for it. It should be
              arguable, specific, and provable with evidence. If nobody could disagree with it, it is a fact, not a
              thesis. A reliable pattern is topic, plus position, plus reason. These thesis statement examples show the
              difference.
            </p>
            <div className="mt-6 space-y-4">
              {thesisExamples.map((t, i) => (
                <div key={i} className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
                    <p className="text-xs font-bold uppercase tracking-wide">Weak</p>
                    <p className="mt-1">{t.bad}</p>
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                    <p className="text-xs font-bold uppercase tracking-wide">Strong</p>
                    <p className="mt-1">{t.good}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Outline */}
          <section id="outline">
            <h2 className={h2}>How to Write a Research Paper Outline?</h2>
            <p className={p}>
              A research paper outline is your map. Spend thirty minutes on it and the draft goes faster, because every
              paragraph already has a job. Below is a complete outline for the topic “How social media affects student
              sleep.” Adapt the headings to your assignment.
            </p>
            <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/50 p-5">
              {outline.map((s) => (
                <div key={s.h} className="mb-4 last:mb-0">
                  <p className="font-semibold text-gray-900">{s.h}</p>
                  <ul className="mt-1 space-y-1 pl-4 text-sm text-gray-700">
                    {s.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Introduction */}
          <section id="introduction">
            <h2 className={h2}>How to Write a Research Paper Introduction?</h2>
            <p className={p}>
              An introduction does four jobs: it hooks the reader, gives background, shows the problem or gap, and states
              your thesis. Open with a question, a short scene, or a clear problem. Skip dictionary definitions and
              sweeping claims about all of history. Write a first version before you draft, then rewrite it once the body
              is done. Here is a short example:
            </p>
            <blockquote className="mt-4 rounded-r-xl border-l-4 border-blue-600 bg-gray-50 p-4 text-gray-700">
              Most college students fall asleep with a phone in their hand. That habit matters because sleep supports
              memory, mood, and attention, all of which students need during exams. Researchers have linked screen time to
              shorter sleep, but advice for students often stays vague. This paper argues that nighttime social media use
              shortens student sleep and that evening limits are the most practical fix.
            </blockquote>
          </section>

          {/* 6. Body */}
          <section id="body">
            <h2 className={h2}>How to Write the Body Paragraphs of a Research Paper?</h2>
            <p className={p}>
              Use the PEEL method for each paragraph, with one main idea per paragraph:
            </p>
            <ul className="mt-4 space-y-2 leading-8 text-gray-700">
              <li><strong>Point:</strong> open with a topic sentence that makes one claim.</li>
              <li><strong>Evidence:</strong> support it with a finding, statistic, or quotation from a source, and cite it.</li>
              <li><strong>Explain:</strong> say what the evidence shows and why it matters for your thesis.</li>
              <li><strong>Link:</strong> connect the paragraph to your thesis or to the next paragraph.</li>
            </ul>
            <p className={p}>A sample paragraph, with the evidence left for you to fill in from your own sources:</p>
            <blockquote className="mt-4 rounded-r-xl border-l-4 border-blue-600 bg-gray-50 p-4 text-gray-700">
              Notifications are one of the clearest ways social media cuts into sleep. <em>[Evidence: a finding from a
              peer-reviewed study, cited as (Author, Year).]</em> Even a short interruption can pull a student back online
              and push sleep later. That means limits on evening alerts address the problem directly, which leads to the
              question of what students can realistically change.
            </blockquote>
          </section>

          {/* 7. Literature review */}
          <section id="literature-review">
            <h2 className={h2}>How to Write a Literature Review?</h2>
            <p className={p}>
              A literature review summarizes and compares what existing research says about your topic. It is not a list
              of one-paragraph summaries. Group sources by theme, point out where they agree and disagree, and finish by
              naming the gap your paper fills. In a short paper it may be a paragraph or two inside the background
              section. In a longer paper it gets its own section. Our full guide on{" "}
              <Link href="/blog/how-to-write-a-literature-review" className={link}>how to write a literature review</Link>{" "}
              walks through the process.
            </p>
          </section>

          {/* 8. Abstract */}
          <section id="abstract">
            <h2 className={h2}>How to Write an Abstract for a Research Paper?</h2>
            <p className={p}>
              An abstract is a short summary of the whole paper, usually 150 to 250 words: the question, method, main
              findings, and conclusion. Write it last, when you know exactly what the paper says, and check your
              instructor’s word limit first. Our guide on{" "}
              <Link href="/blog/how-to-write-an-abstract-for-a-research-paper" className={link}>how to write an abstract for a research paper</Link>{" "}
              includes good and bad examples.
            </p>
          </section>

          {/* 9. Citations */}
          <section id="citations">
            <h2 className={h2}>How to Cite a Research Paper Correctly?</h2>
            <p className={p}>
              Every idea, statistic, and quotation that is not your own needs an in-text citation and an entry in your
              reference list. Your field usually sets the style: APA is common in psychology and education, MLA in English
              and the humanities, and Chicago in history. If the assignment does not say, ask. An APA in-text citation
              looks like (Author, 2024). In MLA it looks like (Author 45). Keep a running reference list while you write
              so you do not rebuild it the night before the deadline.
            </p>
            <p className={p}>
              For details, see how to cite a research paper in{" "}
              <Link href="/blog/how-to-cite-research-paper-apa" className={link}>APA format</Link> and our comparison of{" "}
              <Link href="/blog/mla-vs-apa-vs-chicago" className={link}>MLA vs. APA vs. Chicago</Link>. To format entries
              quickly, use the <Link href="/tools/citation-generator" className={link}>citation generator</Link>, then
              check the result against your style guide.
            </p>
          </section>

          {/* 10. Paraphrase */}
          <section id="paraphrase">
            <h2 className={h2}>How to Paraphrase Without Plagiarizing?</h2>
            <p className={p}>
              Paraphrasing means restating an idea from a source in your own words and sentence structure, with a
              citation. Swapping a few words is not enough. Read the passage, close the source, write the idea from
              memory, then compare to make sure you did not copy its structure. Cite it anyway, because the idea still
              belongs to the author. Use quotation marks for exact wording.
            </p>
            <p className={p}>
              Our guide on{" "}
              <Link href="/blog/how-to-paraphrase-without-plagiarizing" className={link}>how to paraphrase without plagiarizing</Link>{" "}
              gives seven rules with examples, and{" "}
              <Link href="/blog/how-to-avoid-plagiarism" className={link}>how to avoid plagiarism</Link> covers the wider
              picture. The <Link href="/tools/paraphraser" className={link}>paraphraser</Link> can show alternative
              phrasings, but always edit the result yourself.
            </p>
          </section>

          {/* 11. Check */}
          <section id="check">
            <h2 className={h2}>How to Check Your Research Paper Before Submitting?</h2>
            <p className={p}>
              Let the draft rest for a day if you can, then do three passes. First, read it aloud to catch awkward
              sentences. Second, check structure: does every paragraph support the thesis? Third, check sources: is every
              claim cited, and is every citation in the reference list?
            </p>
            <p className={p}>
              Run the <Link href="/tools/plagiarism-checker" className={link}>plagiarism checker</Link> to find passages
              that sit too close to a source. Then paste your own draft into the{" "}
              <Link href="/tools/summarizer" className={link}>summarizer</Link> to see whether the main argument comes
              through in a few sentences. If the summary misses your thesis, your readers may miss it too.
            </p>
          </section>

          {/* 12. Mistakes */}
          <section id="mistakes">
            <h2 className={h2}>What Are the Most Common Research Paper Mistakes?</h2>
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

          {/* 13. FAQ */}
          <section id="faq">
            <h2 className={h2}>What Do Students Ask Most About Research Papers?</h2>
            <div className="mt-6 space-y-6">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="text-lg font-semibold text-gray-900">{f.q}</h3>
                  <p className="mt-2 leading-8 text-gray-700">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 14. Conclusion + CTA */}
          <section id="conclusion">
            <h2 className={h2}>Where Should You Start With Your Paper?</h2>
            <p className={p}>
              Knowing how to write a research paper comes down to doing the steps in order: topic, sources, thesis,
              outline, draft, citations, and a final check. Pick the step you are on today and finish only that one. Your
              reference list is a good place to build momentum, since it keeps your sources organized from the start.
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
