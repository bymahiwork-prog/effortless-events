import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Airbnb in Faridabad: Best Areas, Costs & Surajkund Stays",

  description:
    "Booking an Airbnb in Faridabad? Which sector to stay in, metro access, stays near Surajkund Mela 2027, winter night-rate estimates and what to check first.",

  keywords: [
    "Airbnb in Faridabad",
    "best area to stay in Faridabad",
    "Airbnb near Surajkund",
    "where to stay for Surajkund Mela",
    "Airbnb near Faridabad metro station",
    "Airbnb in Greater Faridabad",
  ],

  alternates: { canonical: "/blogs/airbnb-in-faridabad" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Airbnb in Faridabad: Best Areas, Costs & Surajkund Stays",

    description:
      "Which Faridabad sector suits your Airbnb stay, how the Violet Line helps, where to stay for Surajkund Mela 2027, what a night costs in winter and what to check before paying.",

    images: ["/farm-69.webp"],
  },
};

const faqs = [
  {
    q: "Which is the best area to stay in Faridabad?",
    a: "For most short stays, the sectors along Mathura Road near the Violet Line (Sector 28, Badkhal Mor, Old Faridabad and Sectors 15–16) are the easiest, because you can reach South and central Delhi by metro. For a farm villa with a lawn, look towards the Surajkund side, and for newer high-rise flats, Greater Faridabad.",
  },
  {
    q: "How much does an Airbnb in Faridabad cost per night?",
    a: "Airbnb's own Faridabad page showed an average of about US$43–44 a night for December to March in late 2026, and about US$32–33 in July and August. As a rough estimate, a 2BHK flat often costs ₹2,500–₹5,000 a night and a farm villa with a pool ₹12,000–₹30,000, before fees and taxes.",
  },
  {
    q: "Where should I stay for Surajkund Mela?",
    a: "Stay on the Surajkund side of the city, around Sector 21 and Badkhal, so the drive to the mela gates is short. If you also plan to see Delhi, a flat near a Violet Line station is the better base, since the mela grounds themselves are not on the metro.",
  },
  {
    q: "When is Surajkund Mela 2027?",
    a: "A November 2026 report on Dionfest lists the 2027 mela for 1–14 February 2027, with Uganda as the partner nation. The 2026 edition ran from 31 January to 15 February, open 10 AM to 8:30 PM. Check the official Haryana Tourism or mela website before booking non-refundable stays.",
  },
  {
    q: "Is Faridabad a good base for visiting Delhi?",
    a: "It can be, if you stay close to a Violet Line station. The line runs from Raja Nahar Singh in Ballabgarh through Faridabad into South and central Delhi up to Kashmere Gate, so a stay near the metro gives a direct ride into the city without driving.",
  },
  {
    q: "Can I book a farm villa with a pool in Faridabad?",
    a: "Yes. Airbnb's Faridabad page counted about 130 rentals with a pool in late 2026, many of them farm villas. In winter, ask whether the pool is heated and what that costs, and check the property's land status, because the Aravalli belt near Surajkund has seen demolition drives.",
  },
  {
    q: "Can you throw a party at an Airbnb in Faridabad?",
    a: "Not a loud or open-invite party. Airbnb's rules ban disruptive gatherings and open-invite parties regardless of size. A quiet dinner with the people on the booking is fine; for music and a bigger guest list, book a party-friendly farmhouse directly with written terms.",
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
  ["Best for metro access into Delhi", "Mathura Road sectors near the Violet Line: Sector 28, Badkhal Mor, Old Faridabad, Sectors 15–16"],
  ["Best for Surajkund Mela", "Sector 21 and the Badkhal side, a short drive from the mela gates"],
  ["Best for a lawn, pool or bonfire", "Farm villas on the Surajkund and Aravalli side, after a land-status check"],
  ["Best for newer high-rise flats", "Greater Faridabad (Sectors 75–89); mostly by car or cab"],
  ["Best for the end of the line and Ballabgarh visits", "Sectors near Escorts Mujesar, Sant Surdas and Raja Nahar Singh stations"],
  ["Rough night rate (estimate)", "₹2,500–₹5,000 for a 2BHK; ₹4,000–₹8,000 for a 3BHK; ₹12,000–₹30,000 for a farm villa"],
  ["Busiest dates this season", "Christmas, New Year, Republic Day weekend (23–26 Jan) and Surajkund Mela (reported 1–14 Feb 2027)"],
];

const areaRows = [
  [
    "Sector 28, Badkhal Mor and Sectors 15–16, 21",
    "First visits, family trips, people commuting into Delhi",
    "Sector 28, Badkhal Mor and Old Faridabad stations on the Violet Line",
    "Older buildings in some sectors; Mathura Road traffic at peak hours",
  ],
  [
    "Surajkund road and the Aravalli side (Lakkarpur, Anangpur direction)",
    "Groups wanting a lawn or pool; Surajkund Mela visitors with a car",
    "Car or cab",
    "Land status of farm villas; dark roads at night; winter pool heating",
  ],
  [
    "NIT and Old Faridabad (NIT 1–5, Neelam Chowk, Bata Chowk)",
    "Budget stays, visiting relatives, markets",
    "Neelam Chowk Ajronda and Bata Chowk stations",
    "Dense, busy streets; parking can be hard",
  ],
  [
    "Greater Faridabad (Sectors 75–89, Neharpar)",
    "Families wanting bigger, newer flats; longer stays",
    "Mostly car or cab",
    "Society gate rules; longer drives to the metro",
  ],
  [
    "Ballabgarh and southern sectors",
    "Ballabgarh visits, weddings in the south of the city",
    "Escorts Mujesar, Sant Surdas and Raja Nahar Singh stations",
    "Longest metro ride into central Delhi",
  ],
];

const typeRows = [
  ["Private room in a home", "Solo traveller, one or two nights", "₹1,200–₹2,500", "Shared areas, host on site, door locks"],
  ["2BHK flat or builder floor", "Family of 3–4", "₹2,500–₹5,000", "Lift, parking, heaters, geysers"],
  ["3BHK flat or independent house", "Two families or 5–8 friends", "₹4,000–₹8,000", "Beds match headcount; extra-guest fee"],
  ["Farm villa with lawn or pool", "8–15 people, weekend break", "₹12,000–₹30,000", "Guest cap, caretaker, heating, land status"],
];

const costRows = [
  ["Stay, per night", "₹2,500–₹5,000", "₹12,000–₹30,000"],
  ["Airbnb service fee and taxes", "Shown at checkout", "Shown at checkout"],
  ["Cabs, metro or fuel per day", "₹300–₹1,200", "₹1,000–₹3,000"],
  ["Food per day (cook in plus delivery)", "₹1,500–₹3,000", "₹5,000–₹12,000"],
  ["Optional extras (pool heating, bonfire wood)", "Not usually", "Ask the host; often paid separately"],
  ["Rough total for two nights", "₹9,000–₹19,000", "₹35,000–₹85,000"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="airbnb-in-faridabad"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-13"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/farm-69.webp"
          width={750}
          height={500}
          fetchPriority="high"
          decoding="async"
          alt="Airbnb in Faridabad: a two-storey farm villa with tall windows, a gazebo and a green lawn, the kind of stay found on the Surajkund side"
          className="w-full max-w-3xl mx-auto rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Airbnb in Faridabad: Which Area to Book, What It Costs and Where to Stay for Surajkund Mela
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          Searching for an Airbnb in Faridabad brings up hundreds of flats and farm villas, and often a few South Delhi listings mixed in, with little help on which sector suits your trip. Faridabad stretches from the Badarpur border to Ballabgarh and from the Aravalli hills to Greater Faridabad across the canal, so the right base for a Surajkund Mela day, a wedding or a winter weekend with friends can be very different. This guide covers which area to book, how the metro helps, what a night typically costs and what to check before you pay.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For an Airbnb in Faridabad, stay near a Violet Line station on
            Mathura Road (Sector 28, Badkhal Mor or Old Faridabad) to reach
            Delhi, around Sector 21 and Badkhal for Surajkund Mela, in a
            Surajkund-side farm villa for a lawn or pool, and in Greater
            Faridabad for bigger new flats. Always check the exact address on
            the map first.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Airbnb in Faridabad at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Night rates on this page are rough planning estimates for winter 2026–27, not quotes. Airbnb counts and averages come from Airbnb&apos;s own Faridabad page as shown in December 2026, Airbnb rules are linked to its Help Centre, and event dates are linked to the reports they come from.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Why Book an Airbnb in Faridabad?
        </h2>

        <p className="mb-6">
          Faridabad gives more space for the money than most of South Delhi, and it sits right next to it. A family or group can take a whole flat or a farm villa with a lawn, cook, and still reach Delhi by metro or Mathura Road. It is also the natural base for anything happening in the city itself: a wedding, family visits or the Surajkund crafts mela every February.
        </p>

        <p className="mb-6">
          There is a good amount of choice. In December 2026, Airbnb&apos;s <a href="https://airbnb.com/faridabad-india/stays" target="_blank" rel="noopener noreferrer" className="underline">Faridabad page</a> listed about 510 rentals with more than 3,670 guest reviews between them. Around 460 offered Wi-Fi, about 310 had a dedicated workspace, about 240 were marked family-friendly, about 210 pet-friendly and about 130 had a pool. The page showed an average rating of 4.5 out of 5.
        </p>

        <p className="mb-8">
          Winter is the busiest and priciest season. On the same page, the average nightly price was about US$43 in December and US$44 from January to March, falling to about US$32–33 in July and August. One thing to watch: the page&apos;s neighbourhood list also includes Delhi areas such as Sainik Farm, Greater Kailash II and Defence Colony, so always open the listing map and check that a &quot;Faridabad&quot; result really is in Faridabad, or in the part of Delhi you want.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Is the Best Area to Stay in Faridabad?
        </h2>

        <p className="mb-6">
          The best area to stay in Faridabad depends on where you will spend your days and whether you have a car. Choose the area first, then the listing.
        </p>

        <Table
          headers={["Area", "Best for", "Getting around", "Watch out for"]}
          rows={areaRows}
        />

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Mathura Road and the Violet Line sectors
        </h3>

        <p className="mb-6">
          For a first visit, stay within walking distance or a short auto ride of a metro station. The Violet Line runs through Faridabad along Mathura Road with 11 stations: Sarai, NHPC Chowk, Mewala Maharajpur, Sector 28, Badkal Mor, Old Faridabad, Neelam Chowk Ajronda, Bata Chowk, Escorts Mujesar, Sant Surdas and Raja Nahar Singh, according to <a href="https://housing.com/news/violet-line-metro-route-in-delhi-map-stations-latest-developments" target="_blank" rel="noopener noreferrer" className="underline">Housing.com&apos;s Violet Line guide</a>. The same guide gives the full corridor as about 43.3 km and 34 stations from Raja Nahar Singh to Kashmere Gate. Airbnb&apos;s own page names Badarpur Border, Badkhal Mor and Sector 28 as the stations nearest its Faridabad listings.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          The Surajkund and Aravalli side
        </h3>

        <p className="mb-6">
          This is where most farm villas with lawns and pools are, close to the Surajkund lake and the Aravalli hills. It suits a group with a car that wants a bonfire evening or a private pool. Check the land before you book. According to <a href="https://theprint.in/ground-reports/faridabad-farmhouses-vs-aravallis-isnt-over-its-a-war-that-has-just-begun/2714813/" target="_blank" rel="noopener noreferrer" className="underline">ThePrint&apos;s August 2026 ground report</a>, 241 properties, mostly farmhouses and banquet halls, had been demolished in the Faridabad Aravallis since June 2026, starting with Anangpur, Ankhir, Mewla Maharajpur and Lakkarpur. Ask the host for the exact village and address, and avoid paying for a stay on land that is under action. Our guide to a <Link href="/blogs/farmhouse-in-faridabad-for-party" className="underline">farmhouse in Faridabad for a party</Link> explains the land check in more detail.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Greater Faridabad
        </h3>

        <p className="mb-6">
          Greater Faridabad, across the Agra canal, has newer high-rise societies with bigger flats, which suits families on longer visits. Most trips are by car or cab. It is also the side of the city closest to the upcoming Faridabad–Jewar link: <a href="https://www.squareyards.com/blog/faridabad-to-get-direct-jewar-airport-link-by-january-2027" target="_blank" rel="noopener noreferrer" className="underline">Square Yards reported on 9 December 2026</a> that the Mohna interchange is targeted for January 2027 and the full 31.42 km corridor for December 2027, with officials estimating the airport trip could drop from about an hour to around 20 minutes. Treat those as targets, not opening dates. For flights from Jewar, see our guide to an <Link href="/blogs/airbnb-near-noida-airport-jewar" className="underline">Airbnb near Noida International Airport</Link>.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          NIT, Old Faridabad and Ballabgarh
        </h3>

        <p className="mb-8">
          The older parts of the city have the lowest prices and are close to markets and family homes, with metro stations at Neelam Chowk Ajronda and Bata Chowk. Streets are dense and parking can be hard, so they suit visitors without a car. Ballabgarh, at the southern end of the line, is useful for weddings and relatives there; the Escorts Mujesar to Raja Nahar Singh stretch opened in November 2018, Housing.com notes.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Where Should You Stay for Surajkund Mela 2027?
        </h2>

        <p className="mb-6">
          Stay on the Surajkund side of the city, around Sector 21 and Badkhal, if the mela is the main reason for your trip. The mela grounds are not on the metro, so the last leg is by car, cab or bus whichever base you choose.
        </p>

        <p className="mb-6">
          On dates, a <a href="https://www.dionfest.com/surajkund-international-crafts-mela-2027/" target="_blank" rel="noopener noreferrer" className="underline">Dionfest report from 29 November 2026</a> lists the 2027 mela for 1–14 February 2027, with Uganda as the partner nation; daily timings and ticket prices had not been published. For reference, <a href="https://haryanatourism.gov.in/fair-and-festivals/surajkund-international-craft-mela/" target="_blank" rel="noopener noreferrer" className="underline">Haryana Tourism&apos;s mela page</a> gave the 2026 edition as 31 January to 15 February, open 10 AM to 8:30 PM, with parking split by gate: Gate 1 and Gate 3 for visitors coming from Delhi and Gurgaon and Gate 2 for Faridabad and Gurgaon. <a href="https://www.newsonair.gov.in/39th-edition-of-surajkund-international-crafts-mela-brings-enthusiasm-great-fervour-to-faridabad" target="_blank" rel="noopener noreferrer" className="underline">News on AIR</a> reported Egypt as the 2026 partner nation, with Uttar Pradesh and Meghalaya as theme states.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Book weekends early.</strong> Mela weekends (6–7 and 13–14 February 2027 on the reported dates) will be the busiest. Weekday visits are calmer and stays cheaper.</li>
          <li><strong>Pick a flexible policy until the official dates are out.</strong> Our guide to the <Link href="/blogs/airbnb-cancellation-policy-india" className="underline">Airbnb cancellation policy in India</Link> shows how much is refunded under each policy and when.</li>
          <li><strong>Plan the evening return.</strong> Roads near the mela are slow at closing time, so a stay 10–20 minutes away by car beats a cheaper one across the city.</li>
          <li><strong>Visiting from outside NCR?</strong> Surajkund is roughly 23–25 km by road from IGI Airport, per <a href="https://happyfares.in/blog/surajkund-mela-2027-flights-delhi-guide/" target="_blank" rel="noopener noreferrer" className="underline">HappyFares&apos; October 2026 guide</a>, so allow 35 minutes to over an hour depending on traffic.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Type of Airbnb Suits Your Trip?
        </h2>

        <p className="mb-6">
          Most Faridabad Airbnbs are flats and builder floors, with a smaller set of farm villas on the Surajkund side and in the outer sectors. Match the type to your group.
        </p>

        <Table
          headers={["Stay type", "Best for", "Rough night rate (estimate)", "Check before booking"]}
          rows={typeRows}
        />

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does an Airbnb in Faridabad Cost?
        </h2>

        <p className="mb-6">
          As a rough estimate, a family of four in a 2BHK can expect about ₹9,000–₹19,000 for two nights including food and local travel, and a group of 10 in a farm villa about ₹35,000–₹85,000. Airbnb&apos;s Faridabad average of about US$43–44 a night in winter is a useful benchmark, but it includes private rooms, so whole flats and villas sit above it.
        </p>

        <Table
          headers={["Cost line (estimate)", "Family of 4, 2BHK", "10 friends, farm villa"]}
          rows={costRows}
        />

        <p className="mb-8">
          Christmas, New Year&apos;s Eve, the Republic Day weekend and mela weekends cost the most. Sunday-to-Thursday stays are the easiest way to save. Airbnb&apos;s <a href="https://www.airbnb.com/help/article/199/paying-outside-airbnb" target="_blank" rel="noopener noreferrer" className="underline">guidance on paying outside the platform</a> allows some optional extras, such as pool heating, to be paid separately, so ask about these before you book rather than at the gate.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Check Before Booking an Airbnb in Faridabad?
        </h2>

        <p className="mb-6">
          The two Faridabad-specific checks are location and land: is the listing really where you need it, and, for farm villas, is the property on safe ground. Ask everything in the Airbnb chat so the answers are on record.
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li><strong>Confirm the exact sector or village</strong> and check the drive or metro time to where you will spend your days, at the hour you will travel.</li>
          <li><strong>For farm villas, ask for the village name</strong> and avoid properties in areas facing Aravalli demolition action.</li>
          <li><strong>Declare the full guest count.</strong> Airbnb asks guests to <a href="https://www.airbnb.com/help/article/1515/what-should-i-do-if-my-guest-wants-to-bring-extra-people" target="_blank" rel="noopener noreferrer" className="underline">check with the host before bringing extra people</a>, and the host can add an extra-guest charge through a trip change.</li>
          <li><strong>Read the house rules.</strong> Under Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/4168" target="_blank" rel="noopener noreferrer" className="underline">policy on house rules and fees</a>, rules must be in the listing at booking and cannot be added later by message.</li>
          <li><strong>Check winter basics:</strong> heaters, geysers in every bathroom, warm bedding and power backup.</li>
          <li><strong>Check society rules</strong> for flats in gated high-rises: gate ID, visitors and parking.</li>
          <li><strong>Keep all payments on Airbnb.</strong> A host pushing for UPI up front is a warning sign; see our guide to <Link href="/blogs/fake-airbnb-listing-scams-delhi-ncr" className="underline">fake Airbnb listing scams in Delhi NCR</Link>.</li>
          <li><strong>Foreign guests:</strong> hosts in India must report foreign guests through a C-Form, as Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/1641" target="_blank" rel="noopener noreferrer" className="underline">India Help Centre page</a> explains, so keep passport and visa details ready.</li>
        </ol>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Can You Celebrate at a Faridabad Airbnb?
        </h2>

        <p className="mb-6">
          A quiet birthday dinner or a bonfire evening with the people on the booking is fine if the host agrees. A party is not: Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/2704/" target="_blank" rel="noopener noreferrer" className="underline">rules on parties and events</a> ban open-invite parties and disruptive gatherings regardless of size. Bonfires also depend on the air-quality stage in force, so ask the host what is allowed that week.
        </p>

        <p className="mb-8">
          If you want music, a DJ or a guest list beyond the booking, a party-friendly farmhouse booked directly with written terms is the safer choice. Our guide to <Link href="/blogs/party-at-airbnb-delhi-ncr" className="underline">throwing a party at an Airbnb in Delhi NCR</Link> explains the rules and the alternatives.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Faridabad Airbnb Booking Checklist
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Area chosen by where you will spend your days (metro, mela or villa)</li>
          <li>Listing map checked: really in Faridabad, or the Delhi area you want</li>
          <li>Entire flat or villa with beds for everyone on the booking</li>
          <li>Farm villa: village name and land status checked</li>
          <li>Heaters, geysers, power backup and (if needed) pool heating confirmed</li>
          <li>Society gate, visitor and parking rules confirmed for flats</li>
          <li>House rules and cancellation cut-off date saved</li>
          <li>All payments on Airbnb; optional extras agreed in the chat</li>
          <li>Check-in time, caretaker&apos;s number and directions saved</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Booking a Faridabad Stay With Help
        </h2>

        <p className="mb-8">
          For a short visit, a well-reviewed flat near the metro is usually enough. When the trip involves a group, a farm villa, elders or a mela weekend, it helps to have someone confirm the details with the owner first. Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book apartments, villas, farmhouses and venues for stays, private celebrations, weddings and corporate events. For a Faridabad stay, we can check location, land status, heating and guest numbers with the owner before you pay.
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
            Need a Stay in Faridabad?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your dates, what brings you to Faridabad and how many
            people are coming. Effortless Events can help you find an
            apartment, farm villa or farmhouse in Faridabad or across Delhi
            NCR and confirm the details with the owner before you book.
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
