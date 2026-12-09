import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Airbnb Cancellation Policy in India: How Much Is Refunded?",

  description:
    "Airbnb cancellation policy in India explained: refund by policy with rupee examples, NYE and Republic Day cut-off dates, UPI refund times and fog rules.",

  keywords: [
    "Airbnb cancellation policy India",
    "Airbnb refund India how many days",
    "Airbnb cancellation refund calculator",
    "is Airbnb service fee refundable",
    "Airbnb 24 hour free cancellation",
    "Airbnb host cancelled refund India",
  ],

  alternates: { canonical: "/blogs/airbnb-cancellation-policy-india" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Airbnb Cancellation Policy in India: How Much Is Refunded?",

    description:
      "How much you get back if you cancel an Airbnb in India, with rupee examples, dated cut-offs for New Year and Republic Day stays and UPI refund times.",

    images: ["/farm-59.webp"],
  },
};

const faqs = [
  {
    q: "Do I get a full refund if I cancel an Airbnb?",
    a: "Only before the listing's free cancellation cut-off: 24 hours before check-in on Flexible, 5 days on Moderate, 14 days on Limited and 30 days on Firm. Strict listings never give a full refund after the first 24 hours. After the cut-off you get a partial refund or none, depending on the policy.",
  },
  {
    q: "How many days does an Airbnb refund take in India?",
    a: "Airbnb's India refunds page lists 5–7 business days for UPI, 10–15 business days for net banking and RuPay, up to 15 business days for Google Pay and up to 10 days for Razorpay. Airbnb starts the refund straight away; the rest is your bank or payment provider.",
  },
  {
    q: "Is the Airbnb service fee refundable?",
    a: "Yes, if you cancel before your reservation's free cancellation period ends. If you only qualify for a partial refund, the guest service fee is not refunded, unless the host chooses to refund you in full.",
  },
  {
    q: "Can I cancel an Airbnb within 24 hours for free?",
    a: "Yes, for stays under 28 nights, if you booked at least 7 days before check-in. Cancel within 24 hours of the booking being confirmed and you get a full refund including taxes, whatever the host's policy. Bookings made less than 7 days before check-in do not get this window.",
  },
  {
    q: "What happens if my Airbnb host cancels?",
    a: "If the host cancels before check-in, you get a full refund including service fees. You may be offered booking credit to rebook straight away; if you do not use it within 72 hours, Airbnb refunds you automatically. Airbnb can also help you find a similar place.",
  },
  {
    q: "Will Airbnb refund me if my flight is cancelled or I fall sick?",
    a: "Not under its Major Disruptive Events Policy, which excludes illness, flight cancellations, road closures and foreseeable seasonal weather. The listing's own cancellation policy decides your refund, and anything more is up to the host.",
  },
  {
    q: "Can I change my Airbnb dates instead of cancelling?",
    a: "Yes. Send a change request from your trip; the host has to approve it in most cases. If the new dates cost more you pay the difference, and if they cost less the difference is refunded to your original payment method.",
  },
];

const cell = "border border-gray-300 p-4";

