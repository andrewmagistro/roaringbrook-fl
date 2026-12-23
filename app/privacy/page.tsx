import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import Markdown from "@/components/markdown";

export const metadata: Metadata = {
  title: "Privacy Policy | Roaring Brook Title & Escrow Agency",
  description: "How Roaring Brook Title & Escrow Agency collects, uses and protects the information you share through roaringbrookfl.com.",
  alternates: { canonical: "/privacy" },
};

const body = `
**Last updated: December 23, 2026**

This Privacy Policy explains how Roaring Brook Title & Escrow Agency ("Roaring Brook," "we," "us") handles information collected through roaringbrookfl.com (the "Site"). It covers the Site only. Information you give us during a real estate transaction is also handled under our closing procedures, applicable law, and the privacy notice our title insurance underwriter provides at closing.

## Information you give us

When you use a form on the Site, we collect what you enter, which may include:

- Your name, email address and phone number
- Your role in the transaction (buyer, seller, realtor, lender or other)
- The property address and transaction details
- Notes or messages you send us
- Documents you upload, such as a purchase contract and addenda

Real estate contracts can contain sensitive information. Please don't include Social Security numbers, bank account numbers or wiring instructions in a form message. We will request anything like that through a secure channel when it's needed.

## Information collected automatically

The Site does not use advertising trackers or sell data to anyone. Like most websites, our hosting provider keeps standard server logs (such as IP address, browser type and pages requested) for security and reliability. Our forms use Google reCAPTCHA to block spam and abuse. reCAPTCHA collects hardware and software information and sends it to Google for analysis, under [Google's Privacy Policy](https://policies.google.com/privacy) and [Terms of Service](https://policies.google.com/terms).

## How we use your information

We use the information you send us to:

- Respond to your questions and requests
- Open and manage title, escrow and closing files
- Communicate with the other parties to your transaction, such as your lender, realtor, or the other side's closing agent, as needed to complete it
- Protect our clients, our escrow accounts and the Site from fraud and abuse
- Meet legal, regulatory and recordkeeping requirements

## How we share it

We do not sell or rent your personal information. We share it only:

- With parties to your transaction and the service providers needed to complete it, such as our title insurance underwriter, recording offices, and lenders
- With vendors who run the Site and our email for us, who may only use it to provide those services
- When required by law, court order or regulators, or to protect against fraud

## How we protect it

Uploaded contracts are not sent as email attachments. They are stored on our systems and made available to our office through expiring, access-controlled links. Our closing funds are protected with verified wire procedures. No method of transmission or storage is completely secure, so we cannot guarantee absolute security, but we take reasonable steps to protect your information.

## How long we keep it

We keep information for as long as needed to respond to you, complete your transaction, and meet legal and recordkeeping obligations that apply to title agencies and real estate closings in Florida.

## Your choices

You can ask us what information we have about you, ask us to correct it, or ask us to delete information we are not required to keep. Contact us using the information below.

## Children

The Site is not directed to children under 13, and we do not knowingly collect information from them.

## Changes to this policy

We may update this policy from time to time. The date at the top shows when it last changed.

## Contact us

Roaring Brook Title & Escrow Agency
1900 South Harbor City Boulevard, Suite 200, Melbourne, FL 32901
Phone: (321) 498-0135 · Email: [chris@kimlerlaw.com](mailto:chris@kimlerlaw.com)
`;

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy" italic="Policy" />
      <section className="bg-background py-16 md:py-20">
        <div className="container mx-auto max-w-3xl px-6">
          <Markdown source={body} />
        </div>
      </section>
    </>
  );
}
