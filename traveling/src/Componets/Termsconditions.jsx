import React from "react";
import { Link } from "react-router-dom";

const termsSections = [
  {
    id: "acceptance",
    title: "1. Acceptance of these terms",
    paragraphs: [
      "These Terms of Service apply when you access the Tourismo website, contact us, or book a trip through us. By using the website or making a booking, you agree to these terms. If you are booking for other travelers, you confirm that you are authorized to accept these terms on their behalf.",
      "Your trip confirmation, itinerary, and any terms provided by an individual service provider may include additional details. If they conflict with these general terms, the trip-specific booking documents will govern that part of your trip.",
    ],
  },
  {
    id: "our-services",
    title: "2. Our travel services",
    paragraphs: [
      "Tourismo helps travelers discover and arrange trips, itineraries, stays, transport, and related travel experiences. The exact services included in a trip are the ones described in its listing and confirmed in your booking documents.",
      "Some elements of a trip may be delivered by independent hotels, carriers, guides, or other suppliers. Where a third party provides a service, its own reasonable terms and operating rules may also apply.",
    ],
  },
  {
    id: "booking",
    title: "3. Bookings and account information",
    paragraphs: [
      "A booking request is not confirmed until Tourismo has accepted it and provided a confirmation. Please review the traveler names, dates, destination, selected services, and total price carefully before completing a booking.",
      "You are responsible for providing accurate, complete, and up-to-date contact and traveler information. Keep your account credentials confidential and let us know promptly if you suspect unauthorized access to your account.",
    ],
  },
  {
    id: "pricing-and-payment",
    title: "4. Prices, payments, and taxes",
    paragraphs: [
      "Prices and inclusions are shown with the relevant trip information and confirmed at booking. Unless stated otherwise, optional purchases and personal expenses are not included. Applicable taxes, payment schedules, and accepted payment methods will be shown during booking or in your confirmation.",
      "The listed tour price may apply to Indian nationals only. Prices or requirements for NRI and foreign national travelers can differ; contact your travel advisor before booking so the applicable details can be confirmed. We will not treat an unlisted fee as agreed without disclosing it to you.",
    ],
  },
  {
    id: "documents-and-travel",
    title: "5. Traveler documents and readiness",
    paragraphs: [
      "Each traveler is responsible for carrying valid identification and any visas, permits, or other documents required for their route. Document requirements can vary by destination, age, and nationality, so check the applicable official requirements before departure.",
      "For trips in India, the trip information may specify documents such as a voter ID, passport, driving licence, Aadhaar card, or school ID. The ID details supplied at booking should match the document carried on the trip. NRI and foreign national travelers should check whether a passport, valid Indian visa, OCI, or PIO documentation is required.",
      "Please arrive at meeting points on time and follow instructions shared by your trip coordinator and service providers. Standard hotel check-in and check-out times in India are generally 1:30 PM and 10:00 AM, respectively, unless your accommodation confirms different times.",
    ],
  },
  {
    id: "itinerary-changes",
    title: "6. Itineraries and changes",
    paragraphs: [
      "Travel plans can be affected by weather, safety, traffic, supplier availability, local rules, or other circumstances outside reasonable control. An itinerary may need to be adjusted to keep travelers safe or to maintain the trip as practicable. We will communicate material changes and any available alternatives.",
      "If you ask to change a booking, changes depend on availability and may involve additional costs or supplier charges. We will explain any known price or schedule impact before confirming a requested change.",
    ],
  },
  {
    id: "cancellations",
    title: "7. Cancellations and refunds",
    paragraphs: [
      "Cancellation and refund conditions depend on the trip, timing, and services booked. The cancellation schedule and any applicable supplier charges will be provided with your trip details or booking confirmation. Please review those terms before paying; contact us if you cannot find them.",
      "To cancel or request a refund, contact us using the details below and include your booking reference. We will explain the applicable process and any amounts that may be refundable under your booking terms. A refund, where due, will be issued using the original payment method unless another method is agreed.",
    ],
  },
  {
    id: "traveler-conduct",
    title: "8. Traveler conduct",
    paragraphs: [
      "Travelers must follow applicable laws, venue rules, safety guidance, and reasonable directions from trip staff and suppliers. You must not use the website or services to break the law, disrupt others, damage property, or put yourself or another person at unreasonable risk.",
      "A supplier may refuse or end service where a traveler creates a serious safety concern or materially disrupts others. If this happens because of a traveler's conduct, the traveler may be responsible for resulting costs, and unused services may not be refundable where the booking terms or applicable law permit.",
    ],
  },
  {
    id: "health-and-safety",
    title: "9. Health, safety, and travel risks",
    paragraphs: [
      "Some activities and destinations involve physical, weather, or other travel risks. Consider your health and ability to take part, follow safety instructions, and tell us in advance about relevant accessibility or assistance needs so we can discuss available arrangements.",
      "Travelers are responsible for arranging appropriate travel insurance. Unless expressly included in your booking, insurance is not provided by Tourismo.",
    ],
  },
  {
    id: "liability",
    title: "10. Responsibility and liability",
    paragraphs: [
      "We will provide the services we have agreed to with reasonable care. Nothing in these terms excludes or limits a responsibility that cannot legally be excluded or limited.",
      "To the extent permitted by law, Tourismo is not responsible for indirect or unforeseeable loss, or for a third-party service that we do not operate or control. This does not affect any rights you have under applicable consumer or travel laws, or any responsibility we have for our own services.",
    ],
  },
  {
    id: "third-party-links",
    title: "11. Third-party services and links",
    paragraphs: [
      "The website may refer to independent suppliers or link to third-party websites. Their content, availability, and services are controlled by them, and their own terms and privacy practices apply. A link or listing is not a guarantee or endorsement unless we expressly say otherwise.",
    ],
  },
  {
    id: "privacy",
    title: "12. Privacy",
    paragraphs: [
      "We use personal information to manage inquiries and bookings, communicate with travelers, and provide our services. We take reasonable steps to handle traveler information appropriately and share it with suppliers only as needed to arrange the services you request. Contact us using the details in section 16 with questions about your information.",
    ],
  },
  {
    id: "website-use",
    title: "13. Website content and acceptable use",
    paragraphs: [
      "Website text, branding, images, and other content belong to Tourismo or their respective rights holders. You may use the website for personal, lawful trip research and booking. You must not copy, republish, misuse, or interfere with the website or its content without permission, except where applicable law allows.",
      "We aim to keep website information useful and current, but listings and availability can change. Your confirmed booking documents, rather than a general website description, set out the services agreed for your trip.",
    ],
  },
  {
    id: "events-outside-control",
    title: "14. Events outside reasonable control",
    paragraphs: [
      "Neither you nor Tourismo will be responsible for a delay or failure caused by events that could not reasonably be controlled, such as severe weather, natural events, public emergencies, transport disruption, or government restrictions. We will make reasonable efforts to communicate and discuss practical next steps. Any cancellation or refund will remain subject to your booking terms and applicable law.",
    ],
  },
  {
    id: "law-and-updates",
    title: "15. Applicable law and updates",
    paragraphs: [
      "These terms are subject to applicable laws. Where the law permits, disputes may be brought before the competent courts in the jurisdiction where Tourismo operates, without taking away any mandatory rights or protections you may have.",
      "We may update these terms as our services or legal requirements change. The latest version will be published on this page with its revision date. Updates do not change the terms that apply to an existing booking unless required by law or agreed with you.",
    ],
  },
  {
    id: "contact",
    title: "16. Questions or support",
    paragraphs: [
      "For help with these terms or a booking, contact our travel team. Include your booking reference if your question relates to a confirmed trip.",
    ],
    contact: true,
  },
];

const Termsconditions = () => {
  return (
    <main className="terms-page">
      <header className="terms-hero">
        <div className="terms-hero__content">
          <Link className="terms-breadcrumb" to="/">
            Tourismo <span aria-hidden="true">/</span> Terms of Service
          </Link>
          <p className="terms-eyebrow">Travel with clarity</p>
          <h1>Terms &amp; Conditions</h1>
          <p className="terms-hero__intro">
            These terms explain how bookings, payments, trip changes, and
            traveler responsibilities work when you plan a journey with
            Tourismo.
          </p>
          <p className="terms-updated">Last updated: December 4, 2026</p>
        </div>
        <div className="terms-hero__orb" aria-hidden="true" />
      </header>

      <div className="terms-layout ">
        <aside className="terms-toc scrollbar-hide" aria-label="On this page">
          <p className="terms-toc__title">On this page</p>
          <nav>
            {termsSections.map((section) => (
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
              Your trip confirmation may include terms specific to your
              itinerary and suppliers. Please read those details together with
              this page before you travel.
            </p>
          </div>

          {termsSections.map((section) => (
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
        </div>
      </div>
    </main>
  );
};

export default Termsconditions;
