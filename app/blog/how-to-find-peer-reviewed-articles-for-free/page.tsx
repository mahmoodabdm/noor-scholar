import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';

const SLUG = 'how-to-find-peer-reviewed-articles-for-free';
const URL = `https://noor-scholar.vercel.app/blog/${SLUG}`;
const IMAGE = `https://noor-scholar.vercel.app/images/blog/${SLUG}.jpg`;
const TITLE =
  'How to Find Peer-Reviewed Articles for Free in 2026: Step-by-Step Guide';
const DESCRIPTION =
  'Learn how to find peer-reviewed articles for free in 2026. Use Noor Scholar to search 250M+ papers, check peer review, and cite in APA or MLA.';
const SOCIAL_DESCRIPTION =
  'Find peer-reviewed articles for free, check peer review, and cite in APA or MLA. Summarize abstracts in seconds with free Noor Scholar tools.';
const PUBLISHED = '2026-12-13';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: 'article',
    url: URL,
    siteName: 'Noor Scholar',
    locale: 'en_US',
    title: TITLE,
    description: SOCIAL_DESCRIPTION,
    publishedTime: PUBLISHED,
    images: [
      {
        url: IMAGE,
        width: 1200,
        height: 630,
        alt: 'How to find peer-reviewed articles for free in 2026',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: SOCIAL_DESCRIPTION,
    images: [IMAGE],
  },
};

const FAQS = [
  {
    q: 'Can I really find peer-reviewed articles for free?',
    a: 'Yes. Many peer-reviewed articles are free through open-access journals, repositories, and legal free copies that authors share. Search tools like Noor Scholar, Google Scholar, DOAJ, and PubMed Central help you find them without paying a publisher.',
  },
  {
    q: 'Is everything in Google Scholar peer-reviewed?',
    a: 'No. Google Scholar is a search engine, and it lists journal articles, preprints, theses, books, and more. You still need to check each source before you use it as a peer-reviewed article.',
  },
  {
    q: 'Are open-access articles peer-reviewed?',
    a: 'Not always. Open access only means the article is free to read. Many open-access journals do use peer review, but you should confirm it on the journal’s own website.',
  },
  {
    q: 'How can I tell if a PDF is a preprint?',
    a: 'Look for words like “preprint,” “not peer reviewed,” or “submitted to” on the first page. Preprints also often come from servers such as arXiv, SSRN, or bioRxiv. If you are unsure, search for the final version in a journal.',
  },
  {
    q: 'Does Noor Scholar tell me if a paper is peer-reviewed?',
    a: 'No. Noor Scholar searches the OpenAlex catalog and shows details like citation counts, DOIs, and open-access links when OpenAlex lists them. It does not label papers as peer-reviewed, so use the checklist in this guide to confirm.',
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
  publisher: {
    '@type': 'Organization',
    name: 'Noor Scholar',
    url: 'https://noor-scholar.vercel.app',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
};

const TOC = [
  { id: 'what-is-peer-reviewed', label: 'What does “peer-reviewed” mean?' },
  { id: 'free-ways', label: '5 free ways to find peer-reviewed articles' },
  { id: 'check-peer-review', label: 'How to check if an article is peer-reviewed' },
  { id: 'cite-apa-mla', label: 'How to cite it in APA and MLA' },
  { id: 'mistakes', label: 'Common mistakes to avoid' },
  { id: 'next-steps', label: 'What to do after you find your articles' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
];

function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="scroll-mt-24 text-2xl sm:text-3xl font-extrabold text-slate-900 mt-14 mb-4"
    >
      {children}
    </h2>
  );
}

function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">{children}</h3>
  );
}

function P({ children }: { children: ReactNode }) {
  return (
    <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-4">
      {children}
    </p>
  );
}

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="text-blue-600 font-semibold underline hover:text-blue-800"
    >
      {children}
    </Link>
  );
}

