import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Monthly Airbnb in Gurgaon: Relocation Stay Guide & Costs",

  description:
    "Moving to Gurgaon for a job? Monthly Airbnb vs serviced flat vs PG costs, best areas by office, India's 28-night payment rule, legal checks and a plan.",

  keywords: [
    "monthly Airbnb in Gurgaon",
    "short term rental Gurgaon for 1 month",
    "furnished apartment for 1 month in Gurgaon",
    "temporary accommodation in Gurgaon after relocation",
    "Airbnb monthly stay rules India",
    "serviced apartment vs Airbnb Gurgaon",
    "best area to stay in Gurgaon for working professionals",
  ],

  alternates: { canonical: "/blogs/monthly-airbnb-gurgaon" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Monthly Airbnb in Gurgaon: Relocation Stay Guide & Costs",

    description:
      "Where to stay for your first month in Gurgaon: monthly Airbnb vs serviced apartment vs PG, areas by office hub, Airbnb's long-stay rules and a 4-week plan.",

    images: ["/hp-3.webp"],
  },
};

const faqs = [
  {
    q: "How much does a monthly Airbnb cost in Gurgaon?",
    a: "As a rough estimate, an entire studio or 1 BHK costs about ₹40,000–₹90,000 for a month and a 2 BHK about ₹65,000–₹1,40,000, depending on the area, season and building. A private room in a shared flat can be about ₹18,000–₹35,000. Always compare the full total with fees, not the nightly price.",
  },
  {
    q: "Is a monthly Airbnb cheaper than renting a flat in Gurgaon?",
    a: "Usually not month for month. Business Today put typical Gurgaon 2 BHK rents at ₹37,000–₹90,000 a month in June 2026, often below a furnished monthly Airbnb. But a lease needs a deposit, often brokerage and furniture up front, so for the first one or two months a monthly Airbnb can cost less in cash and commits you to far less.",
  },
  {
    q: "Do you have to pay for a monthly Airbnb in India up front?",
    a: "Yes, in most cases. Airbnb's Help Centre says domestic stays in India of more than 28 nights are charged in full when the booking is confirmed, unlike the monthly instalments used in many other countries. Plan your cash for the full stay on day one.",
  },
  {
    q: "Can I cancel a monthly Airbnb early if I find a flat?",
    a: "Only on the terms of the long-term cancellation policy. Under Firm, you get a full refund if you cancel at least 30 days before check-in; after that the host can keep the nights you have used plus up to 30 more. So book a shorter stay you are sure of, and extend if you need to.",
  },
  {
    q: "Which area of Gurgaon is best to stay in after relocating for work?",
    a: "Stay near your office for the first month. DLF Phases 1–3, Sikanderpur and Sectors 24–28 suit Cyber City and Udyog Vihar; Sectors 42–43 and 53–65 suit Golf Course Road and its extension; Sectors 47–49 and South City II suit Sohna Road offices. Travel at your real office hour before you lease.",
  },
  {
    q: "Do I need a rent agreement or police verification for an Airbnb stay?",
    a: "An Airbnb booking runs on Airbnb's terms and the host's house rules, not on a registered rent agreement. Hosts may still ask for ID. When you move to a regular lease, expect a written agreement and tenant police verification, which Gurugram landlords are expected to complete.",
  },
  {
    q: "Is a serviced apartment, PG or Airbnb better for the first month in Gurgaon?",
    a: "A PG or co-living room is cheapest for one person who wants meals included. A serviced apartment suits people whose company pays and who want daily housekeeping. A monthly Airbnb suits couples, families or anyone who needs a full kitchen and a quiet place to work while they hunt for a flat.",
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
  ["Best stay for the first month", "Entire studio, 1 BHK or 2 BHK with a kitchen, booked for 2–4 weeks near your office"],
  ["Rough monthly cost (estimate)", "₹40,000–₹90,000 (1 BHK); ₹65,000–₹1,40,000 (2 BHK); ₹18,000–₹35,000 (private room)"],
  ["Monthly stays on Airbnb in India", "Domestic stays over 28 nights are charged in full at booking"],
  ["Cancellation for 28+ nights", "Long-term Firm or Strict policy; full refund only well before check-in"],
  ["Legal check", "Prefer flats in group-housing societies; be careful with guest houses on residential plots in DLF Phases 1–5"],
  ["Paperwork", "ID for the host; rent agreement and police verification only when you sign a lease"],
  ["Smart plan", "Short furnished stay first, house-hunt on your real commute, then lease"],
];

const optionRows = [
  ["PG or co-living room", "₹12,000–₹30,000", "Little or none to a few weeks' deposit", "Single person, meals included", "Shared spaces, house rules, check the operator is legal"],
  ["Private room in a shared Airbnb flat", "₹18,000–₹35,000", "None beyond the booking", "Single person who wants a kitchen", "Shared bathroom or kitchen, host on site"],
  ["Entire 1 BHK on Airbnb (monthly)", "₹40,000–₹90,000", "Full stay paid at booking", "Single person or couple, work from home", "Long-term cancellation terms, electricity rules"],
  ["Entire 2 BHK on Airbnb (monthly)", "₹65,000–₹1,40,000", "Full stay paid at booking", "Family, or two colleagues sharing", "Same as above, plus parking and society entry"],
  ["Serviced apartment", "₹45,000–₹1,20,000", "Often a deposit; corporate billing possible", "Company-paid relocation, housekeeping wanted", "Fixed contracts, extra charges for meals and laundry"],
  ["Unfurnished flat on lease", "Rent plus bills (2 BHK typically ₹37,000–₹90,000)", "Deposit, usually brokerage, furniture, moving", "Staying a year or longer", "11-month lock-in, verification, setup time"],
];

const areaRows = [
  ["Cyber City, Cyber Hub, Udyog Vihar", "DLF Phases 1–3, Sikanderpur, Sectors 24–28, MG Road", "Short commute; Rapid Metro and Yellow Line nearby", "Check the property is not an illegal guest house on a residential plot"],
  ["Golf Course Road", "Sectors 42–43, 53–54, Sushant Lok", "Premium societies and serviced apartments", "Higher prices; traffic at peak hours"],
  ["Golf Course Extension Road", "Sectors 56–65", "Newer high-rise societies, more 2–3 BHK stock", "Fewer metro links; you may depend on cabs"],
  ["Sohna Road offices", "Sectors 47–49, South City II, Badshahpur side", "Good mix of societies and builder floors", "Sohna Road jams at peak hours"],
  ["Dwarka Expressway, IMT Manesar", "Sectors 82–113, New Gurgaon, Manesar", "Newer and often cheaper societies", "Fewer listings; long distances to old Gurgaon"],
];

const checkRows = [
  ["Internet", "Ask for a recent speed test screenshot and the router location; a backup data plan", "Video calls in week one cannot drop"],
  ["Power", "Inverter or building power backup, and what it runs (AC, Wi-Fi, geyser)", "Outages and voltage dips still happen"],
  ["Electricity bill", "Included, capped, or charged by meter reading", "Monthly hosts often charge it separately; ACs in May and heaters in January add up"],
  ["Kitchen and laundry", "Gas or induction, utensils, fridge, RO water, washing machine", "A month of eating out costs more than you expect"],
  ["Winter comfort", "Room heater or AC with heat mode, geyser, warm bedding", "December and January nights are cold"],
  ["Workspace", "Proper desk and chair, not a bed or sofa", "Many joiners work from home before the office ID is active"],
  ["Society entry", "Gate pass for you, deliveries and cabs; visitor rules", "Strict gates can block food and parcel deliveries"],
  ["Housekeeping", "How often the flat is cleaned and linen changed", "Most monthly stays are not cleaned daily"],
  ["Parking", "Covered parking slot if you bring a car", "Street parking in older sectors is hard"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="monthly-airbnb-gurgaon"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-13"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/hp-3.webp"
          width={1024}
          height={682}
          fetchPriority="high"
          decoding="async"
          alt="Monthly Airbnb in Gurgaon: a furnished apartment terrace with day beds and lanterns at dusk, the kind of stay people book while relocating"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Monthly Airbnb in Gurgaon: Where to Stay for Your First Month After Relocating
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          A new job in Gurgaon usually comes with a gap: you have to start in two or three weeks, but finding, checking and furnishing a flat takes longer. A monthly Airbnb in Gurgaon fills that gap. You get a furnished home near the office, time to learn the city, and no lease until you know where you want to live. This guide covers what a month costs, how it compares with a PG, serviced apartment or lease, which areas suit which office hub, Airbnb&apos;s rules for long stays in India and the checks that save you from a bad first month.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For your first month in Gurgaon, book an entire furnished studio,
            1 BHK or 2 BHK for two to four weeks close to your office, then
            house-hunt on your real commute before you sign a lease. Expect
            roughly ₹40,000–₹90,000 for a 1 BHK month. In India, Airbnb charges
            stays over 28 nights in full at booking, so plan the cash.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Monthly Airbnb in Gurgaon at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          All prices on this page are rough planning estimates for Gurgaon in winter 2026–27, not quotes. Airbnb policy points are linked to Airbnb&apos;s Help Centre and news points to the original reports. Check the current terms on the listing before you pay.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Why Are So Many People Looking for a Monthly Stay in Gurgaon Now?
        </h2>

        <p className="mb-6">
          January to March is a busy joining season. In the ManpowerGroup Employment Outlook Survey reported by <a href="https://www.peoplematters.in/news/recruiting-and-onboarding/indian-employers-plan-to-expand-workforce-in-jan-mar-2027-survey-53828" target="_blank" rel="noopener noreferrer" className="underline">People Matters (PTI, 9 December 2026)</a>, 71% of Indian employers said they plan to add staff in January–March 2027, and North India had the strongest regional outlook. Gurgaon is one of the region&apos;s biggest office markets, so many of those new joiners will land there with a start date and no flat.
        </p>

        <p className="mb-8">
          Rents are also high enough that people do not want to rush a lease. <a href="https://www.businesstoday.in/amp/real-estate/story/delhi-ncr-rental-market-boom-check-why-people-are-choosing-noida-over-gurugram-536958-2026-06-16" target="_blank" rel="noopener noreferrer" className="underline">Business Today (16 June 2026)</a> put typical Gurugram 2 BHK rents at ₹37,000–₹90,000 a month, with premium sectors higher, and 1 BHKs in central areas at about ₹25,000. With that much at stake for 11 months, a few weeks in a furnished stay while you compare areas is a sensible buffer.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Is a Monthly Airbnb Cheaper Than Renting a Flat in Gurgaon?
        </h2>

        <p className="mb-6">
          Month for month, no: a furnished monthly Airbnb usually costs more than the rent on an unfurnished flat. For the first month, though, it often costs less in cash, because a lease needs a deposit, often brokerage, furniture and a moving van before you sleep there. The table compares the realistic options.
        </p>

        <Table
          headers={["Option", "Rough monthly cost (estimate)", "Paid up front", "Best for", "Watch out for"]}
          rows={optionRows}
        />

        <p className="mb-8">
          A simple rule: if you are not yet sure which part of Gurgaon you will work from or want to live in, pay a little more for flexibility. If your company covers relocation, ask HR whether it will reimburse an Airbnb invoice.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Area of Gurgaon Should You Stay in for the First Month?
        </h2>

        <p className="mb-6">
          Stay close to your office for the first month. Gurgaon&apos;s traffic makes a 10 km trip feel very different at 9 AM and at 9 PM, and the first weeks of a new job are the worst time for a long commute. Match the area to your office hub:
        </p>

        <Table
          headers={["Office hub", "Areas to search", "Why", "What to watch"]}
          rows={areaRows}
        />

        <p className="mb-8">
          Before you lease, do the commute from two or three candidate areas at your real office hours. The temporary stay is what gives you time to do this. If your new job is in Noida instead, our guide to an <Link href="/blogs/airbnb-in-noida-for-family" className="underline">Airbnb in Noida for families</Link> compares the sectors there. Only in town for a few nights? See our guide to an <Link href="/blogs/airbnb-in-gurgaon" className="underline">Airbnb in Gurgaon</Link> for short stays.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do Monthly Airbnb Stays Work in India?
        </h2>

        <p className="mb-6">
          Airbnb treats a booking of 28 or more nights as a monthly stay, and two rules work differently from a weekend booking.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          You pay the whole stay at booking
        </h3>

        <p className="mb-6">
          In many countries, Airbnb takes the first month up front and the rest in monthly instalments. India is an exception: Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/245" target="_blank" rel="noopener noreferrer" className="underline">Help Centre page on paying for monthly stays</a> says domestic stays in India of more than 28 nights are charged in full when the reservation is confirmed. A two-month booking therefore means two months of rent on your card on day one.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          A long-term cancellation policy applies
        </h3>

        <p className="mb-6">
          Monthly stays use a long-term cancellation policy, Firm or Strict, described in Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/475" target="_blank" rel="noopener noreferrer" className="underline">cancellation policies article</a>. Under Firm, cancelling at least 30 days before check-in gets a full refund; cancel later and the host is paid for the nights already used plus up to 30 more nights. Strict gives a full refund only if you cancel within 48 hours of booking and at least 28 days before check-in. In plain terms: if you find a flat in week two of a two-month stay, you will probably still pay for most of the second month.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          How to keep it flexible
        </h3>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Book the period you are sure of (often three to four weeks) and extend from inside the app if you need more time.</li>
          <li>Compare the total for 27 nights with 28 or more. Monthly discounts can make 28 nights cheaper, but they bring the long-term cancellation terms.</li>
          <li>Ask the host before booking whether they allow extensions at the same rate, and get the answer in the Airbnb chat.</li>
          <li>Read our guide to the <Link href="/blogs/airbnb-cancellation-policy-india" className="underline">Airbnb cancellation policy in India</Link> for worked rupee examples.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Is the Listing Legal? The DLF Phases Crackdown
        </h2>

        <p className="mb-6">
          Check what kind of building you are booking. In 2026, Gurugram&apos;s town planning department moved against commercial use of residential plots in DLF Phases 1–5. The District Town Planner (Enforcement) gave occupants until 30 June to leave illegal PGs, guest houses, hostels and co-living units before sealing resumed, <a href="https://www.tribuneindia.com/news/gurugram/dtp-advisory-gives-gurugrams-dlf-phase-3-occupants-till-june-30-to-vacate-illegal-pgs-guest-houses/" target="_blank" rel="noopener noreferrer" className="underline">The Tribune reported on 24 June 2026</a>. By July, officials had sealed about 35 floors in DLF Phase 4 and issued notices to more than 5,000 properties in Phases 1–5, with &quot;Airbnb-style guest houses&quot; among the uses named, according to <a href="https://www.businesstoday.in/amp/real-estate/story/dlf-phase-4-crackdown-dtcp-seals-35-floors-warns-gurugram-property-owners-to-comply-544154-2026-07-21" target="_blank" rel="noopener noreferrer" className="underline">Business Today (21 July 2026)</a>.
        </p>

        <p className="mb-8">
          This does not mean every flat in DLF Phases is a problem. It means a guest checking in for a month should avoid buildings run like a hotel on a residential plot, where a sealing notice could end the stay early. A furnished flat in a group-housing society, rented as a home, is a safer bet. Ask the host whether the building has other guest units, whether there is a reception desk, and whether the property has had any notice from the authorities.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Do You Need a Rent Agreement or Police Verification?
        </h2>

        <p className="mb-6">
          Not for the Airbnb stay itself. An Airbnb booking runs on Airbnb&apos;s terms and the host&apos;s house rules, not on a registered rent agreement. Hosts can still ask to see ID, and societies may ask for a gate pass or visitor entry. Our <Link href="/blogs/airbnb-id-proof-delhi-ncr" className="underline">Airbnb ID proof guide for Delhi NCR</Link> explains what a host can and cannot ask for.
        </p>

        <p className="mb-8">
          When you move to a regular flat, expect a written rent agreement and tenant police verification, which Gurugram landlords are expected to complete through the Haryana Police verification service (see this <a href="https://www.nobroker.in/blog/tenant-police-verification-online-gurgaon" target="_blank" rel="noopener noreferrer" className="underline">NoBroker guide, updated June 2026</a>). You may read that security deposits are now capped at two months&apos; rent. That cap comes from the Model Tenancy Act, 2021, which applies only where a state adopts it; <a href="https://www.businesstoday.in/personal-finance/real-estate/story/model-tenancy-act-how-new-security-deposits-rent-agreement-entry-exit-rules-will-benefit-tenants-landlords-504839-2025-12-03" target="_blank" rel="noopener noreferrer" className="underline">Business Today (December 2025)</a> named Tamil Nadu, Uttar Pradesh, Andhra Pradesh and Assam as early adopters, not Haryana. Negotiate the deposit in Gurgaon rather than assuming a legal cap.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What to Check Before Booking a Month
        </h2>

        <p className="mb-6">
          A weekend stay can survive a weak Wi-Fi signal or a missing geyser. A month cannot. These are the checks that matter most for someone starting a new job:
        </p>

        <Table headers={["Check", "What to confirm", "Why it matters"]} rows={checkRows} />

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          A Four-Week Relocation Plan
        </h2>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li><strong>Before you arrive:</strong> book an entire furnished place near the office for three to four weeks, with the checks above confirmed in the Airbnb chat.</li>
          <li><strong>Week 1:</strong> start work, learn the commute, and visit two or three neighbourhoods in the evening. Note markets, metro access and traffic at your real hours.</li>
          <li><strong>Week 2:</strong> shortlist flats. Visit in daylight and after dark, check water pressure, power backup and the society&apos;s rules for tenants.</li>
          <li><strong>Week 3:</strong> negotiate rent, deposit and brokerage; sign the agreement; start police verification; book movers and essential furniture.</li>
          <li><strong>Week 4:</strong> move in. If the flat is not ready, extend the stay in the app rather than paying anyone outside it.</li>
        </ol>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Questions to Ask the Host Before Booking
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>I am relocating for work at [office area]. How long is the drive at 9 AM and 7 PM?</li>
          <li>Can you share a recent Wi-Fi speed test? Is there power backup for Wi-Fi and AC?</li>
          <li>Is electricity included, capped or charged by meter? How is it calculated?</li>
          <li>How often is the flat cleaned and the linen changed?</li>
          <li>Is there a washing machine, a working kitchen and RO water?</li>
          <li>Is this a home in a society, or a building with several guest units?</li>
          <li>Can I extend at the same rate if my flat is not ready?</li>
          <li>Can deliveries, cabs and a colleague visiting get through the gate?</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Checklist Before You Pay
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Area matched to your office hub and the commute checked at real hours</li>
          <li>Entire place booked if you will work from home or are moving with family</li>
          <li>Wi-Fi, power backup, kitchen, washing machine and heater confirmed in writing</li>
          <li>Electricity and cleaning terms clear</li>
          <li>For 28+ nights: full payment at booking and the long-term cancellation terms understood</li>
          <li>Building is a regular home, not a guest house on a residential plot</li>
          <li>Every payment made inside Airbnb; no deposit or &quot;token&quot; sent by UPI to a stranger (see our <Link href="/blogs/airbnb-security-deposit-india" className="underline">Airbnb security deposit guide</Link> and <Link href="/blogs/fake-airbnb-listing-scams-delhi-ncr" className="underline">fake listing red flags</Link>)</li>
          <li>Invoice downloaded for any relocation reimbursement</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When to Book Directly Instead
        </h2>

        <p className="mb-8">
          Airbnb is a good way to find a furnished first home, especially when you want the platform&apos;s payment protection. For a longer or uncertain stay, a furnished apartment booked directly with a verified owner can be easier to extend or shorten without platform penalties, as long as you get the terms in writing. Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book apartments, villas, farmhouses and venues for stays, celebrations, weddings and corporate events. If you are relocating to Gurgaon, we can help you find a furnished apartment and confirm Wi-Fi, power backup, kitchen and flexible dates with the owner before you book.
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
            Moving to Gurgaon and Need a Furnished Stay?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your office area, your dates and who is moving with you.
            Effortless Events can help you find a furnished apartment in
            Gurgaon and confirm Wi-Fi, power backup, kitchen and flexible dates
            with the owner before you book.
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
