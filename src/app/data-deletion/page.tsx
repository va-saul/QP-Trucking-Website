import { PageHero } from "@/components/hero/PageHero";
import { Container, Section, Btn, ProcessSteps } from "@/components/ui";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd, breadcrumbSchema, faqSchema, howToSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { org } from "@/content/site";
import type { Faq } from "@/lib/types";

export const metadata = buildMetadata({
  title: "Data Deletion Requests & Instructions",
  description:
    "How to request deletion of your personal data from QP Trucking Solutions: what we delete, what we must keep, timelines and how to submit a request.",
  path: "/data-deletion",
  keywords: [
    "data deletion request",
    "delete my personal information",
    "QP Trucking data deletion",
    "how to delete my data",
  ],
  image: "/images/hero/compliance.jpg",
});

const steps = [
  {
    n: "01",
    title: "Contact us",
    body:
      "Email " +
      org.privacyEmail +
      " with the subject line “Data Deletion Request”, or call the office at " +
      org.officePhoneDisplay +
      " during business hours (" +
      org.hoursDisplay +
      "). You can also write to us at " +
      org.street +
      ", " +
      org.city +
      ", " +
      org.region +
      " " +
      org.postalCode +
      ".",
  },
  {
    n: "02",
    title: "Tell us what to delete",
    body: "Include your full name, the email address and phone number you used with us, your company name, and your USDOT or MC number if you have one. Tell us whether you want everything deleted or only specific records, such as marketing contacts or a past quote request.",
  },
  {
    n: "03",
    title: "Verify your identity",
    body: "We will confirm the request using the email address or phone number already on file. We will never ask you to send your full social security number, full card number or password by email — if anyone asks for those, it is not us.",
  },
  {
    n: "04",
    title: "We delete and confirm",
    body: "We remove your personal information from our active systems, instruct our service providers to do the same where we can, and confirm completion in writing. If any records must be kept by law, we will explain exactly what was retained and why.",
  },
];

const faqs: Faq[] = [
  {
    q: "How do I request deletion of my personal data from QP Trucking Solutions?",
    a:
      "Email " +
      org.privacyEmail +
      " with the subject line “Data Deletion Request”, or call " +
      org.officePhoneDisplay +
      ". Include your full name, the email address and phone number you used with us, your company name, and your USDOT or MC number if you have one, and tell us whether you want all of your data deleted or only specific records. We will verify your identity using the contact details already on file before we delete anything.",
  },
  {
    q: "How long does a data deletion request take?",
    a: "We acknowledge verified requests within 10 business days and aim to complete deletion within 30 days of verification. Where the law allows more time, we will tell you before the 30 days are up and explain the reason for the extension. You will receive written confirmation when deletion is complete, including any records we were required to keep.",
  },
  {
    q: "Can QP delete everything it holds about me?",
    a: "Not always. We delete personal information that is no longer needed for factoring, insurance, compliance filings or marketing, but the law requires us to keep some records — for example tax and accounting records, insurance and money-services records, factoring contracts and invoices, and documents filed with the FMCSA or other agencies. Where a record must be kept, we will restrict its use, tell you what we kept and why, and delete it when the retention period ends.",
  },
  {
    q: "Will deleting my data close my factoring or insurance account?",
    a: "Yes, in most cases. Deletion removes the contact, business and account information we need to service your account, so an active factoring, insurance, fuel card or compliance account will be closed and portal or app access will end. Outstanding invoices, fees or balances must be settled first, and records tied to an active or recently closed account may be retained until the legal retention period expires.",
  },
  {
    q: "What is the difference between opting out of marketing and deleting my data?",
    a: "Opting out stops marketing emails and calls but keeps your account and service records intact. Deletion removes your personal information from our active systems so we can no longer use it to contact or service you. If you only want fewer marketing messages, ask to opt out instead — deletion is permanent and deleted data cannot be restored.",
  },
];

