import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Airbnb Rules in Delhi NCR for Hosts: Licence, GST & RWA",

  description:
    "Airbnb rules in Delhi NCR for hosts: Delhi's B&B law repeal, Gurgaon guest house norms, UP homestay policy for Noida, society NOC, GST and guest ID checks.",

  keywords: [
    "Airbnb rules in Delhi NCR",
    "is Airbnb legal in Delhi",
    "Airbnb licence Delhi",
    "Delhi bed and breakfast policy 2026",
    "Airbnb in Gurgaon rules for hosts",
    "Airbnb in Noida society rules",
    "GST for Airbnb hosts in India",
  ],

  alternates: { canonical: "/blogs/airbnb-rules-delhi-ncr-hosts" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Airbnb Rules in Delhi NCR for Hosts: Licence, GST & RWA",

    description:
      "What changed for Airbnb hosts in 2026: Delhi's B&B law repeal and draft policy, Gurgaon guest house norms, UP's homestay policy in Noida, society rules, GST and guest reporting.",

    images: ["/hp-3.webp"],
  },
};

const faqs = [
  {
    q: "Is Airbnb legal in Delhi?",
    a: "There is no blanket ban on Airbnb in Delhi, but a home used for paying guests may need a registration or licence. Delhi's 2007 B&B Act is being repealed and the replacement policy was still a draft in the latest reports we found, so confirm the current position with Delhi Tourism before you list.",
  },
  {
    q: "Do I need a licence to run an Airbnb in Gurgaon?",
    a: "Airbnb's Gurgaon page says guest houses in residential zones need permission from the Department of Town and Country Planning or the municipal authority, on a plot of at least 500 square yards. Haryana's homestay scheme does not cover municipal areas, so it does not help owners inside Gurugram city.",
  },
  {
    q: "Can I run an Airbnb in a Noida flat?",
    a: "Only after checking two things: registration under Uttar Pradesh's 2025 B&B and Homestay Policy, and your apartment owners' association. In October 2025 the Noida administration sent notices to over 100 flat owners in one Sector 94 complex for unregistered short stays.",
  },
  {
    q: "Can a housing society or RWA stop Airbnb?",
    a: "Societies in NCR do restrict short stays, and a Mumbai co-operative court ruled in March 2026 that Airbnb-style letting is commercial activity needing the society's consent. That ruling is not binding in Delhi NCR, where the answer depends on your bye-laws, lease and local law, so get written permission first.",
  },
  {
    q: "Do Airbnb hosts have to pay GST in India?",
    a: "Airbnb says hosts expecting more than ₹20 lakh of annual turnover must register for GST and remit it themselves. For hosts in Delhi, Haryana and Uttar Pradesh at or below that level, Airbnb collects GST from the guest and pays it to the tax authorities.",
  },
  {
    q: "Can a tenant list a rented flat on Airbnb?",
    a: "Not without the owner's written consent, and often not even then. Many leases ban subletting, Haryana's homestay scheme is for owned homes, and Delhi's draft B&B policy asks for legal proof of ownership. Read your lease and the society rules before you spend on furnishing.",
  },
  {
    q: "Do Airbnb hosts in India need to take guest ID?",
    a: "Yes. Airbnb tells hosts in India to keep a register of guest check-ins and check-outs. Foreign guests must also be reported online to the immigration authorities within 24 hours of arrival, on the form long known as Form C and now called Form III.",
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
  ["Is it banned?", "No blanket ban in Delhi, Haryana or UP, but local registration, zoning and society rules apply"],
  ["Delhi", "2007 B&B Act being repealed; new policy drafted (up to 8 rooms, 16 beds) but not final in the latest reports we found"],
  ["Gurgaon", "Guest houses need planning or municipal permission; plot of 500 sq yd or more"],
  ["Noida and Ghaziabad", "UP B&B and Homestay Policy 2025: 1–6 rooms, up to 12 beds, registration needed"],
  ["Flats", "Get written permission from the society, RWA or AOA first"],
  ["GST", "Register above ₹20 lakh turnover; at or below that, Airbnb remits it"],
  ["Foreign guests", "Report online within 24 hours of arrival"],
];

const stateRows = [
  ["Which rule", "2007 B&B Act (repeal passed); draft B&B Policy 2026", "Town planning guest house norms; Home Stay Scheme outside municipal areas", "B&B and Homestay Policy 2025"],
  ["Size limit", "Draft: 8 rooms, 16 beds", "Guest house: plot of 500 sq yd or more. Home Stay: up to 5 rooms", "1–6 rooms, 12 beds"],
  ["Who must be there", "Draft: owner, manager or caretaker on site", "Home Stay: a family member living in the house", "Meant for residents letting rooms in their own home"],
  ["Reported fee", "Not stated in the draft coverage we read", "Home Stay: ₹200. Guest house: conversion charges may apply", "₹500–₹750 rural; ₹2,000 urban or silver"],
  ["Who to ask", "Delhi Tourism; Delhi Police Licensing Unit", "DTCP or municipal corporation; Haryana Tourism", "UP Tourism; District Magistrate's office"],
];

const propertyRows = [
  ["Spare rooms in a house you live in", "Closest fit to every homestay scheme", "Registration in your state, fire safety, guest register"],
  ["Whole flat in a gated society", "Highest risk of a dispute", "Written society consent, then registration; do not furnish first"],
  ["Builder floor in a plotted colony", "Risky in Gurgaon during the sealing drive", "Permitted use of the plot, occupation certificate, planning permission"],
  ["Farmhouse in rural Haryana", "Better fit, through Haryana's Farm Tourism or Home Stay schemes", "Legal construction, land-use status, scheme registration"],
  ["Flat you rent as a tenant", "Usually a non-starter", "Owner's written consent, lease terms, society rules"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="airbnb-rules-delhi-ncr-hosts"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-07"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/hp-3.webp"
          width={1024}
          height={682}
          fetchPriority="high"
          decoding="async"
          alt="Airbnb rules in Delhi NCR for hosts: a furnished apartment terrace with day beds and lanterns at sunset"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Airbnb Rules in Delhi NCR: What Hosts Need in Delhi, Gurgaon and Noida
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          The Airbnb rules in Delhi NCR shifted sharply in 2026. Delhi voted to scrap its 2007 bed and breakfast law after a deadly fire, Gurgaon sealed guest houses in residential colonies, and a large Noida complex warned owners against short stays. Much of the advice still online describes the old system.
        </p>

        <p className="mb-8">
          This guide sets out what a host needs in Delhi, Gurgaon and Noida today, what is still undecided, and how society permission, GST and guest ID work. It is general information checked on 7 December 2026, not legal or tax advice.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 mb-10">
          <p className="text-black font-semibold mb-2">Quick answer</p>
          <p>
            Airbnb is not banned in Delhi NCR, but listing a home is not permission to run it. Hosts need to check three things: the state&apos;s homestay or guest house rules, written consent from the society or RWA, and tax and guest-reporting duties. The rules differ between Delhi, Gurgaon (Haryana) and Noida (Uttar Pradesh).
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Airbnb Rules in Delhi NCR at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Is Airbnb Legal in Delhi After the B&B Law Repeal?
        </h2>

        <p className="mb-8">
          Yes, there is no blanket ban, but Delhi is between two systems. The old registration law is on its way out and its replacement had not been finalised in any report we could find.
        </p>

        <p className="mb-8">
          Here is the sequence:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Late May 2026:</strong> Delhi Tourism put a draft Bed and Breakfast Policy out for public comment.</li>
          <li><strong>3 June 2026:</strong> a fire at a licensed B&B in the Malviya Nagar area killed more than 20 people. Its licence was for six rooms, but it had reportedly grown to 26, according to <a href="https://www.outlookindia.com/national/delhi-is-scrapping-its-20-year-old-bb-law-what-changes-now" target="_blank" rel="noopener noreferrer" className="underline">Outlook</a>.</li>
          <li><strong>11 August 2026:</strong> the Delhi Assembly passed the repeal of the 2007 Act. Pending applications stay on hold until the new policy takes effect, <a href="https://www.etvbharat.com/en/bharat/bed-and-breakfast-scheme-introduced-by-sheila-government-in-delhi-scrapped-rekha-government-preparing-for-major-enn26081104955" target="_blank" rel="noopener noreferrer" className="underline">ETV Bharat reported</a>.</li>
          <li><strong>24–25 August 2026:</strong> the repeal received assent and was published in the Gazette, but it starts only on a date the government notifies, according to a <a href="https://advocategandhi.com/delhis-bed-breakfast-law-is-being-repealed-what-the-2026-repeal-act-means-for-existing-registrations-approvals-and-legal-proceedings/" target="_blank" rel="noopener noreferrer" className="underline">lawyer&apos;s summary of the Act</a>.</li>
        </ul>

        <p className="mb-8">
          We found no public report of that start date, or of a final policy, as of 7 December 2026. If you already hold a certificate, the repeal law broadly carries existing registrations forward, but check your expiry date. <a href="https://thepatriot.in/delhi-ncr/new-bnb-policy-introduced-in-assembly-violation-of-building-norms-still-rampant-88420" target="_blank" rel="noopener noreferrer" className="underline">The Patriot</a> reported in August that 197 Delhi B&B licences were due to expire during 2026.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          What does Delhi&apos;s draft B&B policy say?
        </h3>

        <p className="mb-8">
          The draft would let an owner register up to eight rooms and 16 beds in a lawfully built residential property. These are the main points reported by <a href="https://theprint.in/india/malviya-nagar-fire-puts-focus-on-delhis-draft-bb-rules-unveiled-just-last-week-what-they-say/2949555/" target="_blank" rel="noopener noreferrer" className="underline">ThePrint</a>, <a href="https://www.businesstoday.in/india/story/what-is-delhis-bed-and-breakfast-policy-how-your-house-could-earn-you-extra-income-534507-2026-06-02" target="_blank" rel="noopener noreferrer" className="underline">Business Today</a> and The Patriot. Any of them may change:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Hotels, guest houses and lodging houses are excluded.</li>
          <li>An owner, manager or caretaker must be available on site at all times.</li>
          <li>Applications are online and self-certified, with deemed approval after seven working days.</li>
          <li>Rooms must be at least 120 sq ft (Gold) or 100 sq ft (Silver).</li>
          <li>Fire extinguishers, first-aid kits, working locks and clear exits are required, along with Delhi Fire Service compliance.</li>
          <li>Guest registers with ID records must be kept, and police verification applies.</li>
          <li>Commercial restaurants, bars and banquets are not allowed.</li>
        </ul>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Do you need a police licence as well?
        </h3>

        <p className="mb-8">
          You might, if your place works like a lodging house. Airbnb&apos;s own <a href="https://www.airbnb.com/help/article/3270" target="_blank" rel="noopener noreferrer" className="underline">Delhi hosting page</a> says lodging houses, boarding houses and residential hostels need a Delhi Police licence before listing, and that some activities also need a municipal trade licence. That page still describes the 2007 Act, so treat it as a starting point and ask the Licensing Unit about your exact set-up.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do the Rules Compare in Delhi, Gurgaon and Noida?
        </h2>

        <p className="mb-8">
          They are three separate systems, because NCR spans three governments. A set-up that fits in one city may not qualify 10 km away.
        </p>

        <Table headers={["", "Delhi", "Gurgaon and Faridabad (Haryana)", "Noida and Ghaziabad (UP)"]} rows={stateRows} />

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Are the Airbnb Rules in Gurgaon?
        </h2>

        <p className="mb-8">
          In Gurgaon, a guest house in a residential zone needs permission from the Department of Town and Country Planning (DTCP) or the municipal authority. Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/2620" target="_blank" rel="noopener noreferrer" className="underline">Gurgaon hosting page</a> lists the main conditions: a plot of at least 500 square yards, a location on a sector road with a service road, parking, and stays shorter than one month. Commercial conversion charges may apply.
        </p>

        <p className="mb-8">
          Many hosts assume Haryana&apos;s homestay scheme is the easier route. Inside the city it is not. The <a href="https://haryanatourism.gov.in/wp-content/uploads/2025/04/Gazette_35-2024_20220-Home-Stay.pdf" target="_blank" rel="noopener noreferrer" className="underline">Haryana Home Stay Scheme, as amended in 2024</a>, covers the state except areas within municipal corporations, councils and committees. That leaves out Gurugram and Faridabad cities. Where it does apply, it allows up to five rooms, costs ₹200 to register, and needs a family member living in the house.
        </p>

        <p className="mb-8">
          Enforcement is active. In July 2026 the DTCP sealed several guest houses in DLF Phase 4, including a 22-room bed and breakfast, and officials said notices had gone to more than 5,000 properties across DLF Phases I to V, <a href="https://www.businesstoday.in/real-estate/story/dlf-phase-4-crackdown-dtcp-seals-35-floors-warns-gurugram-property-owners-to-comply-544154-2026-07-21" target="_blank" rel="noopener noreferrer" className="underline">Business Today reported</a>. Most of those cases involve building violations and commercial use of residential plots, not Airbnb as such, but a short-stay floor can fall into the same net.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          What about a farmhouse in Haryana?
        </h3>

        <p className="mb-8">
          Farmhouse owners have another option. The state&apos;s <a href="https://haryanatourism.gov.in/wp-content/uploads/2025/04/Gazette_35-2024_20221-Farm-House.pdf" target="_blank" rel="noopener noreferrer" className="underline">Farm Tourism Scheme</a> accepts farmhouses with at least two rooms. It has a ₹200 application fee, an inspection by a district committee, and an initial registration of five years. It does not legalise an unauthorised building, so check the land status first. If the farmhouse will also host celebrations, our guide to <Link href="/blogs/farmhouse-rules-before-booking-delhi-ncr" className="underline">farmhouse rules in Delhi NCR</Link> covers music, alcohol and timing limits.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Are the Airbnb Rules in Noida and Ghaziabad?
        </h2>

        <p className="mb-8">
          Hosts in Noida and Ghaziabad come under the Uttar Pradesh B&B and Homestay Policy 2025. The cabinet approved it in June 2025. It covers homes with one to six rooms and up to 12 beds, with stays of up to seven days at a time, <a href="https://www.thedailyjagran.com/uttar-pradesh/up-cabinet-approves-bed-breakfast-and-homestay-policy-2025-to-boost-tourism-and-local-employment-10242513" target="_blank" rel="noopener noreferrer" className="underline">The Daily Jagran reported</a>. Reported fees are ₹500–₹750 for rural homes and ₹2,000 for urban or silver-category ones. Units also need no-objection certificates from local bodies, according to <a href="https://www.deccanherald.com/amp/story/india%2Futtar-pradesh%2Fup-govt-approves-homestay-bed-and-breakfast-policy-to-boost-tourism-3569077" target="_blank" rel="noopener noreferrer" className="underline">Deccan Herald</a>.
        </p>

        <p className="mb-8">
          High-rise flats are where the trouble has been. In October 2025 the Noida administration sent notices to more than 100 owners in the Supernova towers, Sector 94, telling them to stop short stays until they registered under the Sarai Act of 1867. The same report said existing units had until 9 June 2026 to register under the new policy (<a href="https://therealtytoday.com/news/news/noida-administration-cracks-down-on-illegal-bbs-in-high-rise-flats/" target="_blank" rel="noopener noreferrer" className="underline">The Realty Today</a>). That date has passed, so an unregistered host should speak to UP Tourism before taking more bookings.
        </p>

        <p className="mb-8">
          In October 2026 the complex&apos;s owners&apos; association again warned of legal action against flats listed on Airbnb, Oyo or Booking.com, after a gate-ramming incident, <a href="https://www.newsx.com/regionals/why-noidas-supernova-society-banned-oyo-airbnb-and-bookingcom-rentals-after-shocking-gate-ramming-incident-278527/" target="_blank" rel="noopener noreferrer" className="underline">NewsX reported</a>.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Can a Society or RWA Ban Airbnb?
        </h2>

        <p className="mb-8">
          In practice, many do, and you should assume you need written consent. Whether a ban holds up depends on the society&apos;s bye-laws, your lease or sale deed, and state law.
        </p>

        <p className="mb-8">
          The clearest recent Indian ruling comes from Mumbai. In March 2026 a co-operative court there held that letting a flat for short stays on platforms like Airbnb is commercial activity, not allowed in a co-operative society without its consent (<a href="https://www.freepressjournal.in/mumbai/mumbai-co-operative-court-bars-airbnb-style-rentals-in-residential-flats-terms-them-commercial-activity-dismisses-senior-citizens-plea" target="_blank" rel="noopener noreferrer" className="underline">Free Press Journal</a>). It does not bind societies in Delhi, Gurgaon or Noida, but it shows how the argument can go.
        </p>

        <p className="mb-8">
          Before you buy furniture, ask the society for these in writing:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Whether stays under 30 days are allowed, and in which towers.</li>
          <li>How guests are registered at the gate, and who approves them.</li>
          <li>Any move-in charges, fines or limits on lifts, pool, gym and parking.</li>
          <li>Who a guard should call at night if there is a complaint.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Type of Property Is Easiest to Host?
        </h2>

        <p className="mb-8">
          Spare rooms in a house you own and live in are usually the simplest to bring within the rules. A whole flat in a gated society is usually the hardest. The table is our reading of the rules above.
        </p>

        <Table headers={["Property", "How it fits", "Sort this out first"]} rows={propertyRows} />

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Does GST Work for Airbnb Hosts?
        </h2>

        <p className="mb-8">
          The line is ₹20 lakh of yearly turnover. Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/1991" target="_blank" rel="noopener noreferrer" className="underline">GST guidance for India hosts</a> says hosts expecting to cross it must register and remit GST themselves. At or below it, Airbnb collects GST from the guest and pays it to the government.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Rate:</strong> 5% without input tax credit below ₹7,500 a night, and 18% at ₹7,500 and above, since 22 September 2025 (<a href="https://taxguru.in/goods-and-service-tax/gst-hotel-guest-house-accommodation-current-legal-position.html" target="_blank" rel="noopener noreferrer" className="underline">TaxGuru</a>).</li>
          <li><strong>Whole homes:</strong> Airbnb treats an entire home as one unit for the rate, so a villa at ₹20,000 a night falls in the 18% slab even if ten people share it.</li>
          <li><strong>Cleaning fee:</strong> it counts as part of the taxable charge, <a href="https://www.airbnb.com/help/article/2286" target="_blank" rel="noopener noreferrer" className="underline">Airbnb says</a>.</li>
          <li><strong>Income tax:</strong> Airbnb deducts tax at source from payouts. Add your PAN so the right rate applies, then claim the credit in your return.</li>
        </ul>

        <p className="mb-8">
          A chartered accountant can tell you whether your income counts as house property or business income, which changes what you can deduct.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Guest ID and Police Reporting Do Hosts Need?
        </h2>

        <p className="mb-8">
          Keep a register of every guest, and report foreign guests online within 24 hours of arrival. Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/1380" target="_blank" rel="noopener noreferrer" className="underline">India hosting page</a> lists both duties. It still uses the name Form C. Under the Immigration and Foreigners Rules, 2025, the form is now Form III, departures must be reported within 24 hours too, and records are kept for at least a year, according to <a href="https://fargoworldwide.com/form-c-is-now-form-iii/" target="_blank" rel="noopener noreferrer" className="underline">this October 2026 explainer</a>.
        </p>

        <p className="mb-8">
          For Indian guests, ask for a government photo ID for each adult and note arrival and departure times. Accept a masked Aadhaar, and store copies safely. Guests landing at IGI often ask what they need to carry; our guide to <Link href="/blogs/airbnb-near-delhi-airport" className="underline">Airbnbs near Delhi airport</Link> explains it from their side. For bookings made from 20 November 2026, Airbnb limits when you may keep a copy at all; see our guide to <Link href="/blogs/airbnb-id-proof-delhi-ncr" className="underline">Airbnb ID proof in Delhi NCR</Link>.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Airbnb Host Checklist for Delhi NCR
        </h2>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li>Confirm the building is legal, and that its approved use is residential.</li>
          <li>Read your sale deed or lease for limits on subletting or commercial use.</li>
          <li>Get written consent from the society, RWA or AOA.</li>
          <li>Check the current registration route with your state&apos;s tourism department.</li>
          <li>Ask whether you need a police, municipal or fire clearance.</li>
          <li>Fit smoke alarms and a fire extinguisher, and keep every exit clear.</li>
          <li>Tell your home insurer. Airbnb says AirCover for Hosts does not replace your own cover.</li>
          <li>Add your PAN to Airbnb, and your GSTIN if you are registered.</li>
          <li>Set up a guest register and an online account for reporting foreign guests.</li>
          <li>Write house rules on visitors, noise and parties. Our guide to <Link href="/blogs/party-at-airbnb-delhi-ncr" className="underline">parties at an Airbnb in Delhi NCR</Link> explains what Airbnb itself bans.</li>
        </ol>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Do These Rules Mean for Guests?
        </h2>

        <p className="mb-8">
          Guests do not register anything, but an unregistered stay can be cancelled at short notice if a society or the authorities step in. Before booking a flat, ask the host whether the society allows short stays and how you will be let in at the gate. Look at the fire exits when you arrive. A host who asks you to tell the guard you are a relative is giving you a warning sign.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Effortless Events Can Help
        </h2>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book farmhouses, villas, apartments and venues for stays, private celebrations, weddings and corporate events. We do not handle licences or tax filings. If you are looking for a place to stay or celebrate, share your dates, group size and area and we can help you shortlist options.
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
            Looking for a Stay in Delhi NCR Instead?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your dates, group size and preferred area. Effortless
            Events can help you find an apartment, villa or farmhouse for a
            family visit, a work trip or a celebration.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/farmhouses"
              className="inline-block bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition"
            >
              Browse Farmhouses &amp; Villas
            </Link>

            <Link
              href="/apartments"
              className="inline-block border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition"
            >
              Explore Apartments &amp; Stays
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
