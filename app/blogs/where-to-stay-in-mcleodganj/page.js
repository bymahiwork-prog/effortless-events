import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Where to Stay in McLeodganj: Best Areas, Costs & Airbnb",

  description:
    "Where to stay in McLeodganj from Delhi: compare McLeodganj, Bhagsu, Dharamkot, Naddi and lower Dharamshala, with Airbnb costs, Triund rules and host tips.",

  keywords: [
    "where to stay in McLeodganj",
    "where to stay in Dharamshala",
    "McLeodganj vs Dharamkot vs Bhagsu",
    "Airbnb in McLeodganj",
    "Triund trek permission winter",
    "McLeodganj trip from Delhi",
  ],

  alternates: { canonical: "/blogs/where-to-stay-in-mcleodganj" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Where to Stay in McLeodganj: Best Areas, Costs & Airbnb",

    description:
      "Which part of McLeodganj and Dharamshala suits a family trip, a café weekend, a trek or a snow chase, what it costs this winter and what to ask a host before you book.",

    images: ["/hp-13.webp"],
  },
};

const faqs = [
  {
    q: "Which is the best area to stay in McLeodganj?",
    a: "For a first trip with family or elders, stay in or just below McLeodganj's main market, near Temple Road and Jogiwara Road, where taxis, food and the Dalai Lama Temple are a short walk away. Couples and friends who want cafés and a village feel usually pick Bhagsu or Dharamkot, and anyone who wants easy road access, bigger flats or a car-friendly stay picks lower Dharamshala.",
  },
  {
    q: "Is it better to stay in Dharamshala or McLeodganj?",
    a: "Stay in McLeodganj if you want the monasteries, cafés and Tibetan market on your doorstep and the trailheads close by. Stay in lower Dharamshala if you want wider roads, parking, larger apartments and an easier drive from Kangra airport. The two are linked by a 1.8 km ropeway that takes about five minutes, so you can visit one while staying in the other.",
  },
  {
    q: "Which is better to stay in, Bhagsu or Dharamkot?",
    a: "Bhagsu is closer to McLeodganj and the Bhagsunag waterfall, with more guest houses and cafés along the road, so it suits groups who want things nearby. Dharamkot sits higher and quieter above it, with homestays and long-stay rooms reached by steeper lanes. Both get snow sooner than McLeodganj in a cold spell, and Dharamkot's road is one of the first to close.",
  },
  {
    q: "Does it snow in McLeodganj in December or January?",
    a: "Snow usually settles in McLeodganj, Dharamkot and Naddi between late December and February, with January the likeliest month, per a December 2026 local guide. December is often dry, and lower Dharamshala mostly gets rain or hail rather than settled snow. Triund, higher up, usually holds snow from December to March.",
  },
  {
    q: "Can you do the Triund trek in winter?",
    a: "Only with permission. From 20 December 2026, Kangra's District Magistrate banned trekking at 2,500 metres and above until further orders, and the Triund, Kareri and Adi Himani Chamunda routes need prior approval from the Superintendent of Police, Kangra, The Tribune reported. Permission is not given during an IMD weather warning, and stranded trekkers can be billed for rescue.",
  },
  {
    q: "How many days are enough for McLeodganj?",
    a: "Plan at least two nights, and three if you can. The road trip from Delhi takes 10–11 hours, so a two-night trip by overnight bus gives you two full days for the monasteries, Bhagsu, Dharamkot and Naddi. A third night lets you add Norbulingka or a day in lower Dharamshala and keeps a spare day for weather.",
  },
  {
    q: "How do I reach McLeodganj from Delhi?",
    a: "Most people take an overnight Volvo or sleeper bus from Delhi, typically 10–12 hours. By car it is about 477 km and 10.5 hours via Ambala, Anandpur Sahib and Kangra, per Savaari. Flyers land at Kangra Airport at Gaggal, about 20 km away, and the nearest major railhead is Pathankot, about 90 km away.",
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
  ["Best all-round base", "McLeodganj's main market, around Temple Road and Jogiwara Road"],
  ["Cafés, homestays and a village feel", "Bhagsu, Upper Bhagsu or Dharamkot, just above McLeodganj"],
  ["Families with elders, cars or a big group", "Lower Dharamshala or a flat with road access and parking just below McLeodganj"],
  ["Best chance of snow", "Dharamkot, Upper Bhagsu and Naddi (about 2,000–2,100 m), from late December to February"],
  ["Trekkers", "Dharamkot or Bhagsu, closest to the Gallu Devi start of the Triund trail; winter permission needed"],
  ["From Delhi", "About 477 km and 10.5 hours by road; overnight buses 10–12 hours (estimate); flights to Kangra Airport at Gaggal"],
  ["Rough night rate (estimate)", "₹1,000–₹2,500 for a homestay room; ₹2,500–₹6,000 for a whole flat or cottage; ₹7,000–₹15,000+ for a large villa"],
  ["Busy dates ahead", "New Year week, Republic Day weekend (23–26 Jan), snowfall weekends, Losar (7 Feb), Valentine's weekend, Holi (22 Mar 2027) and May–June"],
];

const areaRows = [
  [
    "McLeodganj main market (Temple Road, Jogiwara Road, Bhagsu Road start)",
    "First-timers, families, monastery and market visits",
    "Hotels, guest houses and small flats near the main square, cafés and the Dalai Lama Temple",
    "Narrow one-way roads, little parking, crowds on holiday weekends",
  ],
  [
    "Bhagsu and Upper Bhagsu",
    "Friends, couples, cafés, the waterfall",
    "Guest houses, homestays and café-side rooms about 2 km from the main market (estimate)",
    "Busy road in peak season; upper lanes are steep with bags",
  ],
  [
    "Dharamkot",
    "Long stays, quiet, trekkers, yoga and meditation",
    "Homestays and long-stay rooms on the hill above Bhagsu",
    "Steep, narrow approach; one of the first roads to close in snow",
  ],
  [
    "Naddi",
    "Dhauladhar views and sunsets, a quieter base",
    "Cottages, small hotels and homestays on the ridge beyond Dharamkot",
    "Further from the market; icy road after snow",
  ],
  [
    "Jogiwara village and the Jogibara Road side",
    "Families who want McLeodganj but less noise",
    "Flats and homestays on the slope below the main market",
    "Steps and steep paths between houses",
  ],
  [
    "Lower Dharamshala (Kotwali Bazaar, Kachehri, Sidhpur side)",
    "Families with cars, big groups, airport arrivals",
    "Larger apartments, hotels and villas on wider roads, closer to Kangra Airport",
    "Less mountain feel; a ropeway or taxi ride up to McLeodganj",
  ],
  [
    "Khaniyara, Kharota and the valley villages",
    "Space, gardens and a car-based trip",
    "Village homes and villas in the Khaniyara valley, which Airbnb lists among its areas",
    "You drive for most meals and outings",
  ],
];

const travellerRows = [
  ["First trip with parents or grandparents", "McLeodganj main market or lower Dharamshala", "Short walks or easy taxis, food close by, fewer steps"],
  ["Friends' trip or a couple after cafés", "Bhagsu or Upper Bhagsu", "Cafés, waterfall and the market walkable from the room"],
  ["Trek, yoga or a long stay", "Dharamkot", "Quiet, close to trails; check Wi-Fi and heating"],
  ["Snow play and views", "Naddi, Dharamkot or Upper Bhagsu", "Higher, so snow comes sooner and stays longer"],
  ["Big group with two or three cars", "A villa in lower Dharamshala or the Khaniyara valley", "Parking, lawns and one kitchen for everyone"],
  ["Short trip by air", "Lower Dharamshala or the Sidhpur side", "Closer to Kangra Airport, with the ropeway up to McLeodganj"],
];

const dateRows = [
  ["Thu 31 Dec 2026 – Sun 3 Jan 2027", "New Year week", "Highest prices; cafés and roads busiest"],
  ["January", "Most likely month for snow in town", "Snow weekends fill Dharamkot and Naddi first"],
  ["Sat 23 – Tue 26 Jan 2027", "Republic Day long weekend", "Delhi NCR crowds; book two to three weeks ahead"],
  ["Sun 7 Feb 2027", "Losar (Tibetan New Year)", "Festive week in McLeodganj; check the local calendar"],
  ["Sat 13 – Sun 14 Feb 2027", "Valentine's weekend", "Couples' cottages and café-side rooms fill up"],
  ["Sun 21 – Mon 22 Mar 2027", "Holi", "Spring weekend; Triund may still hold snow"],
  ["May – June", "Summer peak", "Busiest and dearest months on Airbnb"],
];

const costRows = [
  ["Stay (2 nights)", "₹2,500–₹6,000 (homestay room)", "₹6,000–₹14,000 (whole flat or cottage)"],
  ["Airbnb service fee and taxes", "Shown at checkout", "Shown at checkout"],
  ["Delhi–McLeodganj return (bus, or fuel and tolls)", "₹2,500–₹6,000", "₹9,000–₹14,000"],
  ["Food and cafés", "₹3,000–₹6,000", "₹7,000–₹12,000"],
  ["Local taxis, ropeway and outings", "₹1,500–₹4,000", "₹4,000–₹8,000"],
  ["Rough total before fees", "₹9,500–₹22,000", "₹26,000–₹48,000"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="where-to-stay-in-mcleodganj"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-26"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/hp-13.webp"
          width={384}
          height={512}
          fetchPriority="high"
          decoding="async"
          alt="Where to stay in McLeodganj: the living room of a furnished whole-flat Airbnb with a red sofa, a TV wall and a bedroom beyond, the kind of flat families book in lower Dharamshala"
          className="w-full max-w-sm mx-auto rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Where to Stay in McLeodganj: Best Areas, Airbnb Costs and Tips for a Trip From Delhi
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          Where to stay in McLeodganj depends on what you came for: the monasteries and Tibetan market, the cafés of Bhagsu and Dharamkot, the snow on the ridge at Naddi, or an easy family base in lower Dharamshala. These places sit only a few kilometres apart but feel very different, and in winter the higher lanes are the first to ice up. With New Year, the Republic Day weekend and the January snow season ahead, and a new winter permission rule for the Triund trek, this guide compares the main areas with rough Airbnb costs, Delhi travel options and the questions to ask a host.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For a first trip from Delhi NCR with family, stay in or just below
            McLeodganj&apos;s main market, near the Dalai Lama Temple, taxis
            and food. Couples and friends who want cafés pick Bhagsu or
            Dharamkot. Snow chasers stay higher at Naddi or Dharamkot, and
            families with a car or a big group pick a flat or villa in lower
            Dharamshala and ride the ropeway up.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          McLeodganj Stay Guide at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Night rates, walking distances and budgets here are rough estimates for January to March 2027, not quotes. Airbnb counts and prices come from Airbnb&apos;s Dharamshala and McLeodganj pages as shown in late 2026; Airbnb rules are linked to its Help Centre, and trek rules, travel times and news to the pages they come from.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Area Is Best to Stay in McLeodganj?
        </h2>

        <p className="mb-6">
          The best area to stay in McLeodganj depends on whether you want to be near the market, the cafés, the snow or the road. Airbnb&apos;s <a href="https://www.airbnb.co.in/dharamshala-india/stays" target="_blank" rel="noopener noreferrer" className="underline">Dharamshala page</a> lists about 300 rentals with over 4,790 reviews and a 4.7 average rating, and suggests McLeodganj, Dharamkot and Bhagsu for cafés, hillside views and trails. Its separate <a href="https://www.airbnb.com/mcleod-ganj-dharamshala-india/stays" target="_blank" rel="noopener noreferrer" className="underline">McLeodganj page</a> shows about 130 rentals, also rated 4.7, with Jogiwara, Dharamkot, Kharota and the Khaniyara valley among the areas named.
        </p>

        <Table
          headers={["Area", "Best for", "What you find here", "Watch out for"]}
          rows={areaRows}
        />

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          McLeodganj main market: the easy base
        </h3>

        <p className="mb-6">
          The main market around Temple Road and Jogiwara Road puts the Dalai Lama Temple, the Tibetan market, cafés, pharmacies and taxi stands within a short walk. It is the simplest base for families and first-timers, and for anyone arriving tired off an overnight bus. The trade-off is narrow one-way roads, very little parking and crowds on holiday weekends, so ask the host where a car can stop.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Bhagsu and Dharamkot: cafés, homestays and quiet
        </h3>

        <p className="mb-6">
          Bhagsu, around the Bhagsunag temple and waterfall, is the livelier of the two, with guest houses and cafés along the road and in Upper Bhagsu. Dharamkot sits higher on the hill, quieter, with homestays that suit long stays, yoga courses and trekkers heading to Triund. Both have steep lanes, and in a cold spell the road to Dharamkot is one of the first to close, so check how close a taxi can drop you.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Naddi: views and the best chance of snow
        </h3>

        <p className="mb-6">
          Naddi is a ridge village beyond Dharamkot known for its view of the Dhauladhar range. At about 2,000–2,100 metres, Naddi, Dharamkot and Upper Bhagsu get snow first and keep it longest, per a <a href="https://onthehills.in/guides/snow-in-mcleodganj-dharamkot-dharamshala" target="_blank" rel="noopener noreferrer" className="underline">December 2026 local snow guide</a>. That makes it the base for snow, but also the one most likely to be cut off for a morning after heavy snow.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Lower Dharamshala: space, parking and the airport side
        </h3>

        <p className="mb-8">
          Lower Dharamshala, at about 1,450 metres, has wider roads, larger flats, hotels and villas, and is the closer side for Kangra Airport. It suits families with elders, groups with cars and anyone who wants a bigger apartment. The ropeway between Dharamshala and McLeodganj covers 1.8 km in about five minutes, so you are not cut off from the market; at its launch in January 2022 it cost ₹300 one way and ₹500 return, <a href="https://www.tribuneindia.com/news/himachal/himachal-cm-inaugurates-dharamsala-mcleodganj-ropeway-project-will-take-only-5-minutes-to-travel-distance-of-1-8-km-362687" target="_blank" rel="noopener noreferrer" className="underline">The Tribune reported</a>. Check the current fare and timings before you plan around it.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Area Suits Your Kind of Trip?
        </h2>

        <Table
          headers={["Trip", "Where to stay", "Why"]}
          rows={travellerRows}
        />

        <p className="mb-8">
          If you are choosing between hill towns, our guides on <Link href="/blogs/where-to-stay-in-manali" className="underline">where to stay in Manali</Link> and <Link href="/blogs/where-to-stay-in-shimla" className="underline">where to stay in Shimla</Link> compare those towns the same way. Shimla is a shorter drive from Delhi, and Manali is the bigger snow destination; McLeodganj sits between the two on travel time and is the calmer, café-and-monastery choice. Coming from Delhi by road or rail, many travellers break the trip in Punjab; our guide on <Link href="/blogs/where-to-stay-in-amritsar" className="underline">where to stay in Amritsar</Link> compares the Golden Temple area, Ranjit Avenue and Mall Road for that first stop.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Where to Stay in McLeodganj for Snow This Winter
        </h2>

        <p className="mb-6">
          For snow, stay high but keep a way down. Snow usually settles in McLeodganj, Dharamkot and Naddi between late December and February, with January the likeliest month, while December is often dry and lower Dharamshala mostly gets rain or hail, per the same local guide. Triund, at about 2,850 metres, usually holds snow from December to March.
        </p>

        <p className="mb-6">
          Holiday crowds come with or without snow. Over Christmas 2025, with no fresh snow in town, hotel bookings in Dharamshala and McLeodganj had already crossed 50% and hoteliers expected more for New Year, <a href="https://thenewzradar.com/dharamshala/no-snow-still-himachal-hill-stations-jam-packed-with-tourists-amid-christmas-new-year-cheer/" target="_blank" rel="noopener noreferrer" className="underline">The Newz Radar reported</a>. A snowfall weekend in January brings a second rush, and the higher villages fill first.
        </p>

        <p className="mb-8">
          What this means for your booking: families do best in the main market or lower Dharamshala, going up to Naddi for the day once roads are clear. Couples and friends who want to wake up to snow can book Dharamkot or Naddi, but should pick a host who will tell them about the road each morning. Choose a flexible cancellation policy, because Airbnb does not treat foreseeable weather as a reason for a penalty-free cancellation under its <a href="https://www.airbnb.co.in/help/article/2930" target="_blank" rel="noopener noreferrer" className="underline">Major Disruptive Events policy</a>.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Can You Trek to Triund This Winter?
        </h2>

        <p className="mb-6">
          Only with police permission. Kangra&apos;s District Magistrate banned trekking at 2,500 metres and above from 20 December 2026 until further orders, citing tourist safety, under the Disaster Management Act, <a href="https://www.uniindia.com/north-india/himachal-kangra-trekking-ban/273362" target="_blank" rel="noopener noreferrer" className="underline">UNI reported</a>. The rules for visitors, as <a href="https://www.tribuneindia.com/news/himachal/himachal-trek-without-permission-pay-your-rescue-bill" target="_blank" rel="noopener noreferrer" className="underline">The Tribune reported them</a>:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>The Triund, Kareri and Adi Himani Chamunda routes need prior permission from the Superintendent of Police, Kangra.</li>
          <li>Police check IMD Shimla forecasts first. No permission is given during an active weather warning, and a later warning cancels permission already granted.</li>
          <li>Every trekker or group must register with their route, contact numbers and expected return time. Check posts at trek starting points run from 5 AM to 5 PM.</li>
          <li>If unregistered trekkers leave the route, get stranded or are injured, the full cost of a private rescue can be charged to them.</li>
          <li>Hotels, homestays and guides are expected to pass these rules on, so ask your host to help with the paperwork if Triund is part of the plan.</li>
        </ul>

        <p className="mb-8">
          If the permission doesn&apos;t come through, the lower walks still work: Bhagsunag waterfall, the Dharamkot lanes and the Naddi viewpoint are all below the 2,500-metre line.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Should You Book a McLeodganj Stay?
        </h2>

        <Table
          headers={["Dates", "What's on", "What it means"]}
          rows={dateRows}
        />

        <p className="mb-8">
          The Republic Day weekend comes from 26 January 2027 falling on a Tuesday, and Holi 2027 falls on Monday 22 March, per <a href="https://hindutone.com/festivals/holi-2027/" target="_blank" rel="noopener noreferrer" className="underline">Hindutone</a>. <a href="https://www.officeholidays.com/holidays/india/losar" target="_blank" rel="noopener noreferrer" className="underline">OfficeHolidays</a> lists Losar on Sunday 7 February 2027; confirm local celebrations in McLeodganj nearer the date. Airbnb&apos;s Dharamshala page shows average nightly prices of about ₹3,622 in December, ₹3,436 in January and ₹3,065 in February, against about ₹3,993 in June, so late January and February are the cheaper winter weeks, and the real risk is availability on holiday and snow weekends.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does a McLeodganj Trip From Delhi Cost?
        </h2>

        <p className="mb-6">
          A two-night McLeodganj trip from Delhi typically costs about ₹9,500–₹22,000 for a couple travelling by bus, and ₹26,000–₹48,000 for a family of four in a whole flat with their own car, before Airbnb fees. These are our rough estimates for January–March 2027, not quotes:
        </p>

        <Table
          headers={["Cost line", "Couple (bus)", "Family of 4 (own car)"]}
          rows={costRows}
        />

        <p className="mb-8">
          Before you pay, read the cancellation rules in our guide to the <Link href="/blogs/airbnb-cancellation-policy-india" className="underline">Airbnb cancellation policy in India</Link>, because snow weeks are when plans change. Pay for the stay only on Airbnb: its <a href="https://www.airbnb.com/help/article/199/paying-outside-airbnb" target="_blank" rel="noopener noreferrer" className="underline">off-platform payments policy</a> allows only some optional extras, such as a bonfire or local transport, to be paid outside the app. Cheap stay deals pushed over WhatsApp on peak dates are a known scam pattern; our guide to <Link href="/blogs/fake-airbnb-listing-scams-delhi-ncr" className="underline">fake Airbnb listing scams</Link> lists the signs.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do You Get From Delhi to McLeodganj?
        </h2>

        <p className="mb-6">
          Most people from Delhi NCR take an overnight Volvo or sleeper bus, which typically takes 10–12 hours (our estimate) and drops you at McLeodganj or lower Dharamshala early in the morning. Ask the host whether early check-in is possible after the bus, or book the night before your arrival.
        </p>

        <p className="mb-6">
          By car, McLeodganj is about 477 km and roughly 10.5 hours from Delhi via Sonipat, Karnal, Ambala, Rupnagar, Anandpur Sahib, Nangal and Kangra, per <a href="https://www.savaari.com/blog/delhi/delhi-to-mcleodganj/" target="_blank" rel="noopener noreferrer" className="underline">Savaari</a>. Leave Delhi before dawn so the last hill stretch is in daylight.
        </p>

        <p className="mb-8">
          The fastest option is a flight to Kangra Airport at Gaggal, about 20 km from McLeodganj and around 45 minutes by taxi, per Savaari. The airport&apos;s runway is short, at 1,372 metres, and a long-planned extension is still contested, per <a href="https://en.wikipedia.org/wiki/Kangra_Airport" target="_blank" rel="noopener noreferrer" className="underline">Wikipedia</a>, so only small planes fly in; check the current Delhi schedule and book early for holiday weekends. The nearest major railhead is Pathankot, about 90 km away, and the Dhauladhar Express (14035) from Delhi takes about nine hours.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Questions to Ask a McLeodganj Host Before You Book
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Where exactly can a taxi or car drop us, and how many steps or how far is the walk with bags?</li>
          <li>Is there parking, and does the last stretch of road ice up or close after snow?</li>
          <li>Which rooms have heaters, how is hot water heated, and is there power backup?</li>
          <li>Are there extra blankets, and how reliable is the Wi-Fi in winter?</li>
          <li>Is the property registered with Himachal Tourism as a homestay or guest house?</li>
          <li>Can you help us apply for Triund permission, or suggest a registered guide?</li>
          <li>Is there café or market noise late at night?</li>
          <li>Can we check in early after an overnight bus?</li>
        </ul>

        <p className="mb-8">
          Declare every guest, including a driver; Airbnb asks hosts and guests to use a trip change for extra people, per its <a href="https://www.airbnb.com/help/article/1515/what-should-i-do-if-my-guest-wants-to-bring-extra-people" target="_blank" rel="noopener noreferrer" className="underline">extra guests guidance</a>. House rules shown at booking are what count, per its <a href="https://www.airbnb.co.in/help/article/4168" target="_blank" rel="noopener noreferrer" className="underline">house rules policy</a>, and its <a href="https://www.airbnb.co.in/help/article/2704/" target="_blank" rel="noopener noreferrer" className="underline">party rules</a> ban disruptive gatherings. Foreign guests should expect the host to collect details for the C-Form, per Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/1641" target="_blank" rel="noopener noreferrer" className="underline">India guest registration note</a>, and cancellation tiers are on the <a href="https://www.airbnb.co.in/help/article/475" target="_blank" rel="noopener noreferrer" className="underline">cancellation policies page</a>.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          McLeodganj Stay Booking Checklist
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Base chosen by trip type: main market, Bhagsu, Dharamkot, Naddi, Jogiwara, lower Dharamshala or the valley villages</li>
          <li>At least two nights booked, three if you want a spare weather day</li>
          <li>Dates checked against New Year, Republic Day weekend, snow weekends, Losar, Valentine&apos;s, Holi and summer peak</li>
          <li>Taxi drop point, steps and parking confirmed</li>
          <li>Heaters, hot water, blankets and power backup confirmed</li>
          <li>Triund permission sorted, or a lower walk planned instead</li>
          <li>Every guest declared, including a driver</li>
          <li>Cancellation cut-off saved; all stay payments on Airbnb</li>
          <li>Weather and road updates checked the night before any Naddi, Dharamkot or Triund day</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Booking a McLeodganj Trip With Help
        </h2>

        <p className="mb-8">
          When grandparents, two families or a big group of friends are going, it helps to have someone confirm the beds, heating, parking and the last stretch of road with the owner first. Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book apartments, villas, farmhouses and venues for stays, private celebrations, weddings and corporate events.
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
            Planning a McLeodganj Trip?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your dates, how many people are coming and what the trip
            is for. Effortless Events can help you find a stay for the trip,
            or a weekend getaway closer to Delhi NCR, and confirm the details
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
