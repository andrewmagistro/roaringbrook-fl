import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import Markdown from "@/components/markdown";

export const metadata: Metadata = {
  title: "Terms of Use | Roaring Brook Title & Escrow Agency",
  description: "Terms that apply to using roaringbrookfl.com, the website of Roaring Brook Title & Escrow Agency.",
  alternates: { canonical: "/terms" },
};

const body = `
**Last updated: December 23, 2026**

These Terms of Use apply to roaringbrookfl.com (the "Site"), operated by Roaring Brook Title & Escrow Agency ("Roaring Brook," "we," "us"). By using the Site, you agree to these terms. If you don't agree, please don't use the Site.

## Information only, not legal advice

Content on the Site, including our articles, FAQs, rate examples and closing cost estimates, is general information about Florida real estate and title insurance. It is not legal, tax or financial advice, and it may not reflect the most current law or rates. Every transaction is different.

## No attorney-client relationship

Roaring Brook is owned by an attorney, Christopher R. Kimler, Esq. Using the Site, reading its content, or sending us a message or form does not create an attorney-client relationship with Mr. Kimler or the Law Offices of Christopher R. Kimler, PC. An attorney-client relationship exists only when it is agreed to in writing. Please do not send confidential information through the Site until you have spoken with us.

## Submitting a form or contract

Sending a form or uploading a contract starts a conversation. It does not by itself open a title order, guarantee that we will insure title, or create any obligation until we confirm in writing. Title insurance is issued only under the terms of the title commitment and policy issued for your transaction.

## Wire fraud warning

**We will never change our wiring instructions by email or text.** Before sending any funds, call us at (321) 498-0135, using a number you already know, to verify the instructions. We are not responsible for funds sent based on instructions that were not verified with us by phone.

## Estimates and rates

Any premium, cost or closing estimate on the Site is approximate. Your actual charges are set by your contract, Florida's promulgated title insurance rates, your lender, and the final closing statement.

## Use of the Site

You agree not to misuse the Site, including by trying to gain unauthorized access, interfering with its operation, uploading malicious files, or using it to send spam or fraudulent requests.

## Content and trademarks

The Site's content, design, logos and the Roaring Brook name are owned by Roaring Brook or used with permission. You may share links to our pages and print articles for personal use, but you may not copy or republish our content for commercial purposes without permission.

## Links to other websites

The Site may link to other websites, such as government agencies and industry organizations. We are not responsible for their content or practices.

## Disclaimer and limitation of liability

The Site is provided "as is," without warranties of any kind. To the fullest extent allowed by law, Roaring Brook is not liable for damages arising from your use of the Site or reliance on its general information. This does not limit any rights you have under a title insurance policy or a written agreement with us.

## Governing law

These terms are governed by the laws of the State of Florida. Any dispute about the Site will be handled in the state or federal courts located in Brevard County, Florida.

## Changes

We may update these terms from time to time. The date at the top shows when they last changed.

## Contact us

Roaring Brook Title & Escrow Agency
1900 South Harbor City Boulevard, Suite 200, Melbourne, FL 32901
Phone: (321) 498-0135 · Email: [chris@kimlerlaw.com](mailto:chris@kimlerlaw.com)
`;

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of" italic="Use" />
      <section className="bg-background py-16 md:py-20">
        <div className="container mx-auto max-w-3xl px-6">
          <Markdown source={body} />
        </div>
      </section>
    </>
  );
}
