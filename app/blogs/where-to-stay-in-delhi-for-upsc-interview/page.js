import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Where to Stay in Delhi for UPSC Interview: Airbnb Guide",

  description:
    "Interview at Dholpur House? Compare areas near UPSC Bhawan by metro and cost, see why UPSC gives no lodging, and plan around winter fog before you book.",

  keywords: [
    "where to stay in Delhi for UPSC interview",
    "Airbnb near UPSC Bhawan",
    "stay near Dholpur House Delhi",
    "nearest metro to UPSC Bhawan",
    "UPSC interview accommodation Delhi",
    "hotel near UPSC office Shahjahan Road",
  ],

  alternates: { canonical: "/blogs/where-to-stay-in-delhi-for-upsc-interview" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Where to Stay in Delhi for UPSC Interview: Airbnb Guide",

    description:
      "Areas near UPSC Bhawan (Dholpur House) ranked by metro time and cost, UPSC's lodging and travel-fare rules, a two-night plan around winter fog and what to ask an Airbnb host.",

    images: ["/hp-11.webp"],
  },
};

const faqs = [
  {
    q: "Where should I stay in Delhi for the UPSC interview?",
    a: "Stay on or near the Violet Line between Khan Market and Lajpat Nagar, or anywhere on the Yellow Line with a direct ride to Central Secretariat. Jangpura, Bhogal, Nizamuddin East and Lajpat Nagar give the best mix of short travel time and reasonable cost; Khan Market and Pandara Road are closest but dearer.",
  },
  {
    q: "Which metro station is nearest to UPSC Bhawan?",
    a: "Khan Market on the Violet Line is about 1.2 km from Dholpur House, roughly a 12–15 minute walk, and Central Secretariat on the Yellow and Violet lines is about 1.4 km away, according to Physics Wallah's 2026 venue guide. An auto from either station takes a few minutes.",
  },
  {
    q: "Does UPSC provide accommodation for interview candidates?",
    a: "No. UPSC's travel-allowance instructions for candidates state that the Commission does not arrange boarding and lodging, so you book your own stay. Some states run guest houses in Delhi; if you plan to ask yours, do it early because rooms are limited.",
  },
  {
    q: "Does UPSC pay travel fare for the interview?",
    a: "UPSC's instructions say it contributes a single second-class rail fare by the shortest route, plus sleeper charges if used, paid on the spot when you attend, with a TA form filled in duplicate. Airfare reimbursement was announced in July 2020 only as a one-time COVID-era measure, so check your e-summon letter for this year's rules.",
  },
  {
    q: "How early should I reach Delhi before the UPSC interview?",
    a: "Reach Delhi at least one full day before, and two if you travel by train from the east or north in December to February. Fog delays and cancels trains every winter, and arriving early lets you do a trial run to Dholpur House at the same time as your reporting slot.",
  },
  {
    q: "Is Old Rajinder Nagar or Mukherjee Nagar a good place to stay before the interview?",
    a: "They work if you already know the area or have friends there, because both are coaching hubs with many rooms and PGs. But each needs about 35–50 minutes and a metro change or a long ride to reach Dholpur House, so allow a bigger buffer than you would from Jangpura or Khan Market.",
  },
  {
    q: "How much does an Airbnb near UPSC Bhawan cost?",
    a: "As a rough estimate for winter 2026–27, a private room in Jangpura, Bhogal or Lajpat Nagar often costs ₹1,500–₹3,000 a night and a studio or 1BHK ₹2,500–₹5,500, before fees. Listings around Khan Market, Pandara Road and Golf Links are fewer and usually cost more.",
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
  ["Interview venue", "UPSC, Dholpur House, Shahjahan Road, New Delhi"],
  ["CSE 2026 interview dates", "7 December 2026 to 12 February 2027, two sessions a day (2,526 candidates)"],
  ["Nearest metro", "Khan Market (Violet, ~1.2 km) and Central Secretariat (Yellow + Violet, ~1.4 km)"],
  ["Best areas to stay", "Jangpura, Bhogal, Nizamuddin East, Lajpat Nagar; Khan Market and Pandara Road if budget allows"],
  ["Does UPSC give lodging?", "No; candidates book their own stay"],
  ["How many nights", "Two: the night before and the night of the interview (estimate for most outstation candidates)"],
  ["Rough night rate (estimate)", "₹1,500–₹3,000 for a private room; ₹2,500–₹5,500 for a studio or 1BHK"],
  ["Biggest risk", "Winter fog delaying trains and flights, so arrive a day early"],
];

const areaRows = [
  [
    "Khan Market, Pandara Road, Golf Links, Bharti Nagar",
    "Walk or a short auto (about 1–2 km)",
    "Khan Market (Violet)",
    "Closest, very calm; few listings and the highest rates",
  ],
  [
    "Jangpura, Bhogal, Nizamuddin East",
    "About 15–25 min: two Violet Line stops to Khan Market, then walk or auto",
    "Jangpura, JLN Stadium (Violet)",
    "Best balance of time and cost; many rooms and flats in older buildings",
  ],
  [
    "Lajpat Nagar, Defence Colony, Kailash Colony",
    "About 20–30 min by Violet Line",
    "Lajpat Nagar, Kailash Colony (Violet)",
    "More choice and family flats; busy markets",
  ],
  [
    "Connaught Place, Gole Market, Janpath",
    "About 15–25 min by Yellow Line to Central Secretariat or by auto",
    "Rajiv Chowk (Yellow + Blue), Janpath (Violet)",
    "Central and easy from New Delhi station; few whole flats, dearer",
  ],
  [
    "Hauz Khas, Green Park, Saket",
    "About 25–40 min by Yellow Line direct to Central Secretariat",
    "Hauz Khas, Green Park, Saket (Yellow)",
    "Quiet South Delhi flats; walk from Central Secretariat or take an auto",
  ],
  [
    "Old Rajinder Nagar, Karol Bagh, Patel Nagar",
    "About 35–50 min with a change at Rajiv Chowk",
    "Rajendra Place, Karol Bagh (Blue)",
    "Coaching hub, cheap rooms and PGs; noisier lanes",
  ],
  [
    "Mukherjee Nagar and North Campus",
    "About 40–50 min by Yellow Line direct to Central Secretariat",
    "GTB Nagar, Vishwavidyalaya (Yellow)",
    "Familiar to many aspirants; longest ride of the main options",
  ],
];

const typeRows = [
  ["Private room with a resident host", "Solo candidate", "₹1,500–₹3,000", "Lock on the door, own bathroom, quiet hours"],
  ["Studio or 1BHK", "Candidate with one parent or spouse", "₹2,500–₹5,500", "Two beds or a sofa bed, heater, geyser"],
  ["2BHK flat", "Candidate with family, or two candidates sharing", "₹3,500–₹8,000", "Guest count on the booking, lift, power backup"],
  ["Budget hotel near New Delhi station", "Late train arrival, one night", "₹1,500–₹4,000", "Recent reviews, hot water, noise"],
];

const planRows = [
  ["Day −2 (optional)", "Travel day if coming by train in fog season; check in, rest"],
  ["Day −1, morning", "Trial run to Dholpur House at your reporting time; note gate, walk and travel time"],
  ["Day −1, evening", "Iron clothes, pack documents listed in the e-summon, set two alarms, early dinner"],
  ["Interview day", "Leave with at least 45–60 minutes of spare time; keep the host's number and a cab app ready"],
  ["After the interview", "Collect TA if claiming; keep the second night for an afternoon session or a late train"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="where-to-stay-in-delhi-for-upsc-interview"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-16"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/hp-11.webp"
          width={750}
          height={500}
          fetchPriority="high"
          decoding="async"
          alt="Where to stay in Delhi for UPSC interview: a quiet furnished Airbnb flat with a sitting room, air conditioning and a bedroom beyond"
          className="w-full max-w-3xl mx-auto rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Where to Stay in Delhi for UPSC Interview: Areas Near Dholpur House, Airbnb Costs and a Fog-Proof Plan
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          If you are wondering where to stay in Delhi for UPSC interview day, the short version is: close to the Violet Line, booked early, for two nights. The Civil Services 2026 personality tests run at Dholpur House on Shahjahan Road until 12 February 2027, in the middle of Delhi&apos;s fog season, and UPSC does not arrange rooms for candidates. This guide compares the areas around UPSC Bhawan by travel time and rough cost, then gives a simple plan and the questions to ask an Airbnb host.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            The best place to stay for a UPSC interview is on the Violet
            Line between Khan Market and Lajpat Nagar: Jangpura, Bhogal,
            Nizamuddin East or Lajpat Nagar give a 15–30 minute trip to
            Dholpur House at moderate cost. Khan Market and Pandara Road are
            walkable but dearer. Book two nights and arrive a day early in
            case fog delays your train.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          UPSC Interview Stay at a Glance
        </h2>

        <Table headers={["Question", "Answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Travel times and night rates on this page are rough planning estimates for winter 2026–27, not quotes. Interview dates, distances and UPSC rules are linked to the sources they come from. Always follow your own e-summon letter, which overrides anything here.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When and Where Are the UPSC CSE 2026 Interviews?
        </h2>

        <p className="mb-6">
          The interviews are at the UPSC office in Dholpur House, Shahjahan Road, New Delhi, from 7 December 2026 to 12 February 2027. <a href="https://news.careers360.com/upsc-cse-2026-interview-schedule-personality-test-dates-upsc-gov-in-daf-deadline-sarkari-naukri-govt-jobs/amp" target="_blank" rel="noopener noreferrer" className="underline">Careers360 reported on 18 November 2026</a> that 2,526 candidates qualified from the Main exam, that tests run in two sessions a day, and that each candidate finds their date and session by roll number in the schedule PDF on upsc.gov.in.
        </p>

        <p className="mb-8">
          Reporting times differ between sources. Careers360 gives 9 AM for the forenoon session and 1 PM for the afternoon, while <a href="https://www.pw.live/upsc/exams/upsc-cse-interview-venue-2026" target="_blank" rel="noopener noreferrer" className="underline">Physics Wallah&apos;s venue guide</a> says about 8:30 AM and 12:30 PM and advises arriving 45–60 minutes early. Treat the time on your e-summon letter as final and plan to be at the gate well before it.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Metro Station Is Nearest to UPSC Bhawan?
        </h2>

        <p className="mb-6">
          Khan Market on the Violet Line is the nearest, about 1.2 km or a 12–15 minute walk, and Central Secretariat, an interchange of the Yellow and Violet lines, is about 1.4 km away, according to <a href="https://www.pw.live/upsc/exams/upsc-cse-interview-venue-2026" target="_blank" rel="noopener noreferrer" className="underline">Physics Wallah</a>. An auto from either station takes only a few minutes, which is worth it if you do not want to arrive after a brisk walk in formal clothes.
        </p>

        <p className="mb-8">
          This decides the best areas. Anywhere you can reach Khan Market or Central Secretariat without changing trains is a good base: the Violet Line south through Jangpura and Lajpat Nagar, and the Yellow Line from Connaught Place, South Delhi or North Campus.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Where Should You Stay in Delhi for the UPSC Interview?
        </h2>

        <p className="mb-6">
          Pick the area with the shortest, most predictable trip to Dholpur House that fits your budget. This table compares the usual options.
        </p>

        <Table
          headers={["Area", "Trip to Dholpur House (estimate)", "Metro (line)", "Trade-off"]}
          rows={areaRows}
        />

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Jangpura, Bhogal and Nizamuddin East: the best balance
        </h3>

        <p className="mb-6">
          These colonies sit two stops south of Khan Market on the Violet Line, so the ride is short and needs no change. There are plenty of private rooms, studios and small flats, and prices are usually well below Khan Market. Most buildings are older builder floors, so check the floor, the lift and the hot water before you book.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Khan Market and Pandara Road: walkable but pricey
        </h3>

        <p className="mb-6">
          Staying in Khan Market, Pandara Road, Golf Links or Bharti Nagar means you can walk to the venue and avoid any metro rush. These are quiet, central government-era neighbourhoods with very few short-stay listings, so expect higher rates and book as soon as your date is known.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Lajpat Nagar and Defence Colony: more choice for families
        </h3>

        <p className="mb-6">
          If a parent or spouse is travelling with you, Lajpat Nagar, Defence Colony and Kailash Colony have more 1BHK and 2BHK flats with kitchens. Lajpat Nagar is three stops from Khan Market on the Violet Line. Market roads get crowded in the evening, so choose a flat on an inner lane.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Connaught Place and South Delhi: good on the Yellow Line
        </h3>

        <p className="mb-6">
          Connaught Place is handy if your train reaches New Delhi station, and Rajiv Chowk is two stops from Central Secretariat on the Yellow Line. Hauz Khas, Green Park and Saket are calmer, with direct Yellow Line rides of roughly half an hour. Our guide to the <Link href="/blogs/best-area-to-stay-in-delhi-airbnb" className="underline">best area to stay in Delhi on Airbnb</Link> covers these neighbourhoods in more detail.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Old Rajinder Nagar and Mukherjee Nagar: only if you know them
        </h3>

        <p className="mb-8">
          Many candidates prepared in these coaching hubs and have friends or old rooms there, which can be comforting the night before. The catch is time: Old Rajinder Nagar needs a Blue-to-Yellow change at Rajiv Chowk, and Mukherjee Nagar is a long Yellow Line ride. Add a bigger buffer if you stay there.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Does UPSC Provide Accommodation or Pay for Travel?
        </h2>

        <p className="mb-6">
          UPSC does not provide accommodation. Its <a href="https://www.upsc.gov.in/uploads/2026/03/TA-InstructionsCandidatesEngl-010323.pdf" target="_blank" rel="noopener noreferrer" className="underline">travel-allowance instructions for candidates</a> say plainly that the Commission does not arrange boarding and lodging. The same document says UPSC contributes a single second-class rail fare by the shortest route, or the fare actually paid if lower, with sleeper charges reimbursed for those who use a sleeper. It is paid in cash on the spot when you attend, against a TA form filled in duplicate with your onward and return journey details.
        </p>

        <p className="mb-6">
          You may read online that UPSC refunds airfare. That was a <a href="https://www.deccanherald.com/india/upsc-to-reimburse-airfare-of-civil-services-aspirants-attending-interviews-help-with-lodging-and-transport-863534.html" target="_blank" rel="noopener noreferrer" className="underline">one-time measure announced in July 2020</a>, when trains were not fully running during COVID-19. Check your own e-summon and TA instructions for this year rather than relying on old posts.
        </p>

        <p className="mb-8">
          Because the stay is on you, it helps to budget for it early. Some states run guest houses or bhawans in Delhi that occasionally give rooms to candidates; if you plan to ask yours, call early, since rooms are limited and policies vary.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does a Stay Near UPSC Bhawan Cost?
        </h2>

        <p className="mb-6">
          As a rough estimate, a solo candidate can expect ₹1,500–₹3,000 a night for a private room in Jangpura, Bhogal or Lajpat Nagar, and ₹2,500–₹5,500 for a studio or 1BHK, before Airbnb&apos;s fees and taxes. Winter is Delhi&apos;s priciest season: on Airbnb&apos;s <a href="https://www.airbnb.com/delhi-india/stays" target="_blank" rel="noopener noreferrer" className="underline">Delhi page</a> in December 2026, the average night was about US$34 in December, US$32 in January and US$33 in February, against about US$28 in May and June. Those averages include rooms, so whole flats near Khan Market cost well above them.
        </p>

        <Table
          headers={["Stay type", "Best for", "Rough night rate (estimate)", "Check before booking"]}
          rows={typeRows}
        />

        <p className="mb-8">
          For two nights in a private room, plus metro, autos and food, a solo candidate might spend roughly ₹5,000–₹10,000 in total (estimate). Avoid paying extra for a big flat you will barely use; a quiet room with a desk and hot water matters more than space.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Early Should You Reach Delhi in Fog Season?
        </h2>

        <p className="mb-6">
          Reach Delhi at least a day before your interview, and two days before if you are coming by train from the east or north. Winter fog disrupts travel into Delhi every year. On 9 December 2026, <a href="https://www.businesstoday.in/latest/trends/photo/fog-season-train-cancellations-which-trains-wont-run-till-february-28-and-on-which-days-572007-2026-12-09" target="_blank" rel="noopener noreferrer" className="underline">Business Today reported</a> fog-season cancellations by East Central Railway and Northern Railway, mostly from 1 December 2026 to 28 February 2027, including 25 local and passenger trains in Northern Railway&apos;s Delhi division alone. That is almost exactly the interview window.
        </p>

        <p className="mb-6">
          Flying is not fog-proof either. If you land late or early, our guide to an <Link href="/blogs/airbnb-near-delhi-airport" className="underline">Airbnb near Delhi airport</Link> explains how fog affects flights and when a night near the airport makes sense.
        </p>

        <p className="mb-6">
          A simple two-night plan for most outstation candidates (estimate):
        </p>

        <Table headers={["When", "What to do"]} rows={planRows} />

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Check Before Booking an Airbnb for the Interview?
        </h2>

        <p className="mb-6">
          The night before an interview, you want quiet, warmth, hot water and no surprises. Ask in the Airbnb chat so every answer is on record.
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li><strong>Exact location and walk to the metro.</strong> Open the map and check the colony, block and walking time to Jangpura, Khan Market or your Yellow Line station.</li>
          <li><strong>A quiet room.</strong> Ask whether the room faces a main road, a market or a construction site, and whether other guests or a family share the floor.</li>
          <li><strong>A table and chair, plus Wi-Fi.</strong> Useful for last-minute reading and online mock interviews.</li>
          <li><strong>Winter basics.</strong> A room heater, a working geyser, warm bedding and power backup. Delhi&apos;s winter mornings are cold and early.</li>
          <li><strong>An iron or ironing service.</strong> Formal clothes crease in a suitcase.</li>
          <li><strong>Check-in time.</strong> If your train arrives at dawn, ask about early check-in or a place to leave bags.</li>
          <li><strong>Who is staying.</strong> Put everyone travelling with you on the booking; Airbnb&apos;s <a href="https://www.airbnb.com/help/article/1515/what-should-i-do-if-my-guest-wants-to-bring-extra-people" target="_blank" rel="noopener noreferrer" className="underline">extra-guests guidance</a> says added guests should be agreed with the host.</li>
          <li><strong>House rules fixed at booking.</strong> Under Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/4168" target="_blank" rel="noopener noreferrer" className="underline">house rules and fees policy</a>, rules must be in the listing when you book and cannot be added later by message.</li>
          <li><strong>Cancellation policy.</strong> Since trains can be cancelled, prefer a Flexible or Moderate listing. Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/475/cancellation-policies-for-your-listing" target="_blank" rel="noopener noreferrer" className="underline">cancellation policies</a> range from a full refund until 24 hours before check-in (Flexible) to 30 days (Firm); our <Link href="/blogs/airbnb-cancellation-policy-india" className="underline">Airbnb cancellation policy guide</Link> works through the refunds.</li>
          <li><strong>Pay only on Airbnb.</strong> A host asking for UPI or a bank transfer is a warning sign; Airbnb&apos;s <a href="https://www.airbnb.com/help/article/199/paying-outside-airbnb" target="_blank" rel="noopener noreferrer" className="underline">off-platform payment rules</a> explain why.</li>
        </ol>

        <p className="mb-8">
          Women travelling alone for the interview can find a first-night routine and helpline numbers in our guide to whether <Link href="/blogs/airbnb-safety-women-delhi-ncr" className="underline">Airbnb is safe for women in Delhi NCR</Link>.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Airbnb, Hotel, PG or a Friend&apos;s Room: Which Is Best?
        </h2>

        <p className="mb-6">
          Each works for different candidates. A private Airbnb room or studio near the Violet Line suits most people: quiet, close and affordable. A budget hotel near New Delhi station is fine for one night after a late train but is usually farther from Dholpur House and noisier. A friend&apos;s room or PG in Old Rajinder Nagar or Mukherjee Nagar is the cheapest, but you trade sleep and privacy for familiarity, and the commute is longer. If family is coming, a 1BHK or 2BHK flat lets everyone stay together and cook a simple meal the night before. The same logic applies to other appointment trips; our guide on <Link href="/blogs/where-to-stay-in-delhi-for-us-visa-interview" className="underline">where to stay in Delhi for a US visa interview</Link> covers the embassy and OFC areas.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          UPSC Interview Stay Checklist
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Interview date, session and reporting time checked on the e-summon letter</li>
          <li>Two nights booked near the Violet Line or a direct Yellow Line station</li>
          <li>Train or flight reaches Delhi at least a day before; fog backup plan ready</li>
          <li>Quiet room, desk, heater, geyser and Wi-Fi confirmed in the Airbnb chat</li>
          <li>Everyone travelling with you added to the booking</li>
          <li>Cancellation cut-off date saved; all payments on Airbnb</li>
          <li>Trial run to Dholpur House done at your reporting time</li>
          <li>Documents from the e-summon list packed; TA form filled in duplicate if claiming</li>
          <li>Clothes ironed; two alarms set; host&apos;s number and a cab app ready</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Booking a Delhi Stay With Help
        </h2>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book apartments, villas, farmhouses and venues for stays, private celebrations, weddings and corporate events. For an interview stay, we can help you shortlist a quiet apartment near the Violet Line and confirm the heating, hot water, check-in time and guest count with the owner before you pay, so the only thing you need to think about is the interview.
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
            Need a Quiet Stay Before Your Interview?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your interview date, when you reach Delhi and who is
            travelling with you. Effortless Events can help you find an
            apartment near the metro and confirm the details with the owner
            before you book.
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
