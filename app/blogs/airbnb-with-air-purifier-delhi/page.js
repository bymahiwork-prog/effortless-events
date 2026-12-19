import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Airbnb with Air Purifier in Delhi: Winter Smog Stay Guide",

  description:
    "Need an Airbnb with air purifier in Delhi this smog season? See purifier size by room, heater and window checks, winter costs and what to ask the host.",

  keywords: [
    "Airbnb with air purifier in Delhi",
    "where to stay in Delhi during pollution",
    "Delhi pollution travel tips for tourists",
    "hotel with air purifier in Delhi",
    "is it safe to visit Delhi in winter pollution",
    "air purifier size for a hotel room",
  ],

  alternates: { canonical: "/blogs/airbnb-with-air-purifier-delhi" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Airbnb with Air Purifier in Delhi: Winter Smog Stay Guide",

    description:
      "How to pick a Delhi Airbnb with clean indoor air in smog season: purifier size by room, window and heater checks, winter prices and what to ask the host.",

    images: ["/hp-11.webp"],
  },
};

const faqs = [
  {
    q: "Do Airbnbs in Delhi have air purifiers?",
    a: "Some do, and in winter a few Delhi hosts now put \"Air Purifier\" in the listing title. Purifiers are not among the popular amenities Airbnb's Delhi page highlights, so search the listing text and photos, then ask the host in the Airbnb chat how many units there are and which rooms they are in.",
  },
  {
    q: "Is it safe to visit Delhi in December or January because of pollution?",
    a: "Many people still visit, but air quality is often Poor or Very Poor from late October to February. Plan for it: check the AQI each morning, wear an N95 or KN95 mask outdoors, keep outdoor plans to the middle of the day and sleep in a room with a purifier. People with asthma, heart or lung conditions should ask their doctor first.",
  },
  {
    q: "What size air purifier do I need for a hotel or Airbnb room?",
    a: "The US EPA suggests a clean air delivery rate (CADR) of at least 65 cfm for a 100 sq ft room and 130 cfm for 200 sq ft, with 8-foot ceilings. A typical 12×12 ft Delhi bedroom (about 144 sq ft) needs roughly 95 cfm, or about 160 m³/h as Indian boxes often show it (our conversion).",
  },
  {
    q: "Which area of Delhi has the least pollution to stay in?",
    a: "No area is clean in smog season: the whole city shares the same air, and readings swing station by station and hour by hour. Pick a stay for its building instead: an upper floor away from a main road, well-sealed windows and a purifier in the bedroom matter more than the neighbourhood.",
  },
  {
    q: "Is Gurgaon or Noida less polluted than Delhi in winter?",
    a: "Not reliably. Gurgaon, Noida, Ghaziabad and Faridabad sit in the same airshed, GRAP curbs apply across Delhi NCR, and IMD's fog warnings cover the whole region. If you want genuinely cleaner air for a work week, you need to leave the plains, for example for a hill stay.",
  },
  {
    q: "Should I bring my own air purifier to Delhi?",
    a: "Doctors differ. In an Outlook Traveller report (December 2025) one pulmonologist recommended compact purifiers for winter stays, while another said masks and less time outdoors may be enough for a short trip. For a long stay, with children or with a lung condition, a purifier you know works is worth the space.",
  },
  {
    q: "What if the heater or air purifier in my Airbnb is not working?",
    a: "Message the host in the Airbnb chat at once, with photos or a video. Airbnb's AirCover for guests names heating that does not work in winter and a missing major advertised amenity as covered issues, and asks guests to report within 72 hours of discovery. Airbnb may rebook you or give a full or partial refund.",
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
  ["When is smog season?", "Late October to February; worst stretches usually in November, December and early January"],
  ["Recent readings", "Delhi averaged AQI 277 (Poor) on 7 Dec 2026 under GRAP Stage II; about 250 on 18 Dec and 231 on 19 Dec 2026, with hotspots above 450"],
  ["Most important room feature", "A HEPA purifier sized for the bedroom, running with windows shut"],
  ["Next most important", "Sealed windows, a safe electric heater, an upper floor away from a main road"],
  ["Average Airbnb price in Delhi", "About ₹3,141 (Dec), ₹2,956 (Jan), ₹3,048 (Feb) a night on Airbnb's Delhi page, vs ₹2,587 in May–Jun"],
  ["Is Gurgaon or Noida cleaner?", "Not reliably; same airshed, same GRAP stage"],
  ["Three questions for the host", "How many purifiers and in which rooms? When was the filter changed? What heating is there?"],
];

const aqiRows = [
  ["0–50", "Good", "Normal plans"],
  ["51–100", "Satisfactory", "Normal plans"],
  ["101–200", "Moderate", "Fine for most; sensitive guests limit long outdoor exertion"],
  ["201–300", "Poor", "Mask outdoors; purifier on in the room; daytime sightseeing"],
  ["301–400", "Very Poor", "Short outdoor trips only; indoor plans; keep windows shut"],
  ["401–500", "Severe", "Stay in; reschedule outdoor plans; follow official advisories"],
];

const checkRows = [
  [
    "Purifier in the bedroom",
    "You spend 8+ hours a night there",
    "One unit per bedroom, not one for the whole flat",
  ],
  [
    "Sized for the room",
    "A small unit in a big room barely helps",
    "Model name or CADR; room size in feet or metres",
  ],
  [
    "HEPA filter, no ozone",
    "HEPA catches fine particles; ozone generators add a pollutant",
    "Avoid 'ozone' or 'ioniser-only' machines; ask when the filter was last changed",
  ],
  [
    "Sealed windows and doors",
    "Gaps let smog straight back in",
    "Photos of windows; draught gaps; a door to the balcony that shuts tight",
  ],
  [
    "Safe heating",
    "You will keep windows shut all night",
    "Electric oil-filled radiator, fan heater or AC heat mode; never coal or wood indoors",
  ],
  [
    "Location in the building",
    "Ground-floor flats on busy roads get more traffic exhaust",
    "Floor number; distance from a main road or construction site",
  ],
  [
    "Kitchen exhaust",
    "Cooking smoke adds to indoor particles",
    "A working chimney or exhaust fan",
  ],
  [
    "No smoking inside",
    "Smoke defeats the purifier",
    "House rules on smoking, incense and candles",
  ],
];

const costRows = [
  ["Studio or 1BHK flat with one purifier", "₹2,500–₹5,000", "Couples, solo travellers"],
  ["2BHK flat with a purifier in each bedroom", "₹4,500–₹9,000", "Families of 3–5"],
  ["Serviced apartment or premium flat (purifiers in every room, sealed windows)", "₹6,000–₹14,000", "Long stays, older guests, babies"],
  ["Hotel room with a purifier on request", "Varies widely by hotel", "Short stays, one or two people"],
  ["Your own compact purifier (one-off, optional)", "Roughly ₹6,000–₹20,000 to buy", "Long stays, families with a lung condition"],
];

const sizeRows = [
  ["10×10 ft (100 sq ft)", "Small single room", "65 cfm", "about 110 m³/h"],
  ["12×12 ft (about 144 sq ft)", "Typical Delhi bedroom", "about 95 cfm", "about 160 m³/h"],
  ["15×13 ft (about 200 sq ft)", "Large bedroom or studio", "130 cfm", "about 220 m³/h"],
  ["20×15 ft (300 sq ft)", "Living room or open-plan studio", "195 cfm", "about 330 m³/h"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="airbnb-with-air-purifier-delhi"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-19"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/hp-11.webp"
          width={750}
          height={500}
          fetchPriority="high"
          decoding="async"
          alt="Airbnb with air purifier in Delhi: the living room of a furnished Delhi Airbnb flat with sofas and a bedroom beyond, closed up for a smoggy winter day"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Airbnb with Air Purifier in Delhi: How to Book Clean Indoor Air in Smog Season
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          If you are coming to Delhi between now and February, for a wedding, a family visit, an exam, a hospital appointment or a holiday, the air will probably be part of the trip. An Airbnb with an air purifier in Delhi gives you one room where you can breathe easier at night, but the word &quot;purifier&quot; on a listing does not tell you much. This guide explains what to look for, how big a purifier a room needs, the heater and window checks that matter just as much, what a winter night costs and what to ask the host before you pay.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            To book an Airbnb with an air purifier in Delhi, look for listings
            that name a purifier in the title or description, then confirm in
            the Airbnb chat that there is a HEPA unit in each bedroom, sized
            for the room, with a recently changed filter. Pair it with sealed
            windows and electric heating, and choose an upper floor away from
            a main road.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Airbnb with Air Purifier in Delhi at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8">
          Sources: AQI readings from <a href="https://thenewsmill.com/2026/12/delhi-enforces-grap-stage-ii-as-air-quality-index-improves-to-277/" target="_blank" rel="noopener noreferrer" className="underline">The News Mill (7 Dec 2026)</a> and <a href="https://dynamitenews.com/national/delhi-aqi-231-pollution-weather-alert-today-dense-fog" target="_blank" rel="noopener noreferrer" className="underline">Dynamite News (19 Dec 2026)</a>; prices from <a href="https://www.airbnb.co.in/delhi-india/stays/fireplace" target="_blank" rel="noopener noreferrer" className="underline">Airbnb&apos;s Delhi rentals page</a> (checked December 2026). Prices change daily, so treat them as a guide.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Bad Is Delhi&apos;s Air in Winter for Visitors?
        </h2>

        <p className="mb-6">
          Bad enough to plan around, most days from late October to February. <a href="https://skift.com/2026/11/11/delhis-smog-collides-with-indias-peak-tourism-season/" target="_blank" rel="noopener noreferrer" className="underline">Skift</a> reported in November 2026 that Delhi&apos;s US AQI hit 581 on 7 November, that IQAir puts the city&apos;s November average at about 365 over the past six years, and that some hotel guests have been postponing visits. The same report notes that October to March is also India&apos;s busiest season for foreign visitors, so smog and peak travel overlap.
        </p>

        <p className="mb-6">
          December has been patchy rather than steady. On 7 December 2026 the city average was 277 (Poor) with GRAP Stage II in force across Delhi NCR, yet 14 stations were in the Very Poor band and three were Moderate, from Sirifort at 382 to Burari at 186. By 19 December the average was about 231, but Ansal Villas read 467 and IMD had issued a dense-fog warning for Delhi, Noida, Ghaziabad, Faridabad and Gurugram. The takeaway: one city number hides big local and hourly swings, so your room matters more than the forecast.
        </p>

        <p className="mb-6">
          India reports air on the CPCB&apos;s six-band index (bands as summarised by <a href="https://www.businesstoday.in/latest/trends/photo/delhis-aqi-explained-what-the-six-pollution-categories-mean-and-why-a-city-average-may-miss-local-differences-564000-2026-10-27" target="_blank" rel="noopener noreferrer" className="underline">Business Today, October 2026</a>). Here is a simple way to turn each band into a travel plan. The &quot;what to do&quot; column is our practical suggestion, not official medical advice:
        </p>

        <Table headers={["AQI (India)", "Band", "What to do on a trip"]} rows={aqiRows} />

        <p className="mb-8">
          For scale, the WHO&apos;s 2021 guideline for fine particles (PM2.5) is 15 µg/m³ over 24 hours (<a href="https://www.iqair.com/newsroom/2021-WHO-air-quality-guidelines" target="_blank" rel="noopener noreferrer" className="underline">IQAir summary</a>), while India&apos;s daily limit is 60 µg/m³, per the Skift report above. Note that apps using the US AQI scale show bigger numbers than CPCB for the same air, so compare like with like.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do You Find an Airbnb with an Air Purifier in Delhi?
        </h2>

        <p className="mb-6">
          Search the listing text, not just the filters. Purifiers are not among the popular amenities Airbnb&apos;s Delhi page highlights (it shows things like kitchen, Wi-Fi, pool, parking and air conditioning), but some Delhi hosts now put &quot;Air Purifier&quot; at the start of the listing title in winter, for example a few South Delhi flats in Greater Kailash. Others mention it only in the description or show it in a photo.
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li><strong>Search your dates and area,</strong> then scan titles and photos for a purifier.</li>
          <li><strong>Open the description</strong> and use your browser&apos;s find tool for &quot;purifier&quot;, &quot;HEPA&quot; or &quot;air&quot;.</li>
          <li><strong>Read recent winter reviews</strong> (November–February) for mentions of air, heating, draughts or smells.</li>
          <li><strong>Message the host before you book</strong> with the questions further down, and keep the answers in the Airbnb chat.</li>
          <li><strong>Save the reply.</strong> If the purifier or heating is missing on arrival, that message is your evidence.</li>
        </ol>

        <p className="mb-8">
          Choosing the area too? Our guide to the <Link href="/blogs/best-area-to-stay-in-delhi-airbnb" className="underline">best area to stay in Delhi on Airbnb</Link> compares neighbourhoods by metro line and budget. In smog season, use it to shortlist an area, then pick the building with the checks below.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Size Air Purifier Does a Room Need?
        </h2>

        <p className="mb-6">
          A purifier works only if it is big enough for the room. The US EPA&apos;s <a href="https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home" target="_blank" rel="noopener noreferrer" className="underline">guide to air cleaners in the home</a> gives minimum clean air delivery rates (CADR) by room size for 8-foot ceilings: 65 cfm for 100 sq ft, 130 cfm for 200 sq ft and 195 cfm for 300 sq ft, and says to size up for higher ceilings. Many purifiers sold in India show CADR in m³/h instead, so we have added a rough conversion (1 cfm ≈ 1.7 m³/h):
        </p>

        <Table headers={["Room size", "Typical room", "Minimum CADR (EPA)", "Same in m³/h (our conversion)"]} rows={sizeRows} />

        <p className="mb-8">
          You will not always get the CADR from a host, but you can ask for the model name and look it up. The EPA also advises avoiding air cleaners that deliberately produce ozone (some ionisers and &quot;plasma&quot; units can), keeping the unit clear of curtains, and putting it in the room you spend most time in. It notes that the longer a purifier runs, and the higher the fan speed, the more air it filters, so leave it on with the door and windows shut while you sleep.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Check Besides the Purifier?
        </h2>

        <p className="mb-6">
          A purifier in a draughty room next to a busy road is fighting a losing battle. These are the checks we would make for any winter stay in Delhi NCR:
        </p>

        <Table headers={["Check", "Why it matters", "What to ask or look for"]} rows={checkRows} />

        <p className="mb-8">
          Heating needs special care because you will keep the windows shut. Never use a coal angithi or any open flame in a closed room: carbon monoxide from angithis in closed rooms has killed people in Delhi NCR in past winters. Our guide to an <Link href="/blogs/airbnb-farmstay-near-delhi" className="underline">Airbnb farmstay near Delhi</Link> covers the bonfire and angithi rules and the safe alternatives in detail.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does a Smog-Ready Airbnb in Delhi Cost?
        </h2>

        <p className="mb-6">
          Winter is high season in Delhi, so expect to pay a little more than in summer. Airbnb&apos;s Delhi page shows average nightly prices of about ₹3,141 in December, ₹2,956 in January and ₹3,048 in February, against ₹2,587 in May and June. A flat with a purifier in every bedroom and good windows tends to sit at the upper end of what you would otherwise pay. The ranges below are our estimates for a winter night in Delhi, before Airbnb&apos;s service fee and taxes:
        </p>

        <Table headers={["Stay type", "Typical winter night (estimate)", "Best for"]} rows={costRows} />

        <p className="mb-8">
          Not sure whether a hotel would be simpler? Our guide to <Link href="/blogs/airbnb-vs-hotel-delhi" className="underline">Airbnb vs hotel in Delhi</Link> compares value by group size. For smog season specifically, Outlook Traveller noted that most premium hotels provide purifiers but advised guests to confirm before arrival that the room&apos;s unit actually works, which is the same advice we give for an Airbnb.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Is Gurgaon, Noida or a Farm Stay Less Polluted Than Delhi?
        </h2>

        <p className="mb-6">
          Not in any reliable way. Gurgaon, Noida, Ghaziabad and Faridabad share Delhi&apos;s airshed, GRAP stages are declared for the whole of Delhi NCR, and the same fog and still winds trap pollution across the region. A farm stay on the city edge can feel fresher in the afternoon sun, but it often has draughtier rooms and fewer purifiers, so check it just as carefully.
        </p>

        <p className="mb-8">
          If your aim is to get away from the smog for a week of work, you need to leave the plains, not just the city. Our guide to a <Link href="/blogs/workation-villa-near-delhi" className="underline">workation villa near Delhi</Link> compares NCR villas honestly with hill stays on air, Wi-Fi and cost.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Ask the Host Before Booking?
        </h2>

        <p className="mb-6">
          Copy these into the Airbnb chat. Clear written answers protect you if something is missing when you arrive:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>How many air purifiers are there, and which rooms are they in?</li>
          <li>What model are they, and when was the filter last changed?</li>
          <li>Do the windows and balcony door close tightly? Any gaps or broken seals?</li>
          <li>What heating is provided in each bedroom: AC heat mode, oil-filled radiator or fan heater?</li>
          <li>Is there power backup if the electricity goes off at night?</li>
          <li>Which floor is the flat on, and is it on a main road or near a construction site?</li>
          <li>Is smoking, incense or candle use allowed inside?</li>
          <li>Is there a working kitchen chimney or exhaust fan?</li>
          <li>Is the hot water geyser in good order for winter showers?</li>
          <li>Can I check in early if my flight or train is delayed by fog?</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What If the Purifier or Heater Doesn&apos;t Work?
        </h2>

        <p className="mb-6">
          Tell the host straight away in the Airbnb chat, with a photo or short video. <a href="https://www.airbnb.com/help/article/3218" target="_blank" rel="noopener noreferrer" className="underline">AirCover for guests</a> lists &quot;the heating is not working in winter&quot; and a missing major advertised amenity among the problems it covers, and asks guests to notify the host within 72 hours of discovering the issue. If the host cannot fix it, contact Airbnb; it will first try to find you a comparable place and otherwise give a full or partial refund. Minor problems are not covered, and whether a single missing purifier counts as &quot;major&quot; is Airbnb&apos;s call, which is one more reason to get the host&apos;s promise in writing before you book.
        </p>

        <p className="mb-8">
          This protection only applies to stays booked and paid on Airbnb. Paying a host directly on WhatsApp for a &quot;cheaper&quot; rate removes it; Airbnb&apos;s <a href="https://www.airbnb.com/help/article/199/paying-outside-airbnb" target="_blank" rel="noopener noreferrer" className="underline">off-platform payment rules</a> explain what hosts may and may not collect outside the app.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do You Plan a Smog Day in Delhi?
        </h2>

        <p className="mb-6">
          A few habits make a winter trip much easier. Doctors quoted by <a href="https://www.outlooktraveller.com/News/delhis-winter-smog-crisis-are-air-purifiers-now-carryon-essentials-for-travellers" target="_blank" rel="noopener noreferrer" className="underline">Outlook Traveller</a> recommend checking the AQI before going out, wearing an N95 or KN95 mask outdoors, keeping car windows closed and avoiding early-morning and late-evening outdoor plans. A sample day:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Morning:</strong> check the AQI at the station nearest you; keep windows shut and the purifier on; skip the dawn walk.</li>
          <li><strong>Late morning to mid-afternoon:</strong> outdoor sightseeing or errands, when sun and wind usually help most; mask on.</li>
          <li><strong>Evening:</strong> indoor plans such as museums, malls, restaurants or a movie night in.</li>
          <li><strong>Night:</strong> purifier on high for the first hour, then a quieter setting; heater on a timer; door shut.</li>
          <li><strong>Travel days:</strong> leave extra time for fog, especially for early flights and trains.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Who Should Take the Most Care?
        </h2>

        <p className="mb-8">
          Babies, older relatives, pregnant guests and anyone with asthma, COPD or heart disease feel bad air sooner. For them, book a flat with a purifier in every bedroom, avoid ground-floor rooms on main roads and ask a doctor before the trip about masks and medicines. Families coming for a long hospital stay can also read our guide to <Link href="/blogs/where-to-stay-near-aiims-delhi" className="underline">where to stay near AIIMS Delhi</Link>.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Smog-Season Airbnb Checklist
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Listing names a purifier, and the host confirms one in each bedroom in writing.</li>
          <li>Model or CADR matches the room size; HEPA filter; no ozone generator.</li>
          <li>Windows and balcony doors seal properly.</li>
          <li>Electric heating in bedrooms; no coal, wood or open flame indoors.</li>
          <li>Upper floor, away from a main road or building site if possible.</li>
          <li>No-smoking house rule; working kitchen exhaust.</li>
          <li>Power backup and hot water confirmed.</li>
          <li>N95 or KN95 masks packed; AQI app on your phone.</li>
          <li>Booked and paid on Airbnb, with screenshots of the host&apos;s answers.</li>
          <li>Fog buffer built into flight, train and check-in plans.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Effortless Events Can Help
        </h2>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book farmhouses, villas, apartments and venues for stays, parties and celebrations. If you are coming to Delhi this winter, we can shortlist stays and check purifiers, heating and house rules with the owner before you pay.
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
            Need a Smog-Ready Stay in Delhi NCR?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your dates, who is travelling and where you need to be.
            Effortless Events can help you find an apartment, villa or
            farmhouse across Delhi NCR and confirm purifiers, heating and house
            rules with the owner before you book.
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
