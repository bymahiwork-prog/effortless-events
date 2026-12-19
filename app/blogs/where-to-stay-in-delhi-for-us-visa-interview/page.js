import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Where to Stay in Delhi for US Visa Interview: Airbnb Guide",

  description:
    "Where to stay in Delhi for a US visa interview? Compare areas near the Chanakyapuri embassy and Shivaji Stadium OFC by time and cost, plus host checks.",

  keywords: [
    "where to stay in Delhi for US visa interview",
    "Airbnb near US Embassy Delhi",
    "hotel near US Embassy Chanakyapuri",
    "nearest metro to US Embassy Delhi",
    "US visa OFC Delhi Shivaji Stadium",
    "stay near VAC Connaught Place for biometrics",
  ],

  alternates: { canonical: "/blogs/where-to-stay-in-delhi-for-us-visa-interview" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Where to Stay in Delhi for US Visa Interview: Airbnb Guide",

    description:
      "Areas near the US Embassy in Chanakyapuri and the visa application centre at Shivaji Stadium, ranked by travel time and cost, with a two-day OFC + interview plan and what to ask an Airbnb host.",

    images: ["/hp-13.webp"],
  },
};

const faqs = [
  {
    q: "Where should I stay in Delhi for my US visa interview?",
    a: "Connaught Place and Gole Market are the most practical base for most outstation applicants: the visa application centre is at Shivaji Stadium metro station there, and the US Embassy in Chanakyapuri is a short cab ride away. Chanakyapuri itself is closest to the interview but has few short-stay homes and expensive hotels; Vasant Vihar and South Delhi are good quieter alternatives.",
  },
  {
    q: "Which metro station is nearest to the US Embassy in Delhi?",
    a: "There is no metro station at the embassy gate. Housing.com lists Lok Kalyan Marg on the Yellow Line as the nearest station to Chanakyapuri, about 1.3 km away, followed by Udyog Bhawan and Central Secretariat. Most applicants take a cab or auto for the last stretch so they arrive on time and not out of breath.",
  },
  {
    q: "Where is the US visa application centre (OFC) in Delhi?",
    a: "The New Delhi US visa application centre, where biometrics (the OFC appointment) are taken, is at the concourse level of Shivaji Stadium Metro Station, Baba Kharak Singh Marg, Connaught Place, according to ImmiHelp's VAC listing. Shivaji Stadium is on the Airport Express line, so you can reach it directly from Terminal 3.",
  },
  {
    q: "Are the OFC biometrics and the US visa interview on the same day?",
    a: "Usually not. ImmiHelp's VAC guide says the biometrics appointment must be at least one day before the consular interview, so many outstation applicants need two days in Delhi or two trips. Always follow the dates in your own appointment confirmation.",
  },
  {
    q: "Can I take a bag or phone to the US Embassy in Delhi?",
    a: "The State Department's New Delhi page says all visitors go through security screening and advises bringing only what you need for the appointment. Check the permitted-items list in your appointment confirmation, and leave luggage at your stay rather than carrying it to Chanakyapuri.",
  },
  {
    q: "Do children have to attend the US visa interview?",
    a: "In most cases, yes. From 2 September 2025 the US removed most interview waivers, and Business Standard reported that children under 14 and adults over 79 no longer qualify for them. That is why many families now travel to Delhi together and need a flat rather than one hotel room.",
  },
  {
    q: "How much does a stay near the US Embassy in Delhi cost?",
    a: "As a rough estimate for winter 2026–27, a private Airbnb room in central or South Delhi costs about ₹1,800–₹3,500 a night and a studio or 1BHK ₹3,000–₹6,500, before fees. Hotels inside Chanakyapuri usually cost much more, and the FHRAI president told News Karnataka that last-minute rates in Chanakyapuri can rise by over 30% at peak times.",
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
  ["Interview venue", "US Embassy New Delhi, Consular Section, Shantipath, Chanakyapuri"],
  ["Biometrics (OFC) venue", "US visa application centre, Shivaji Stadium Metro Station (concourse), Connaught Place"],
  ["Same day?", "Usually not: biometrics at least one day before the interview (ImmiHelp)"],
  ["Nearest metro to embassy", "Lok Kalyan Marg (Yellow Line), about 1.3 km from Chanakyapuri, then cab or auto"],
  ["Best base for most people", "Connaught Place or Gole Market; Vasant Vihar or South Delhi for a quieter flat"],
  ["How many nights", "Two for most outstation applicants (biometrics day + interview day), estimate"],
  ["Rough night rate (estimate)", "₹1,800–₹3,500 private room; ₹3,000–₹6,500 studio or 1BHK; ₹5,000–₹10,000 2BHK"],
  ["Biggest risks", "Fog delaying your train or flight, and carrying luggage you cannot take inside"],
];

const areaRows = [
  [
    "Connaught Place, Gole Market, Janpath",
    "Walk or a short ride to Shivaji Stadium; about 15–25 min by cab to the embassy",
    "Shivaji Stadium (Airport Express), Rajiv Chowk (Yellow + Blue)",
    "Best all-round base; direct metro from T3; few whole flats, mid-to-high rates",
  ],
  [
    "Chanakyapuri, Moti Bagh, Satya Marg",
    "Walk or a few minutes by cab to the embassy; about 15–25 min to Shivaji Stadium",
    "Lok Kalyan Marg (Yellow), then cab",
    "Closest to the interview; very few short-stay homes, mostly expensive hotels",
  ],
  [
    "Vasant Vihar, Munirka, Vasant Kunj",
    "About 15–30 min by cab to the embassy; 30–45 min to Connaught Place",
    "Munirka, Vasant Vihar (Magenta)",
    "Quiet South Delhi flats, handy for the airport; book cabs in advance",
  ],
  [
    "Lajpat Nagar, Defence Colony, Jangpura",
    "About 25–40 min by cab to the embassy; 20–30 min by metro to CP",
    "Lajpat Nagar, Jangpura (Violet)",
    "More family 1BHKs and 2BHKs at moderate rates; busy markets",
  ],
  [
    "Karol Bagh, Patel Nagar",
    "About 25–40 min by cab to the embassy; 10–20 min to Shivaji Stadium",
    "Karol Bagh, Rajendra Place (Blue)",
    "Budget rooms near New Delhi station; noisier lanes",
  ],
  [
    "Aerocity, Mahipalpur",
    "About 25–40 min by cab to the embassy; Airport Express to Shivaji Stadium",
    "Delhi Aerocity (Airport Express)",
    "Best if you fly in and out the same day; mostly hotels and guest houses",
  ],
];

const typeRows = [
  ["Private room with a resident host", "Solo applicant", "₹1,800–₹3,500", "Lock, own bathroom, quiet hours, early breakfast"],
  ["Studio or 1BHK", "Couple, or one applicant with a parent", "₹3,000–₹6,500", "Two beds or a sofa bed, heater, geyser, iron"],
  ["2BHK flat", "Family applying together, children included", "₹5,000–₹10,000", "Exact guest count on the booking, lift, power backup"],
  ["Hotel in Chanakyapuri or Aerocity", "Short business trip, company-paid stay", "Often well above Airbnb rates", "Shuttle or desk cab, late checkout"],
];

const planRows = [
  ["Day 1, arrival", "Reach Delhi by train or flight; check in near Connaught Place; leave luggage at the stay"],
  ["Day 1, biometrics (OFC)", "Walk or take the metro to Shivaji Stadium for your VAC slot with the documents in your confirmation"],
  ["Day 1, evening", "Do a trial cab ride or check the route to Shantipath; print the DS-160 confirmation and appointment letter"],
  ["Day 2, interview", "Leave with 45–60 minutes spare; take only what is allowed; keep a cab app and the host's number ready"],
  ["Day 2, after", "Late checkout or bag storage if your train or flight is in the evening"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="where-to-stay-in-delhi-for-us-visa-interview"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-19"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/hp-13.webp"
          width={384}
          height={512}
          fetchPriority="high"
          decoding="async"
          alt="Where to stay in Delhi for US visa interview: the living room of a furnished Delhi Airbnb flat with a red sofa, TV wall and a bedroom beyond"
          className="w-full max-w-md mx-auto rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Where to Stay in Delhi for US Visa Interview: Areas Near the Embassy and OFC, Airbnb Costs and a Two-Day Plan
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          If you are working out where to stay in Delhi for US visa interview day, you are really planning two visits: biometrics at the visa application centre in Connaught Place, then the interview at the US Embassy in Chanakyapuri, usually on different days. Since most interview waivers ended in September 2025, whole families now make this trip, often in Delhi&apos;s foggy winter. This guide compares areas by travel time and rough cost, gives a two-day plan and lists what to ask an Airbnb host.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For most outstation applicants the best base is Connaught
            Place or Gole Market: the visa application centre is inside
            Shivaji Stadium metro station there, it is on the Airport
            Express line, and the US Embassy in Chanakyapuri is about 15–25
            minutes away by cab. Book two nights, keep luggage at your stay
            and arrive a day early in fog season.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          US Visa Interview Stay at a Glance
        </h2>

        <Table headers={["Question", "Answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Travel times and night rates on this page are rough planning estimates for winter 2026–27, not quotes. Addresses, rules and wait times are linked to the sources they come from. Your appointment confirmation from the US visa system overrides anything here.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Where Are the US Embassy and the Visa Application Centre in Delhi?
        </h2>

        <p className="mb-6">
          The interview happens at the <a href="https://travel.state.gov/content/travel/en/us-visas/Supplements/Supplements_by_Post/NWD-New-Delhi.html" target="_blank" rel="noopener noreferrer" className="underline">US Embassy New Delhi, Consular Section, Shantipath, Chanakyapuri</a>, according to the State Department&apos;s page for the post. Biometrics, which most people call the OFC appointment, happen elsewhere: at the US visa application centre on the concourse level of Shivaji Stadium Metro Station, Baba Kharak Singh Marg, Connaught Place, as listed on <a href="https://www.immihelp.com/visas/usa-visa-application-centers-india.html" target="_blank" rel="noopener noreferrer" className="underline">ImmiHelp&apos;s guide to US visa application centres in India</a>.
        </p>

        <p className="mb-6">
          The same ImmiHelp guide says the biometrics slot must be at least one day before the consular interview, so applicants from outside Delhi may need to stay over or come twice. It lists biometrics hours as Monday to Friday 8 AM to 5 PM and Sunday 9 AM to 6 PM, with the centre closed on Saturdays and on major holidays such as Republic Day and Holi. That page was last updated in 2021, so treat the hours as a guide and go by your own confirmation.
        </p>

        <p className="mb-8">
          The two sites are only a few kilometres apart, which is good news: one well-chosen stay can serve both appointments without long cross-city rides.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Metro Station Is Nearest to the US Embassy?
        </h2>

        <p className="mb-6">
          No metro station sits at the embassy gate. <a href="https://housing.com/news/which-is-the-nearest-metro-station-to-chanakyapuri/" target="_blank" rel="noopener noreferrer" className="underline">Housing.com lists</a> Lok Kalyan Marg on the Yellow Line as the closest to Chanakyapuri, about 1.3 km away, followed by Udyog Bhawan (about 1.6 km) and Central Secretariat (about 1.9 km). From any of them you will want an auto or cab for the last stretch, especially in formal clothes on a cold morning.
        </p>

        <p className="mb-8">
          The visa application centre is the opposite case: it is inside a metro station. Shivaji Stadium is on the Airport Express line, so if you land at Terminal 3 you can ride straight to your biometrics appointment. That is the main reason Connaught Place works so well as a base.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Where Should You Stay in Delhi for a US Visa Interview?
        </h2>

        <p className="mb-6">
          Choose the area that keeps both trips short and predictable at a price you are comfortable with. This table compares the usual options.
        </p>

        <Table
          headers={["Area", "Trip to embassy / OFC (estimate)", "Metro (line)", "Trade-off"]}
          rows={areaRows}
        />

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Connaught Place and Gole Market: the all-round pick
        </h3>

        <p className="mb-6">
          You can walk to Shivaji Stadium for biometrics, the ride to Shantipath is short outside rush hour, and New Delhi railway station is close for train arrivals. Short-stay options are mostly private rooms, studios and serviced flats in older buildings around Gole Market, Bengali Market and Janpath. Check the floor, the lift and the hot water before you book.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Chanakyapuri and Moti Bagh: closest, but limited
        </h3>

        <p className="mb-6">
          Chanakyapuri is the diplomatic enclave, so there are very few homes on Airbnb and the hotels are among Delhi&apos;s priciest. Neighbouring Moti Bagh and Satya Marg have a handful of options. If someone else is paying, a hotel here is convenient; otherwise most applicants do better a little further out.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Vasant Vihar and South Delhi: quieter family flats
        </h3>

        <p className="mb-6">
          Vasant Vihar, Munirka and Vasant Kunj are close to both the embassy and the airport and have more 1BHK and 2BHK flats with kitchens, which suits families. Lajpat Nagar, Defence Colony and Jangpura are a bit further but give more choice at moderate rates. Our guide to the <Link href="/blogs/best-area-to-stay-in-delhi-airbnb" className="underline">best area to stay in Delhi on Airbnb</Link> covers these neighbourhoods in more detail.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Aerocity and Mahipalpur: for fly-in, fly-out trips
        </h3>

        <p className="mb-8">
          If you fly in the night before and leave straight after the interview, a stay near the airport can work, and the Airport Express connects Aerocity to Shivaji Stadium. Our guide to an <Link href="/blogs/airbnb-near-delhi-airport" className="underline">Airbnb near Delhi airport</Link> compares Aerocity, Mahipalpur and Dwarka for early flights.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Why Are More Families Booking Delhi Stays for Visa Interviews?
        </h2>

        <p className="mb-6">
          From 2 September 2025 the US scrapped most interview waivers, so nearly all non-immigrant applicants, including H-1B, H-4, F and L categories, now go to an in-person interview. <a href="https://www.business-standard.com/immigration/us-visa-changes-from-today-dropbox-scrapped-for-h-1b-tourists-students-125090200366_1.html" target="_blank" rel="noopener noreferrer" className="underline">Business Standard reported</a> that children under 14 and adults over 79 no longer qualify for waivers either. A family of four that once sent one person now often travels together, which changes the stay from one hotel room to a flat.
        </p>

        <p className="mb-6">
          Wait times are also moving. On 2 December 2026 <a href="https://www.business-standard.com/amp/immigration/us-visa-wait-15-days-for-students-9-months-for-tourists-in-delhi-126120200555_1.html" target="_blank" rel="noopener noreferrer" className="underline">Business Standard reported</a>, citing the State Department&apos;s 24 November update, that the estimated wait for a student visa interview in New Delhi had fallen to under 15 days (from about three months in October), while work visas were about two months and visitor visas about nine months. Short waits mean short notice, so students in particular often have only days to find a room.
        </p>

        <p className="mb-8">
          Interview dates can also shift. Earlier in 2026, <a href="https://thefederal.com/category/news/h1-b-visa-us-consulates-india-defer-interview-dates-2027-226922" target="_blank" rel="noopener noreferrer" className="underline">The Federal reported</a> that consulates across India, including Delhi, had pushed many H-1B interviews back by months. If your date can move, a flexible cancellation policy matters more than a slightly lower nightly rate.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does a Stay Near the US Embassy Cost?
        </h2>

        <p className="mb-6">
          As a rough estimate, a solo applicant can expect ₹1,800–₹3,500 a night for a private room in central or South Delhi, and a family ₹5,000–₹10,000 for a 2BHK, before Airbnb&apos;s fees and taxes. Winter is Delhi&apos;s busy season: Airbnb&apos;s <a href="https://www.airbnb.com/delhi-india/stays" target="_blank" rel="noopener noreferrer" className="underline">Delhi page</a> in December 2026 showed average nightly prices of about ₹3,141 in December, ₹2,956 in January and ₹3,048 in February, against ₹2,587 in May and June. Those averages include rooms, so whole flats in Vasant Vihar or near Connaught Place cost more.
        </p>

        <Table
          headers={["Stay type", "Best for", "Rough night rate (estimate)", "Check before booking"]}
          rows={typeRows}
        />

        <p className="mb-8">
          Hotels near the embassy get expensive at short notice. In December 2025 the FHRAI president told <a href="https://newskarnataka.com/finance/delhi-hotel-rates-skyrocket-as-weddings-winter-travel-and-flight-chaos-collide/13122025/" target="_blank" rel="noopener noreferrer" className="underline">News Karnataka</a> that last-minute Delhi hotel rates typically rise 10–25%, and by over 30% in areas such as Aerocity and Chanakyapuri, with wedding demand pushing top hotels up sharply. Booking as soon as your appointment is confirmed is the simplest way to save.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Should You Plan the Two Days Around Fog?
        </h2>

        <p className="mb-6">
          Arrive the day before your first appointment, and earlier if you come by train from the east or north between December and February. On 9 December 2026 <a href="https://www.businesstoday.in/latest/trends/photo/fog-season-train-cancellations-which-trains-wont-run-till-february-28-and-on-which-days-572007-2026-12-09" target="_blank" rel="noopener noreferrer" className="underline">Business Today reported</a> fog-season train cancellations by Northern and East Central Railway, mostly from 1 December 2026 to 28 February 2027. Flights are hit too; on one foggy day in December 2025 <a href="https://www.businesstoday.in/amp/india/story/fog-disruptions-118-flights-cancelled-many-redirected-at-delhi-airport-508619-2025-12-30" target="_blank" rel="noopener noreferrer" className="underline">118 flights were cancelled at Delhi airport</a>. Missing a visa slot can mean a long wait for another, so an extra night is cheap insurance.
        </p>

        <p className="mb-6">
          A simple two-day plan for most outstation applicants (estimate):
        </p>

        <Table headers={["When", "What to do"]} rows={planRows} />

        <p className="mb-8">
          Do not plan to carry suitcases to Chanakyapuri. The State Department&apos;s New Delhi page says every visitor goes through security screening and asks applicants to bring only what they need for the appointment, so leave luggage at your stay and ask the host about late checkout or bag storage. If smog worries you, especially with children or elderly parents, our guide to an <Link href="/blogs/airbnb-with-air-purifier-delhi" className="underline">Airbnb with an air purifier in Delhi</Link> explains what to check.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Ask an Airbnb Host Before a Visa Interview?
        </h2>

        <p className="mb-6">
          You want quiet, warmth, an early start and no surprises. Ask in the Airbnb chat so the answers are on record.
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li><strong>Exact location.</strong> Check the colony and block on the map, and the walk to Shivaji Stadium or the cab time to Shantipath.</li>
          <li><strong>Early check-in or bag drop.</strong> Check-in and checkout times are shown on each listing; see <a href="https://www.airbnb.co.in/help/article/3431" target="_blank" rel="noopener noreferrer" className="underline">Airbnb&apos;s check-in guidance</a> and ask if you arrive at dawn.</li>
          <li><strong>Late checkout.</strong> Useful if your interview is in the morning and your train is at night.</li>
          <li><strong>Printer nearby.</strong> You may need printouts of your appointment letter or DS-160 confirmation; ask where the nearest print shop is.</li>
          <li><strong>Winter basics.</strong> A heater, a working geyser, warm bedding, an iron and power backup.</li>
          <li><strong>Everyone on the booking.</strong> If children or parents are coming for their own interviews, put the full guest count on the reservation; Airbnb&apos;s <a href="https://www.airbnb.com/help/article/1515/what-should-i-do-if-my-guest-wants-to-bring-extra-people" target="_blank" rel="noopener noreferrer" className="underline">extra-guests guidance</a> says added guests should be agreed with the host.</li>
          <li><strong>House rules fixed at booking.</strong> Under Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/4168" target="_blank" rel="noopener noreferrer" className="underline">house rules and fees policy</a>, rules must be shown when you book and cannot be added later by message.</li>
          <li><strong>Cancellation policy.</strong> Because dates can move, prefer Flexible or Moderate. Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/475/cancellation-policies-for-your-listing" target="_blank" rel="noopener noreferrer" className="underline">cancellation policies</a> run from a full refund up to 24 hours before check-in (Flexible) to 30 days (Firm); our <Link href="/blogs/airbnb-cancellation-policy-india" className="underline">Airbnb cancellation policy guide</Link> works through the refunds.</li>
          <li><strong>Pay only on Airbnb.</strong> A host asking for UPI or a bank transfer is a warning sign; Airbnb&apos;s <a href="https://www.airbnb.com/help/article/199/paying-outside-airbnb" target="_blank" rel="noopener noreferrer" className="underline">off-platform payment rules</a> explain why.</li>
          <li><strong>Who else is there.</strong> For a private room, ask who shares the floor and whether it faces a main road.</li>
        </ol>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Airbnb, Hotel or a Relative&apos;s Home: Which Is Best?
        </h2>

        <p className="mb-6">
          A private Airbnb room or studio near Connaught Place suits most solo applicants: close to both sites and cheaper than central hotels. Families applying together usually get more space for less money in a 2BHK in Vasant Vihar or South Delhi. A hotel in Chanakyapuri or Aerocity makes sense for a company-paid trip or a fly-in, fly-out day. Staying with relatives in Noida, Gurgaon or East Delhi is cheapest, but add at least an hour each way on interview morning. Our comparison of <Link href="/blogs/airbnb-vs-hotel-delhi" className="underline">Airbnb vs hotel in Delhi</Link> goes deeper on the trade-offs.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          US Visa Interview Stay Checklist
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Biometrics (OFC) and interview dates and times checked on your appointment confirmation</li>
          <li>Stay booked near Connaught Place, Chanakyapuri, Vasant Vihar or South Delhi for both nights</li>
          <li>Arrival planned a day early, with a fog backup for trains and flights</li>
          <li>Every family member who needs an interview added to the booking</li>
          <li>Early check-in, late checkout or bag storage agreed in the Airbnb chat</li>
          <li>Heater, geyser, iron and Wi-Fi confirmed; printer nearby located</li>
          <li>Cancellation cut-off date saved; all payments on Airbnb</li>
          <li>Route to Shivaji Stadium and Shantipath checked; cab app ready</li>
          <li>Only permitted items packed for the embassy; luggage left at the stay</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Booking a Delhi Stay With Help
        </h2>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book apartments, villas, farmhouses and venues for stays, private celebrations, weddings and corporate events. For a visa trip, we can help you shortlist an apartment close to Connaught Place or Chanakyapuri and confirm check-in time, heating, guest count and bag storage with the owner before you pay. If you are preparing for a different Delhi appointment, see our guide on <Link href="/blogs/where-to-stay-in-delhi-for-upsc-interview" className="underline">where to stay in Delhi for a UPSC interview</Link>.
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
            Need a Stay for Your Visa Appointment?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your biometrics and interview dates, when you reach
            Delhi and who is travelling with you. Effortless Events can help
            you find an apartment close to the embassy and confirm the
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
