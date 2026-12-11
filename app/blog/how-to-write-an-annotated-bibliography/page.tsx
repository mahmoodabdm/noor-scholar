import type { Metadata } from "next";
import Link from "next/link";

const SITE = "https://noor-scholar.vercel.app";
const SLUG = "how-to-write-an-annotated-bibliography";
const URL = `${SITE}/blog/${SLUG}`;
const IMAGE = `${SITE}/${SLUG}.jpg`;
const TITLE = "How to Write an Annotated Bibliography: Examples & 2026 Guide";
const DESCRIPTION =
  "Learn how to write an annotated bibliography step by step. Includes APA 7 and MLA 9 examples, formatting rules, and free tools to summarize and cite.";
const PUBLISHED = "2026-12-12";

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
    images: [{ url: IMAGE, width: 1200, height: 630, alt: "How to Write an Annotated Bibliography: Examples & 2026 Guide" }],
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
    q: "Does an annotated bibliography need an introduction?",
    a: "Only if your instructor asks for one. When required, the introduction is a short paragraph that states your topic and explains how you chose your sources. Otherwise, start directly with the first citation.",
  },
  {
    q: "Should I write in first person?",
    a: "Usually no. Most annotated bibliographies use third person and focus on the source. If your assignment asks you to reflect on how a source fits your project, a few first-person sentences are acceptable. Check the instructions.",
  },
  {
    q: "How many sources should I include?",
    a: "The assignment sets the number. If it does not, ask your instructor, and choose quality over quantity. Each source should add something the others do not.",
  },
  {
    q: "Can I use the article’s abstract as my annotation?",
    a: "No. The abstract was written by the author, so copying it is plagiarism, and it does not explain how the source helps your research. Read the abstract to get oriented, then write your own annotation.",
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
  ["what-is", "What is an annotated bibliography?"],
  ["abstract-vs-annotation", "Abstract vs. annotated bibliography"],
  ["format", "How to format it"],
  ["steps", "Step-by-step process"],
  ["length", "Annotation length"],
  ["apa-example", "APA 7 example"],
  ["mla-example", "MLA 9 example"],
  ["descriptive-vs-evaluative", "Descriptive vs. evaluative"],
  ["summarize", "Summarizing without plagiarizing"],
  ["mistakes", "Common mistakes"],
  ["faq", "FAQ"],
];

const comparison = [
  ["Written by", "The paper’s author", "You, the researcher"],
  ["Purpose", "Helps readers decide whether to read the paper", "Shows what a source says and how it fits your project"],
  ["Where it appears", "Top of a paper or in a database record", "Under each citation in your bibliography"],
  ["Covers", "Question, method, findings, conclusion", "Main argument, method, quality, usefulness to you"],
  ["Evaluation", "No", "Often, depending on the assignment"],
  ["Typical length", "150 to 250 words", "100 to 200 words per source"],
];

const mistakes = [
  ["Copying the abstract", "Read the full source, then write your own summary from memory."],
  ["Summarizing only, when evaluation is required", "Add one or two sentences on the source’s quality and how you will use it."],
  ["Writing vague annotations", "Name the argument, the method, and the main finding."],
  ["Letting annotations run too long", "Stay near 150 words unless the assignment says otherwise."],
  ["Listing sources in the wrong order", "Alphabetize by the first author’s last name, or by title if there is no author."],
  ["Citation errors", "Follow the assigned style and check each entry against the style guide."],
  ["Inconsistent formatting", "Apply the same indent and spacing to every entry."],
  ["Annotating a source you only skimmed", "Read the introduction, methods, results, and conclusion first."],
];

