import type { Metadata } from "next";
import { BUSINESS } from "../site";
import { PageHero } from "../ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${BUSINESS.name} uses the details you give us when you ask for a quote.`,
  alternates: { canonical: "/privacy" },
};

const UPDATED = "8 December 2026";

/* Plain-English privacy notice. Covers every way an enquiry reaches us:
   this website, phone, WhatsApp, email, and Facebook and Instagram lead forms. */
const SECTIONS: { h: string; body: string[] }[] = [
  {
    h: "Who we are",
    body: [
      `${BUSINESS.name} ("we", "us") is a joinery and building business based in ${BUSINESS.base}. We are responsible for the personal details you share with us.`,
      `If you have any question about this policy or your details, email ${BUSINESS.email} or call ${BUSINESS.phoneDisplay}.`,
    ],
  },
  {
    h: "What we collect",
    body: [
      "When you ask for a quote or get in touch, we collect what you choose to give us: your name, phone number, email address, the area or address of the job, a description of the work, and any photos of the space.",
      "If you enquire through one of our ads on Facebook or Instagram, Meta passes us the details you submit in that form, including your answers to its questions.",
      "We keep a record of our messages, calls, quotes and any appointments we book with you.",
    ],
  },
  {
    h: "How we use it",
    body: [
      "To reply to your enquiry, ask for any details or photos we need, arrange a site visit, send you a quote and, if you go ahead, plan and carry out the work.",
      "We may send you a text, WhatsApp message, email or call about your enquiry. We will not add you to marketing messages unless you ask us to, and you can tell us to stop contacting you at any time.",
      "We never sell your details.",
    ],
  },
  {
    h: "Our legal reasons",
    body: [
      "We use your details because you have asked us to quote for or carry out work (taking steps towards a contract), and because we have a legitimate interest in following up enquiries and running our business. We keep job records where the law requires it, for example for tax.",
    ],
  },
  {
    h: "Who else sees it",
    body: [
      "Only the services we use to run the business, and only for the reasons above: Meta (Facebook, Instagram and WhatsApp), our customer management and messaging system (HighLevel), Google (email and calendar), and the agency that manages our website and enquiries on our behalf.",
      "Some of these companies store data outside the UK, including in the United States. Where they do, they protect it with safeguards approved under UK data protection law.",
    ],
  },
  {
    h: "How long we keep it",
    body: [
      "If you do not go ahead, we delete your enquiry details within 2 years of our last contact. If we do work for you, we keep the job record for 6 years so we can deal with any query about the work and meet our tax obligations.",
    ],
  },
  {
    h: "Your rights",
    body: [
      "You can ask for a copy of the details we hold about you, ask us to correct or delete them, object to how we use them, or ask us to stop contacting you. Email us and we will respond within one month.",
      "If you are unhappy with how we have handled your details, you can complain to the Information Commissioner's Office at ico.org.uk or on 0303 123 1113. We would appreciate the chance to put it right first.",
    ],
  },
  {
    h: "This website",
    body: [
      "This website does not use advertising or tracking cookies. Our hosting provider keeps basic technical logs to keep the site running and secure.",
      "If you click Accept on the cookie banner, we use Google Analytics cookies to see which pages people visit, and they are only set with your consent.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="Your details,"
        accent="used for your job only."
        intro={`How ${BUSINESS.shortName} uses the details you give us when you ask for a quote. Last updated ${UPDATED}.`}
      />

      <section className="bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-3xl space-y-12 px-5 sm:px-8">
          {SECTIONS.map((s) => (
            <div key={s.h}>
              <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-[1.7rem]">
                {s.h}
              </h2>
              <div className="mt-4 space-y-4 text-[1.02rem] leading-[1.75] text-muted">
                {s.body.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