const sections = [
  {
    h: "1. Your right to request deletion",
    body: [
      "Depending on where you live, you may have the right to ask QP Capital LLC (QP Trucking Solutions) to delete the personal information we hold about you. This page explains how to make that request, what we will delete, what we may have to keep, and how long the process takes. It works alongside our Privacy Policy, which describes how we collect and use information in the first place.",
      "You do not need to be a current client to request deletion. If you only ever requested a quote, filled in a form on qptrucking.com, or contacted us by phone or email, you can still ask us to delete the records created by that interaction.",
    ],
  },
  {
    h: "2. What data we can delete",
    body: [
      "When we approve a deletion request, we delete personal information from our active systems, including contact details you gave us (name, email address, phone number and mailing address), company and authority details (company name, USDOT and MC numbers, driver and equipment details), quote and application records, marketing and communication preferences, and records of your website visits and form submissions held in our systems.",
      "We also instruct the service providers who process data on our behalf — such as our payment processor, customer relationship system and analytics providers — to delete or de-identify your information where we are able to do so. Section 7 explains the limits that apply to backups and third parties.",
    ],
  },
  {
    h: "3. How to submit a deletion request",
    body: [
      "The fastest way is to email " +
        org.privacyEmail +
        " with the subject line “Data Deletion Request”. You can also call the office at " +
        org.officePhoneDisplay +
        " during business hours (" +
        org.hoursDisplay +
        "), or write to " +
        org.legalName +
        ", " +
        org.street +
        ", " +
        org.city +
        ", " +
        org.region +
        " " +
        org.postalCode +
        ".",
      "In your request, please include: (1) your full name, (2) the email address and phone number you used with us, (3) your company name and, if you have one, your USDOT or MC number, (4) whether you want all of your personal information deleted or only specific records, and (5) a phone number or email address where we can reach you about the request. A copy-and-paste template is provided above.",
      "Please do not include sensitive information such as your full social security number, full payment card number or passwords in your request. We will never ask you to send those by email.",
    ],
  },
  {
    h: "4. How we verify your identity",
    body: [
      "Before we delete anything, we verify that the request really comes from the person the data belongs to. We do this by confirming the email address or phone number in your request against the contact details we already hold, and we may ask you to confirm one additional detail such as your company name or USDOT or MC number.",
      "If we cannot verify your identity from the information provided, we may ask for a little more information or, if verification is still not possible, we will explain why we cannot complete the request. This protects you: without verification, anyone who guessed your email address could have your records deleted.",
    ],
  },
  {
    h: "5. What happens after you submit a request",
    body: [
      "We acknowledge verified requests within 10 business days. We then search our active systems for your personal information, delete or de-identify what we can, and instruct our service providers to do the same. We aim to complete deletion within 30 days of verification. Where applicable law allows more time, we will notify you before that period ends and explain the reason for the extension.",
      "When deletion is complete, we will confirm it in writing. The confirmation will describe what was deleted and, if anything had to be kept, what was retained and why. Deletion is permanent — once your information is deleted, it cannot be restored, and you would need to apply again if you want our services in the future.",
    ],
  },
  {
    h: "6. What we cannot delete and why",
    body: [
      "Some records must be kept even after a deletion request. We are required by law to retain certain tax, accounting, insurance and money-services records, factoring contracts and invoices, and documents filed with government agencies such as the FMCSA. We also keep records needed to prevent fraud, resolve chargebacks or disputes, and comply with legal holds or court orders.",
      "Where a record must be kept, we restrict it to the purpose the law requires, we do not use it for marketing, and we delete it when the retention period expires. Our written confirmation will identify any records we retained and the reason for each one.",
    ],
  },
  {
    h: "7. Backups and third parties",
    body: [
      "We delete your information from our active systems promptly. Copies that exist only in backups are overwritten in the ordinary course of our backup cycle and are not used while they remain in backup. We also direct our service providers — including payment processors, insurance carriers and markets, credit reporting agencies and filing services — to delete or stop using your information where our contracts and the law allow.",
      "Some information is held by third parties under their own legal obligations and policies, such as government filing records, credit bureau files and carrier records. We cannot delete records that another organization is legally required to keep, but we will tell you which categories of third-party records may remain and why.",
    ],
  },
  {
    h: "8. Effect of deletion on your account and services",
    body: [
      "Deleting your personal information will close any factoring, insurance, fuel card, equipment finance or compliance account you hold with us and will end your access to our client portal and app. Outstanding invoices, fees or balances must be settled before an account can be fully closed, and records connected to an active or recently closed account may be retained until the applicable retention period ends.",
      "Deletion also ends marketing communications from us. If you only want to stop marketing emails or calls while keeping your account, ask to opt out instead of requesting deletion — opting out is reversible, deletion is not.",
    ],
  },
  {
    h: "9. Requests made on behalf of someone else",
    body: [
      "If you are asking us to delete someone else's information, we will need evidence that you are authorized to act for them — for example their signed written permission, or a power of attorney where that applies. We will also need to verify your identity and, where possible, confirm the request with the person the data belongs to.",
      "If you are a business customer asking us to delete information about your drivers, employees or contractors, tell us which individuals the request covers so we can verify each one and explain any records we must keep for your account.",
    ],
  },
  {
    h: "10. Do we delete information about minors?",
    body: [
      "Our services are intended for businesses and individuals of legal contracting age, and we do not knowingly collect data from children under 18. If we learn that personal information from a user under 18 has been collected, we will deactivate the account and delete the data. A parent or guardian may request deletion of a minor's information by contacting us using the details in Section 13.",
    ],
  },
  {
    h: "11. State-specific privacy rights",
    body: [
      "California residents may request deletion of their personal information in line with the California Consumer Privacy Act as amended, subject to the exceptions described in Section 6. Virginia residents may request deletion subject to the Virginia Consumer Data Protection Act. Residents of other states may have similar rights depending on where they live.",
      "Whatever state you live in, you can use the instructions in Section 3 to make a request. We will consider and act on requests in accordance with applicable data protection laws, and we will not discriminate against you for exercising your rights.",
    ],
  },
  {
    h: "12. If we cannot complete your request",
    body: [
      "If we deny a deletion request in whole or in part, our response will explain the reason — for example because we could not verify your identity, or because a legal retention obligation applies to the records. You may appeal by replying to our response or contacting us using the details in Section 13, and we will re-review the decision.",
      "You may also have the right to complain to your state attorney general or other applicable regulator. We will provide the relevant contact information in our response if you ask for it.",
    ],
  },
  {
    h: "13. How can you contact us about deletion?",
    body: [
      `${org.legalName}, ${org.street}, ${org.city}, ${org.region} ${org.postalCode}. Email ${org.privacyEmail} or ${org.email}. Phone ${org.officePhoneDisplay}. Business hours: ${org.hoursDisplay}.`,
    ],
  },
  {
    h: "14. Do we make updates to these instructions?",
    body: [
      "We may update these data deletion instructions from time to time. The revised version will be posted on this page with an updated revision date. If we make material changes, we will notify you by posting a prominent notice on this page or contacting you directly where required. The version in effect when you submit your request is the version that applies to it.",
    ],
  },
];