function CTAButton({
  href,
  emoji,
  label,
}: {
  href: string;
  emoji: string;
  label: string;
}) {
  return (
    <div className="my-10">
      <Link
        href={href}
        className="flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-600 px-6 py-5 text-lg sm:text-xl font-extrabold text-white shadow-lg transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 sm:mx-auto sm:w-auto sm:min-w-[24rem]"
      >
        <span aria-hidden="true">{emoji}</span>
        <span>{label}</span>
      </Link>
    </div>
  );
}

function Example({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="my-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <p className="text-sm font-bold text-slate-900 mb-2">{label}</p>
      <p className="text-sm sm:text-base text-slate-700 leading-relaxed break-words">
        {children}
      </p>
    </div>
  );
}

export default function Page() {
  return (
    <article className="flex-1 bg-white">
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

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <Link
          href="/blog"
          className="text-sm font-semibold text-blue-600 hover:underline"
        >
          ← All articles
        </Link>

        <p className="mt-6 text-sm text-slate-500">
          Academic Writing · December 13, 2026 · 10 min read
        </p>
        <h1 className="mt-2 text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
          {TITLE}
        </h1>

        {/* Table of contents */}
        <nav
          aria-label="Table of contents"
          className="my-8 rounded-2xl border border-slate-200 bg-slate-50 p-5"
        >
          <p className="font-bold text-slate-900 mb-3">In this guide</p>
          <ol className="list-decimal pl-5 space-y-2 text-slate-700">
            {TOC.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="text-blue-600 hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Intro */}
        <P>
          You find the perfect study for your paper. You click the link. Then a
          paywall appears and asks you to pay before you can read one page.
        </P>
        <P>
          Some publishers ask for around $40 for a single article. If your
          assignment needs ten sources, that adds up fast. Most students should
          not have to pay that just to do homework.
        </P>
        <P>
          The good news is that you can find peer-reviewed articles for free,
          and you can do it legally. You only need to know where to look and
          how to check what you found.
        </P>
        <P>
          This guide gives you five free methods, a simple checklist to confirm
          peer review, and quick citation examples for APA and MLA. It is
          written for US college and grad students. If you want the big picture
          first, read our guide on{' '}
          <A href="/blog/how-to-write-a-research-paper">
            how to write a research paper
          </A>
          .
        </P>

        <CTAButton
          href="/search"
          emoji="🔍"
          label="Search Peer-Reviewed Papers Free →"
        />

        {/* What is peer-reviewed */}
        <H2 id="what-is-peer-reviewed">What does “peer-reviewed” mean?</H2>
        <P>
          A peer-reviewed article is a study that other experts checked before
          it was published. “Peers” just means people who work in the same
          field as the author.
        </P>
        <H3>How peer review works</H3>
        <ol className="list-decimal pl-6 space-y-2 mb-4 text-base sm:text-lg text-slate-700 leading-relaxed">
          <li>Researchers send their paper to a journal.</li>
          <li>The editor sends it to other experts in that field.</li>
          <li>The experts check the methods, the data, and the conclusions.</li>
          <li>The authors fix problems, or the journal rejects the paper.</li>
        </ol>
        <P>
          This process is not perfect. But it is the main quality check for
          academic research, which is why professors ask for it.
        </P>
        <H3>What is not peer-reviewed</H3>
        <P>
          News stories, blog posts, Wikipedia, and most websites are not peer
          reviewed. Preprints are not peer reviewed yet either. A preprint is an
          early draft that authors post before a journal checks it.
        </P>
        <H3>Peer-reviewed is not the same as open access</H3>
        <P>
          Open access means an article is free to read. Peer-reviewed means
          experts checked it. An article can be one, both, or neither. That is
          why you need to check each source.
        </P>

        {/* Free ways */}
        <H2 id="free-ways">5 free ways to find peer-reviewed articles</H2>
        <P>
          Use these in order. Start with the first one, and move down the list
          if you cannot find what you need.
        </P>

        <H3>1. Noor Scholar (start here)</H3>
        <P>
          Noor Scholar is a free academic search engine built on OpenAlex, an
          open catalog of more than 250 million scholarly works. You do not need
          an account.
        </P>
        <P>
          Results show citation counts and DOIs. They also link to free
          open-access copies when OpenAlex lists them. You can save papers to
          your library and generate APA, MLA, and Chicago citations.
        </P>
        <P>
          One honest note: Noor Scholar does not label papers as peer-reviewed.
          Use the checklist in the next section to confirm each source.
        </P>
        <Example label="Example: a search to try">
          sleep and academic performance college students
        </Example>
        <P>
          Type a topic like the one above, open a result with an open-access
          link, and check the journal. Save the papers you like so you can come
          back to them.
        </P>

        <H3>2. Google Scholar</H3>
        <P>
          Google Scholar is free and covers many fields. Look for a{' '}
          <strong>[PDF]</strong> link on the right side of a result. That link
          often leads to a free copy.
        </P>
        <P>
          If there is no link, click <strong>All versions</strong> under the
          result. A free copy is sometimes hiding there. Remember that Google
          Scholar also lists preprints and theses, so check before you cite.
        </P>

        <H3>3. DOAJ (Directory of Open Access Journals)</H3>
        <P>
          DOAJ lists open-access journals that are free to read. Journals have
          to meet quality standards to be listed. Many use peer review, and
          their websites usually explain how.
        </P>

        <H3>4. PubMed Central</H3>
        <P>
          PubMed Central is a free archive of full-text articles from the US
          National Library of Medicine. It works well for health, nursing, and
          psychology topics. Not every PubMed result is free, so look for the
          PubMed Central version.
        </P>

        <H3>5. Your school library and free browser tools</H3>
        <P>
          Your tuition already pays for library databases. Log in through your
          library website and use the filter for peer-reviewed or scholarly
          journals.
        </P>
        <P>
          If the library does not have an article, ask about interlibrary loan.
          You can also use a free browser extension like Unpaywall, which looks
          for legal free copies. Another option is to email the author, since
          many researchers are happy to share their work.
        </P>

        {/* Check */}
        <H2 id="check-peer-review">
          How to check if an article is peer-reviewed
        </H2>
        <P>
          Finding an article is only half the job. Before you use it, spend two
          minutes on this checklist.
        </P>
        <H3>Quick checklist</H3>
        <ul className="space-y-3 mb-4 text-base sm:text-lg text-slate-700 leading-relaxed">
          <li>✅ The journal website has a “peer review” or “editorial policy” page.</li>
          <li>✅ The article has a DOI, an abstract, a methods section, and references.</li>
          <li>✅ The authors list a university or research institution.</li>
          <li>✅ The journal has an editorial board with real names.</li>
          <li>✅ Your library database marks it as peer-reviewed or scholarly.</li>
          <li>✅ The article shows dates such as received and accepted.</li>
        </ul>
        <H3>Red flags</H3>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-base sm:text-lg text-slate-700 leading-relaxed">
          <li>The journal site says nothing about how it reviews papers.</li>
          <li>It promises very fast publication for a fee.</li>
          <li>The site has many spelling and grammar mistakes.</li>
          <li>The PDF says “preprint” or “not peer reviewed.”</li>
        </ul>
        <H3>Still not sure?</H3>
        <P>
          Ask a librarian. They can check a journal in a few minutes, and most
          schools offer chat help. It is much better than guessing.
        </P>

        <CTAButton
          href="/search"
          emoji="✅"
          label="Check a Paper Now →"
        />

        {/* Cite */}
        <H2 id="cite-apa-mla">How to cite it in APA and MLA</H2>
        <P>
          Once you confirm an article is peer-reviewed, you need to cite it
          correctly. Gather the authors, year, title, journal name, volume,
          issue, pages, and DOI.
        </P>
        <P>
          Here is a real, widely used article formatted in both styles.
        </P>
        <Example label="Example: APA 7th">
          Braun, V., &amp; Clarke, V. (2006). Using thematic analysis in
          psychology. Qualitative Research in Psychology, 3(2), 77–101.
          https://doi.org/10.1191/1478088706qp063oa
        </Example>
        <Example label="Example: MLA 9th">
          Braun, Virginia, and Victoria Clarke. “Using Thematic Analysis in
          Psychology.” Qualitative Research in Psychology, vol. 3, no. 2, 2006,
          pp. 77–101. https://doi.org/10.1191/1478088706qp063oa.
        </Example>
        <P>
          In your final paper, italicize the journal name and, in APA, the
          volume number. Always check the result against your style guide or
          your professor’s instructions before you submit.
        </P>
        <P>
          If your class asks for a short note on each source, see our guide on{' '}
          <A href="/blog/how-to-write-an-annotated-bibliography">
            how to write an annotated bibliography
          </A>
          .
        </P>

        <CTAButton
          href="/tools/citation-generator"
          emoji="📝"
          label="Generate APA Citation Free →"
        />

        {/* Mistakes */}
        <H2 id="mistakes">Common mistakes to avoid</H2>
        <H3>Trusting any PDF you find</H3>
        <P>
          A free PDF can be a draft, a preprint, or a copy that was changed.
          Find the journal page and confirm the details.
        </P>
        <H3>Mixing up open access and peer review</H3>
        <P>
          Free to read does not mean checked by experts. Use the checklist
          every time.
        </P>
        <H3>Reading only the abstract</H3>
        <P>
          The abstract is a short summary. It leaves out details that matter,
          like how the study was done. Read the methods and results before you
          use a study as evidence.
        </P>
        <H3>Copying wording from the paper</H3>
        <P>
          Copying sentences, even with a citation, can cause trouble. Put ideas
          in your own words and cite the source. Our guide on{' '}
          <A href="/blog/how-to-paraphrase-without-plagiarizing">
            how to paraphrase without plagiarizing
          </A>{' '}
          shows you how.
        </P>
        <H3>Waiting until the night before</H3>
        <P>
          Interlibrary loan and author emails take time. Start your search early
          so you have room to find backup sources.
        </P>

        {/* Next steps */}
        <H2 id="next-steps">What to do after you find your articles</H2>
        <P>
          Keep your sources organized as you go. Save each paper to your
          library, write down the citation, and add two or three notes about
          what it says.
        </P>
        <P>
          If a paper is long, read the abstract first to decide if it fits. The
          Noor Scholar{' '}
          <A href="/tools/summarizer">abstract summarizer</A> can help you pull
          out the main question and findings quickly. Then read the full paper
          for the details.
        </P>
        <P>
          Planning a bigger project? Your sources become the base of your{' '}
          <A href="/blog/how-to-write-a-research-proposal">
            research proposal
          </A>
          . Strong peer-reviewed sources make that section much easier.
        </P>

        {/* FAQ */}
        <H2 id="faq">FAQ</H2>
        <div className="space-y-6">
          {FAQS.map((faq) => (
            <div key={faq.q}>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{faq.q}</h3>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>

        {/* Conclusion */}
        <H2 id="conclusion">Conclusion</H2>
        <P>
          You do not need to pay $40 to read good research. Start with Noor
          Scholar, try Google Scholar, DOAJ, PubMed Central, and your library,
          and always run the peer-review checklist.
        </P>
        <P>
          Cite each source in the style your professor asks for, and keep your
          notes organized as you go. Your next paper will be easier and
          cheaper.
        </P>

        <CTAButton
          href="/tools/summarizer"
          emoji="✨"
          label="Summarize an Abstract Free →"
        />
      </div>
    </article>
  );
}
