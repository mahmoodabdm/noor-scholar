import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

const SLUG = "how-to-find-research-papers-for-free";
const URL = `https://noor-scholar.vercel.app/blog/${SLUG}`;
const TITLE = "How to Find Research Papers for Free in 2026 (Without Paying for JSTOR)";
const META_TITLE = `${TITLE} | Noor Scholar`;
const META_DESCRIPTION =
  "Learn how to find research papers for free in 2026 without JSTOR. 5 free tools, including Noor Scholar with 250M+ papers, instant citations and summarizer.";
const PUBLISHED = "2026-12-08";

export const metadata: Metadata = {
  title: { absolute: META_TITLE },
  description: META_DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: URL,
    type: "article",
    publishedTime: PUBLISHED,
    images: [{ url: "/ww.jpg", width: 1200, height: 630, alt: "student finding research papers for free" }],
  },
  twitter: {
    card: "summary_large_image",
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: ["/ww.jpg"],
  },
};

const faqs = [
  {
    q: "Is it legal to find research papers for free?",
    a: "Yes. Every tool in this guide links to open access papers, preprints, or free versions that authors and publishers have made public on purpose. You are not breaking any rules, and you do not need a shady download site.",
  },
  {
    q: "Are free research papers as good as papers on JSTOR?",
    a: "Many of them are the exact same papers. Open access articles go through the same peer review as paywalled ones. Preprints are not peer reviewed yet, so check whether a published version exists before you cite one.",
  },
  {
    q: "What if I cannot find the full text of a paper?",
    a: "Search the title again in Noor Scholar or CORE to look for a free version. You can also email the author, since most researchers are happy to share a copy. Your library can also request the paper for you through interlibrary loan.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: TITLE,
      description: META_DESCRIPTION,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      mainEntityOfPage: URL,
      image: "https://noor-scholar.vercel.app/ww.jpg",
      author: { "@type": "Organization", name: "Noor Scholar" },
      publisher: { "@type": "Organization", name: "Noor Scholar" },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const linkClass = "text-[#2563EB] underline hover:text-blue-800";
const h2Class = "text-2xl font-bold text-gray-900 mt-12 mb-4";
const h3Class = "text-xl font-semibold text-gray-900 mt-8 mb-3";
const pClass = "text-gray-700 leading-relaxed mb-4";

export default function Page() {
  return (
    <main className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="max-w-3xl mx-auto px-4 py-12">
        <nav className="text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:underline">Home</Link>
          {" / "}
          <Link href="/blog" className="hover:underline">Blog</Link>
        </nav>

        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            {TITLE}
          </h1>
          <p className="text-sm text-gray-500">
            Published December 8, 2026 · 7 min read
          </p>
          <Image src="/ww.jpg" alt="student finding research papers for free" width={1200} height={630} className="rounded-lg w-full h-auto my-6" priority />
        </header>

        <p className={pClass}>
          You have a paper due on Friday, and the best source you found is behind a paywall.
          JSTOR wants money. Scopus wants a login your school may not even give you. And your
          bank account is already empty after textbooks. The good news is that you can{" "}
          <strong>find research papers for free</strong> in 2026, and you do not need to
          break any rules to do it.
        </p>
        <p className={pClass}>
          In this guide, you will learn why academic databases cost so much, which five free
          tools actually work, and how to use them to find, summarize, and cite papers fast.
          Let’s get started.
        </p>

        <h2 className={h2Class}>
          Why JSTOR and Scopus Are Expensive for Students (and How to Find Research Papers
          for Free)
        </h2>
        <p className={pClass}>
          Databases like JSTOR and Scopus are built for universities, not for individual
          students. Libraries pay large yearly subscription fees, and publishers charge
          extra to keep their archives behind a login. If your school does not subscribe, or
          you are off campus, you often hit a paywall that asks for a high price for a
          single article.
        </p>
        <p className={pClass}>
          Part of the problem is how academic publishing works. Researchers write papers
          and review each other’s work for free, but publishers still sell access to the
          final result. That is why the open access movement exists. More and more authors
          now post their work where anyone can read it, and the tools below collect those
          free papers in one place.
        </p>
        <p className={pClass}>
          If you want to compare more options after reading this guide, see our list of the{" "}
          <Link href="/blog/best-google-scholar-alternatives" className={linkClass}>
            best Google Scholar alternatives
          </Link>
          .
        </p>

        <h2 className={h2Class}>5 Free Ways to Find Research Papers in 2026</h2>
        <p className={pClass}>
          Each tool below is free to use. Some are better for general topics, and one is
          built for medical students. Try two or three and see which one fits your subject.
        </p>

        <h3 className={h3Class}>1. Noor Scholar - Best Free Option</h3>
        <p className={pClass}>
          <Link href="/" className={linkClass}>Noor Scholar</Link> is our own search engine,
          and we built it for exactly this problem. It searches more than 250 million papers
          from OpenAlex, one of the largest open research databases in the world. It is
          completely free, and you do not need to create an account to start searching.
        </p>
        <p className={pClass}>
          Type your topic, filter by year or open access, and you get clean results with
          titles, authors, and links to free full text when it exists. There are no ads
          blocking the page and no login wall. Because it covers so many fields, it works
          for history, business, psychology, engineering, and almost everything in between.
        </p>
        <p className={pClass}>
          Best for: students who want one simple place to search, read, summarize, and cite.
        </p>

        <h3 className={h3Class}>2. Semantic Scholar</h3>
        <p className={pClass}>
          Semantic Scholar is a free search engine from the Allen Institute for AI. It
          indexes over 200 million papers and uses AI to show which papers matter most for
          your topic. Each result has a short summary line, and you can see how many times a
          paper has been cited.
        </p>
        <p className={pClass}>
          It is especially strong for computer science, biology, and other science fields.
          Look for the small “PDF” button on each result, which means a free version is
          available.
        </p>

        <h3 className={h3Class}>3. OpenAlex</h3>
        <p className={pClass}>
          OpenAlex is the open database that powers Noor Scholar. It is free, nonprofit, and
          covers more than 250 million scholarly works from journals, books, and
          repositories. It links papers to authors, universities, and topics, so you can
          follow a research trail from one paper to the next.
        </p>
        <p className={pClass}>
          The official OpenAlex website is made more for researchers and developers, so it
          can feel technical. If you just want to search and read, a student-friendly tool
          like Noor Scholar is easier.
        </p>

        <h3 className={h3Class}>4. CORE.ac.uk</h3>
        <p className={pClass}>
          CORE is the world’s largest collection of open access research papers. It gathers
          papers from thousands of university repositories and journals, so it often finds
          free PDFs that other search engines miss.
        </p>
        <p className={pClass}>
          CORE is a great backup. If you found a paper’s title on another site but could not
          open it, paste the title into CORE and check for a free copy from a university
          archive.
        </p>

        <h3 className={h3Class}>5. PubMed (for Medical Students)</h3>
        <p className={pClass}>
          If you study medicine, nursing, public health, or biology, PubMed is a must. It is
          run by the U.S. National Library of Medicine and lists over 35 million citations.
          Searching is free, and many papers link to full text in PubMed Central, which is a
          free archive.
        </p>
        <p className={pClass}>
          Use the “Free full text” filter on the left side of the results page to show only
          the papers you can read right now.
        </p>

        <h2 className={h2Class}>How to Use Noor Scholar to Find, Summarize and Cite</h2>
        <p className={pClass}>
          Finding a paper is only the first step. Here is a simple workflow you can follow
          for your next assignment.
        </p>
        <ol className="list-decimal pl-6 text-gray-700 leading-relaxed mb-4 space-y-3">
          <li>
            <strong>Search with clear keywords.</strong> Use two or three specific words,
            like “social media anxiety college students,” instead of a long question.
          </li>
          <li>
            <strong>Filter your results.</strong> Pick recent years and open access papers
            so you can read the full text right away.
          </li>
          <li>
            <strong>Skim before you commit.</strong> Read the title and abstract first. If
            the paper looks useful, paste the text into our{" "}
            <Link href="/tools/summarizer" className={linkClass}>free summarizer</Link> to
            get the main points in seconds. This saves hours when you have 20 papers to go
            through.
          </li>
          <li>
            <strong>Save your sources.</strong> Keep a list of the papers you plan to use,
            with the author, year, and link.
          </li>
          <li>
            <strong>Create your citations.</strong> Use the{" "}
            <Link href="/tools/citation-generator" className={linkClass}>
              citation generator
            </Link>{" "}
            to build APA, MLA, or Chicago references instantly, then double-check them
            against your professor’s guidelines.
          </li>
        </ol>
        <p className={pClass}>
          Planning a bigger project? Once you have 15 to 20 good papers, our guide on{" "}
          <Link href="/blog/how-to-write-a-literature-review" className={linkClass}>
            how to write a literature review
          </Link>{" "}
          shows you how to turn them into a clear, organized section.
        </p>

        <h2 className={h2Class}>How to Avoid Plagiarism When Using Free Papers</h2>
        <p className={pClass}>
          Free papers are still someone else’s work. Whether you read it on JSTOR or on an
          open access site, you must give credit. Here are the habits that keep you safe:
        </p>
        <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-2">
          <li>Take notes in your own words while you read, not after.</li>
          <li>Put exact phrases in quotation marks and add the page number.</li>
          <li>Cite every idea, statistic, and figure that is not your own.</li>
          <li>Keep a running list of sources so nothing gets lost.</li>
          <li>Check your draft before you submit it.</li>
        </ul>
        <p className={pClass}>
          Paraphrasing is not just changing a few words. You need to understand the idea and
          explain it in your own voice, and you still need a citation. For a full breakdown
          with examples, read our guide on{" "}
          <Link href="/blog/how-to-avoid-plagiarism" className={linkClass}>
            how to avoid plagiarism
          </Link>
          . When your sources are ready, the{" "}
          <Link href="/tools/citation-generator" className={linkClass}>
            citation generator
          </Link>{" "}
          makes it easy to give proper credit every time.
        </p>

        <h2 className={h2Class}>FAQ</h2>
        <div className="space-y-6">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.q}</h3>
              <p className={pClass}>{f.a}</p>
            </div>
          ))}
        </div>

        <h2 className={h2Class}>Final Thoughts</h2>
        <p className={pClass}>
          You do not need an expensive subscription to do good research. With Noor Scholar,
          Semantic Scholar, OpenAlex, CORE, and PubMed, you can{" "}
          <strong>find research papers for free</strong> and still build strong, well-cited
          assignments. Start with{" "}
          <Link href="/" className={linkClass}>Noor Scholar</Link>, search your topic, and
          see how much you can find in five minutes.
        </p>
      </article>
    </main>
  );
}
