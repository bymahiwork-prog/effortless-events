import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Airbnb in Noida for Family: Best Sectors, Costs & Checks",

  description:
    "Booking an Airbnb in Noida for family or a group? Which sector to stay in, Noida vs Greater Noida, metro access, cost estimates, society rules and checks.",

  keywords: [
    "Airbnb in Noida for family",
    "best area to stay in Noida",
    "Airbnb in Greater Noida",
    "Airbnb in Noida for group",
    "Airbnb near India Expo Mart Greater Noida",
    "Airbnb in Greater Noida West",
  ],

  alternates: { canonical: "/blogs/airbnb-in-noida-for-family" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Airbnb in Noida for Family: Best Sectors, Costs & Checks",

    description:
      "Which Noida or Greater Noida sector suits a family or group Airbnb stay, how metro access works, what a night costs and what to check with the host and society.",

    images: ["/hp-13.webp"],
  },
};

const faqs = [
  {
    q: "Which is the best area to stay in Noida for a family?",
    a: "For a short family visit, the central sectors around Sector 18 and Sectors 50–52 are the easiest: Blue Line metro, malls and restaurants close by. For more space at a lower price, look at Noida Expressway sectors (128–150) or Greater Noida West, and choose by where you will spend most of your days.",
  },
  {
    q: "Is it better to stay in Noida or Greater Noida?",
    a: "Stay in Noida if you will travel into Delhi often, because the Blue Line runs from Noida into central Delhi. Stay in Greater Noida if your plans are there, such as an India Expo Mart show, a university event or family in Greater Noida, since the Aqua Line and the Noida–Greater Noida Expressway link the two.",
  },
  {
    q: "How much does an Airbnb in Noida cost per night?",
    a: "Airbnb's own Noida family-friendly page showed an average of about US$68 a night for November and December in late 2026, with lower averages in spring. As a rough estimate, a 2BHK flat often costs ₹3,000–₹6,000 a night and a 3BHK ₹5,000–₹10,000, before Airbnb fees and taxes.",
  },
  {
    q: "Can a group of friends book an Airbnb in Noida?",
    a: "Yes, but book a whole flat or villa that is listed for your full group size, and declare everyone on the booking. Many Noida listings sit inside gated societies with guards and visitor rules, so ask the host whether a group of adults is fine there. For a party with music, book a party-friendly farmhouse instead.",
  },
  {
    q: "Is Greater Noida West good for an Airbnb stay?",
    a: "It is good value for families visiting relatives in the area and for longer stays, with large high-rise societies. The trade-off is transport: there is no metro there yet, so most trips are by cab or car, and evening traffic towards Noida can be slow.",
  },
  {
    q: "Which area is closest to India Expo Mart in Greater Noida?",
    a: "India Expo Centre & Mart is in Knowledge Park II, so Knowledge Park, Pari Chowk and Alpha/Beta sectors are the closest. The Aqua Line's Knowledge Park II station is nearby. Show weeks fill local rooms early, so book as soon as your dates are fixed.",
  },
  {
    q: "Do Noida societies allow Airbnb guests?",
    a: "Some do and some restrict short stays, and the rules differ by society. Ask the host in the Airbnb chat whether the society permits short-term guests, what ID the gate needs, and how visitors and parking work, so you are not stopped at the gate on arrival.",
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
  ["Best for a short family visit", "Central Noida: Sector 18 and nearby sectors, or Sectors 50–52 at the Blue–Aqua metro interchange"],
  ["Best for space and new high-rises", "Noida Expressway sectors (128–150), many near Aqua Line stations"],
  ["Best value for relatives' visits and long stays", "Greater Noida West (Noida Extension); no metro yet, so plan on cabs"],
  ["Best for India Expo Mart shows", "Greater Noida: Knowledge Park, Pari Chowk, Alpha/Beta sectors"],
  ["Best for a group wanting a lawn or pool", "Farm villas in the Sector 135 belt off the Expressway"],
  ["Rough night rate (estimate)", "₹3,000–₹6,000 for a 2BHK; ₹5,000–₹10,000 for a 3BHK; ₹12,000+ for a farm villa"],
  ["Check before paying", "Guest count, society rules for short stays, gate ID, parking, power backup and lift"],
];

const areaRows = [
  [
    "Sector 18 and nearby (15, 16, 27, 29)",
    "Families visiting for shopping, weddings or relatives in central Noida",
    "Blue Line (Noida Sector 18 station)",
    "Busy and noisy at peak hours; parking in older sectors",
  ],
  [
    "Sectors 50, 51, 52, 61, 62",
    "Mixed families, office visits, easy metro both ways",
    "Blue Line and Aqua Line meet at Sector 51/52",
    "Sector 62 is an office hub, so weekday traffic is heavy",
  ],
  [
    "Noida Expressway (128–137, 142–150, 168)",
    "Groups and families wanting bigger, newer flats",
    "Aqua Line stations along the Expressway",
    "Society rules on short stays; long drive into central Delhi",
  ],
  [
    "Greater Noida West (Noida Extension)",
    "Relatives' visits, monthly stays, tight budgets",
    "No metro yet; cabs and car",
    "Evening traffic; check lift and power backup in newer towers",
  ],
  [
    "Greater Noida (Pari Chowk, Knowledge Park, Alpha/Beta)",
    "Expo Mart shows, university events, a quieter stay",
    "Aqua Line (Pari Chowk, Knowledge Park II)",
    "Fewer late-night food options; plan dinner",
  ],
  [
    "Sector 135 farm belt",
    "Groups of friends or two families who want a lawn or pool",
    "Car only",
    "Party rules, music cut-off, caretaker, winter pool heating",
  ],
];

const typeRows = [
  ["2BHK flat in a society", "Family of 3–4", "₹3,000–₹6,000", "Gate entry rules, lift, parking slot"],
  ["3BHK flat or duplex", "Two families or 5–8 friends", "₹5,000–₹10,000", "Bed setup matches headcount; extra-guest fee"],
  ["Penthouse or terrace flat", "Celebration stay, 4–8 people", "₹8,000–₹18,000", "Terrace hours, music rules, society approval"],
  ["Independent house or builder floor", "Larger family, elders who dislike lifts", "₹5,000–₹12,000", "Ground-floor room, stairs, neighbours"],
  ["Farm villa (Sector 135 belt)", "8–15 people, lawn or pool", "₹12,000–₹35,000", "Guest cap, caretaker, heating, party rules"],
];

const costRows = [
  ["Stay, per night", "₹3,000–₹6,000", "₹12,000–₹35,000"],
  ["Airbnb service fee and taxes", "Shown at checkout", "Shown at checkout"],
  ["Cabs or fuel per day", "₹500–₹1,500", "₹1,000–₹3,000"],
  ["Food per day (cook in plus delivery)", "₹1,500–₹3,500", "₹5,000–₹12,000"],
  ["Extra-guest charges", "Often ₹0–₹1,000", "Depends on host"],
  ["Rough total for two nights", "₹10,000–₹22,000", "₹35,000–₹95,000"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="airbnb-in-noida-for-family"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-12"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/hp-13.webp"
          width={384}
          height={512}
          fetchPriority="high"
          decoding="async"
          alt="Airbnb in Noida for family: a furnished apartment living room with a red sofa, a TV wall and a bedroom beyond, suited to a family stay"
          className="w-full max-w-md mx-auto rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Airbnb in Noida for Family and Group Stays: Which Sector to Book
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          Searching for an Airbnb in Noida for family or a group usually brings up hundreds of listings and no clue about which sector they are in or how far they are from where you need to be. Noida and Greater Noida cover a large area, and the right stay for a wedding visit, an India Expo Mart show or a winter weekend with relatives can be 25 km apart. This guide explains which sector suits which trip, what a night typically costs and what to check before you pay.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For a family Airbnb in Noida, stay around Sector 18 or Sectors
            50–52 for metro access and short trips, on the Noida Expressway for
            bigger new flats, in Greater Noida West for value on longer visits,
            and in Greater Noida for Expo Mart. Book an entire flat for your
            full headcount and confirm the society&apos;s rules for short-stay
            guests in the Airbnb chat first.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Airbnb in Noida for Family at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Prices on this page are rough planning estimates for winter 2026–27, not quotes. Airbnb averages are taken from Airbnb&apos;s own Noida and Greater Noida pages as shown in December 2026, and Airbnb rules are linked to its Help Centre.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Why Book an Airbnb in Noida Instead of a Hotel?
        </h2>

        <p className="mb-6">
          A family or group gets more room for the money. A 3BHK flat with a kitchen often costs about the same as two hotel rooms, and everyone stays together, cooks breakfast and has a living room in the evening. That matters most for elders, small children and visits that run longer than a weekend. For a fuller comparison by group size and cost, see our guide to <Link href="/blogs/airbnb-vs-hotel-delhi" className="underline">Airbnb vs hotel in Delhi</Link>.
        </p>

        <p className="mb-6">
          There is plenty of choice. In December 2026, Airbnb&apos;s <a href="https://www.airbnb.com/noida-india/stays/family-friendly" target="_blank" rel="noopener noreferrer" className="underline">family-friendly Noida page</a> listed about 1,130 rentals, with around 1,070 offering Wi-Fi and about 380 with a pool. Its <a href="https://www.airbnb.com/greater-noida-india/stays/family-friendly" target="_blank" rel="noopener noreferrer" className="underline">Greater Noida page</a> listed about 410 more, with an average rating of 4.6 out of 5.
        </p>

        <p className="mb-8">
          Winter is also when demand is highest. On those same pages, Noida&apos;s average nightly price was highest in November and December (about US$68) and lowest in May (about US$57). Greater Noida ran a little lower, peaking at about US$58 in November. Wedding season adds pressure: a <a href="https://www.siasat.com/hotels-see-strong-wedding-demand-bookings-extend-into-2027-3552072/amp/" target="_blank" rel="noopener noreferrer" className="underline">PTI report from October 2026</a> quoted a Delhi-area resort saying February was already almost blocked. If you are visiting for a December or February wedding, book the flat early.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Is the Best Area to Stay in Noida?
        </h2>

        <p className="mb-6">
          The best area to stay in Noida depends on where you will spend your days, not on the listing photos. Choose the sector first, then the flat.
        </p>

        <Table
          headers={["Area", "Best for", "Metro", "Watch out for"]}
          rows={areaRows}
        />

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Central Noida: Sector 18 and Sectors 50–52
        </h3>

        <p className="mb-6">
          This is the easiest base for a first visit. Sector 18 has a Blue Line station and is the main shopping and food district, so families can step out for a meal without a long cab ride. Sectors 50–52 work well if you want both metro lines: the Aqua Line starts at Sector 51 and connects to the Blue Line at Sector 51 and Sector 52, linked by a roughly 300-metre walkway, according to <a href="https://housing.com/news/noida-metro-aqua-line" target="_blank" rel="noopener noreferrer" className="underline">Housing.com&apos;s Aqua Line guide</a>. For trips into Delhi, the Blue Line also meets the Magenta Line at <a href="https://en.wikipedia.org/wiki/Botanical_Garden_metro_station" target="_blank" rel="noopener noreferrer" className="underline">Botanical Garden</a>.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Noida Expressway sectors
        </h3>

        <p className="mb-6">
          The high-rise belt along the Noida–Greater Noida Expressway has the newest, largest flats, which suits two families or a group of friends. Many towers are close to Aqua Line stations. The Aqua Line runs about 29.7 km with 21 stations (15 in Noida and 6 in Greater Noida), and opened in January 2019, per Housing.com. The drive into central Delhi is long at peak hours, so this area suits trips centred on Noida and Greater Noida.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Greater Noida West (Noida Extension)
        </h3>

        <p className="mb-6">
          If you are visiting relatives who live there, or staying for a few weeks, Greater Noida West usually gives the most space for the price. It has no metro yet. An Aqua Line extension from Sector 51 to Knowledge Park V, with 11 new stations, had its project report approved by the UP Cabinet in November 2024, Housing.com reports. Until it opens, plan on cabs and allow extra time in the evening rush. If your family is in Indirapuram, Vaishali or Raj Nagar Extension, see our guide to an <Link href="/blogs/airbnb-in-ghaziabad" className="underline">Airbnb in Ghaziabad</Link> instead.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Greater Noida for Expo Mart and events
        </h3>

        <p className="mb-8">
          India Expo Centre &amp; Mart is in Knowledge Park II, and the Aqua Line stops at Knowledge Park II and Pari Chowk. Exhibitors and visitors fill nearby stays during big shows. The <a href="https://www.tradefairdates.com/Exhibition+Centre-India+Expo+Centre+%26+Mart-Greater+Noida-ZS8866.html" target="_blank" rel="noopener noreferrer" className="underline">TradeFairDates calendar</a> listed Printpack India (30 January–3 February 2027) and IFEX, Cast India and the Engineering Industry Tech Expo (8–10 February 2027) for the venue, with Acrex India on 11–13 February; dates can change, so confirm with the organiser. If you will fly from the new airport at Jewar, our guide to an <Link href="/blogs/airbnb-near-noida-airport-jewar" className="underline">Airbnb near Noida International Airport</Link> covers the Yamuna Expressway side.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Type of Airbnb Suits a Family or Group in Noida?
        </h2>

        <p className="mb-6">
          Most Noida Airbnbs are flats in gated societies, with a smaller number of houses and farm villas. Match the type to your group size and needs.
        </p>

        <Table
          headers={["Stay type", "Best for", "Rough night rate (estimate)", "Check before booking"]}
          rows={typeRows}
        />

        <p className="mb-8">
          For a group that wants a lawn, a bonfire area or a pool, the farm belt around Sector 135 is the main option inside Noida. Our guide to a <Link href="/blogs/farmhouse-in-noida-sector-135-for-party" className="underline">farmhouse in Noida Sector 135</Link> explains listed night rates and the rules on music and alcohol there. In December and January, ask whether the pool is heated before paying extra for one.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does an Airbnb in Noida Cost?
        </h2>

        <p className="mb-6">
          As a rough estimate, a family of four in a 2BHK flat can expect about ₹10,000–₹22,000 for a two-night stay including food and local travel, and a group of 10 in a farm villa about ₹35,000–₹95,000. Airbnb&apos;s Noida average of about US$68 a night in December is a useful benchmark, but whole flats for families and villas sit above the average, which includes rooms.
        </p>

        <Table
          headers={["Cost line (estimate)", "Family of 4, 2BHK", "10 friends, farm villa"]}
          rows={costRows}
        />

        <p className="mb-8">
          Weekends, Christmas, New Year&apos;s Eve and big wedding dates cost the most. Sunday-to-Thursday stays are usually the easiest way to save. Before you book, note the cancellation policy and its cut-off dates; our guide to the <Link href="/blogs/airbnb-cancellation-policy-india" className="underline">Airbnb cancellation policy in India</Link> explains how much is refunded and when.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Check Before Booking a Noida Airbnb?
        </h2>

        <p className="mb-6">
          The biggest Noida-specific risk is the society gate, not the flat. Many listings are inside gated high-rises where guards check ID, log visitors and manage parking, and some societies restrict short-term guests. Ask before paying, and keep the answers in the Airbnb chat.
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li><strong>Confirm the exact sector and tower</strong> so you can check travel time to the wedding venue, office or expo at the hour you will travel.</li>
          <li><strong>Declare the full guest count.</strong> Airbnb asks guests to <a href="https://www.airbnb.com/help/article/1515/what-should-i-do-if-my-guest-wants-to-bring-extra-people" target="_blank" rel="noopener noreferrer" className="underline">check with the host before bringing extra people</a>, and the host can add an extra-guest charge through a trip change.</li>
          <li><strong>Ask about the society&apos;s rules:</strong> whether short-stay guests are allowed, what ID the gate needs, and whether visitors such as relatives coming for dinner need pre-approval.</li>
          <li><strong>Check parking.</strong> Ask whether the flat has a reserved slot or whether your car parks outside.</li>
          <li><strong>Check lift and power backup,</strong> especially with elders or a high floor in a newer tower.</li>
          <li><strong>Read the house rules carefully.</strong> Under Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/4168" target="_blank" rel="noopener noreferrer" className="underline">policy on house rules and fees</a>, rules must be in the listing at booking time and cannot be added later by message.</li>
          <li><strong>Keep payment on Airbnb.</strong> Airbnb&apos;s <a href="https://www.airbnb.com/help/article/199/paying-outside-airbnb" target="_blank" rel="noopener noreferrer" className="underline">guidance on paying outside the platform</a> limits what hosts can collect off-app. A host pushing for UPI or cash up front is a warning sign; see our guide to <Link href="/blogs/fake-airbnb-listing-scams-delhi-ncr" className="underline">fake Airbnb listing scams in Delhi NCR</Link>.</li>
          <li><strong>Foreign guests:</strong> hosts in India must report foreign guests through a C-Form, as Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/1641" target="_blank" rel="noopener noreferrer" className="underline">India Help Centre page</a> explains, so share passport and visa details when asked.</li>
        </ol>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Can You Celebrate or Host Visitors at a Noida Airbnb?
        </h2>

        <p className="mb-6">
          A quiet dinner with the people on the booking is normal. A party is not: Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/2704/" target="_blank" rel="noopener noreferrer" className="underline">rules on parties and events</a> ban open-invite parties and disruptive gatherings regardless of size. In a high-rise society, noise also reaches neighbours quickly, and the guard desk usually hears about it first.
        </p>

        <p className="mb-8">
          If relatives are coming over for a meal during a wedding visit, tell the host the number and timing before you book. If you want music, a cake cutting with 20 friends or a late night, a party-friendly farmhouse booked directly is the safer choice; our guide to <Link href="/blogs/party-at-airbnb-delhi-ncr" className="underline">throwing a party at an Airbnb in Delhi NCR</Link> explains why.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Winter Tips for a Noida Airbnb Stay
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Heating:</strong> ask whether the flat has room heaters or AC with a heating mode. Airbnb&apos;s Noida page lists average temperatures of about 57°F (14°C) in January.</li>
          <li><strong>Air quality:</strong> if anyone in the family has asthma, ask whether the flat has an air purifier, and check our <Link href="/blogs/grap-rules-weddings-parties-delhi-ncr" className="underline">GRAP rules guide</Link> for what high-pollution stages restrict.</li>
          <li><strong>Fog:</strong> Expressway drives can slow sharply on foggy mornings, so arrive before dark and leave extra time for early trains or flights.</li>
          <li><strong>Hot water:</strong> confirm geysers in each bathroom, especially in larger flats with three bathrooms.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Noida Airbnb Booking Checklist
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Sector chosen by where you will spend your days</li>
          <li>Entire flat or villa, with beds for everyone on the booking</li>
          <li>Society allows short-stay guests; gate ID and visitor process confirmed</li>
          <li>Parking, lift and power backup confirmed</li>
          <li>Heaters, geysers and (if needed) air purifier confirmed</li>
          <li>House rules and cancellation cut-off date saved</li>
          <li>All payments on Airbnb; no off-app deposits</li>
          <li>Check-in time, key or lock instructions and caretaker&apos;s number saved</li>
          <li>Passport and visa details ready for any foreign guests</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Booking a Family Stay in Noida With Help
        </h2>

        <p className="mb-8">
          For a short family visit, a well-reviewed Airbnb flat in the right sector is usually enough. When the trip involves two families, elders, a wedding schedule or a group that wants a lawn, it helps to have someone confirm the details with the owner first. Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book apartments, villas, farmhouses and venues for stays, private celebrations, weddings and corporate events. For a Noida stay, we can check society rules, parking, heating and guest numbers with the owner before you pay. If you are still deciding where to go, our <Link href="/blogs/family-staycation-villa-near-delhi" className="underline">family staycation near Delhi guide</Link> compares villas, farmhouses and resorts for a winter break.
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
            Need a Family or Group Stay in Noida?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your dates, the sector or venue you need to be near and how
            many people are coming. Effortless Events can help you find an
            apartment, villa or farmhouse in Noida, Greater Noida or across
            Delhi NCR and confirm the details with the owner before you book.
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
