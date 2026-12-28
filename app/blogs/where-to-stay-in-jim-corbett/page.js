import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Where to Stay in Jim Corbett: Best Areas, Zones & Airbnb",

  description:
    "Where to stay in Jim Corbett from Delhi: match Ramnagar, the Kosi resort belt, Dhela or Dhikala to your safari gate, with stay costs and permit timing.",

  keywords: [
    "where to stay in Jim Corbett",
    "best area to stay in Jim Corbett",
    "Airbnb in Ramnagar Jim Corbett",
    "Jim Corbett stay near safari gate",
    "Dhikala forest rest house stay",
    "Jim Corbett weekend trip from Delhi",
    "Jim Corbett Republic Day long weekend",
  ],

  alternates: { canonical: "/blogs/where-to-stay-in-jim-corbett" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Where to Stay in Jim Corbett: Best Areas, Zones & Airbnb",

    description:
      "Which part of Corbett to book for your safari zone, what a stay costs this winter, how to get there from Delhi and the permit and noise rules to know first.",

    images: ["/farm-18.webp"],
  },
};

const faqs = [
  {
    q: "Which is the best area to stay in Jim Corbett?",
    a: "For most first-time visitors from Delhi NCR, Ramnagar town or the resort stretch along the Kosi river on the Ramnagar–Ranikhet road is the best base. Both are close to the Amdanda gate for Bijrani (about 1–2 km from Ramnagar), the Garjia gate (about 9 km) and the Dhangarhi gate for Dhikala (about 19 km). Pick a different area only if your safari permit is for Dhela, Jhirna, Durga Devi or Sitabani.",
  },
  {
    q: "Can you stay inside Jim Corbett National Park?",
    a: "Yes, but only in the forest department's rest houses, not in private resorts. Dhikala is the best known, with log huts, annexes and hutments reached through the Dhangarhi gate, and Bijrani, Garjia and Lohachaur also have rest houses. Night stays are booked on the official portal, corbettonline.uk.gov.in, and are open for roughly mid-November to mid-June.",
  },
  {
    q: "How far is Jim Corbett from Delhi?",
    a: "Ramnagar, the gateway town, is roughly 260–282 km from Delhi by road via Moradabad and Kashipur, which most people drive in about 5–7 hours. By rail it is about 239 km: the Ranikhet Express (15013) leaves Delhi Junction at 10:05 PM and reaches Ramnagar at 4:15 AM, per eRail.",
  },
  {
    q: "Is Jim Corbett open in January?",
    a: "Yes. January is peak season. Dhikala is open from 15 November to 15 June, Bijrani and Garjia from 15 October to 30 June, Durga Devi from 15 October to 15 June, and Jhirna, Dhela and Sitabani all year, per a December 2026 visitor guide and the official zone pages. Expect cold, foggy mornings that can delay the first safari.",
  },
  {
    q: "How many days are enough for Jim Corbett?",
    a: "Two nights is the sweet spot from Delhi NCR. You arrive on day one, take a morning and an afternoon safari on day two, and fit one more safari or a river walk before driving back on day three. One night works only if you take the overnight train or leave Delhi before dawn.",
  },
  {
    q: "How early should I book a Corbett safari?",
    a: "Indian visitors can book safari permits and rest-house nights about 45 days ahead on the official portal, and foreign visitors about 90 days ahead. Popular zones often sell out one to three weeks ahead between December and March, so book the permit first and the stay around it. Permits are generally non-refundable and cannot be moved.",
  },
  {
    q: "Is an Airbnb or homestay better than a resort in Corbett?",
    a: "A whole cottage or villa on Airbnb usually works out cheaper per person for a family or group of friends and gives you a kitchen and space. A resort suits couples or anyone who wants meals, a naturalist and safari pick-ups arranged in one place. Either way, choose by distance to your safari gate, not by the listing's title.",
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
  ["Best all-round base", "Ramnagar town or the Kosi river resort stretch on the Ramnagar–Ranikhet road"],
  ["Closest to Bijrani", "Ramnagar: the Amdanda gate is about 1–2 km from town"],
  ["For Dhikala", "A night in the forest rest house inside the park, or a resort near the Dhangarhi gate (about 19 km from Ramnagar)"],
  ["For Dhela and Jhirna", "Farm stays and homestays on the south-west side, about 15–20 km from Ramnagar"],
  ["Quietest", "Marchula and the Ramganga valley, near the Durga Devi gate (about 26–30 km)"],
  ["From Delhi", "Roughly 5–7 hours by road; about 5–6 hours by train to Ramnagar"],
  ["Rough night rate (estimate)", "₹1,800–₹4,000 for a homestay room; ₹6,000–₹20,000 for a whole cottage or villa; ₹15,000–₹40,000+ for riverside luxury"],
  ["Book first", "The safari permit, about 45 days ahead on corbettonline.uk.gov.in; then the stay"],
];

const areaRows = [
  [
    "Ramnagar town",
    "Budget trips, train arrivals, Bijrani and Garjia safaris",
    "Hotels, guest houses, a few Airbnb flats, the station and the Corbett reception centre",
    "Town noise and traffic; little forest feel",
  ],
  [
    "Kosi river stretch (Ramnagar–Ranikhet road, towards Garjia and Dhangarhi)",
    "Families, couples and first-timers who want the classic resort trip",
    "Most of Corbett's resorts, riverside cottages and villas; Garjia gate about 9 km and Dhangarhi gate about 19 km from Ramnagar",
    "Weekend and holiday rates; resort DJ nights near the park boundary are restricted",
  ],
  [
    "Inside the park (Dhikala, Bijrani, Garjia, Lohachaur rest houses)",
    "Wildlife lovers who want to wake up in the forest",
    "Forest department log huts, annexes and hutments with basic food",
    "Simple rooms, early gate times, strict rules; books out fast",
  ],
  [
    "Dhela and Jhirna side (south-west)",
    "Safaris in the zones open all year; quieter farm stays",
    "Homestays, farm cottages and smaller resorts; Dhela gate about 15–20 km from Ramnagar",
    "Fewer restaurants; you need your own car",
  ],
  [
    "Marchula, Mohan and the Ramganga valley (north)",
    "Slow, scenic stays; birdwatching; Durga Devi safaris",
    "River-view resorts and cottages in the hills; Durga Devi gate about 26–30 km from Ramnagar",
    "Long drive to Bijrani or Dhikala gates for a dawn start",
  ],
  [
    "Kaladhungi, Sitabani and Phato side (west, towards Nainital)",
    "Combining Corbett with Nainital or Bhimtal",
    "Homestays and villas; Sitabani gate about 27 km and Phato about 20–25 km from Ramnagar",
    "Sitabani and Phato permits are issued separately from the main Corbett Tiger Reserve zones",
  ],
];

const zoneRows = [
  ["Bijrani", "15 Oct – 30 Jun", "Amdanda, about 1–2 km from Ramnagar", "Ramnagar town or the Kosi stretch"],
  ["Garjia", "15 Oct – 30 Jun", "Garjia side of the Ramnagar–Ranikhet road, about 9 km", "Kosi stretch"],
  ["Dhikala", "15 Nov – 15 Jun", "Dhangarhi, about 19 km, then about an hour's drive in", "Dhikala rest house, or the Kosi stretch near Dhangarhi"],
  ["Jhirna and Dhela", "All year", "Dhela, about 15–20 km", "Dhela side or Ramnagar"],
  ["Durga Devi", "15 Oct – 15 Jun", "Durga Devi, about 26–30 km", "Marchula or Lohachaur rest house"],
  ["Sitabani (buffer)", "All year", "Teda/Pawalgarh side, about 27 km", "Kaladhungi side or Ramnagar"],
];

const typeRows = [
  ["Room in a homestay", "Couples, solo travellers", "₹1,800–₹4,000", "Distance to your gate, hot water, early breakfast"],
  ["Whole cottage or 2–3 BHK villa (Airbnb)", "Families or 4–8 friends", "₹6,000–₹20,000", "Beds for everyone, heating, caretaker, parking"],
  ["Mid-range resort", "One-stop trips, elderly parents", "₹6,000–₹12,000 with some meals", "What the rate includes, safari pick-up, taxes"],
  ["Riverside luxury resort", "Special occasions", "₹15,000–₹40,000+", "River view from the room or only the lawn"],
  ["Forest rest house inside the park", "Wildlife-first trips", "Set by the forest department; check the portal", "Permit dates, room type, meal arrangements"],
];

const costRows = [
  ["Stay (2 nights)", "₹4,000–₹16,000 (homestay or mid-range)", "₹14,000–₹40,000 (whole cottage or villa)"],
  ["Airbnb service fee and taxes", "Shown at checkout", "Shown at checkout"],
  ["Delhi–Ramnagar return (train, or fuel and tolls)", "₹1,500–₹4,500", "₹5,000–₹9,000"],
  ["Safaris (two jeep shifts, shared or full jeep)", "₹4,000–₹16,000", "₹14,000–₹16,000"],
  ["Food", "₹2,500–₹6,000", "₹6,000–₹12,000"],
  ["Rough total before fees", "₹12,000–₹42,500", "₹39,000–₹77,000"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="where-to-stay-in-jim-corbett"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-23"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/farm-18.webp"
          width={780}
          height={1040}
          fetchPriority="high"
          decoding="async"
          alt="Where to stay in Jim Corbett: a row of wooden cottages with verandas, a lawn and a garden path under tall trees, the kind of cottage stay families book near the park"
          className="w-full max-w-xl mx-auto rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Where to Stay in Jim Corbett: Best Areas by Safari Zone, Costs and Tips for a Trip From Delhi
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          Where to stay in Jim Corbett matters more than the resort brochure suggests, because the park has several entry gates spread across 20–30 km and each safari zone starts from a different one. Winter is peak season, with the Republic Day and Holi long weekends ahead and permits selling out weeks early. This guide matches each area to its safari gate, with rough stay costs, Delhi travel options and host checks.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            Book your safari permit first, then stay near its gate. For
            Bijrani, Garjia or a Dhikala day canter, Ramnagar town or the
            resort stretch along the Kosi river is the easiest base. For
            Dhela or Jhirna, stay on the south-west side; for Durga Devi, in
            Marchula.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Jim Corbett Stay Guide at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Night rates, travel times and budgets here are rough estimates for winter 2026–27, not quotes. Gate distances come from the official Corbett portal and visitor guides and vary slightly by source; Airbnb counts are from Airbnb&apos;s Ramnagar page (December 2026). Check the portal again before you travel.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Area Is Best to Stay in Jim Corbett?
        </h2>

        <p className="mb-6">
          The best area to stay in Jim Corbett is the one closest to the gate on your safari permit. Safaris run in a morning and an afternoon shift of about three to four hours, winter morning entry starts around 7 AM, and late arrivals at the gate can be turned away, according to a <a href="https://hillpost.in/2026/12/for-a-jim-corbett-safari-what-visitors-should-know-for-2026-27-season/170379/" target="_blank" rel="noopener noreferrer" className="underline">Hill Post visitor guide for the 2026–27 season</a>. In winter fog, a 40-minute drive to the gate is a real cost.
        </p>

        <Table
          headers={["Area", "Best for", "What you find here", "Watch out for"]}
          rows={areaRows}
        />

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Ramnagar town: closest to Bijrani, cheapest beds
        </h3>

        <p className="mb-6">
          Ramnagar is the gateway town with the railway station, markets and most budget hotels. The Amdanda gate for the Bijrani zone is about 1–2 km away, per the <a href="https://corbettonline.uk.gov.in/crbt_BijraniZoneNew.aspx" target="_blank" rel="noopener noreferrer" className="underline">official Bijrani zone page</a>. It suits train arrivals, short budget trips and anyone with a Bijrani permit. You trade forest atmosphere for convenience.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          The Kosi river stretch: the classic resort base
        </h3>

        <p className="mb-6">
          North of Ramnagar, the road to Ranikhet runs along the Kosi river past the Garjia temple, and this is where most of Corbett&apos;s resorts and riverside cottages sit. It puts you between the Garjia gate (about 9 km from Ramnagar) and the Dhangarhi gate for Dhikala (about 19 km), per a <a href="https://www.corbett-national-park.com/entry-gates-for-safaris.html" target="_blank" rel="noopener noreferrer" className="underline">gate-by-gate guide</a>. A <a href="https://www.newsgram.com/uttarakhand/2026/11/08/tigers-in-corbett-new-challenges-for-villages" target="_blank" rel="noopener noreferrer" className="underline">101Reporters report (November 2026)</a> says more than 600 resorts have come up in villages around the Corbett landscape, so compare reviews and exact locations carefully.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Dhela and Jhirna side: the zones that never close
        </h3>

        <p className="mb-6">
          Jhirna and Dhela share the Dhela gate, about 15–20 km south-west of Ramnagar, and both stay open all year, according to the official <a href="https://corbettonline.uk.gov.in/crbtDhelaZone.aspx" target="_blank" rel="noopener noreferrer" className="underline">Dhela</a> and <a href="https://corbettonline.uk.gov.in/crbt_jhirnaZone.aspx" target="_blank" rel="noopener noreferrer" className="underline">Jhirna</a> zone pages. Farm stays and smaller resorts on this side are quieter than the Kosi stretch. If your dates fall when Bijrani or Dhikala permits are sold out, a Jhirna or Dhela permit with a stay nearby is the usual backup.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Marchula and Kaladhungi: for slow trips and add-ons
        </h3>

        <p className="mb-8">
          Marchula, up the Ramganga valley, has river-view resorts and is closest to the Durga Devi gate, about 26–30 km from Ramnagar, which the <a href="https://corbettonline.uk.gov.in/crbt_DurgadeviZone.aspx" target="_blank" rel="noopener noreferrer" className="underline">official Durga Devi page</a> describes as good for birds, elephants and otters. Kaladhungi, on the Nainital road, suits trips that add the lakes; our guide on <Link href="/blogs/where-to-stay-in-nainital" className="underline">where to stay in Nainital</Link> compares the lake-side bases. From either, a Bijrani or Dhikala dawn start means a long drive.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Safari Gate Goes With Which Stay?
        </h2>

        <p className="mb-6">
          Zone dates come from the official zone pages and the Hill Post guide; distances are approximate.
        </p>

        <Table
          headers={["Zone", "Open (2026–27)", "Entry gate and distance from Ramnagar", "Where to stay"]}
          rows={zoneRows}
        />

        <p className="mb-8">
          Two rules affect every zone. Mobile phones are not allowed on safaris and are deposited in lockers at the entry gates, a rule Corbett began enforcing in February 2026 under Supreme Court directions to tiger reserves, <a href="https://pioneeredge.in/no-mobile-safari-tourists-to-deposit-phones-at-corbetts-entry-gates/" target="_blank" rel="noopener noreferrer" className="underline">Pioneer Edge reported</a>. And the same original photo ID entered on the permit must be shown at the gate, per the Hill Post guide.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Can You Stay Inside the Park at Dhikala?
        </h2>

        <p className="mb-6">
          Yes. The forest department runs rest houses inside the reserve, and Dhikala, on the Ramganga reservoir, is the most sought after. Day visitors can see Dhikala only from a shared canter, not a private jeep, so a night at the rest house is the way to experience it properly, the Hill Post guide notes. The drive from the Dhangarhi gate to the Dhikala rest house takes about an hour through sal forest, per a <a href="https://discoverwithdheeraj.com/jim-corbett-national-park-travel-guide/" target="_blank" rel="noopener noreferrer" className="underline">travel guide updated in November 2026</a>.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Where to book:</strong> only the official Uttarakhand Forest Department portal, <a href="https://corbettonline.uk.gov.in/crbt_junglesafari.aspx" target="_blank" rel="noopener noreferrer" className="underline">corbettonline.uk.gov.in</a>. Many lookalike sites use the words &quot;Jim Corbett&quot; or &quot;Corbett Tiger Reserve&quot;.</li>
          <li><strong>Season:</strong> Dhikala is open from 15 November to 15 June; night stays in Bijrani and Garjia run from 15 November to 14 June, per the official zone pages. Durga Devi has the Lohachaur rest house.</li>
          <li><strong>What to expect:</strong> log huts, annexes and hutments with a basic canteen, not resort comfort, per a <a href="https://www.corbettonline.com/blog/dhikala-zone-booking-everything-you-need-to-know-for-2026/" target="_blank" rel="noopener noreferrer" className="underline">Dhikala booking explainer (September 2026)</a>. Pack warm layers for January nights.</li>
          <li><strong>Red flags:</strong> anyone promising a &quot;guaranteed&quot; Dhikala room or tiger sighting, or asking for full payment by UPI or bank transfer to a personal account, per the Hill Post guide. If you use an agent, ask for an e-permit in your name and check it on the official portal.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Should You Book for the Republic Day and Holi Weekends?
        </h2>

        <p className="mb-6">
          Book the safari permit as soon as the window opens, then the stay. Indian visitors can book about 45 days ahead and foreign visitors about 90 days ahead, and between December and March the popular zones often sell out one to three weeks before the date, per the Hill Post guide. Permits are generally non-refundable and cannot be moved to another date or zone.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>New Year&apos;s Eve:</strong> the area within 500 metres of the park boundary is a notified silent zone. Last New Year, the reserve warned resorts and visitors that music above 40 decibels after 10 PM (50 decibels by day) would draw legal action, <a href="https://tejkhabar24.com/uttarakhand-news/strict-action-will-be-taken-against-breaking-rules-on-new-year-in-corbett-tiger-reserve-in-uttarakhand/" target="_blank" rel="noopener noreferrer" className="underline">Tej Khabar reported (December 2025)</a>. Do not plan a loud party at a stay near the forest.</li>
          <li><strong>Republic Day long weekend:</strong> 26 January 2027 is a Tuesday, so many Delhi NCR families will travel from Saturday 23 to Tuesday 26 January, as <a href="https://happyfares.in/blog/republic-day-2027-long-weekend-flight-planning/" target="_blank" rel="noopener noreferrer" className="underline">HappyFares&apos; October 2026 planner</a> notes. Permits for 23 January would have opened around 9 December, so check the portal now for any shifts left, or pick a Jhirna or Dhela permit.</li>
          <li><strong>Holi:</strong> Holi falls on Monday 22 March 2027 (Holika Dahan Sunday 21 March), per <a href="https://hindutone.com/festivals/holi-2027/" target="_blank" rel="noopener noreferrer" className="underline">Hindutone</a>, making 20–22 March another long weekend. Permit windows for it open in early February.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do You Get From Delhi to Jim Corbett?
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>By road:</strong> Delhi to Ramnagar is about 282 km via NH-9 through Gajraula, Moradabad, Rampur and Kashipur, per <a href="https://www.savaari.com/blog/delhi/delhi-to-ramnagar/" target="_blank" rel="noopener noreferrer" className="underline">Savaari</a>, which estimates roughly 5–7 hours. Other guides put the park at about 260 km. Leave after the morning fog lifts and avoid night driving in dense fog.</li>
          <li><strong>By train, going:</strong> the Sampark Kranti (15035) leaves Delhi Junction at 4 PM and reaches Ramnagar at 9 PM, and the Ranikhet Express (15013) leaves at 10:05 PM and reaches at 4:15 AM, per <a href="https://erail.in/trains-between-stations/delhi-DLI/ramnagar-RMR" target="_blank" rel="noopener noreferrer" className="underline">eRail</a>. The overnight train lets you be at the gate for a morning safari.</li>
          <li><strong>By train, returning:</strong> trains leave Ramnagar at 9:50 AM (reaching Delhi at 3:25 PM) and 10:25 PM (reaching at 4:10 AM), per <a href="https://erail.in/trains-between-stations/ramnagar-RMR/delhi-DLI" target="_blank" rel="noopener noreferrer" className="underline">eRail</a>. Check IRCTC for current times.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Type of Stay Suits a Corbett Trip?
        </h2>

        <p className="mb-6">
          Corbett&apos;s Airbnb market is small next to its resort market, so good whole homes go early on long weekends. Airbnb&apos;s <a href="https://www.airbnb.co.in/ramnagar-india/stays" target="_blank" rel="noopener noreferrer" className="underline">Ramnagar page</a> showed about 100 rentals in December 2026, with about 70 listing Wi-Fi, 50 a pool, 50 marked family-friendly and 40 pet-friendly, and nightly prices from about ₹1,855 before taxes and fees. The same page puts winter temperatures at roughly 2–14°C, so heating and hot water matter.
        </p>

        <Table
          headers={["Stay type", "Best for", "Rough night rate (estimate)", "Check before booking"]}
          rows={typeRows}
        />

        <p className="mb-8">
          For a family or a group of friends, a whole cottage usually works out cheaper per head than several resort rooms. If you are 10 or more, our guide to an <Link href="/blogs/airbnb-for-large-group-near-delhi" className="underline">Airbnb for a large group near Delhi</Link> explains how to check beds and bathrooms before you pay. If you would rather see tigers in Rajasthan, our guide on <Link href="/blogs/where-to-stay-in-ranthambore" className="underline">where to stay in Ranthambore</Link> compares bases there, about 3.5 hours from Delhi by train, and for a quiet hill weekend in Garhwal instead, see <Link href="/blogs/where-to-stay-in-lansdowne" className="underline">where to stay in Lansdowne</Link>. If you would rather not drive five hours, our guide to an <Link href="/blogs/airbnb-farmstay-near-delhi" className="underline">Airbnb farmstay near Delhi</Link> covers green winter stays within two hours of the city.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does a Corbett Weekend From Delhi Cost?
        </h2>

        <p className="mb-6">
          As a rough estimate, a couple can do two nights in Corbett from Delhi NCR for about ₹12,000–₹42,500, and a group of four sharing a cottage or villa for about ₹39,000–₹77,000 in total, before Airbnb&apos;s fees and taxes. Safaris are the line people underestimate: a full jeep (up to six seats) is commonly reported at about ₹7,000–₹7,900 per shift and a Dhikala canter seat at roughly ₹1,600–₹2,000, per the Hill Post guide. The forest department sets these rates and changes them, so check the live tariff on the portal.
        </p>

        <Table
          headers={["Cost line (estimate)", "Couple, 2 nights", "Group of 4, 2 nights"]}
          rows={costRows}
        />

        <p className="mb-8">
          Sunday-to-Thursday nights are the easiest way to save on both rooms and permits.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Ask a Corbett Host Before Booking?
        </h2>

        <p className="mb-6">
          Ask these in the Airbnb chat so the answers stay on record:
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li><strong>Distance to your gate:</strong> name the gate on your permit and ask the drive time at 6 AM; check the map pin.</li>
          <li><strong>Safari help:</strong> can the host arrange a jeep and driver for your permit, and at what price? Never hand over permit booking to anyone who will not issue an e-permit in your name.</li>
          <li><strong>Heating and hot water:</strong> a heater in every bedroom and a working geyser for 2–14°C nights.</li>
          <li><strong>Bonfire and music:</strong> whether a bonfire is allowed and what the quiet hours are. Near the park, loud music is not allowed, and Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/2704/" target="_blank" rel="noopener noreferrer" className="underline">party and events rules</a> ban disruptive gatherings anyway.</li>
          <li><strong>Guest count:</strong> Airbnb asks guests to <a href="https://www.airbnb.com/help/article/1515/what-should-i-do-if-my-guest-wants-to-bring-extra-people" target="_blank" rel="noopener noreferrer" className="underline">check with the host before bringing extra people</a>, so declare everyone, including a driver who needs a bed.</li>
          <li><strong>House rules:</strong> Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/4168" target="_blank" rel="noopener noreferrer" className="underline">house rules and fees policy</a> says rules must be shown before you book and cannot be added afterwards. Read them on pets, visitors, bonfires and check-out time.</li>
          <li><strong>Payments:</strong> keep everything on Airbnb. Its <a href="https://www.airbnb.com/help/article/199/paying-outside-airbnb" target="_blank" rel="noopener noreferrer" className="underline">off-platform payment rules</a> allow only certain optional extras, such as a safari the host arranges, to be paid separately. A discount for paying the whole stay on UPI is a red flag; our guide to <Link href="/blogs/fake-airbnb-listing-scams-delhi-ncr" className="underline">fake Airbnb listing scams</Link> lists the other signs.</li>
          <li><strong>Cancellation cut-off:</strong> your safari permit is usually non-refundable, but the stay need not be. Under Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/475" target="_blank" rel="noopener noreferrer" className="underline">cancellation policies</a>, a Flexible listing refunds in full until 24 hours before check-in and a Moderate one until five days before. Our <Link href="/blogs/airbnb-cancellation-policy-india" className="underline">Airbnb cancellation policy guide</Link> explains each option.</li>
        </ol>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Jim Corbett Stay Booking Checklist
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Safari permit booked on corbettonline.uk.gov.in, with the same ID you will carry</li>
          <li>Stay chosen by drive time to the gate on your permit</li>
          <li>Two nights booked in fog season, if you can</li>
          <li>Heaters, hot water and blankets confirmed</li>
          <li>Every guest declared, including a driver</li>
          <li>House rules read: bonfire, music, pets and check-out</li>
          <li>No loud music planned near the park boundary</li>
          <li>Cancellation cut-off date saved; all stay payments on Airbnb</li>
          <li>Phones to be left at the gate on safaris</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Booking a Corbett Trip With Help
        </h2>

        <p className="mb-8">
          When two families or a group of friends are going, it helps to have someone confirm beds, heating, food and the real distance to the safari gate with the owner first. Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book apartments, villas, farmhouses and venues for stays, private celebrations, weddings and corporate events.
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
            Planning a Corbett Weekend?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your dates, how many people are coming and whether you are
            driving. Effortless Events can help you find a villa or stay for
            the trip, or a weekend getaway closer to Delhi NCR, and confirm the
            details with the owner before you book.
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
