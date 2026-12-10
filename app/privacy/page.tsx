import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Noor Scholar",
  description:
    "How Noor Scholar collects, uses, and protects your information. An independent project built on OpenAlex. No account required, no personal data sold.",
  alternates: { canonical: "https://noor-scholar.vercel.app/privacy" },
  openGraph: {
    title: "Privacy Policy | Noor Scholar",
    description:
      "How Noor Scholar collects, uses, and protects your information. An independent project built on OpenAlex.",
    url: "https://noor-scholar.vercel.app/privacy",
    siteName: "Noor Scholar",
    type: "website",
  },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:py-20">
      <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">Privacy</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-gray-500">Effective date: December 10, 2026</p>
      <p className="mt-4 text-lg leading-relaxed text-gray-600">
        Noor Scholar is committed to protecting your privacy. We collect as little
        information as possible to run this service. We do not sell your personal
        information to anyone.
      </p>
      <p className="mt-4 leading-relaxed text-gray-700">
        This policy explains what we collect, why we collect it, and how you can
        contact us. If you use Noor Scholar, you agree to this policy.
      </p>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-900">Who we are</h2>
        <p className="mt-3 leading-relaxed text-gray-700">
          When we say “Noor Scholar,” “we,” “us,” or “our,” we mean Noor Scholar, an
          independent project by one founder, built on OpenAlex. We are not affiliated
          with OpenAlex, Google Scholar, or any publisher.
        </p>
        <p className="mt-3 leading-relaxed text-gray-700">
          Contact us by email at{" "}
          <a href="mailto:abdmazn55@gmail.com" className="text-blue-600 underline">
            abdmazn55@gmail.com
          </a>
          . Replies take 2-3 days. See our{" "}
          <Link href="/about" className="text-blue-600 underline">
            About page
          </Link>{" "}
          for more about the project.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-900">1. Types of personal information we process</h2>
        <p className="mt-3 leading-relaxed text-gray-700">
          Noor Scholar does not require you to create an account. We do not ask for your
          name, username, student ID, or payment information.
        </p>
        <p className="mt-3 leading-relaxed text-gray-700">
          The only personal information we may process is:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-gray-700">
          <li>
            <strong>Contact information you send us:</strong> if you email us, we receive
            your email address and the content of your message.
          </li>
          <li>
            <strong>Technical information:</strong> IP address, browser type, device
            type, and pages you visit, collected automatically to keep the site working
            and to understand usage in aggregate.
          </li>
          <li>
            <strong>Text you paste into tools:</strong> if you paste text into the
            Summarizer, Paraphraser, Plagiarism Checker, Translator, or Citation Generator,
            that text is processed in your browser to produce a result. For translation,
            your text may be sent securely to a translation service for translation only
            and is not stored or sold. We do not store your pasted text on our servers.
          </li>
        </ul>
        <p className="mt-3 leading-relaxed text-gray-700">
          We do not collect sensitive personal information such as health data, government
          IDs, or financial information.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-900">2. Sources of personal information</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-gray-700">
          <li>
            <strong>Directly from you:</strong> when you email us or contact us through the
            site.
          </li>
          <li>
            <strong>Automatically:</strong> when you use the site, our hosting provider
            Vercel and Vercel Analytics may log basic technical data such as IP address, browser,
            and page views. Vercel Analytics does not use cookies to track you across other websites.
            This is used to keep the site fast and secure.
          </li>
          <li>
            <strong>From OpenAlex:</strong> when you search, we show public scholarly
            metadata from OpenAlex - titles, authors, abstracts, DOIs, and citation counts.
            This is public academic information, not your personal information.
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-900">3. Use of personal information</h2>
        <p className="mt-3 leading-relaxed text-gray-700">We use information only to:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-gray-700">
          <li>Provide and maintain the search, citation, and tools on the site.</li>
          <li>Respond to your emails and questions.</li>
          <li>Keep the site secure, prevent abuse, and fix errors.</li>
          <li>Understand in aggregate which pages and tools are useful, so we can improve them.</li>
        </ul>
        <p className="mt-3 leading-relaxed text-gray-700">
          We do not use your information to make automated decisions that have legal or
          similarly significant effects on you.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-900">4. Sharing personal information</h2>
        <p className="mt-3 leading-relaxed text-gray-700">
          We do not sell your personal information to any organization.
        </p>
        <p className="mt-3 leading-relaxed text-gray-700">We may share limited information only with:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-gray-700">
          <li>
            <strong>Service providers:</strong> Vercel (hosting and Vercel Analytics) and OpenAlex (scholarly
            data). They process data only to provide their services and under their own
            privacy policies.
          </li>
          <li>
            <strong>Translation service:</strong> when you use the Translator, your text is sent to the translation provider only to produce the translation.
          </li>
          <li>
            <strong>Public authorities:</strong> only if required by law or legal process.
          </li>
        </ul>
        <p className="mt-3 leading-relaxed text-gray-700">
          We share only the minimum information necessary for each purpose.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-900">5. Cookies, localStorage, marketing, and advertising</h2>
        <p className="mt-3 leading-relaxed text-gray-700">
          We do not send marketing emails and we do not share your information with third
          parties for their marketing.
        </p>
        <p className="mt-3 leading-relaxed text-gray-700">
          <strong>Cookies:</strong> We use only essential, first-party cookies that are required for the website to
          function. We do not use cookies to track you across other websites, and we do not sell your personal information.
          You can control cookies through your browser settings.
        </p>
        <p className="mt-3 leading-relaxed text-gray-700">
          <strong>localStorage:</strong> Your saved library is stored only in your browser&apos;s localStorage on your
          device. We do not receive or store your saved papers on our servers. Clearing your browser data
          will delete your library.
        </p>
        <p className="mt-3 leading-relaxed text-gray-700">
          <strong>Advertising:</strong> Noor Scholar does not currently display ads. This page will be updated
          before any ads are shown. If we display advertisements in the future through Google AdSense, Google and its partners may
          use cookies to serve ads based on your prior visits to this website or other websites.
        </p>
        <p className="mt-3 leading-relaxed text-gray-700">
          Google uses advertising cookies, including the DoubleClick cookie, to enable Google
          and its partners to serve ads to you based on your visit to Noor Scholar and other
          sites on the internet. You can opt out of personalized advertising by visiting{" "}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
            Google Ads Settings
          </a>
          . You can also opt out of a third-party vendor&apos;s use of cookies for personalized
          advertising by visiting{" "}
          <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
            aboutads.info/choices
          </a>
          .
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-900">6. International transfers</h2>
        <p className="mt-3 leading-relaxed text-gray-700">
          Noor Scholar is hosted on Vercel and uses OpenAlex, which operate internationally.
          Your information may be processed in the country where you are located and in
          countries where our providers operate. We rely on our providers’ safeguards to
          protect your information.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-900">7. Retention of personal information</h2>
        <p className="mt-3 leading-relaxed text-gray-700">
          We keep emails you send us only as long as needed to respond and to keep a record
          of support. Technical logs are kept for a short period for security and then
          deleted or anonymized. Text pasted into tools is not stored.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-900">8. Security of personal information</h2>
        <p className="mt-3 leading-relaxed text-gray-700">
          We use HTTPS and our hosting provider’s security measures to protect information.
          No method is 100% secure, so please do not send sensitive personal information
          by email.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-900">9. Children</h2>
        <p className="mt-3 leading-relaxed text-gray-700">
          Noor Scholar is designed for students and researchers aged 16 and older. We do
          not knowingly collect information from children under 16. If you are under 16,
          please use the site with a parent or guardian.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-900">10. Students</h2>
        <p className="mt-3 leading-relaxed text-gray-700">
          If you use Noor Scholar for coursework, you are responsible for checking citations
          against your style guide and for following your institution’s academic integrity
          rules. Noor Scholar does not access your university account or student records.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-900">11. Your rights</h2>
        <p className="mt-3 leading-relaxed text-gray-700">
          Depending on where you live, you may have rights to access, correct, or delete
          your personal information, or to object to how we process it.
        </p>
        <p className="mt-3 leading-relaxed text-gray-700">
          To exercise a right, email us at{" "}
          <a href="mailto:abdmazn55@gmail.com" className="text-blue-600 underline">
            abdmazn55@gmail.com
          </a>
          . We may ask for information to verify your identity before responding.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-900">12. Questions and complaints</h2>
        <p className="mt-3 leading-relaxed text-gray-700">
          If you have questions or complaints about privacy, email us at{" "}
          <a href="mailto:abdmazn55@gmail.com" className="text-blue-600 underline">
            abdmazn55@gmail.com
          </a>
          . We will try to resolve them. You also have the right to lodge a complaint with
          your local supervisory authority.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-900">13. Links to third-party websites</h2>
        <p className="mt-3 leading-relaxed text-gray-700">
          Our site links to publisher pages, OpenAlex, and other third-party sites. Those
          sites have their own privacy policies, which are not covered by this policy. Please
          review them when you visit.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-900">14. Updates to this privacy policy</h2>
        <p className="mt-3 leading-relaxed text-gray-700">
          We may update this policy from time to time. Changes will be posted on this page
          with a new effective date. If we make a significant change, we will post a
          prominent notice on the site.
        </p>
      </section>
    </main>
  );
}