const link = "text-blue-600 underline underline-offset-2 hover:text-blue-700";
const h2 = "mt-14 scroll-mt-24 text-2xl font-bold text-gray-900 sm:text-3xl";
const p = "mt-4 leading-8 text-gray-700";
const hang = { paddingLeft: "2rem", textIndent: "-2rem" } as const;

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
            <span className="text-gray-700">Annotated Bibliography</span>
          </nav>

          <header className="mt-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">Academic Writing</p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl">
              How to Write an Annotated Bibliography: Examples &amp; 2026 Guide
            </h1>
            <p className="mt-4 text-sm text-gray-500">
              <time dateTime={PUBLISHED}>December 12, 2026</time> · 9 min read
            </p>
          </header>

          <p className={`${p} mt-8 text-lg`}>
            If you are searching for how to write an annotated bibliography, you are probably holding an assignment that
            asks for a list of sources with a short note under each one. It looks simple, but many students lose points
            by writing summaries that are vague, too long, or copied from the abstract. This guide explains what an
            annotated bibliography is, how to format it, and how to write each annotation. You will see complete APA 7
            and MLA 9 examples, a side-by-side look at descriptive and evaluative annotations, and a table of common
            mistakes.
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

          <section id="what-is">
            <h2 className={h2}>What Is an Annotated Bibliography?</h2>
            <p className={p}>
              An annotated bibliography is a list of sources in which each citation is followed by a short paragraph
              called an annotation. The annotation summarizes the source, evaluates it, explains how it fits your
              project, or does some mix of the three. Instructors assign it to check that you have actually read your
              sources, and to help you plan a paper before you start drafting.
            </p>
            <p className={p}>Every entry has the same parts:</p>
            <ul className="mt-3 list-disc space-y-1 pl-6 leading-8 text-gray-700">
              <li>A full citation in the assigned style, such as APA 7 or MLA 9.</li>
              <li>A summary of the source’s question, method, and main finding.</li>
              <li>Where required, an assessment of its strengths and limits and a note on how you will use it.</li>
            </ul>
          </section>

          <section id="abstract-vs-annotation">
            <h2 className={h2}>What Is the Difference Between an Abstract and an Annotated Bibliography?</h2>
            <p className={p}>
              An abstract summarizes a paper from the author’s point of view. An annotation summarizes, and often
              evaluates, a source from your point of view and for your project. The abstract sits at the top of an
              article. The annotation sits under a citation in your list. Never paste a source’s abstract in as your
              annotation. Someone else wrote it, and it says nothing about how the source helps you. For help with the
              other side of this, see our guide on{" "}
              <Link href="/blog/how-to-write-an-abstract-for-a-research-paper" className={link}>
                how to write an abstract for a research paper
              </Link>.
            </p>
            <div className="mt-6 overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full min-w- text-left text-sm">
                <thead className="bg-gray-50 text-gray-900">
                  <tr>
                    <th className="px-4 py-3 font-semibold" />
                    <th className="px-4 py-3 font-semibold">Abstract</th>
                    <th className="px-4 py-3 font-semibold">Annotation</th>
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
          </section>

          <section id="format">
            <h2 className={h2}>How Do You Format an Annotated Bibliography?</h2>
            <p className={p}>
              Formatting follows the citation style your instructor assigns, plus a few rules that apply to nearly every
              style:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-8 text-gray-700">
              <li>Center the title “Annotated Bibliography” at the top of the page. APA makes it bold.</li>
              <li>Alphabetize entries by the first author’s last name, or by title when there is no author.</li>
              <li>Give each citation a hanging indent: the first line at the margin, later lines indented half an inch.</li>
              <li>Start the annotation on a new line under the citation, indented. APA uses a half-inch indent. Many MLA instructors expect one inch, so check yours.</li>
              <li>Double-space everything unless your instructor says otherwise, with no extra space between entries.</li>
            </ul>
            <p className={p}>
              To build the citation line, the{" "}
              <Link href="/tools/citation-generator" className={link}>citation generator</Link> can format APA, MLA, and
              【entity-Chicago¦canonical_name=Chicago】 entries for you. Check each one against your style guide before adding the annotation.
            </p>
          </section>

          <section id="steps">
            <h2 className={h2}>How to Write an Annotated Bibliography Step by Step</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-6 leading-8 text-gray-700">
              <li>
                <strong>Read the assignment.</strong> Note the citation style, the number of sources, the annotation
                length, and whether you must summarize, evaluate, or reflect.
              </li>
              <li>
                <strong>Collect scholarly sources.</strong> Search for peer-reviewed articles and books that address your
                topic from different angles. You can search for free on{" "}
                <Link href="/search" className={link}>Noor Scholar</Link>.
              </li>
              <li>
                <strong>Preview, then read.</strong> The{" "}
                <Link href="/tools/summarizer" className={link}>summarizer</Link> can give you a quick overview of a long
                paper so you can decide what to read closely. It does not replace reading: you still need the
                introduction, methods, results, and conclusion.
              </li>
              <li>
                <strong>Write the citation.</strong> Use the assigned style and double-check names, dates, and page
                numbers.
              </li>
              <li>
                <strong>Draft the annotation.</strong> State the main argument, how the authors tested it, and what they
                found. Then add an evaluation of quality and a sentence on how you will use the source.
              </li>
              <li>
                <strong>Revise and alphabetize.</strong> Trim filler, check length, confirm the formatting, and sort the
                list.
              </li>
            </ol>
          </section>

          <section id="length">
            <h2 className={h2}>How Long Should an Annotation Be?</h2>
            <p className={p}>
              Most annotations run 100 to 200 words, and 150 is the usual target. That is a solid paragraph of four to
              seven sentences: enough for the argument, the method, the finding, and a brief evaluation. A short list of
              sources with quick notes may need only two or three sentences.
            </p>
            <p className={p}>
              Some professors want more. Graduate courses, thesis proposals, and assignments that combine a summary, an
              evaluation, and a reflection often ask for 200 to 300 words or a full page per source. When the rubric
              gives a range, stay inside it. When it gives none, ask.
            </p>
          </section>

          <section id="apa-example">
            <h2 className={h2}>Annotated Bibliography Example in APA 7th Edition</h2>
            <p className={p}>
              Below is a complete APA 7 entry. The study is fictional and was invented for this guide, so do not cite it.
              For a closer look at the rules behind the citation line, see{" "}
              <Link href="/blog/mla-vs-apa-vs-chicago" className={link}>MLA vs. APA vs. Chicago</Link>, or generate your
              own entries with the <Link href="/tools/citation-generator" className={link}>citation generator</Link>.
            </p>
            <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/50 p-5 text-gray-800">
              <p className="inline-block rounded-full bg-blue-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                Example only · fictional study
              </p>
              <p className="mt-4 text-center font-bold">Annotated Bibliography</p>
              <p className="mt-4 leading-7" style={hang}>
                Alvarez, M. R., &amp; Chen, T. L. (2024). Nighttime social media use and sleep duration among first-year
                college students. <em>Journal of Student Health and Behavior, 18</em>(2), 112–128.
                https://doi.org/10.0000/example.2024.0182
              </p>
              <p className="mt-2 leading-7" style={{ paddingLeft: "2rem" }}>
                Alvarez and Chen (2024) surveyed 412 first-year students about their nightly social media use and sleep
                across one semester. Students who used social media after midnight slept about 25 minutes less per night
                than students who stopped earlier, even after the authors accounted for work hours and caffeine. The
                authors argue that notifications and endless scrolling, rather than total screen time, explain most of
                the lost sleep. They also recommend that future studies track sleep with wearable devices. The study’s strengths are its clear measures and its focus on one age group. Its limits
                are that students reported their own sleep, which can be inaccurate, and that the sample came from only
                two universities. This source supports the claim that evening habits matter more than overall phone use.
                It also raises a counterargument worth addressing: students with heavy workloads may sleep less for
                reasons unrelated to social media.
              </p>
            </div>
          </section>

          <section id="mla-example">
            <h2 className={h2}>Annotated Bibliography Example in MLA 9th Edition</h2>
            <p className={p}>
              Here is the same fictional study in MLA 9. Notice that MLA lists author names differently, spells out “vol.”
              and “no.,” and capitalizes the article title. Our comparison of{" "}
              <Link href="/blog/mla-vs-apa-vs-chicago" className={link}>MLA, APA, and Chicago</Link> shows more of these
              differences side by side.
            </p>
            <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/50 p-5 text-gray-800">
              <p className="inline-block rounded-full bg-blue-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                Example only · fictional study
              </p>
              <p className="mt-4 text-center font-bold">Annotated Bibliography</p>
              <p className="mt-4 leading-7" style={hang}>
                Alvarez, Maria R., and Tyler L. Chen. “Nighttime Social Media Use and Sleep Duration Among First-Year
                College Students.” <em>Journal of Student Health and Behavior</em>, vol. 18, no. 2, 2024, pp. 112–28,
                https://doi.org/10.0000/example.2024.0182.
              </p>
              <p className="mt-2 leading-7" style={{ paddingLeft: "4rem" }}>
                In this survey study, Alvarez and Chen follow 412 first-year students for a semester to see how nighttime
                social media use relates to sleep. Students who logged on after midnight averaged about 25 fewer minutes
                of sleep than those who stopped earlier, a gap that held when the authors controlled for work hours and
                caffeine use. They conclude that notifications and endless scrolling explain the loss better than total
                screen time does. They also recommend that future studies measure sleep with wearable devices instead of surveys. The measures are clearly explained, and the focus on first-year students keeps the
                findings specific. However, participants estimated their own sleep, and the sample comes from just two
                universities, so the results may not apply to all students. The article helps support my argument that
                timing matters more than total use, and it points to workload as a competing explanation I must address.
              </p>
            </div>
          </section>

          <section id="descriptive-vs-evaluative">
            <h2 className={h2}>Descriptive vs. Evaluative Annotations: Which Should You Write?</h2>
            <p className={p}>
              A descriptive annotation reports what the source says. An evaluative annotation also judges how good and
              how useful it is. Write whichever your assignment names. If it only says “annotate,” write a combination:
              a short summary followed by a short evaluation, as in the APA and MLA examples above. Here are the two
              types side by side, using the same fictional study.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm leading-7 text-gray-800">
                <p className="text-xs font-bold uppercase tracking-wide text-gray-600">Descriptive (example)</p>
                <p className="mt-2">
                  Alvarez and Chen (2024) surveyed 412 first-year students about nighttime social media use and sleep
                  over one semester. Students who used social media after midnight slept about 25 minutes less per night
                  than those who stopped earlier. The authors attribute the difference to notifications and endless
                  scrolling, and they suggest tracking sleep with wearable devices in future work.
                </p>
              </div>
              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm leading-7 text-gray-800">
                <p className="text-xs font-bold uppercase tracking-wide text-blue-700">Evaluative (example)</p>
                <p className="mt-2">
                  Alvarez and Chen’s survey of 412 first-year students offers useful evidence that late-night use is
                  linked to shorter sleep, and its controls for work hours and caffeine strengthen the case. However,
                  self-reported sleep and a sample from two universities limit how far the findings reach. The study fits
                  best as support for a claim about timing, not as proof that social media causes sleep loss.
                </p>
              </div>
            </div>
          </section>

          <section id="summarize">
            <h2 className={h2}>How to Summarize a Source Without Plagiarizing</h2>
            <p className={p}>
              Summarizing means capturing a source’s main points in your own words and sentence structure. The risk is
              higher in an annotated bibliography because you handle one source at a time, and its abstract is right
              there to copy. Try this routine:
            </p>
            <ol className="mt-3 list-decimal space-y-1 pl-6 leading-8 text-gray-700">
              <li>Read the full article, then close it.</li>
              <li>Write two or three sentences about the main argument from memory.</li>
              <li>Reopen the source and check names, numbers, and claims.</li>
              <li>Rewrite any phrase that echoes the original, and put quotation marks around exact wording.</li>
              <li>Name the author in your first sentence so the idea is clearly credited.</li>
            </ol>
            <p className={p}>
              The citation above the annotation gives formal credit, but naming the author in the text shows whose
              claim you are reporting. For more examples and rules, read{" "}
              <Link href="/blog/how-to-paraphrase-without-plagiarizing" className={link}>
                how to paraphrase without plagiarizing
              </Link>.
            </p>
          </section>

          <section id="mistakes">
            <h2 className={h2}>Common Annotated Bibliography Mistakes to Avoid</h2>
            <div className="mt-6 overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full min-w- text-left text-sm">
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

          <section id="faq">
            <h2 className={h2}>FAQ</h2>
            <div className="mt-6 space-y-6">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="text-lg font-semibold text-gray-900">{f.q}</h3>
                  <p className="mt-2 leading-8 text-gray-700">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="conclusion">
            <h2 className={h2}>Conclusion: How to Write an Annotated Bibliography Without Guesswork</h2>
            <p className={p}>
              Knowing how to write an annotated bibliography comes down to a repeatable routine: read the source, cite it
              in the assigned style, summarize it in your own words, and add an evaluation when the assignment calls for
              one. Aim for about 150 words per entry, format every entry the same way, and keep the list in alphabetical
              order. If this assignment is part of a bigger project, our full guide on{" "}
              <Link href="/blog/how-to-write-a-research-paper" className={link}>how to write a research paper</Link>{" "}
              shows where your annotated sources fit next.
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