export default function DataDeletionPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Data deletion", href: "/data-deletion" },
          ]),
          howToSchema({
            name: "How to request deletion of your personal data from QP Trucking Solutions",
            description:
              "Contact QP Trucking Solutions, tell us what to delete, verify your identity, and receive written confirmation once deletion is complete.",
            steps,
          }),
          faqSchema(faqs),
        ]}
      />
      <PageHero
        eyebrow="Legal"
        title="Data Deletion Instructions"
        tagline="How to ask QP Capital LLC to delete your personal information: what to send us, how we verify your identity, what we delete, what the law requires us to keep, and how long it takes."
        image="/images/hero/compliance.jpg"
        imageAlt="QP Trucking Solutions data deletion instructions"
        variant="binder"
        accent="blue"
        trail={[
          { label: "Home", href: "/" },
          { label: "Data deletion", href: "/data-deletion" },
        ]}
        stats={[
          { label: "Entity", value: org.legalName },
          { label: "Contact", value: org.privacyEmail },
          { label: "Location", value: "Louisville, KY" },
          { label: "Questions?", value: org.officePhoneDisplay },
        ]}
        primaryHref={`mailto:${org.privacyEmail}?subject=Data%20Deletion%20Request`}
        primaryLabel="Email a deletion request"
        secondaryHref="/privacy-policy"
        secondaryLabel="Read the privacy policy"
      />

      <Section tone="paper">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="rounded-[1.15rem] border border-brand-300/40 bg-brand-100/60 p-5 sm:p-6">
              <p className="eyebrow text-brand-600">Summary of key points</p>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-steel-700">
                To have your personal information deleted, email{" "}
                <a href={`mailto:${org.privacyEmail}`} className="font-semibold text-brand-500">
                  {org.privacyEmail}
                </a>{" "}
                with the subject line “Data Deletion Request” and include your name, contact details, company name and
                USDOT or MC number if you have one. We verify your identity, delete your information from our active
                systems within 30 days of verification, and confirm in writing. Some records — such as tax, insurance
                and factoring records — must be kept by law, and we will explain any that apply to you.
              </p>
            </div>

            <div className="mt-10">
              <p className="eyebrow text-brand-500">Instructions</p>
              <h2 className="mt-3 font-display text-display-sm text-navy-900">How to request deletion in 4 steps</h2>
              <div className="mt-8">
                <ProcessSteps steps={steps} />
              </div>
            </div>

            <div className="mt-10 rounded-[1.15rem] border border-steel-200 bg-bone p-6">
              <p className="eyebrow text-brand-500">Copy-and-paste template</p>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-steel-700">
                Include the following in your email. Do not include your full social security number, full card number
                or passwords.
              </p>
              <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-[0.85rem] bg-navy-950 p-5 font-mono text-[0.82rem] leading-relaxed text-white/90">
{`Subject: Data Deletion Request — [Your Full Name]

Hello QP Trucking Solutions team,

I would like to request deletion of my personal information.

Full name:
Email address used with QP:
Phone number used with QP:
Company name:
USDOT / MC number (if any):
Scope: all of my personal information / only the following records: [describe]

Please confirm receipt and let me know if you need anything else to verify my identity.

Thank you,
[Your name]`}
              </pre>
              <div className="mt-5 flex flex-wrap gap-3">
                <Btn href={`mailto:${org.privacyEmail}?subject=Data%20Deletion%20Request`} variant="primary" withArrow>
                  Email the privacy team
                </Btn>
                <Btn href="/contact" variant="outlineDark">
                  Contact QP
                </Btn>
              </div>
            </div>

            <nav aria-label="Data deletion contents" className="mt-10">
              <p className="eyebrow text-steel-600">Contents</p>
              <ol className="mt-3 grid gap-2 sm:grid-cols-2">
                {sections.map((s, i) => (
                  <li key={s.h}>
                    <a href={`#section-${i + 1}`} className="text-[0.9rem] text-brand-500 hover:underline">
                      {s.h}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="mt-10 grid gap-8">
              {sections.map((s, i) => (
                <section key={s.h} id={`section-${i + 1}`}>
                  <h2 className="font-display text-display-sm text-navy-900">{s.h}</h2>
                  {s.body.map((p, j) => (
                    <p key={j} className="mt-3 text-[1rem] leading-relaxed text-steel-700">
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.15rem] border border-brand-300/40 bg-brand-100/60 p-6">
                <p className="eyebrow text-brand-600">We delete</p>
                <ul className="mt-4 grid gap-2.5 text-[0.95rem] leading-relaxed text-steel-700">
                  <li>• Contact details: name, email, phone, mailing address</li>
                  <li>• Company and authority details: USDOT, MC, driver and equipment records</li>
                  <li>• Quote, application and form-submission records</li>
                  <li>• Marketing preferences and communication history</li>
                  <li>• Website and form data held in our active systems</li>
                </ul>
              </div>
              <div className="rounded-[1.15rem] border border-steel-200 bg-bone p-6">
                <p className="eyebrow text-steel-600">We may have to keep</p>
                <ul className="mt-4 grid gap-2.5 text-[0.95rem] leading-relaxed text-steel-700">
                  <li>• Tax, accounting and money-services records</li>
                  <li>• Factoring contracts, invoices and payment records</li>
                  <li>• Insurance and FMCSA filing records</li>
                  <li>• Records needed to prevent fraud or resolve disputes</li>
                  <li>• Anything under a legal hold or court order</li>
                </ul>
              </div>
            </div>

            <div className="mt-12">
              <p className="eyebrow text-brand-500">Common questions</p>
              <h2 className="mt-3 font-display text-display-sm text-navy-900">Data deletion FAQs</h2>
              <div className="mt-8">
                <FaqAccordion faqs={faqs} />
              </div>
            </div>

            <div className="mt-12 rounded-[1.15rem] border border-steel-200 bg-bone p-6">
              <p className="eyebrow text-brand-500">Questions about your data?</p>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-steel-700">
                Email <strong>{org.privacyEmail}</strong> or call <strong>{org.officePhoneDisplay}</strong>. We will
                respond to verified requests in line with applicable law. For how we collect and use information in the
                first place, see our{" "}
                <a href="/privacy-policy" className="font-semibold text-brand-500 hover:underline">
                  Privacy Policy
                </a>
                .
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Btn href={`mailto:${org.privacyEmail}?subject=Data%20Deletion%20Request`} variant="primary" withArrow>
                  Email a deletion request
                </Btn>
                <Btn href="/privacy-policy" variant="outlineDark">
                  Read the privacy policy
                </Btn>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