function Table({ headers, rows }) {
  return (
    <div className="overflow-x-auto mb-8">
      <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
        <thead>
          <tr className="bg-gray-100">
            {headers.map((h) => (
              <th key={h} className={`${cell} text-left`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((c, i) => (
                <td
                  key={i}
                  className={i === 0 ? `${cell} font-semibold text-black` : cell}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const glanceRows = [
  ["Who sets the policy?", "The host picks one; it is shown on the listing and in your reservation"],
  ["Free cancellation for everyone", "Within 24 hours of booking, if booked 7+ days before check-in (stays under 28 nights)"],
  ["Most generous policy", "Flexible: full refund until 24 hours before check-in"],
  ["Service fee", "Refunded only if you cancel inside the free cancellation period"],
  ["UPI refund time in India", "5–7 business days (net banking and RuPay 10–15)"],
  ["Fog, flight cancelled, illness", "Not covered by Airbnb's disruptive-events policy; the listing's policy applies"],
  ["Host cancels on you", "Full refund including fees, or credit to rebook"],
];

const policyRows = [
  ["Flexible", "Until 24 hours before check-in", "After that, the host keeps nights stayed plus one night"],
  ["Moderate", "Until 5 days before check-in", "Inside 5 days, the host keeps one night plus 50% of the unspent nights"],
  ["Limited", "Until 14 days before check-in", "50% back between 14 and 7 days; nothing for the stay inside 7 days"],
  ["Firm", "Until 30 days before check-in", "50% back between 30 and 7 days; nothing for the stay inside 7 days"],
  ["Strict (invite only)", "Only the 24-hour window", "50% back if you cancel 7+ days out; nothing inside 7 days"],
  ["Non-refundable rate", "Only the 24-hour window", "A cheaper price, no refund if you cancel"],
];

const exampleRows = [
  ["Flexible", "₹30,000 back", "₹30,000 back", "About ₹15,000 back (host keeps one night)"],
  ["Moderate", "₹30,000 back", "About ₹7,500 back", "About ₹7,500 back"],
  ["Limited", "₹30,000 back", "Nothing for the nights", "Nothing for the nights"],
  ["Firm", "About ₹15,000 back", "Nothing for the nights", "Nothing for the nights"],
  ["Strict", "About ₹15,000 back", "Nothing for the nights", "Nothing for the nights"],
];

const nyeRows = [
  ["Flexible", "Before check-in time on Wed 30 Dec", "Before check-in time on Fri 22 Jan"],
  ["Moderate", "Before Sat 26 Dec", "Before Mon 18 Jan"],
  ["Limited", "Full before Thu 17 Dec; 50% until Thu 24 Dec", "Full before Sat 9 Jan; 50% until Sat 16 Jan"],
  ["Firm", "Full deadline (1 Dec) has passed; 50% until Thu 24 Dec", "Full before Thu 24 Dec; 50% until Sat 16 Jan"],
  ["Strict", "50% until Thu 24 Dec", "50% until Sat 16 Jan"],
  ["24-hour window", "Only if you book by Thu 24 Dec", "Only if you book by Sat 16 Jan"],
];

const refundRows = [
  ["UPI", "5–7 business days"],
  ["Razorpay", "Up to 10 days"],
  ["Net banking", "10–15 business days"],
  ["RuPay", "10–15 business days"],
  ["Google Pay", "Up to 15 business days"],
];

const situationRows = [
  ["You cancel for personal reasons", "Listing's cancellation policy", "Cancel early; check the refund preview first"],
  ["Flight cancelled or delayed by fog", "Listing's policy (not a covered disruptive event)", "Message the host and ask for a goodwill refund or date change"],
  ["You or a family member fall ill", "Listing's policy (illness not covered)", "Ask the host; claim on travel insurance if you have it"],
  ["Host cancels before check-in", "Full refund including fees, or credit to rebook", "Do not cancel yourself if the host asks you to"],
  ["Place is very different from the listing, or you cannot get in", "Airbnb's Rebooking and Refund Policy", "Report within 72 hours with photos or video"],
  ["Government order stops the stay (e.g. evacuation)", "Major Disruptive Events Policy may apply", "Contact Airbnb to check eligibility"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="airbnb-cancellation-policy-india"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-09"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/farm-59.webp"
          width={1600}
          height={1066}
          fetchPriority="high"
          decoding="async"
          alt="Airbnb cancellation policy in India: a two-storey farm villa and lawn on a grey winter day, the kind of stay where fog or changed plans lead to cancellations"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Airbnb Cancellation Policy in India: How Much Do You Get Back?
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          You have booked a villa near Gurgaon for New Year&apos;s Eve, and then a friend drops out, a flight is fogged in or the plan changes. How much money comes back depends on one line in your reservation: the Airbnb cancellation policy the host chose. This guide explains each policy for guests in India, with rupee examples, real cut-off dates for this winter and how long refunds take to reach your account.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            Your refund depends on the host&apos;s policy and when you cancel.
            Flexible gives a full refund until 24 hours before check-in,
            Moderate until 5 days, Limited until 14 days and Firm until 30
            days. Every short stay also gets 24 hours of free cancellation if
            booked 7+ days ahead. In India, UPI refunds take 5–7 business days.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Airbnb Cancellations in India at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Based on Airbnb Help Centre and terms pages checked in December 2026 and linked below. This is general information, not legal advice; Airbnb and your host decide individual cases.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Is the Airbnb Cancellation Policy in India?
        </h2>

        <p className="mb-8">
          Airbnb lets each host choose one standard policy for stays under 28 nights. Airbnb&apos;s{" "}
          <a href="https://www.airbnb.com/terms/cancellation_policies_en" target="_blank" rel="noopener noreferrer" className="underline">
            cancellation policy terms
          </a>{" "}
          and the{" "}
          <a href="https://www.airbnb.co.in/help/article/475" target="_blank" rel="noopener noreferrer" className="underline">
            India Help Centre page on cancellation policies
          </a>{" "}
          set out the rules below. The Limited policy is new: it applies to bookings made on or after 1 October 2025, so many guests have not seen it before.
        </p>

        <Table headers={["Policy", "Full refund until", "After that"]} rows={policyRows} />

        <p className="mb-8 text-base text-gray-500">
          Summary of Airbnb&apos;s terms for stays under 28 nights. Taxes are refunded in full or pro-rated as the terms describe. Stays of 28 nights or more follow separate long-term rules.
        </p>

        <p className="mb-8">
          You can find the policy on the listing page before you book and in your reservation afterwards. Airbnb also lets you{" "}
          <a href="https://www.airbnb.com/help/article/311" target="_blank" rel="noopener noreferrer" className="underline">
            see your exact refund before cancelling
          </a>
          : open the trip, go to Cancel reservation and read the breakdown, but do not confirm until you are sure. The figure can change as check-in gets closer, so check it again on the day you decide.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Refund Will You Get if You Cancel? (Rupee Examples)
        </h2>

        <p className="mb-8">
          Take a two-night villa stay at ₹15,000 a night, ₹30,000 for the nights. This is roughly what each policy returns for the nights, depending on when you cancel. Service fees and taxes are left out to keep it simple.
        </p>

        <Table
          headers={["Policy", "Cancel 20 days before", "Cancel 3 days before", "Cancel 12 hours before"]}
          rows={exampleRows}
        />

        <p className="mb-8 text-base text-gray-500">
          Illustrative arithmetic based on Airbnb&apos;s published terms, not a quote. The Moderate figures assume the 50% applies to the night left after the one the host keeps. Your reservation&apos;s refund preview shows the real figure, including fees and taxes.
        </p>

        <p className="mb-8">
          Two things stand out. Flexible and Moderate listings forgive a late change of plan; Limited, Firm and Strict listings do not, and inside 7 days of check-in they keep the whole price of the nights. If your dates are not certain, the policy line matters more than a small saving on the nightly rate.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Is the Airbnb service fee refundable?
        </h3>

        <p className="mb-8">
          Only sometimes. Airbnb&apos;s{" "}
          <a href="https://www.airbnb.co.in/help/article/1345" target="_blank" rel="noopener noreferrer" className="underline">
            service fee page
          </a>{" "}
          says the guest service fee is refunded if you cancel before your reservation&apos;s free cancellation period ends. If you only qualify for a partial refund, the service fee is not refunded, unless the host decides to refund you in full. Airbnb&apos;s page on{" "}
          <a href="https://www.airbnb.com/help/article/3066/refunds-for-cancellations" target="_blank" rel="noopener noreferrer" className="underline">
            what is refunded when you cancel
          </a>{" "}
          adds that coupons are not refundable and nights you skip by leaving early are not refunded automatically.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          How does the 24-hour free cancellation rule work?
        </h3>

        <p className="mb-8">
          Every standard policy for stays under 28 nights, even Strict and non-refundable rates, includes a 24-hour window. Cancel within 24 hours of the booking being confirmed and you get a full refund including taxes, as long as you booked at least 7 days before check-in. Booking a villa on 27 December for 31 December? You do not get this window, so read the policy before you pay.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Cancellation Cut-off Dates for New Year and Republic Day Stays
        </h2>

        <p className="mb-8">
          Most winter group stays in Delhi NCR cluster around two dates: New Year&apos;s Eve (check-in Thursday 31 December 2026) and the Republic Day long weekend (check-in Saturday 23 January 2027, with Tuesday 26 January the holiday). Counting back from Airbnb&apos;s rules gives these deadlines:
        </p>

        <Table
          headers={["Policy", "Check-in Thu 31 Dec 2026", "Check-in Sat 23 Jan 2027"]}
          rows={nyeRows}
        />

        <p className="mb-8 text-base text-gray-500">
          Our date arithmetic from Airbnb&apos;s terms. Cut-offs are counted from the listing&apos;s check-in time in local time; your reservation shows the exact time.
        </p>

        <p className="mb-8">
          Notice the Firm row. Anyone who booked a Firm-policy villa for New Year has already passed the full-refund date. If your group is still unsure, decide before 24 December, when the 50% refund ends on Limited, Firm and Strict listings. If you are planning a gathering, read our guide to{" "}
          <Link href="/blogs/party-at-airbnb-delhi-ncr" className="underline">
            Airbnb&apos;s party rules in Delhi NCR
          </Link>{" "}
          too, because a booking cancelled by the host for breaking house rules is a different situation from one you cancel.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Long Does an Airbnb Refund Take in India?
        </h2>

        <p className="mb-8">
          Airbnb starts a refund as soon as the reservation is cancelled, but your bank or payment app controls when it lands. Airbnb&apos;s{" "}
          <a href="https://www.airbnb.co.in/help/article/3065" target="_blank" rel="noopener noreferrer" className="underline">
            Refunds in India page
          </a>{" "}
          gives these times:
        </p>

        <Table headers={["Payment method", "Refund time"]} rows={refundRows} />

        <p className="mb-8">
          The same page explains an India-specific point. Because Indian cards need two-factor authentication, guests living in India are charged the full price when they send a booking request, not when the host accepts. If the host declines or the request expires, you get a full refund, but the money may take up to 15 business days to come back. Avoid sending the same request to several hosts at once: Airbnb warns that if more than one is confirmed, those bookings are not automatically refundable and follow each host&apos;s policy.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Will Airbnb Refund You for Fog, a Cancelled Flight or Illness?
        </h2>

        <p className="mb-8">
          Usually not beyond the listing&apos;s own policy. Airbnb&apos;s{" "}
          <a href="https://www.airbnb.com/help/article/1320" target="_blank" rel="noopener noreferrer" className="underline">
            Major Disruptive Events Policy
          </a>{" "}
          only overrides the host&apos;s policy for events such as government travel restrictions, war, long utility outages or unforeseeable natural disasters at the stay&apos;s location. It lists what is not covered: illness or injury, flight cancellations and other transport problems, road closures, non-binding advisories, a cancelled event and weather that is foreseeable. Its{" "}
          <a href="https://www.airbnb.com/help/article/2930" target="_blank" rel="noopener noreferrer" className="underline">
            exclusions page
          </a>{" "}
          describes weather common enough to be expected in a place as excluded.
        </p>

        <p className="mb-8">
          That matters in Delhi&apos;s winter. Fog at IGI is a yearly event: on 30 December 2025,{" "}
          <a href="https://www.businesstoday.in/amp/india/story/fog-disruptions-118-flights-cancelled-many-redirected-at-delhi-airport-508619-2025-12-30" target="_blank" rel="noopener noreferrer" className="underline">
            Business Today reported
          </a>{" "}
          118 flights cancelled, 130 delayed and 16 diverted. In our reading, a fog-cancelled flight or a bad-air week is the kind of foreseeable problem the policy leaves to the host. Our guide to{" "}
          <Link href="/blogs/airbnb-near-delhi-airport" className="underline">
            Airbnbs near Delhi airport
          </Link>{" "}
          covers how to plan a fog-season layover.
        </p>

        <Table headers={["What happened", "What decides the refund", "What to do"]} rows={situationRows} />

        <p className="mb-8 text-base text-gray-500">
          Our summary of the Airbnb policy pages linked in this article. Airbnb decides eligibility case by case.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Happens if the Host Cancels Your Airbnb?
        </h2>

        <p className="mb-8">
          You are protected. Airbnb&apos;s page on{" "}
          <a href="https://www.airbnb.com/help/article/1346" target="_blank" rel="noopener noreferrer" className="underline">
            host cancellations
          </a>{" "}
          says that if a host cancels before check-in, you get a full refund including service fees. If you are eligible, you may be given booking credit straight away to rebook; unused credit turns into a full refund after 72 hours. Airbnb&apos;s{" "}
          <a href="https://www.airbnb.co.in/terms/guest_refund_policy" target="_blank" rel="noopener noreferrer" className="underline">
            Rebooking and Refund Policy
          </a>{" "}
          also covers problems on arrival, such as not being able to get in or a place that is significantly different from the listing. Report those within 72 hours of finding them, with photos or video.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Should you cancel if the host asks you to?
        </h3>

        <p className="mb-8">
          No. If a host messages to say they have double-booked or want you to cancel, Airbnb&apos;s advice is to ask the host to cancel instead, because that makes you eligible for a full refund. If you cancel yourself, the host&apos;s policy applies to you. Be especially careful if the host then offers the same villa &ldquo;directly, a bit cheaper&rdquo; over WhatsApp; that is a common pattern in our guide to{" "}
          <Link href="/blogs/fake-airbnb-listing-scams-delhi-ncr" className="underline">
            fake Airbnb listing scams in Delhi NCR
          </Link>
          .
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Can You Change Dates Instead of Cancelling?
        </h2>

        <p className="mb-8">
          Often that is the better move. Airbnb&apos;s{" "}
          <a href="https://www.airbnb.co.in/help/article/913" target="_blank" rel="noopener noreferrer" className="underline">
            change-dates page
          </a>{" "}
          explains that the original booker sends a change request from the trip and the host usually has to approve it. If the new dates cost more, you pay the difference; if they cost less, the difference goes back to your original payment method. If the host declines, your booking stays as it was. Ask in the Airbnb chat first: many Delhi NCR hosts would rather move a group from New Year to a quieter January weekend than lose the booking.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What if Your Airbnb Refund Does Not Arrive?
        </h2>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li>
            <strong>Wait out the bank time.</strong> Count business days from the cancellation date, using the table above.
          </li>
          <li>
            <strong>Check the reservation.</strong> Your trip shows the refund amount and the date Airbnb sent it. Ask your bank to trace it with that date and amount.
          </li>
          <li>
            <strong>Contact Airbnb from the reservation.</strong> Keep everything in writing and save screenshots of what support tells you.
          </li>
          <li>
            <strong>Escalate.</strong> Call the National Consumer Helpline on 1915 or use consumerhelpline.gov.in. A{" "}
            <a href="https://righttoinformation.wiki/airbnb-private-stay-refund-dispute-india" target="_blank" rel="noopener noreferrer" className="underline">
              November 2026 consumer guide
            </a>{" "}
            lists the e-Jagriti portal for filing with the District Commission as the next step.
          </li>
        </ol>

        <p className="mb-8">
          Consumer commissions do hear these cases. In an{" "}
          <a href="https://www.livelaw.in/pdf_upload/2026/07/14/tanya-walia-vs-airbnb-order-686662.pdf" target="_blank" rel="noopener noreferrer" className="underline">
            order dated 30 June 2026
          </a>
          , the District Consumer Disputes Redressal Commission-II in Chandigarh found deficiency in service where a guest cancelled a London stay, Airbnb acknowledged the refund but it never arrived. Airbnb did not appear, and the commission ordered the refund of ₹60,326 with 9% yearly interest plus ₹10,000 for harassment and costs. One ex parte order is not a rule for every case, but it shows that a documented refund promise counts.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do Cancellations Work for Direct Villa and Farmhouse Bookings?
        </h2>

        <p className="mb-8">
          Airbnb&apos;s policies only apply to Airbnb bookings. When you book a farmhouse or villa directly with an owner or a company, the cancellation terms are whatever you agree. In Delhi NCR, owners commonly take an advance to block a date, often a part of the rent (an estimate; terms vary widely), and many keep it if you cancel close to the date, especially for New Year and long weekends. Get these points in writing before you pay:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>How much of the advance is refundable, and up to which date.</li>
          <li>Whether you can move the booking to another date instead of losing it.</li>
          <li>What happens if the owner cancels, or if a government order (for example a curfew or a ban on events) stops the stay.</li>
          <li>The refund method and how many days it takes.</li>
          <li>The payee: an account in the owner&apos;s or company&apos;s name, with a receipt.</li>
        </ul>

        <p className="mb-8">
          Deposits are a separate question; our guide to the{" "}
          <Link href="/blogs/airbnb-security-deposit-india" className="underline">
            Airbnb security deposit in India
          </Link>{" "}
          explains what a host can and cannot take.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Checklist: Book a Winter Stay You Can Cancel
        </h2>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li>Filter for Flexible or Moderate policies if your group or travel dates are not fixed.</li>
          <li>Read the policy line and the house rules before paying, not after.</li>
          <li>Book at least 7 days ahead so the 24-hour free cancellation window applies.</li>
          <li>Send one booking request at a time; your card is charged at request in India.</li>
          <li>Diary your cut-off dates (use the table above for 31 December and 23 January).</li>
          <li>Agree within the group who pays if someone drops out after the free cancellation date.</li>
          <li>If plans change, ask the host for a date change before cancelling.</li>
          <li>Never cancel because the host asks; let the host cancel.</li>
          <li>Keep all messages and payments on Airbnb, and save screenshots of the refund breakdown.</li>
        </ol>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book farmhouses, villas, apartments and venues for stays, private celebrations, weddings and corporate events. When we help you book, we confirm the cancellation and date-change terms with the owner before you pay, so a change of plan does not cost the whole booking.
        </p>
      </article>

      {/* =====================================================
          FAQ
      ===================================================== */}

      <section className="max-w-4xl mx-auto px-6 pb-20">
        <h2 className="text-black text-4xl font-bold mb-8">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details key={i} className="border border-gray-200 rounded-xl p-5">
              <summary className="text-black font-semibold cursor-pointer">
                {faq.q}
              </summary>

              <p className="mt-3 text-gray-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="bg-black text-white rounded-3xl p-8 md:p-12 text-center">
          <h2 className="text-4xl font-bold mb-4 text-white">
            Want a Stay With Clear Cancellation Terms?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your dates, group size and plans. Effortless Events can
            help you find an apartment, villa or farmhouse in Delhi NCR and
            confirm the cancellation, date-change and refund terms before you
            pay.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/apartments"
              className="inline-block bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition"
            >
              Explore Apartments &amp; Stays
            </Link>

            <Link
              href="/farmhouses"
              className="inline-block border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition"
            >
              Browse Farmhouses &amp; Villas
            </Link>
          </div>
        </div>

        {/* =====================================================
            BRAND FOOTNOTE
        ===================================================== */}

        <div className="mt-12 text-sm text-gray-500 border-t pt-8">
          <strong>Effortless Events Pvt. Ltd.</strong> is an event planning and
          venue discovery platform helping customers find farmhouses, private
          party venues and event spaces across Delhi NCR.
          <br />
          <a
            href="https://effortlessevents.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline mt-2 inline-block"
          >
            www.effortlessevents.in
          </a>
        </div>
      </section>
    </main>
  );
}
