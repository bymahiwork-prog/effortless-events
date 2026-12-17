import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Where to Stay in Delhi for Republic Day Parade 2027",

  description:
    "Watching the 26 Jan parade on Kartavya Path? Compare areas by metro ride, see the 3 AM metro and road-closure plan, and book before rates jump.",

  keywords: [
    "where to stay in Delhi for Republic Day parade",
    "Airbnb near India Gate",
    "hotel near Kartavya Path",
    "nearest metro to Kartavya Path",
    "Republic Day parade 2027 tickets",
    "Beating Retreat 2027 stay",
  ],

  alternates: { canonical: "/blogs/where-to-stay-in-delhi-for-republic-day-parade" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Where to Stay in Delhi for Republic Day Parade 2027",

    description:
      "Areas ranked by metro ride to Central Secretariat and Udyog Bhawan, the early-metro and closure pattern on 25–26 January, ticket and security basics, cost estimates and an Airbnb checklist.",

    images: ["/hp-1.webp"],
  },
};

const faqs = [
  {
    q: "Where should I stay in Delhi to watch the Republic Day parade?",
    a: "Stay anywhere with a direct metro ride to Central Secretariat or Udyog Bhawan, the stations closest to Kartavya Path. The Yellow Line (Connaught Place, Hauz Khas, Green Park, Saket and even Gurgaon) and the Violet Line (Jangpura, Lajpat Nagar) are the easiest bases, because metro trains start very early on 26 January while roads near the parade are closed.",
  },
  {
    q: "Which metro station is nearest to Kartavya Path?",
    a: "Central Secretariat (Yellow and Violet lines) and Udyog Bhawan (Yellow Line) are the nearest. In 2026 DMRC told invitation and ticket holders to use these two stations to reach their enclosures, while some gates there stayed shut from 3 AM until the programme ended, so follow the signs and police directions on the day.",
  },
  {
    q: "What time does the Delhi Metro start on Republic Day?",
    a: "On 26 January 2026, metro services on all lines started at 3 AM and ran every 15 minutes until 6 AM before the normal timetable resumed, according to DMRC's statement reported by The Pioneer. Expect a similar early start in 2027, but check DMRC's advisory a day or two before.",
  },
  {
    q: "How do I book Republic Day parade 2027 tickets?",
    a: "Tickets are sold on the Ministry of Defence's Aamantran portal (aamantran.mod.gov.in) and app, and at official counters in central Delhi. In 2026 they cost ₹20 and ₹100 and went on sale on 5 January; 2027 prices and dates had not been announced in mid-December 2026. Buy only from official sources.",
  },
  {
    q: "Can I stay near India Gate?",
    a: "There are very few homes or hotels right beside India Gate, which is surrounded by government land and the parade route. The closest practical bases are Connaught Place, Janpath, Gole Market, Khan Market and Pandara Road. Even from there, plan to use the metro on parade morning because roads around Kartavya Path close the evening before.",
  },
  {
    q: "What is not allowed at the Republic Day parade?",
    a: "The 2026 list included bags, food, water bottles, power banks, cameras, umbrellas, car keys with remotes, cigarettes, lighters and sharp objects, among other items. Leave everything except your ID, ticket, phone and some cash at your stay, which is one more reason to sleep close to the metro.",
  },
  {
    q: "When is Beating Retreat 2027?",
    a: "Beating Retreat at Vijay Chowk is expected on Friday 29 January 2027, with a ticketed full dress rehearsal a day or so earlier. If you want to see both the parade and Beating Retreat, book a stay from 24 or 25 January to 30 January.",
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
  ["Parade date", "Tuesday 26 January 2027 on Kartavya Path, New Delhi"],
  ["Chief guest", "Sri Lankan President Anura Kumara Dissanayake (reported 15 December 2026)"],
  ["Nearest metro", "Central Secretariat (Yellow + Violet) and Udyog Bhawan (Yellow)"],
  ["Best bases", "Connaught Place, Yellow Line South Delhi (Green Park, Hauz Khas, Saket), Violet Line (Jangpura, Lajpat Nagar)"],
  ["Parade-morning transport", "Metro only: trains started at 3 AM on 26 January 2026; Kartavya Path closed from 6 PM the evening before"],
  ["Tickets", "Aamantran portal and official counters; ₹20 and ₹100 in 2026, 2027 dates not yet out"],
  ["How many nights", "Two to three around 25–26 January; up to 30 January if you also want Beating Retreat (estimate)"],
  ["Rough night rate (estimate)", "₹1,500–₹3,500 for a private room; ₹3,000–₹7,000 for a 1BHK; more on the 23–26 January long weekend"],
];

const areaRows = [
  [
    "Connaught Place, Janpath, Gole Market",
    "About 5–10 min; Rajiv Chowk to Central Secretariat is two Yellow Line stops",
    "Rajiv Chowk (Yellow + Blue), Janpath (Violet)",
    "Closest real choice; few whole flats and the highest rates",
  ],
  [
    "Khan Market, Pandara Road, Golf Links",
    "About 5–10 min by Violet Line from Khan Market",
    "Khan Market (Violet)",
    "Quiet and central; very few short-stay listings",
  ],
  [
    "Jangpura, Bhogal, Lajpat Nagar",
    "About 15–25 min by Violet Line direct",
    "Jangpura, Lajpat Nagar (Violet)",
    "Good balance of cost and time; older builder floors",
  ],
  [
    "Green Park, Hauz Khas, Malviya Nagar, Saket",
    "About 20–35 min by Yellow Line direct",
    "Green Park, Hauz Khas, Saket (Yellow)",
    "Calm South Delhi flats and more family-size homes",
  ],
  [
    "Karol Bagh, Patel Nagar, Rajendra Place",
    "About 20–30 min with a change at Rajiv Chowk",
    "Karol Bagh, Rajendra Place (Blue)",
    "Cheaper rooms and hotels; busy, noisy lanes",
  ],
  [
    "Gurgaon (MG Road, Sector 29, Cyber City side)",
    "About 45–60 min by Yellow Line direct from Gurgaon stations",
    "MG Road, IFFCO Chowk, HUDA City Centre (Yellow)",
    "Bigger flats for the money; leave very early",
  ],
  [
    "Noida (Sector 18, Sectors 50–52)",
    "About 45–60 min by Blue Line with a change at Rajiv Chowk",
    "Noida Sector 18, Botanical Garden (Blue)",
    "Good for groups; one change and a long ride",
  ],
];

const typeRows = [
  ["Private room with a resident host", "Solo visitor or a couple", "₹1,500–₹3,500", "Early-exit access at 4–5 AM, heater, hot water"],
  ["Studio or 1BHK", "Couple or parent with a child", "₹3,000–₹7,000", "Walk to the metro, lift, power backup"],
  ["2BHK or 3BHK flat", "Family or group of 4–8", "₹5,000–₹12,000", "Every guest on the booking, beds vs sofas"],
  ["Budget hotel near New Delhi station", "One night after a late train", "₹2,000–₹5,000", "Recent reviews, noise, early checkout"],
];

const planRows = [
  ["Sat 23 or Sun 24 Jan", "Arrive with a fog buffer; check in; pick up tickets if you bought them at a counter"],
  ["Mon 25 Jan, daytime", "Walk the metro route to your station; lay out ID, ticket, warm layers; no bag"],
  ["Mon 25 Jan, evening", "Early dinner; expect central roads to close from about 6 PM (2026 pattern); sleep by 10 PM"],
  ["Tue 26 Jan, 4–5:30 AM", "Leave for the metro with ID and ticket only; aim to be at the enclosure gate when it opens (about 7 AM in 2026)"],
  ["Tue 26 Jan, after the parade", "Let the crowd thin; late breakfast near your stay; rest"],
  ["Fri 29 Jan (optional)", "Beating Retreat at Vijay Chowk in the evening; check out on Sat 30 Jan"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="where-to-stay-in-delhi-for-republic-day-parade"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-17"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/hp-1.webp"
          width={750}
          height={500}
          fetchPriority="high"
          decoding="async"
          alt="Where to stay in Delhi for Republic Day parade: the private terrace of a furnished Delhi Airbnb flat with cane chairs and a swing seat"
          className="w-full max-w-3xl mx-auto rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Where to Stay in Delhi for Republic Day Parade 2027: Best Areas by Metro, Costs and a Parade-Morning Plan
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          If you are working out where to stay in Delhi for Republic Day parade day, think metro first, distance second. The 2027 parade on Kartavya Path falls on Tuesday 26 January, in the middle of a four-day long weekend, so rooms in central Delhi fill early. Roads around the route close the evening before, and the easiest way in is a pre-dawn metro ride. This guide ranks the areas by that ride, then covers tickets, security rules, costs and what to check with an Airbnb host.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For the Republic Day parade, stay near a metro station with a
            direct ride to Central Secretariat or Udyog Bhawan. Connaught
            Place and Khan Market are closest but dearer; Jangpura and
            Lajpat Nagar on the Violet Line, or Green Park, Hauz Khas and
            Saket on the Yellow Line, are better value. Book two to three
            nights around 25–26 January, and do it soon.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Republic Day Parade Stay at a Glance
        </h2>

        <Table headers={["Question", "Answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Travel times and night rates on this page are rough planning estimates for January 2027, not quotes. Metro timings, closures, ticket prices and security rules come from 2026 reports linked below, because the 2027 advisories had not been published in mid-December 2026. Always follow the official 2027 notices from the Ministry of Defence, Delhi Traffic Police and DMRC.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Is the Republic Day Parade 2027, and Who Is the Chief Guest?
        </h2>

        <p className="mb-6">
          The 78th Republic Day parade is on Tuesday 26 January 2027 on Kartavya Path, the avenue between Vijay Chowk and India Gate. On 15 December 2026, <a href="https://www.drishtiias.com/state-pcs-current-affairs/sri-lankan-president-to-be-chief-guest-at-indias-78th-republic-day" target="_blank" rel="noopener noreferrer" className="underline">Drishti IAS reported</a> that Sri Lankan President Anura Kumara Dissanayake will be the chief guest.
        </p>

        <p className="mb-8">
          Because the 26th is a Tuesday, many people will take Monday off and make it a four-day break from Saturday 23 to Tuesday 26 January, as <a href="https://happyfares.in/blog/republic-day-2027-long-weekend-flight-planning/" target="_blank" rel="noopener noreferrer" className="underline">HappyFares&apos; October 2026 planner</a> points out. That pushes up demand for stays and flights on exactly the nights parade visitors need. Beating Retreat, the closing ceremony at Vijay Chowk, is expected on Friday 29 January 2027, according to <a href="https://happyfares.in/blog/republic-day-parade-2027-tickets-delhi/" target="_blank" rel="noopener noreferrer" className="underline">HappyFares&apos; 2027 ticket guide</a> (updated December 2026).
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Metro Station Is Nearest to Kartavya Path?
        </h2>

        <p className="mb-6">
          Central Secretariat (Yellow and Violet lines) and Udyog Bhawan (Yellow Line) are the nearest stations, and they decide where you should stay. For 2026, <a href="https://www.oneindia.com/new-delhi/delhi-metro-issues-republic-day-2026-travel-advisory-timings-gate-closures-and-free-rides-explaine-7978571.html" target="_blank" rel="noopener noreferrer" className="underline">OneIndia&apos;s report of the DMRC advisory</a> said invitation and ticket holders could get off at either station to reach their seating, and that free metro tickets issued with invitation cards were valid for the onward and return trip with a photo ID.
        </p>

        <p className="mb-6">
          The same advisory listed station gates closed for entry and exit from 3 AM until the programme ended, including Gates 3 and 4 at Central Secretariat and Gate 1 at Udyog Bhawan, plus gates at Lal Quila, Jama Masjid, Delhi Gate and ITO. Expect a similar pattern in 2027 and follow the signs on the day.
        </p>

        <p className="mb-8">
          The metro also starts much earlier than usual. <a href="https://dailypioneer.com/news/delhi-metro-to-start-early-at-3-am-on-republic-day" target="_blank" rel="noopener noreferrer" className="underline">The Pioneer reported on 24 January 2026</a> that services on all lines would begin at 3 AM on 26 January, with trains every 15 minutes until 6 AM. So the best base is simply one where you can walk to a station in the dark and ride to Central Secretariat or Udyog Bhawan without a long change.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Where Should You Stay in Delhi for the Republic Day Parade?
        </h2>

        <p className="mb-6">
          Choose the area with the shortest, most reliable metro ride that fits your budget and group size. This table compares the usual options.
        </p>

        <Table
          headers={["Area", "Metro ride to Central Secretariat (estimate)", "Station (line)", "Trade-off"]}
          rows={areaRows}
        />

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Connaught Place and Janpath: closest practical base
        </h3>

        <p className="mb-6">
          There is almost nowhere to stay right beside India Gate, so Connaught Place, Janpath and Gole Market are as close as most visitors get. Rajiv Chowk is two Yellow Line stops from Central Secretariat, and New Delhi station is next door if you arrive by train. Whole flats are scarce and rates are the highest in the city, so book as soon as you have dates.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Jangpura and Lajpat Nagar: best value on the Violet Line
        </h3>

        <p className="mb-6">
          The Violet Line runs straight from Lajpat Nagar and Jangpura through Khan Market to Central Secretariat, so there is no change. These colonies have plenty of private rooms, studios and small flats at lower rates than central Delhi. Most buildings are older builder floors, so ask about the lift, the stairs and how you get out of the gate at 4 AM.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Green Park, Hauz Khas and Saket: calm, direct Yellow Line
        </h3>

        <p className="mb-6">
          South Delhi on the Yellow Line suits families and groups who want a proper flat. The ride to Central Secretariat is direct and usually about half an hour. Our guide to the <Link href="/blogs/best-area-to-stay-in-delhi-airbnb" className="underline">best area to stay in Delhi on Airbnb</Link> compares these neighbourhoods for the rest of your trip, from food to nightlife.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Gurgaon and Noida: more space, earlier alarm
        </h3>

        <p className="mb-6">
          A bigger flat or villa in Gurgaon or Noida can cost less per person for a group, and the Yellow Line runs from Gurgaon to Central Secretariat without a change. The trade-off is a ride of roughly 45–60 minutes each way and a very early start. If you want a long-weekend break as well as the parade, our guide to <Link href="/blogs/airbnb-in-gurgaon" className="underline">Airbnb in Gurgaon</Link> covers the areas near the Yellow Line.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Paharganj and Old Delhi: think twice
        </h3>

        <p className="mb-8">
          Paharganj is cheap and close to New Delhi station, but travel writers such as <a href="https://misstourist.com/where-to-stay-in-delhi-india/" target="_blank" rel="noopener noreferrer" className="underline">MissTourist</a> advise first-time visitors against it for noise and hassle. Old Delhi is atmospheric, but in 2026 several station gates there (Lal Quila, Jama Masjid, Delhi Gate) were closed on parade morning, which makes getting out slower.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Roads Close Before the Parade?
        </h2>

        <p className="mb-6">
          Expect central Delhi to be hard to drive through on the evening of the 25th and the morning of the 26th, and on rehearsal days in the week before. For 2026, <a href="https://www.businesstoday.in/india/story/republic-day-2026-routes-to-avoid-major-restrictions-on-january-26-check-delhi-traffic-police-advisory-here-512819-2026-01-25" target="_blank" rel="noopener noreferrer" className="underline">Business Today&apos;s report of the Delhi Traffic Police advisory</a> said Kartavya Path closed from 6 PM on 25 January until the parade ended, while the metro ran normally. Earlier that week, <a href="https://www.businesstoday.in/india/story/republic-day-2026-key-roads-to-remain-closed-for-r-day-rehearsals-this-week-delhi-traffic-police-issues-advisory-511283-2026-01-17" target="_blank" rel="noopener noreferrer" className="underline">it reported traffic curbs for rehearsals</a> on key central roads.
        </p>

        <p className="mb-8">
          What this means for your stay: do not plan to take a cab to the enclosure, and do not book a place that only works by car. Check in by the afternoon of the 25th, and if you are driving into Delhi, park at your stay and leave the car there.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do You Get Republic Day Parade Tickets?
        </h2>

        <p className="mb-6">
          Tickets are sold through the Ministry of Defence&apos;s Aamantran portal (aamantran.mod.gov.in) and app, and at official counters in central Delhi. <a href="https://www.outlooktraveller.com/destinations/india/republic-day-2026-ticket-booking-dates-prices-and-where-to-watch-the-parade-live" target="_blank" rel="noopener noreferrer" className="underline">Outlook Traveller&apos;s 2026 guide</a> said sales were expected to open on 5 January 2026, parade prices were ₹20 to ₹100 depending on the enclosure, and buyers needed an original government photo ID to collect tickets and to enter. HappyFares reported in December 2026 that 2027 tickets were not yet on sale and that seating is first come, first served, with gates opening around 7 AM in 2026.
        </p>

        <p className="mb-8">
          Tickets are cheap and sell out quickly, so book your stay and watch the Aamantran portal from early January. If you buy at a counter, a base near Connaught Place or on the Yellow Line makes the pick-up trip easy.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Can You Carry to the Parade?
        </h2>

        <p className="mb-6">
          Almost nothing. The 2026 prohibited list, summarised by <a href="https://happyfares.in/blog/republic-day-parade-2027-tickets-delhi/" target="_blank" rel="noopener noreferrer" className="underline">HappyFares</a>, included:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-6">
          <li>Bags, briefcases, food, water bottles and flasks</li>
          <li>Power banks, chargers, cables, headphones, cameras, binoculars, laptops and tablets</li>
          <li>Umbrellas, coins and car keys with remote fobs</li>
          <li>Cigarettes, lighters, matches, perfume and sprays</li>
          <li>Knives, scissors, razors and other sharp objects, plus toy guns</li>
        </ul>

        <p className="mb-8">
          So you need a stay where you can leave everything behind safely. A private room with a lockable door, or a flat your group has to itself, matters more here than on an ordinary trip.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does a Stay for Republic Day Cost?
        </h2>

        <p className="mb-6">
          As a rough estimate, a private room in Jangpura, Lajpat Nagar or Green Park might cost ₹1,500–₹3,500 a night in late January, and a 1BHK ₹3,000–₹7,000, before Airbnb&apos;s fees. Connaught Place and the 23–26 January long weekend sit at the top of those ranges or above. For context, Airbnb&apos;s <a href="https://www.airbnb.com/delhi-india/stays" target="_blank" rel="noopener noreferrer" className="underline">Delhi page</a> in December 2026 showed an average of about US$32 a night for January across all listings, rooms included, so whole flats in central areas cost well above that.
        </p>

        <Table
          headers={["Stay type", "Best for", "Rough night rate (estimate)", "Check before booking"]}
          rows={typeRows}
        />

        <p className="mb-8">
          A family of four in a South Delhi 2BHK for three nights might spend roughly ₹18,000–₹35,000 on the stay (estimate), plus metro, food and tickets. If your group is large, compare that against hotel rooms using our <Link href="/blogs/airbnb-vs-hotel-delhi" className="underline">Airbnb vs hotel in Delhi</Link> guide.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          A Simple Parade-Week Plan
        </h2>

        <p className="mb-6">
          Here is a sample plan for visitors coming from outside Delhi (estimate, based on the 2026 pattern):
        </p>

        <Table headers={["When", "What to do"]} rows={planRows} />

        <p className="mb-8">
          Late January is fog season. <a href="https://www.businesstoday.in/amp/india/story/fog-disruptions-118-flights-cancelled-many-redirected-at-delhi-airport-508619-2025-12-30" target="_blank" rel="noopener noreferrer" className="underline">Business Today reported</a> 118 cancelled flights at Delhi airport on a single foggy day in December 2025. Arrive at least a day before the 25th, and if you land very late, our guide to an <Link href="/blogs/airbnb-near-delhi-airport" className="underline">Airbnb near Delhi airport</Link> explains when a night near the airport makes sense.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Ask an Airbnb Host Before Booking?
        </h2>

        <p className="mb-6">
          Parade week is not a normal stay: you leave before dawn, carry nothing and come back tired and cold. Ask these questions in the Airbnb chat so the answers are on record.
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li><strong>Walking time to the metro.</strong> Check the exact block on the map and how long the walk is in the dark.</li>
          <li><strong>Leaving at 4 AM.</strong> Is the building gate or society gate open, and does the guard need notice?</li>
          <li><strong>Winter basics.</strong> Room heater, geyser, warm bedding and power backup for a cold dawn start.</li>
          <li><strong>A safe place for your things.</strong> A lockable room or a flat to yourselves, since bags are not allowed at the parade.</li>
          <li><strong>Check-in time on the 24th or 25th.</strong> Early check-in or bag storage if you arrive by an overnight train.</li>
          <li><strong>Who is staying.</strong> Put every guest on the booking; Airbnb&apos;s <a href="https://www.airbnb.com/help/article/1515/what-should-i-do-if-my-guest-wants-to-bring-extra-people" target="_blank" rel="noopener noreferrer" className="underline">extra-guests guidance</a> says added guests should be agreed with the host.</li>
          <li><strong>House rules fixed at booking.</strong> Under Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/4168" target="_blank" rel="noopener noreferrer" className="underline">house rules and fees policy</a>, rules must be in the listing when you book, not added later by message.</li>
          <li><strong>Cancellation policy.</strong> Plans change if tickets sell out or fog cancels a flight. Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/475/cancellation-policies-for-your-listing" target="_blank" rel="noopener noreferrer" className="underline">cancellation policies</a> range from a full refund until 24 hours before check-in (Flexible) to 30 days (Firm); our <Link href="/blogs/airbnb-cancellation-policy-india" className="underline">Airbnb cancellation policy guide</Link> works out the cut-offs.</li>
          <li><strong>Pay only on Airbnb.</strong> Busy holiday weeks bring fake listings and UPI requests; Airbnb&apos;s <a href="https://www.airbnb.com/help/article/199/paying-outside-airbnb" target="_blank" rel="noopener noreferrer" className="underline">off-platform payment rules</a> explain why you should refuse. See our guide to <Link href="/blogs/fake-airbnb-listing-scams-delhi-ncr" className="underline">fake Airbnb listing scams in Delhi NCR</Link> for the warning signs.</li>
          <li><strong>Foreign visitors.</strong> Hosts in India must report foreign guests through Form C; Airbnb explains this in its <a href="https://www.airbnb.co.in/help/article/1641" target="_blank" rel="noopener noreferrer" className="underline">C-Form help page</a>, so have your passport and visa ready at check-in.</li>
        </ol>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Should You Stay in Delhi or Make It a Long Weekend Outside?
        </h2>

        <p className="mb-8">
          If the parade is the reason for your trip, stay in Delhi near the metro for at least the night of the 25th. If you also want a break, split the long weekend: two nights at a villa or farmhouse outside the city on 23–24 January, then a night near a Yellow or Violet Line station on the 25th. Our guide to a <Link href="/blogs/republic-day-long-weekend-farmhouse-near-delhi" className="underline">Republic Day long weekend farmhouse near Delhi</Link> covers the getaway half, including the dry-day rule on 26 January.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Republic Day Parade Stay Checklist
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Stay booked within a short walk of a Yellow or Violet Line station</li>
          <li>Nights of 24 and 25 January covered; 29 January added if seeing Beating Retreat</li>
          <li>Arrival at least a day before the 25th, with a fog backup</li>
          <li>Aamantran portal watched from early January; original photo ID ready</li>
          <li>Host confirmed 4 AM exit, heater, hot water and a safe place for your things</li>
          <li>Every guest on the booking; cancellation cut-off saved; all payments on Airbnb</li>
          <li>Parade kit: ID, ticket, phone, a little cash and warm layers, nothing else</li>
          <li>DMRC and Delhi Traffic Police 2027 advisories checked on 24–25 January</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Booking a Delhi Stay With Help
        </h2>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book apartments, villas, farmhouses and venues for stays, private celebrations, weddings and corporate events. For Republic Day week, we can help you shortlist an apartment near the right metro line and confirm the early-exit access, heating, guest count and check-in time with the owner before you pay.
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
            Need a Stay Near the Metro for Republic Day?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your dates, how many of you are coming and whether you
            want Beating Retreat too. Effortless Events can help you find an
            apartment or villa that fits and confirm the details with the
            owner before you book.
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
