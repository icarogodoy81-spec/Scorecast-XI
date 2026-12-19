import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions | Scorecast XI",
  description: "Terms and conditions for using Scorecast XI.",
};

const sections = [
  {
    title: "1. What Scorecast XI does",
    content: (
      <>
        <p>
          Scorecast XI lets users predict football match scores, create or join
          pools, and compare predictions with friends. Fixtures, scores, and
          related information may be provided by third-party data providers.
        </p>
        <p>
          <strong>[Confirm this is accurate before publishing:]</strong>{" "}
          Predictions are for entertainment only. Scorecast XI does not offer
          betting, gambling, cash prizes, or cash-out.
        </p>
        <p>
          Match information and results may be delayed, changed, or unavailable.
          We do not guarantee that they will always be complete or error-free.
        </p>
      </>
    ),
  },
  {
    title: "2. Your account",
    content: (
      <>
        <p>
          You must provide accurate account information and keep your login
          details secure. You are responsible for activity carried out through
          your account. Contact us at{" "}
          <strong>support@scorecastxi.com</strong> promptly if you believe
          someone has accessed your account without permission.
        </p>
        <p>
          You must use Scorecast XI lawfully and respectfully. You must not
          misuse the service, interfere with its operation, attempt to access
          another user’s account, or use it to harass or harm others.
        </p>
      </>
    ),
  },
  {
    title: "3. Free and Star plans",
    content: (
      <>
        <p>Scorecast XI offers a free plan and a paid Star subscription.</p>
        <p>Star currently includes:</p>
        <ul>
          <li>Access to all available leagues</li>
          <li>Up to 200 friends</li>
          <li>The ability to combine leagues in the same pool</li>
          <li>Quick match results</li>
          <li>An ad-free experience</li>
        </ul>
        <p>
          Features may change. If a change materially reduces a paid feature, we
          will provide any notice required by law.
        </p>
      </>
    ),
  },
  {
    title: "4. Star subscription, price, and renewal",
    content: (
      <>
        <p>
          The Star subscription is <strong>£2.49 per month</strong> at the UK
          price shown at checkout. Prices, currencies, taxes, and available
          plans may differ by country. The price and billing period shown
          immediately before you confirm your purchase will apply.
        </p>
        <p>
          The subscription renews automatically at the end of each billing
          period unless you cancel it before the next renewal. Your payment
          provider will charge the renewal price shown in its subscription
          settings.
        </p>
        <p>
          For subscriptions purchased through Google Play, Google Play processes
          the payment and manages the subscription. You can review or cancel it
          in your Google Play account under{" "}
          <strong>Payments &amp; subscriptions → Subscriptions</strong>.
          Uninstalling the app does not cancel a subscription.
        </p>
        <p>
          After cancellation, Star normally remains available until the end of
          the current paid period. Cancellation stops future renewals; it does
          not automatically refund a payment already made. Refund requests are
          subject to applicable law and the payment provider’s refund process.
          For help, contact <strong>support@scorecastxi.com</strong>.
        </p>
        <p>
          If subscriptions are offered through another payment provider, its
          payment and cancellation instructions will be shown at checkout.
        </p>
      </>
    ),
  },
  {
    title: "5. Match information and service availability",
    content: (
      <>
        <p>
          We rely on third-party providers for some fixtures, scores, and
          related information. Data may be delayed, changed, or unavailable. We
          may correct results or scoring where reasonably necessary, including
          to address data errors, technical issues, or suspected misuse.
        </p>
        <p>
          We may temporarily suspend parts of the service for maintenance,
          security, or operational reasons. We do not guarantee uninterrupted
          availability.
        </p>
      </>
    ),
  },
  {
    title: "6. User content and pools",
    content: (
      <>
        <p>
          You retain ownership of content you submit, such as your display name
          and predictions. You allow us to use that content as needed to operate
          and display the service, including showing predictions and pool
          standings to people you choose to share them with.
        </p>
        <p>
          Do not submit content that is unlawful, abusive, misleading, or
          infringes someone else’s rights. We may remove content or restrict an
          account where reasonably necessary to protect users or the service.
        </p>
      </>
    ),
  },
  {
    title: "7. Intellectual property",
    content: (
      <p>
        Scorecast XI and its software, branding, and materials belong to us or
        our licensors. You may use the service for personal, non-commercial use
        in accordance with these terms. You must not copy, modify, distribute,
        or commercially exploit our materials without permission, except where
        the law allows it.
      </p>
    ),
  },
  {
    title: "8. Suspension and closing your account",
    content: (
      <>
        <p>
          You can stop using Scorecast XI and request account closure by
          contacting{" "}
          <a href="mailto:support@scorecastxi.com">
            support@scorecastxi.com
          </a>
          . Closing your account does not automatically cancel a subscription
          purchased through Google Play or another payment provider; cancel it
          separately with that provider.
        </p>
        <p>
          We may suspend or close an account if we reasonably believe these
          terms have been seriously or repeatedly breached, or if action is
          needed for security or legal reasons. Where appropriate, we will
          explain the reason and provide a way to contact us.
        </p>
      </>
    ),
  },
  {
    title: "9. Our responsibility",
    content: (
      <>
        <p>
          Nothing in these terms limits any liability that cannot lawfully be
          limited, including liability for death or personal injury caused by
          negligence, fraud, or your statutory rights as a consumer.
        </p>
        <p>
          To the extent permitted by law, we are not responsible for losses
          caused by third-party data errors, interruptions outside our
          reasonable control, or your failure to keep your account secure. If
          you are a consumer, you may have legal rights that are not affected by
          these terms.
        </p>
      </>
    ),
  },
  {
    title: "10. Changes to these terms",
    content: (
      <p>
        We may update these terms from time to time. We will publish the updated
        version here and change the “Last updated” date. If a change materially
        affects you, we will provide notice where required by law. If you
        continue using the service after the updated terms take effect, the
        updated terms will apply.
      </p>
    ),
  },
  {
    title: "11. Contact and complaints",
    content: (
      <>
        <p>For questions, support, or complaints, contact:</p>
        <p>
          <strong>VG Software</strong>
          <br />
          Email:{" "}
          <a href="mailto:support@scorecastxi.com">
            support@scorecastxi.com
          </a>
        </p>
      </>
    ),
  },
  {
    title: "12. Governing law",
    content: (
      <p>
        These terms are governed by the laws of{" "}
        <strong>
          [England and Wales / Scotland / Northern Ireland — select the correct
          jurisdiction]
        </strong>
        . If you are a consumer, you may also be entitled to bring a claim in
        the courts where you live.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-5 py-12 text-slate-100 sm:px-8">
      <header className="mb-10">
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-blue-400">
          Scorecast XI
        </p>
        <h1 className="text-3xl font-extrabold sm:text-4xl">
          Terms and Conditions
        </h1>
        <p className="mt-4 text-sm text-slate-400">
          Effective date: [01 January 2027]
          <br />
          Last updated: [01 January 2027]
        </p>
        <p className="mt-6 leading-7 text-slate-300">
          These Terms and Conditions apply to Scorecast XI, including our mobile
          app and website at <strong>[website URL]</strong>. The service is
          operated by <strong>[legal business name]</strong>, of{" "}
          <strong>[registered business address]</strong> (“we”, “us”, or “our”).
        </p>
        <p className="mt-4 leading-7 text-slate-300">
          By creating an account or using Scorecast XI, you agree to these
          terms. If you do not agree, do not use the service.
        </p>
      </header>

      <div className="space-y-8">
        {sections.map((section) => (
          <section
            key={section.title}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-7"
          >
            <h2 className="mb-4 text-xl font-bold text-white">
              {section.title}
            </h2>
            <div className="space-y-4 leading-7 text-slate-300 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
              {section.content}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
