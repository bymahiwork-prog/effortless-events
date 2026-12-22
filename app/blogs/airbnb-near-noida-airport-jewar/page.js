import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Airbnb Near Noida Airport (Jewar): Areas, Cost & Fog Tips",

  description:
    "Looking for an Airbnb near Noida Airport in Jewar? Compare areas by drive time, see when to leave for a 5:50 AM flight, and check costs and fog refunds.",

  keywords: [
    "Airbnb near Noida airport",
    "Airbnb near Jewar airport",
    "where to stay near Noida International Airport",
    "stay near Jewar airport for early morning flight",
    "homestay near Jewar airport",
    "Airbnb in Greater Noida near airport",
  ],

  alternates: { canonical: "/blogs/airbnb-near-noida-airport-jewar" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Airbnb Near Noida Airport (Jewar): Areas, Cost & Fog Tips",

    description:
      "Jewar town vs Dankaur vs Greater Noida for a Noida Airport flight: drive times, early-flight leave-by table, night transport, costs, fog and Airbnb refunds.",

    images: ["/hp-11.webp"],
  },
};

const faqs = [
  {
    q: "Where should I stay near Noida International Airport?",
    a: "Greater Noida around Pari Chowk is the best all-round choice, with far more Airbnb flats, food and cabs, roughly 35 to 45 minutes from the terminal in clear weather. Dankaur and the Yamuna Expressway sectors are closer, and Jewar town is closest but has mostly basic hotels.",
  },
  {
    q: "How far is Greater Noida from Jewar airport?",
    a: "Published guides put Pari Chowk anywhere from about 25 to 40 km from the airport, with a drive of around 35 to 45 minutes. The figure depends on the starting point and route, so check a live map for your exact address and add time on foggy mornings.",
  },
  {
    q: "Is there a hotel inside Noida International Airport?",
    a: "We found no hotel operating inside the airport. HappyFares' 2026 airport guide says there was none when flights began in June 2026. Plan to stay in Jewar, Dankaur or Greater Noida, and check the airport's website for any newer facilities.",
  },
  {
    q: "Is there a metro to Noida airport?",
    a: "No. The Tribune reported in November 2026 that the airport has no direct metro or rail link, so passengers use cars, taxis and buses. The nearest useful metro is the Aqua Line in Greater Noida, followed by a cab or bus.",
  },
  {
    q: "Can I get a cab from Jewar airport at night?",
    a: "The airport says its own electric taxis run 24 hours a day with fixed fares and no surge pricing, booked through the NIA taxi app. Uber, Ola and Rapido pick up from marked zones in the car park. For a ride to the airport before dawn, book ahead and keep a backup.",
  },
  {
    q: "Will Airbnb refund me if my Noida airport flight is cancelled?",
    a: "Not automatically. Airbnb's Major Disruptive Events Policy lists flight cancellations among the things it does not cover, so the host's cancellation policy applies. A Flexible listing gives a full refund until 24 hours before check-in.",
  },
  {
    q: "Are there international flights from Noida airport?",
    a: "Not yet, as of early December 2026. The airport says it is aiming for early 2027, and Millennium Post reported February 2027 as likely. If your ticket is international, check whether it says DEL (Delhi) or DXN (Noida).",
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
  ["Best all-round area", "Greater Noida (Pari Chowk and nearby sectors): most flats, food and cabs"],
  ["Closest area", "Jewar town, about 5 km away on Booking.com, mostly basic hotels"],
  ["Middle option", "Dankaur and the Yamuna Expressway sectors: studios about 14–16 km away"],
  ["Airport code", "DXN. Delhi's IGI airport is DEL, and the two are 1.5–2 hours apart by road"],
  ["Metro or train", "None to the airport yet"],
  ["Earliest departure we found", "05:50 to Lucknow (October–November 2026 schedule data)"],
  ["Fog", "CAT III low-visibility certification still in progress on 6 December 2026"],
  ["Airbnb policy to pick", "Flexible: full refund until 24 hours before check-in"],
];

const areaRows = [
  ["Jewar town", "Budget hotels and guest houses; few Airbnb homes", "10–20 min", "Solo flyers who only need a bed. Check recent reviews, hot water and night check-in"],
  ["Dankaur and Yamuna Expressway sectors", "Studios in new high-rises, a few pool villas", "20–30 min", "Couples and early flights. Newer area, so check food delivery, lifts and who hands over keys"],
  ["Greater Noida (Pari Chowk, Omega, Knowledge Park)", "Studios, 1–3 BHK flats, homestays, hotels", "35–45 min", "Most travellers and families. Best choice of food, cabs and late check-in"],
  ["Noida Expressway (Sectors 135–150)", "Serviced studios, flats, farm stays", "45–65 min", "Work in Noida the day before. Long drive for a dawn flight"],
  ["Noida city (Sectors 18–62)", "Flats, hotels", "60–90 min", "Daytime flights and people visiting Delhi too"],
];

const leaveRows = [
  ["Jewar town", "15 min", "30 min", "3:20 AM"],
  ["Dankaur / Yamuna Expressway sectors", "25 min", "45 min", "3:05 AM"],
  ["Greater Noida (Pari Chowk)", "35 min", "65 min", "2:45 AM"],
  ["Noida City Centre", "75 min", "105 min", "2:05 AM"],
  ["Connaught Place, Delhi", "90 min", "120 min", "1:50 AM"],
  ["Gurgaon (Cyber City)", "135 min", "165 min", "1:05 AM"],
];

const costRows = [
  ["Private room or basic studio, Greater Noida", "₹1,500–₹2,500 a night (estimate)"],
  ["Good studio or 1 BHK, Greater Noida or Dankaur", "₹2,000–₹4,000 a night (estimate)"],
  ["2–3 BHK flat for a family", "₹3,500–₹8,000 a night (estimate)"],
  ["Private pool villa or farm stay for a group", "₹12,000–₹30,000 a night (estimate)"],
  ["Cab, Pari Chowk to the airport", "₹900–₹1,200 (Triveni Cabs)"],
  ["Cab, Noida City Centre to the airport", "₹1,400–₹1,800 (Triveni Cabs)"],
  ["Cab, Connaught Place to the airport", "₹1,800–₹2,400 (Triveni Cabs)"],
  ["Cab, Gurgaon Cyber City to the airport", "₹3,200–₹4,000 (Triveni Cabs)"],
];

const policyRows = [
  ["Flexible", "Full refund until 24 hours before check-in", "Best for fog season"],
  ["Moderate", "Full refund until 5 days before check-in", "Fine if your flight date is firm"],
  ["Limited", "Full refund until 14 days before; 50% from 7 to 14 days", "Risky for a one-night stop"],
  ["Firm", "Full refund until 30 days before; 50% from 7 to 30 days", "Avoid for a one-night stop"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="airbnb-near-noida-airport-jewar"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-08"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/hp-11.webp"
          width={750}
          height={500}
          fetchPriority="high"
          decoding="async"
          alt="What to look for in an Airbnb near Noida airport: a clean serviced apartment living room with red armchairs and an air conditioner"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Airbnb Near Noida Airport (Jewar): Best Areas, Early Flights, Cost
          and Fog
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          Searching for an Airbnb near Noida airport is a new habit, because the airport itself is new. Commercial flights from Jewar began on 15 June 2026, there is still no metro to the terminal, and the first winter fog season is about to start. If you live in Delhi, Gurgaon or Ghaziabad, a dawn flight can mean leaving home at 1 or 2 AM.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For most travellers, the best Airbnb near Noida airport is a flat
            in Greater Noida around Pari Chowk, about 35–45 minutes from the
            terminal. Choose Dankaur or the Yamuna Expressway sectors to be
            closer, or Jewar town for a basic hotel. In fog season, book a
            Flexible policy and pre-book your cab.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Airbnb Near Noida Airport at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Sources are linked in each section below. Drive times are for clear roads outside rush hour and will vary with your exact address.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Area Is Best for an Airbnb Near Jewar Airport?
        </h2>

        <p className="mb-8">
          Greater Noida is the best choice for most people, even though it is not the closest. It has the widest range of flats, plus food and cabs at odd hours. <a href="https://www.airbnb.co.in/greater-noida-india/stays" target="_blank" rel="noopener noreferrer" className="underline">Airbnb&apos;s Greater Noida page</a> lists about 3,340 rentals, of which around 3,250 have Wi-Fi and 330 have a pool (checked December 2026). For a longer family or group stay, our guide to an <Link href="/blogs/airbnb-in-noida-for-family" className="underline">Airbnb in Noida for family</Link> compares the Noida and Greater Noida sectors.
        </p>

        <Table headers={["Area", "Typical stays", "Drive to terminal (estimate)", "Best for / watch out"]} rows={areaRows} />

        <p className="mb-8">
          Closer in, choice drops quickly. <a href="https://www.booking.com/airport/in/dxn.html" target="_blank" rel="noopener noreferrer" className="underline">Booking.com&apos;s list for the airport</a> shows small hotels in Jewar about 3.2 miles (5 km) away and studios around Dankaur about 9–10 miles (14–16 km) away. Many of these had five reviews or fewer when we checked, so read every review and message the host before you pay.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          How far is “near Jewar airport” in a listing title?
        </h3>

        <p className="mb-8">
          It can mean almost anything. One Greater Noida listing on Airbnb describes itself as 35 km from the airport. Hosts may not share the full address before you book, so ask for the sector or nearest landmark and check the drive to “Noida International Airport” at the hour you will travel. Be careful with studios advertised as near Noida Expo Mart or the Expressway: they can be good stays, but they are not next to the runway.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Do You Really Need to Stay Near the Airport?
        </h2>

        <p className="mb-8">
          Only for some flights. Jewar is a small operation so far: the airport&apos;s vice chairman said on 6 December 2026 that it had grown from about 5 to 16 destinations, with <a href="https://thenewsmill.com/2026/12/noida-airport-reports-steady-rise-in-daily-flights-since-june/" target="_blank" rel="noopener noreferrer" className="underline">about 40 aircraft movements a day</a>. Many departures are in the daytime. For example, the first IndiGo option to Mumbai <a href="https://www.ixigo.com/cheap-flights/noida-mumbai-dxn-bom" target="_blank" rel="noopener noreferrer" className="underline">shown by ixigo for 9 December</a> leaves at 08:00.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Stay the night if</strong> you fly before about 9 AM from Delhi, Gurgaon, Faridabad (see our <Link href="/blogs/airbnb-in-faridabad" className="underline">Airbnb in Faridabad guide</Link> for the Faridabad–Jewar link) or Ghaziabad, or you are travelling with small children or older parents in fog season.</li>
          <li><strong>Stay the night if</strong> you land in the evening and your onward drive is long, such as to Agra (see <Link href="/blogs/where-to-stay-in-agra" className="underline">where to stay in Agra</Link>), Aligarh or a wedding in western UP.</li>
          <li><strong>Skip it if</strong> you live in Greater Noida or along the Noida Expressway, or your flight leaves after about 11 AM.</li>
          <li><strong>Skip it if</strong> you are really flying from Delhi. See our guide to an <Link href="/blogs/airbnb-near-delhi-airport" className="underline">Airbnb near Delhi airport</Link> instead.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Should You Leave for an Early Flight From Jewar?
        </h2>

        <p className="mb-8">
          For a 5:50 AM flight, plan to leave Greater Noida by about 2:45 AM in fog season, and Gurgaon by about 1:05 AM. We used 5:50 AM because it was the <a href="https://magnify.club/flights/noida-airport/" target="_blank" rel="noopener noreferrer" className="underline">earliest regular departure in Magnify&apos;s schedule data</a> for 8 October to 4 November 2026, an IndiGo flight to Lucknow. Your own flight time may be different, so shift the table to match.
        </p>

        <Table headers={["Starting from", "Clear-road drive", "With fog buffer", "Leave by"]} rows={leaveRows} />

        <p className="mb-8 text-base text-gray-500">
          How we worked it out: reach the terminal two hours before departure (3:50 AM), then subtract the drive with our own fog buffer of 15–30 minutes. Drives from Greater Noida, Noida, Connaught Place and Gurgaon are from <a href="https://www.trivenicabs.in/blog/jewar-noida-airport-routes-pickup-zones-distance-cheatsheet" target="_blank" rel="noopener noreferrer" className="underline">Triveni Cabs&apos; route table</a> (updated November 2026); the Jewar and Dankaur drives are our estimates. In very dense fog, allow more.
        </p>

        <p className="mb-8">
          The road will be slower too. Last winter, police <a href="https://theprint.in/india/max-speed-capped-at-75-kmph-on-noida-greater-noida-yamuna-expressways-in-view-of-winter-fog/2805140/" target="_blank" rel="noopener noreferrer" className="underline">cut the Yamuna Expressway limit for cars from 100 to 75 km/h</a> from 15 December 2025 to 15 February 2026. We had not found this winter&apos;s official order when we published, but plan for the same cap and follow the signs on the road.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do You Get From Your Airbnb to Noida Airport?
        </h2>

        <p className="mb-8">
          By cab or car for an early flight, because buses start too late. The Tribune reported in November that there is <a href="https://www.tribuneindia.com/news/india/eight-months-on-jewar-awaits-1st-international-flight/" target="_blank" rel="noopener noreferrer" className="underline">no direct metro or rail link</a> to the airport. Here is what works at which hour:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Airport taxi:</strong> the airport&apos;s electric taxis <a href="https://www.niairport.in/en/passengers/transport/transport/airport-taxi" target="_blank" rel="noopener noreferrer" className="underline">run 24/7 with fixed fares and no surge pricing</a>, and are booked through the NIA taxi app. They wait at the arrivals kerb. If you want one to collect you from your stay, check in the app first.</li>
          <li><strong>Uber, Ola and Rapido:</strong> these drop at the departures forecourt but pick up from marked zones in the car park, not the arrivals kerb. Before dawn, drivers may cancel long trips, so schedule early and keep a second number.</li>
          <li><strong>City electric bus:</strong> the <a href="https://nia-bus-schedule.netlify.app/" target="_blank" rel="noopener noreferrer" className="underline">airport-branded bus schedule</a> shows buses from the city reaching the airport from 6 AM and leaving it between 9 AM and 10 PM, with fares of ₹20–₹50. That is no help for a 5:50 AM flight. Times are marked as indicative.</li>
          <li><strong>Metro plus cab:</strong> take the Aqua Line to Greater Noida the evening before, sleep there, and use a cab only for the last stretch.</li>
          <li><strong>Own car:</strong> the Jewar toll plaza charges <a href="https://www.indiatvnews.com/business/news/no-toll-fee-for-locals-at-jewar-toll-plaza-from-september-17-greater-noida-to-agra-here-s-how-to-avail-benefits-2026-09-04-1053319" target="_blank" rel="noopener noreferrer" className="underline">₹120 for a car</a> (India TV, September 2026), though whether you cross it depends on your exit. Ask your host if you can leave the car with them.</li>
        </ul>

        <p className="mb-8">
          One road to watch: the interchange joining the Yamuna Expressway and the Eastern Peripheral Expressway was <a href="https://newsd.in/yamuna-expressway-epe-interchange-to-open-in-december-travel-to-jewar-airport-to-get-faster/" target="_blank" rel="noopener noreferrer" className="underline">expected to open in the last week of December 2026</a>. It should save roughly 15–25 minutes for people coming from Ghaziabad, Meerut or Sonipat. Check that it is open before you rely on it.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Happens If Fog Delays Your Flight From Jewar?
        </h2>

        <p className="mb-8">
          Expect some risk this winter, and do not count on Airbnb to refund you for it. CAT III certification lets suitably equipped planes and trained crews land in very low visibility. Some guides say Jewar already has it, but on 6 December 2026 the airport&apos;s vice chairman said certification was <a href="https://thenewsmill.com/2026/12/noida-international-airport-to-launch-international-flights-early-2026/" target="_blank" rel="noopener noreferrer" className="underline">still a work in progress</a>. Delhi&apos;s IGI runways are already <a href="https://gpsbaba.com/travel-news/fog-season-flight-delays-advisory/" target="_blank" rel="noopener noreferrer" className="underline">CAT III compliant</a>.
        </p>

        <p className="mb-8">
          On the Airbnb side, the <a href="https://www.airbnb.com/help/article/1320" target="_blank" rel="noopener noreferrer" className="underline">Major Disruptive Events Policy</a> lists flight cancellations and other transport disruptions as not covered. The host&apos;s own cancellation policy decides your refund. These are the cut-offs for stays under 28 nights, from <a href="https://www.airbnb.co.in/help/article/475" target="_blank" rel="noopener noreferrer" className="underline">Airbnb&apos;s Help Centre</a>:
        </p>

        <Table headers={["Policy", "Refund if you cancel", "For a fog-season flight"]} rows={policyRows} />

        <p className="mb-8">
          You can also cancel free within 24 hours of confirmation, but only if you booked at least 7 days before check-in. Even a Flexible policy will not give a full refund if the airline cancels on the same day, so message the host quickly and ask to move the date. Keep the airline&apos;s message as proof for a goodwill request or an insurance claim.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does a Stay Near Noida Airport Cost?
        </h2>

        <p className="mb-8">
          Budget around ₹2,000–₹4,000 a night for a good studio or 1 BHK (our estimate). Airbnb&apos;s Greater Noida page shows average prices from ₹1,669 in June to ₹2,226 in November, with December at ₹2,133. Cleaning fees and taxes can push your total higher, and big exhibitions at India Expo Mart can raise rates.
        </p>

        <Table headers={["Item", "Typical cost"]} rows={costRows} />

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Is it cheaper to stay over or take a cab from home?
        </h3>

        <p className="mb-8">
          From Gurgaon, the two can cost about the same. A direct cab is listed at ₹3,200–₹4,000. A ₹2,000–₹3,000 studio in Greater Noida plus a ₹900–₹1,200 morning cab comes to ₹2,900–₹4,200, plus your metro fare the evening before. From Noida, a direct cab is usually cheaper. So the real gain is sleep and a smaller fog risk, not money.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Can You Check In Late or Leave at 3 AM?
        </h2>

        <p className="mb-8">
          Leaving early is easy; arriving late needs the host&apos;s agreement. Airbnb says check-in defaults to <a href="https://www.airbnb.co.in/help/article/3431" target="_blank" rel="noopener noreferrer" className="underline">3 PM and checkout to 11 AM</a> unless the listing says otherwise, and hosts may charge for early check-in. Many Greater Noida flats are inside gated societies, so the guard matters as much as the host.
        </p>

        <p className="mb-8">
          Send the host this message before you book:
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li>Which sector or landmark is it near, and how long is the drive to Noida International Airport at 3 AM?</li>
          <li>Is there self check-in, or will someone be awake if I arrive at 11 PM?</li>
          <li>Will the society gate let a cab in at 3 AM, and which gate should the driver use?</li>
          <li>What ID do you need from each guest, and does the society need names in advance?</li>
          <li>Is there a geyser, a room heater and power backup?</li>
          <li>Can I leave my car there while I travel, and what does it cost?</li>
          <li>If my flight is cancelled, can I move the booking to another date?</li>
        </ol>

        <p className="mb-8">
          If a host asks you to pay by UPI outside Airbnb, stop there. Our guide to <Link href="/blogs/fake-airbnb-listing-scams-delhi-ncr" className="underline">fake Airbnb listing scams in Delhi NCR</Link> shows what to check.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Can You Connect Between Delhi Airport and Noida Airport?
        </h2>

        <p className="mb-8">
          You can, but treat it as two separate trips. The airports are roughly 72–85 km apart by road, and <a href="https://www.happyfares.in/blog/jewar-noida-international-airport-dxn-complete-guide-2026/" target="_blank" rel="noopener noreferrer" className="underline">published guides</a> put the drive at about 90–110 minutes without fog or heavy traffic. If your flights are on separate tickets, a night in between is the safer plan. Stay near whichever airport your second flight leaves from.
        </p>

        <p className="mb-8">
          Check the code on your ticket: DXN is Noida, DEL is Delhi. Jewar had no international passenger flights as of early December 2026, though <a href="https://www.millenniumpost.in/delhi/noida-airport-eyes-international-flight-ops-from-feb-2027-684473" target="_blank" rel="noopener noreferrer" className="underline">Millennium Post reported February 2027 as likely</a>. You may also see a new name: the UP cabinet approved renaming it Narendra Modi International Airport, Noida-Jewar, in October 2026.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Flying Guests in for a Wedding or Family Function?
        </h2>

        <p className="mb-8">
          Jewar works well when the function is in Greater Noida, on the Yamuna Expressway or in western UP. Put guests near the venue rather than the airport, and send one pre-booked car per flight. Our guides to a <Link href="/blogs/farmhouse-in-greater-noida-for-party" className="underline">farmhouse in Greater Noida</Link> and <Link href="/blogs/wedding-guest-accommodation-delhi-ncr" className="underline">wedding guest accommodation in Delhi NCR</Link> cover the rest.
        </p>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book farmhouses, villas, apartments and venues for stays, private celebrations, weddings and corporate events. Share your dates, flight times and group size, and we can help you look for a stay that fits.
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
            Flying Through Jewar or Hosting Guests Who Are?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your dates, flight time and group size. Effortless Events
            can help you look for an apartment for a short stay or a villa for
            the whole family in Delhi NCR.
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
