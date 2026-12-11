import React from "react";
import { Link } from "react-router-dom";

const privacySections = [
  {
    id: "who-we-are",
    title: "1. About this policy",
    paragraphs: [
      "This Privacy Policy explains how Tourismo handles personal information when you browse our website, ask us a question, or arrange travel with us. It should be read together with our Terms of Service and any details provided during a booking.",
      "This policy describes the general information needed to operate a travel service. The exact information collected depends on the features you use and the trip you request.",
    ],
  },
  {
    id: "information-we-collect",
    title: "2. Information we may collect",
    paragraphs: [
      "Depending on how you use Tourismo, information may include your name, email address, phone number, account details, and messages you send to our team.",
      "When you inquire about or book a trip, we may need traveler names, dates of travel, destination and itinerary details, preferences, and identification information required by the trip or service provider. Please provide only information that is needed for your request and is accurate.",
      "When you use the website, your browser and hosting services may process basic technical information such as the page requested, device or browser details, and security logs. Browser storage or similar technologies may also be used to support site features.",
    ],
  },
  {
    id: "how-we-use",
    title: "3. How we use information",
    paragraphs: [
      "We use information to respond to questions, create and manage accounts, arrange and support bookings, communicate itinerary or service updates, and provide customer assistance.",
      "We may also use relevant information to maintain website security, troubleshoot service issues, meet legal obligations, and protect the rights and safety of travelers, Tourismo, and others.",
    ],
  },
  {
    id: "sharing",
    title: "4. When information is shared",
    paragraphs: [
      "To arrange a trip, relevant traveler and itinerary details may need to be shared with hotels, carriers, guides, or other service providers involved in the booking. We may also use service providers who help operate the website, communications, or customer support.",
      "Information may be disclosed where required by law, to respond to a valid legal request, or where reasonably necessary to protect people, prevent fraud, or address a safety or security issue. We do not make personal information public as part of ordinary booking activity.",
    ],
  },
  {
    id: "payments",
    title: "5. Payments",
    paragraphs: [
      "If a payment is offered as part of a booking, payment information may be handled by the payment method or provider used for that transaction. Their privacy terms may apply to information they collect directly.",
      "Please do not send full card numbers, security codes, passwords, or bank login credentials in a contact message or email. Use only the payment instructions provided during the booking process.",
    ],
  },
  {
    id: "retention",
    title: "6. How long information is kept",
    paragraphs: [
      "We keep personal information for as long as it is reasonably needed to respond to you, provide or support a booking, maintain relevant business records, resolve disputes, and meet legal requirements. Retention periods can differ depending on the type of information and applicable obligations.",
    ],
  },
  {
    id: "security",
    title: "7. Security",
    paragraphs: [
      "We take reasonable steps to protect information from unauthorized access, loss, misuse, or alteration. No website, email, or online storage method can be guaranteed completely secure, so please use a strong password and avoid sending sensitive credentials through unprotected messages.",
    ],
  },
  {
    id: "your-choices",
    title: "8. Your choices and privacy rights",
    paragraphs: [
      "You can contact us to request access to, correction of, or deletion of personal information associated with you. We may need to verify your identity before acting, and we may retain information where required by law or needed to complete a booking or resolve a dispute.",
      "If you receive optional promotional messages, you can ask us to stop sending them. Service-related messages about an inquiry or booking may still be necessary.",
    ],
  },
  {
    id: "cookies",
    title: "9. Cookies and browser storage",
    paragraphs: [
      "Cookies or browser storage may be used to support website functions such as remembering settings or maintaining a session. You can manage or clear these through your browser controls. Blocking storage may affect features that rely on it.",
      "The use of optional analytics or advertising technologies can vary as the website changes. Check this policy for updates if those features are introduced.",
    ],
  },
  {
    id: "third-parties",
    title: "10. Third-party services and links",
    paragraphs: [
      "A trip may involve independent providers, and the website may link to third-party services. Those organizations operate under their own privacy policies and terms. We encourage you to review them before providing information directly to a third party.",
    ],
  },
  {
    id: "children",
    title: "11. Children and travel companions",
    paragraphs: [
      "A parent or legal guardian should provide information for a child who is included in a travel inquiry or booking and should ensure that only information required for the trip is shared. If you believe a child has sent personal information to us without appropriate permission, contact us so we can review the request.",
    ],
  },
  {
    id: "international-transfers",
    title: "12. International travel and transfers",
    paragraphs: [
      "Travel arrangements can involve service providers in locations outside your home country. Where personal information needs to be shared across borders to arrange a trip or provide a requested service, applicable privacy requirements continue to apply.",
    ],
  },
  {
    id: "policy-changes",
    title: "13. Changes to this policy",
    paragraphs: [
      "We may update this policy when our services or legal requirements change. The latest version will appear on this page with its revision date. Material changes will apply from the date shown unless a different effective date is stated.",
    ],
  },
  {
    id: "contact",
    title: "14. Contact us",
    paragraphs: [
      "For questions about this policy or a request concerning your personal information, contact our travel team. Include enough detail for us to find your inquiry, but do not include passwords or full payment credentials.",
    ],
    contact: true,
  },
];

const PrivacyandPolicy = () => {
  return (
    <main className="terms-page privacy-page">
      <header className="terms-hero">
        <div className="terms-hero__content">
          <Link className="terms-breadcrumb" to="/">
            Tourismo <span aria-hidden="true">/</span> Privacy Policy
          </Link>
          <p className="terms-eyebrow">Your information, handled with care</p>
          <h1>Privacy Policy</h1>
          <p className="terms-hero__intro">
            Learn what information may be used when you explore trips, make a
            booking, or get in touch with Tourismo.
          </p>
          <p className="terms-updated">Last updated: December 4, 2026</p>
        </div>
        <div className="terms-hero__orb" aria-hidden="true" />
      </header>

      <div className="terms-layout">
        <aside className="terms-toc" aria-label="On this page">
          <p className="terms-toc__title">On this page</p>
          <nav>
            {privacySections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                {section.title.replace(/^\d+\.\s*/, "")}
              </a>
            ))}
          </nav>
        </aside>

        <div className="terms-content">
          <div className="terms-notice">
            <span className="terms-notice__icon" aria-hidden="true">
              i
            </span>
            <p>
              Only provide traveler and identification details when they are
              needed for your inquiry or booking. Keep passwords and payment
              credentials private.
            </p>
          </div>

          {privacySections.map((section) => (
            <section
              className="terms-section"
              id={section.id}
              key={section.id}
              aria-labelledby={`${section.id}-heading`}
            >
              <h2 id={`${section.id}-heading`}>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.contact && (
                <div className="terms-contact">
                  <a href="mailto:travel.allworld@gmail.com">
                    travel.allworld@gmail.com
                  </a>
                  <a href="tel:+918767567770">+91 87675 67770</a>
                </div>
              )}
            </section>
          ))}

          <p className="privacy-related">
            See also: <Link to="/terms">Terms of Service</Link>.
          </p>
        </div>
      </div>
    </main>
  );
};

export default PrivacyandPolicy;
