import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Scorecast XI",
  description: "How Scorecast XI collects and uses personal information.",
};

const sections = [
  {
    title: "1. Who we are",
    content: (
      <p>
        Scorecast XI is operated by <strong>[Legal business name]</strong> (“we”,
        “us”, or “our”), of <strong>[registered business address]</strong>. This
        policy explains how we handle personal information when you use our
        website, mobile app, and related services.
      </p>
    ),
  },
  {
    title: "2. Information we collect",
    content: (
      <>
        <p>Depending on how you use Scorecast XI, we may collect:</p>
        <ul>
          <li>
            <strong>Account information:</strong> such as your email address,
            username, and authentication details.
          </li>
          <li>
            <strong>Profile and game information:</strong> such as your display
            name, predictions, pool membership, league selections, and scores.
          </li>
          <li>
            <strong>Messages you send us:</strong> including support requests
            and related correspondence.
          </li>
          <li>
            <strong>Technical information:</strong> such as device, browser,
            diagnostic, and security log information needed to operate and
            protect the service.
          </li>
          <li>
            <strong>Payment and subscription information:</strong> if you buy a
            subscription. Payments may be handled by the relevant payment
            provider; we may receive subscription status and transaction
            references, but do not necessarily receive full payment card
            details.
          </li>
        </ul>
        <p>
          We do not ask you to provide sensitive personal information to use
          Scorecast XI.
        </p>
      </>
    ),
  },
  {
    title: "3. How we use information",
    content: (
      <>
        <p>We use personal information to:</p>
        <ul>
          <li>Create and manage accounts and authenticate users.</li>
          <li>Record predictions and show pool results and leaderboards.</li>
          <li>Provide, maintain, secure, and improve Scorecast XI.</li>
          <li>Respond to support requests and service-related enquiries.</li>
          <li>Manage subscriptions and related customer support.</li>
          <li>Meet legal obligations and prevent fraud or misuse.</li>
        </ul>
      </>
    ),
  },
  {
    title: "4. Our legal bases",
    content: (
      <p>
        Where UK data protection law applies, we rely on one or more of these
        legal bases: performing our contract with you, pursuing our legitimate
        interests in operating and protecting the service, complying with legal
        obligations, or your consent where consent is required. We will explain
        the relevant choice when we ask for consent.
      </p>
    ),
  },
  {
    title: "5. Pools and information visible to others",
    content: (
      <p>
        Your display name, predictions, and pool-related results may be visible
        to people in pools you join, as needed to provide the game and show
        standings. Consider this before joining a pool or choosing a display
        name. Do not use information in a way that violates another person’s
        privacy.
      </p>
    ),
  },
  {
    title: "6. Service providers and sharing",
    content: (
      <>
        <p>
          We may share information with service providers that help us run
          Scorecast XI, such as hosting, database, authentication, customer
          support, security, and payment providers. They may process
          information on our behalf under appropriate terms.
        </p>
        <p>
          We may also share information when required by law, to protect users
          or the service, or as part of a business transfer. We do not sell
          personal information.
        </p>
        <p>
          Match fixtures and results may come from third-party football data
          providers. Check the relevant provider’s privacy information for how
          it handles any data it receives.
        </p>
      </>
    ),
  },
  {
    title: "7. International transfers",
    content: (
      <p>
        Some of our service providers may process information outside the UK.
        Where this happens, we will use a lawful transfer mechanism and
        appropriate safeguards where required by data protection law. Add the
        actual provider locations and safeguards here if you know them.
      </p>
    ),
  },
  {
    title: "8. How long we keep information",
    content: (
      <p>
        We keep personal information only for as long as reasonably needed for
        the purposes described in this policy, including to provide the
        service, maintain appropriate records, resolve disputes, and meet legal
        obligations. Retention periods depend on the type of information and
        how you use the service. We delete or anonymise information when it is
        no longer needed, subject to applicable law.
      </p>
    ),
  },
  {
    title: "9. Cookies and similar technologies",
    content: (
      <p>
        The website may use cookies or similar technologies that are necessary
        for functions such as authentication, security, and remembering your
        preferences. If we use analytics, advertising, or other non-essential
        cookies, we will provide the required information and obtain consent
        where required. You can manage cookies through your browser settings
        and any controls we provide.
      </p>
    ),
  },
  {
    title: "10. Your rights",
    content: (
      <>
        <p>
          Depending on your circumstances and applicable law, you may have the
          right to request access to, correction or deletion of your personal
          information, or to object to or restrict certain processing. You may
          also have the right to receive certain information in a portable
          format and to withdraw consent where processing relies on consent.
        </p>
        <p>
          To exercise a right, contact us using the details below. You can also
          complain to the UK Information Commissioner’s Office (ICO) at{" "}
          <a
            href="https://ico.org.uk/make-a-complaint/"
            target="_blank"
            rel="noreferrer"
          >
            ico.org.uk
          </a>
          .
        </p>
      </>
    ),
  },
  {
    title: "11. Children",
    content: (
      <p>
        Scorecast XI is not intended for children who are below the minimum age
        required to use the service in their country. If you believe a child
        has provided personal information in breach of this policy, contact us
        so we can review the matter.
      </p>
    ),
  },
  {
    title: "12. Security",
    content: (
      <p>
        We use reasonable technical and organisational measures to protect
        personal information. No online service can be guaranteed completely
        secure, so please keep your login details private and contact us
        promptly if you suspect unauthorised access to your account.
      </p>
    ),
  },
  {
    title: "13. Changes to this policy",
    content: (
      <p>
        We may update this policy from time to time. We will publish the
        updated version here and change the “Last updated” date. If a change
        materially affects you, we will provide notice where required by law.
      </p>
    ),
  },
  {
    title: "14. Contact us",
    content: (
      <>
        <p>For privacy questions or requests, contact:</p>
        <address className="not-italic">
          <strong>[Legal business name]</strong>
          <br />
          Email:{" "}
          <a href="mailto:[privacy contact email]">
            [privacy contact email]
          </a>
          <br />
          Address: [postal address]
        </address>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-12 text-slate-100 sm:px-6">
      <article className="mx-auto max-w-3xl">
        <header className="mb-10 border-b border-slate-800 pb-6">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
            Scorecast XI
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-slate-400">
            Effective date: [DD Month YYYY]
            <br />
            Last updated: [DD Month YYYY]
          </p>
          <p className="mt-5 leading-7 text-slate-300">
            This policy applies to Scorecast XI, including our mobile app and
            website at <strong>[website URL]</strong>.
          </p>
        </header>

        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-3 text-xl font-semibold text-white">
                {section.title}
              </h2>
              <div className="space-y-3 leading-7 text-slate-300 [&_a]:text-blue-400 [&_a]:underline [&_li]:ml-5 [&_li]:list-disc">
                {section.content}
              </div>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
