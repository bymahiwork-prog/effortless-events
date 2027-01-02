import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Where to Stay in Bharatpur: Best Areas, Costs & Airbnb",

  description:
    "Where to stay in Bharatpur: the bird sanctuary gate, a farm stay, the old city or Agra? Compare bases by trip type, park timings, costs and Delhi trains.",

  keywords: [
    "where to stay in Bharatpur",
    "hotels near Bharatpur bird sanctuary",
    "Airbnb in Bharatpur",
    "Bharatpur farm stay",
    "Bharatpur bird sanctuary weekend from Delhi",
    "Keoladeo National Park timings and fees",
  ],

  alternates: { canonical: "/blogs/where-to-stay-in-bharatpur" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Where to Stay in Bharatpur: Best Areas, Costs & Airbnb",

    description:
      "Which part of Bharatpur suits a birding weekend, a family trip or a friends' group from Delhi NCR, what it costs this winter and what to check before you book.",

    images: ["/farmhouse04.webp"],
  },
};

const faqs = [
  {
    q: "Where is the best place to stay near Bharatpur Bird Sanctuary?",
    a: "Stay on the road outside the main gate of Keoladeo National Park, where guesthouses and mid-range hotels are a short walk or rickshaw ride from the entrance, so you can be inside at opening time. Families and groups who want space can book a farm stay a few kilometres out, and heritage lovers can stay in the old city near Lohagarh Fort or the Circuit House.",
  },
  {
    q: "What is the best time to visit Bharatpur Bird Sanctuary?",
    a: "November to February is the main season, when wintering ducks, geese, cranes and pelicans join the resident birds, and mornings are around 7–15°C, per a Nature inFocus park guide. Late December to mid-February is the peak for migrants; March is warmer with fewer ducks, and August to October is the breeding season for resident waterbirds.",
  },
  {
    q: "What are Keoladeo National Park's timings and entry fee?",
    a: "Guides list winter hours of about 6:30 AM to 5:30 PM from October to March, and about 6 AM to 6 PM in summer. Older guides put the entry fee at about ₹75–₹90 for Indian adults and ₹500–₹570 for foreigners, and Rajasthan raised park fees by about 10% from April 2026, so check the current rate card at the gate.",
  },
  {
    q: "How far is Bharatpur from Delhi and how do I get there?",
    a: "Bharatpur is about 185 km from Delhi by road, or four to five hours via the Yamuna Expressway and Mathura. By rail it is about 167–171 km, and the fastest trains from Hazrat Nizamuddin take about two hours, such as the Janshatabdi that leaves at 12:45 and arrives at 14:50, per ixigo. The park gate is about 2 km from the city.",
  },
  {
    q: "Is one day enough for Bharatpur Bird Sanctuary?",
    a: "A day trip from Delhi is possible by early train, but it leaves only a few hours in the park in the middle of the day, when birds are least active. One night is better: arrive in the afternoon for a late-light visit, then go back in at opening time next morning. Birders and photographers often stay two nights.",
  },
  {
    q: "Can I take my car inside Bharatpur Bird Sanctuary?",
    a: "No. Motor vehicles are not allowed inside, per Outlook Traveller's park guide; you park at the main gate and go in on foot, by bicycle or by cycle-rickshaw, with a naturalist guide if you want one. Many rickshaw pullers were trained by the Bombay Natural History Society to identify birds, which makes a rickshaw a good choice for families.",
  },
  {
    q: "Can I combine Bharatpur with Agra, Fatehpur Sikri or Mathura?",
    a: "Yes. The park is about 55 km west of Agra, per Wikipedia, and Fatehpur Sikri lies on the road between them, so a two-night Bharatpur and Agra trip works well. Coming by road from Delhi you pass Mathura, which makes Vrindavan an easy stop on the way there or back.",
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
  ["Best all-round base", "The road outside the Keoladeo National Park main gate, on the Agra–Jaipur highway side of the city"],
  ["Families and friends' groups", "A farm stay or villa a few kilometres out of town, several of which list 3.5–6 km from the gate"],
  ["Heritage stay", "The old city around Lohagarh Fort, the Circuit House area or the Saras Circle side"],
  ["Pairing with Agra or Fatehpur Sikri", "The Fatehpur Sikri road side of Bharatpur, or one night in each place"],
  ["How long", "One night for a single morning in the park; two nights for serious birding or photography"],
  ["Best season", "November to February, with late December to mid-February the peak for wintering birds"],
  ["Winter park hours", "About 6:30 AM to 5:30 PM from October to March (confirm at the gate)"],
  ["Inside the park", "No motor vehicles: walk, cycle or take a cycle-rickshaw"],
  ["From Delhi", "About 185 km, 4–5 hours by road; about 2 hours by the fastest trains from Hazrat Nizamuddin"],
  ["Rough night rate (estimate)", "₹1,200–₹2,500 for a guesthouse; ₹3,500–₹7,500 for a mid-range or heritage hotel; ₹5,000–₹15,000 for a whole farm stay"],
  ["Busy dates ahead", "Republic Day weekend (23–26 Jan), Valentine's weekend (13–14 Feb) and the run-up to Holi (22 Mar 2027)"],
];

const areaRows = [
  [
    "Outside the main gate (Bird Sanctuary Road)",
    "Birders, photographers, first-timers, anyone wanting an early start",
    "Guesthouses and mid-range hotels close to the entrance, plus the state-run ITDC lodge just inside the gates",
    "Basic rooms at the budget end; book early for long weekends",
  ],
  [
    "Farm stays on the outskirts",
    "Families, two-family trips, friends' groups, pets",
    "Whole farm stays, huts and villas with lawns, several listing 3.5–6 km from the gate",
    "You need a car or a host pick-up; dark village roads at night",
  ],
  [
    "Old city: Lohagarh Fort and the Circuit House side",
    "Couples, heritage lovers, grandparents",
    "Former palaces and heritage hotels, including one set on the old Agra–Jaipur road and one near the Circuit House",
    "A 10–20 minute drive to the gate (our estimate); busier streets",
  ],
  [
    "Fatehpur Sikri road",
    "Trips that add Fatehpur Sikri or Agra",
    "Resorts and hotels on the road towards Fatehpur Sikri, one about 3 km from the park",
    "Highway traffic; fewer places to eat on foot",
  ],
  [
    "Stay in Agra or Mathura instead",
    "A day at the park as part of a bigger trip",
    "Far more rooms and rentals, and the Taj or Braj temples on the doorstep",
    "About 55 km from Agra; a pre-dawn drive to be in the park at opening",
  ],
];

const travellerRows = [
  ["Birder or photographer", "Outside the main gate", "Be inside at 6:30 AM and return for late light without a drive"],
  ["Family with young children", "A farm stay with a lawn, or a hotel near the gate", "Space to run around; a rickshaw ride rather than a long walk in the park"],
  ["Family with grandparents", "A heritage hotel in the old city, or a ground-floor room near the gate", "Food on site, short transfers, rickshaw inside the park"],
  ["Friends' group (8–15)", "A whole farm stay or villa on the outskirts", "Shared kitchen, lawn and bonfire; hire bicycles together"],
  ["Couple", "A heritage hotel, or a small farm hut", "Quiet evenings; park at dawn, Lohagarh or Deeg in the afternoon"],
  ["Weekend by train", "Near the gate, or a host who collects from Bharatpur Junction", "Walk or rickshaw to the park; no car needed"],
];

const dateRows = [
  ["Early January", "Post-New Year weekends", "Cold, often foggy mornings; trains can run late"],
  ["Sat 23 – Tue 26 Jan 2027", "Republic Day long weekend", "The busiest Delhi NCR weekend of the season; book now"],
  ["Thu 11 Feb 2027", "Basant Panchami", "Wedding-season traffic on the roads; still peak birding"],
  ["Sat 13 – Sun 14 Feb 2027", "Valentine's weekend", "Heritage rooms and small farm huts fill early"],
  ["Late February – March", "Warmer days, fewer ducks", "Good value; resident birds and storks still easy to see"],
  ["Week before Mon 22 Mar 2027", "Braj Holi season around Mathura", "Crowds and higher rates on the Mathura side of the trip"],
];

const costRows = [
  ["Stay (1 night)", "₹1,500–₹7,500 (guesthouse to heritage hotel)", "₹5,000–₹15,000 (two rooms or a whole farm stay)"],
  ["Park entry (2 visits)", "₹300–₹400 for two (older rate cards; check the current fee)", "₹600–₹800 for four"],
  ["Rickshaw, bicycles and a guide", "₹800–₹2,000", "₹1,500–₹3,500"],
  ["Airbnb service fee and taxes", "Shown at checkout", "Shown at checkout"],
  ["Delhi–Bharatpur return", "₹500–₹2,500 (train for two)", "₹4,000–₹6,500 (fuel and tolls by car)"],
  ["Food", "₹1,500–₹3,000", "₹3,500–₹6,000"],
  ["Lohagarh Fort, Deeg or Fatehpur Sikri", "₹300–₹1,500", "₹1,000–₹3,000"],
  ["Rough total before fees", "₹4,900–₹16,900", "₹15,600–₹34,800"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="where-to-stay-in-bharatpur"
        metadata={metadata}
        faqs={faqs}
        datePublished="2027-01-02"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/farmhouse04.webp"
          width={1600}
          height={1066}
          fetchPriority="high"
          decoding="async"
          alt="Where to stay in Bharatpur: a farm stay with a curved pool, shade umbrellas and a small white house among tall trees, the kind of private property families book on a town's outskirts"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Where to Stay in Bharatpur: Best Areas, Airbnb Costs and Bird Sanctuary Tips for a Weekend From Delhi
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: January 2027
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          Where to stay in Bharatpur matters more than most weekend trips, because the best birding is in the first hours after the gate opens. Keoladeo National Park, better known as the Bharatpur Bird Sanctuary, is a UNESCO World Heritage Site about 185 km from Delhi, and January and February are its peak months for wintering birds. This guide compares staying outside the main gate, in a farm stay, in the old city, on the Fatehpur Sikri road or in Agra, with rough Airbnb and hotel costs, park rules and Delhi travel options.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For a birding trip, stay on the road outside
            the Keoladeo National Park main gate, so you are inside at
            opening time, about 6:30 AM in winter. Book a farm stay on the
            outskirts for a family or group, a heritage hotel in the old city
            for a couple or grandparents, and Agra only if the park is a side
            trip.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Bharatpur Stay Guide at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Night rates, travel times and budgets here are rough estimates for January to March 2027, not quotes. Park timings and older fee figures come from the guides linked below, not an official rate card, so confirm at the gate. Airbnb supply comes from Airbnb&apos;s Bharatpur page as shown in late 2026, and Airbnb rules are linked to its Help Centre.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Area Is Best to Stay in Bharatpur?
        </h2>

        <p className="mb-6">
          The best area to stay in Bharatpur for most visitors is the road outside the bird sanctuary&apos;s main gate; farm stays on the outskirts suit groups, the old city suits heritage lovers, and Agra suits people for whom the park is a side trip. Bharatpur is a small city, and the park sits only about 2 km south-east of it, covering about 29 sq km, per <a href="https://en.wikipedia.org/wiki/Keoladeo_National_Park" target="_blank" rel="noopener noreferrer" className="underline">Wikipedia</a>. It is a very small rental market: Airbnb&apos;s <a href="https://www.airbnb.com/bharatpur-india/stays" target="_blank" rel="noopener noreferrer" className="underline">Bharatpur page</a> showed only about a dozen listings when we checked in late 2026, mostly farm stays, huts and homestays, with well-reviewed ones rated about 4.5–4.9. Good homes go quickly on long weekends, so book early or look at hotels too.
        </p>

        <Table
          headers={["Area", "Best for", "What you find here", "Watch out for"]}
          rows={areaRows}
        />

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Outside the main gate: the birder&apos;s base
        </h3>

        <p className="mb-6">
          Most guesthouses and mid-range hotels cluster on the road leading to the main gate, and the state-run ITDC lodge is the only hotel inside the park, per <a href="https://outlooktraveller.com/explore/weekend-breaks/quick-guide-keoladeo-ghana-national-park" target="_blank" rel="noopener noreferrer" className="underline">Outlook Traveller&apos;s park guide</a>. Staying here means you can walk or take a rickshaw to the entrance at first light, come back for a hot breakfast and go in again for the late-afternoon light. A <a href="https://www.natureinfocus.in/guide/keoladeo-ghana-national-park-guide" target="_blank" rel="noopener noreferrer" className="underline">Nature inFocus guide</a> (published 2017, so treat its prices as dated) put budget doubles at about ₹1,200–₹1,500 and mid-range doubles with breakfast at about ₹3,500–₹4,000.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Farm stays on the outskirts: space for groups
        </h3>

        <p className="mb-6">
          Airbnb&apos;s Bharatpur listings are mostly farm stays and huts on the edge of town, several listing their distance as about 3.5–6 km from the park gate, and some say pets are welcome. They suit two families or a friends&apos; group that wants a lawn, a kitchen and a bonfire more than a hotel lobby. Ask for the real drive time to the gate, whether the host can arrange a car for the 6 AM run, and whether the road is lit. Our guide to an <Link href="/blogs/airbnb-farmstay-near-delhi" className="underline">Airbnb farmstay near Delhi</Link> covers what to check in a rural rental.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          The old city: heritage hotels near Lohagarh
        </h3>

        <p className="mb-6">
          Bharatpur&apos;s former palaces and havelis are in and around the old city: Outlook Traveller lists one heritage hotel set in 50 acres on the old Agra–Jaipur road, one near Saras Circle and one near the Circuit House. They suit couples and grandparents who want food on site and character, and the Lohagarh Fort is close by for an afternoon. Nature inFocus put high-end doubles at about ₹6,000–₹7,500 with breakfast in 2017. Allow 10–20 minutes by car to the park gate (our estimate).
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          The Fatehpur Sikri road or Agra: when the park is one stop
        </h3>

        <p className="mb-8">
          If your trip is a Bharatpur and Agra loop, a hotel or resort on the Fatehpur Sikri road, one of which Outlook Traveller places about 3 km from the park, keeps both within easy reach. Agra has far more rooms and rentals and is about 55 km from the park, but you will be driving before dawn to catch the best hour. Our guide on <Link href="/blogs/where-to-stay-in-agra" className="underline">where to stay in Agra</Link> compares Taj Ganj, Fatehabad Road and the other bases.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Area Suits Your Kind of Trip?
        </h2>

        <Table
          headers={["Trip", "Where to stay", "Why"]}
          rows={travellerRows}
        />

        <p className="mb-8">
          Want tigers as well as birds? Our guide on <Link href="/blogs/where-to-stay-in-sariska" className="underline">where to stay in Sariska</Link> covers the tiger reserve near Alwar, about 200 km from Delhi, and our guide on <Link href="/blogs/where-to-stay-in-ranthambore" className="underline">where to stay in Ranthambore</Link> covers the bigger reserve further south. If you are coming by road through Mathura, our guide on <Link href="/blogs/where-to-stay-in-vrindavan" className="underline">where to stay in Vrindavan</Link> covers that stop.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do Bharatpur Bird Sanctuary Timings, Fees and Rules Work?
        </h2>

        <p className="mb-6">
          Keoladeo is open every day of the year, with winter hours of about 6:30 AM to 5:30 PM, and visitors explore it on foot, by bicycle or by cycle-rickshaw rather than in jeeps. It has recorded more than 370 bird species, per Wikipedia, and was a wintering ground for the Siberian crane until the last arrivals in the winter of 2001–02.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-6">
          <li><strong>Timings:</strong> about 6:30 AM to 5:30 PM from October to March and 6 AM to 6 PM from April to September, per a <a href="https://traveliciousbites.in/destinations/rajasthan/bharatpur-bird-sanctuary/" target="_blank" rel="noopener noreferrer" className="underline">December 2026 visitor guide</a> that drew on Outlook Traveller and other guides. It found no official rate card online and advises confirming at the gate.</li>
          <li><strong>Entry fee:</strong> older guides list about ₹75–₹90 for Indian adults and ₹500–₹570 for foreigners, with lower student rates and a separate fee for video cameras. The same December 2026 guide notes Rajasthan raised park fees by about 10% from 1 April 2026 but could not find Keoladeo&apos;s new figures.</li>
          <li><strong>No motor vehicles inside:</strong> park at the main gate or the ITDC lodge and go in on foot, by hired bicycle or by cycle-rickshaw, per Outlook Traveller, which notes many rickshaw pullers were trained by the Bombay Natural History Society to identify birds.</li>
          <li><strong>Rickshaw and guide rates:</strong> fixed at the gate. The 2017 Nature inFocus guide listed about ₹150 an hour for a rickshaw and ₹250 an hour for a naturalist, with a guide compulsory for groups of ten or more; expect higher rates now and ask at the counter.</li>
          <li><strong>Distances:</strong> the best wetlands are several kilometres inside, so families with small children or grandparents should take a rickshaw rather than walk both ways.</li>
        </ul>

        <p className="mb-8">
          One more thing to ask about: the park has been clearing the invasive Prosopis juliflora shrub with JCBs and tractors, and in February 2026 this work covered about 400–500 hectares during the migratory season, <a href="https://thefederal.com/category/states/west/rajasthan/jcbs-tractors-at-bharatpur-bird-sanctuary-spark-outrage-in-peak-season-230466" target="_blank" rel="noopener noreferrer" className="underline">The Federal reported</a>, after <a href="https://www.etvbharat.com/en/state/heavy-machinery-disrupts-silence-of-bharatpur-bird-sanctuary-during-peak-migratory-season-enn26010301637" target="_blank" rel="noopener noreferrer" className="underline">ETV Bharat</a> reported machinery in the Kola Dahar grassland in January 2026. Officials described it as a multi-year effort. Ask your host or guide which parts of the park are quiet on your dates.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Should You Book a Bharatpur Stay?
        </h2>

        <Table
          headers={["Dates", "What's on", "What it means"]}
          rows={dateRows}
        />

        <p className="mb-8">
          November to February is the best season, when wintering ducks, geese, coots, cranes and pelicans arrive and mornings are about 7–15°C, per Nature inFocus; Outlook Traveller notes that August to October is the breeding season for resident waterbirds. The Republic Day weekend comes from 26 January 2027 falling on a Tuesday, per <a href="https://happyfares.in/blog/republic-day-2027-long-weekend-flight-planning/" target="_blank" rel="noopener noreferrer" className="underline">HappyFares</a>, and Holi falls on Monday 22 March, per <a href="https://hindutone.com/festivals/holi-2027/" target="_blank" rel="noopener noreferrer" className="underline">Hindutone</a>. Winter mornings are cold and foggy, so pack a warm layer, a cap and gloves for a dawn rickshaw ride, and ask whether rooms have heaters and early hot water.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does a Bharatpur Weekend From Delhi Cost?
        </h2>

        <p className="mb-6">
          A one-night Bharatpur weekend from Delhi typically costs about ₹4,900–₹16,900 for a couple travelling by train, and ₹15,600–₹34,800 for a family of four driving and staying in a farm stay or two hotel rooms, before Airbnb fees. It is one of the cheaper wildlife weekends near Delhi, because there are no safari permits to buy. These are our rough estimates for January to March 2027, not quotes:
        </p>

        <Table
          headers={["Cost line", "Couple (train)", "Family of 4 (car)"]}
          rows={costRows}
        />

        <p className="mb-8">
          Before you pay, read our guide to the <Link href="/blogs/airbnb-cancellation-policy-india" className="underline">Airbnb cancellation policy in India</Link>, because fog can delay trains and a Flexible or Moderate listing gives you room to move dates. Pay for the stay only on Airbnb: its <a href="https://www.airbnb.com/help/article/199/paying-outside-airbnb" target="_blank" rel="noopener noreferrer" className="underline">off-platform payments policy</a> allows only some optional extras, such as a guided walk or a transfer, to be paid outside the app. A farm stay &quot;discount&quot; offered over WhatsApp needs extra care; our guide to <Link href="/blogs/fake-airbnb-listing-scams-delhi-ncr" className="underline">fake Airbnb listing scams</Link> lists the warning signs.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do You Get From Delhi to Bharatpur?
        </h2>

        <p className="mb-6">
          <strong>By train:</strong> Bharatpur Junction is about 167–171 km from Delhi by rail, and ixigo lists about ten trains, nine of them daily. The fastest from Hazrat Nizamuddin take about two hours: the Dehradun–Kota AC Express (12402) at 04:45, arriving 06:43, the Janshatabdi (12060) at 12:45, arriving 14:50, and the Mewar Express (12963) at 18:25, arriving 20:48, per <a href="https://www.ixigo.com/by-train-rail/delhi-to-bharatpur-by-train" target="_blank" rel="noopener noreferrer" className="underline">ixigo</a>. The afternoon Janshatabdi gets you to the gate for late light; check running days and fog delays on IRCTC before you travel.
        </p>

        <p className="mb-6">
          <strong>By road:</strong> about 185 km and four to five hours via the Yamuna Expressway or NH-19 to Mathura, then on to Bharatpur, per the December 2026 visitor guide. Leave Delhi early to avoid arriving on village roads after dark, and park at your stay or the main gate, since cars cannot go inside.
        </p>

        <p className="mb-8">
          <strong>Add-ons:</strong> Lohagarh Fort is in the city, the palaces at Deeg are a short drive north, and Fatehpur Sikri lies on the road to Agra, which is about 55 km from the park.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          A Simple One-Night Plan
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Day 1, midday:</strong> take the Janshatabdi or drive down in the morning; check in by 3 PM.</li>
          <li><strong>Day 1, 3:30–5:30 PM:</strong> a rickshaw ride into the park for late light on the wetlands.</li>
          <li><strong>Day 1, evening:</strong> dinner at the stay, bonfire if the host allows it, early night.</li>
          <li><strong>Day 2, 6:30–10:30 AM:</strong> back in at opening, with a naturalist or a bird-trained rickshaw puller; hire bicycles if you are confident.</li>
          <li><strong>Day 2, afternoon:</strong> Lohagarh Fort or Deeg, or head on to Fatehpur Sikri and Agra with a second night.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Questions to Ask a Bharatpur Host Before You Book
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>How far is the property from the Keoladeo main gate, and can you arrange a car or rickshaw at 6:15 AM?</li>
          <li>Can you serve tea before the park opens, or pack breakfast?</li>
          <li>Are rooms heated, and is hot water available early?</li>
          <li>Can you collect us from Bharatpur Junction after the train?</li>
          <li>Can you recommend a naturalist guide, and is the fee paid to them directly?</li>
          <li>Is the road to the property lit, and is parking inside the gate?</li>
          <li>Are pets, a bonfire and music allowed, and until what time?</li>
        </ul>

        <p className="mb-8">
          Declare every guest, including a driver; Airbnb asks hosts and guests to use a trip change for extra people, per its <a href="https://www.airbnb.com/help/article/1515/what-should-i-do-if-my-guest-wants-to-bring-extra-people" target="_blank" rel="noopener noreferrer" className="underline">extra guests guidance</a>. House rules shown at booking are what count, per its <a href="https://www.airbnb.co.in/help/article/4168" target="_blank" rel="noopener noreferrer" className="underline">house rules policy</a>, and its <a href="https://www.airbnb.co.in/help/article/2704/" target="_blank" rel="noopener noreferrer" className="underline">party rules</a> ban disruptive gatherings. Foreign guests should expect the host to collect details for the C-Form, per Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/1641" target="_blank" rel="noopener noreferrer" className="underline">India guest registration note</a>.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Bharatpur Stay Booking Checklist
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Base chosen by trip type: main gate, farm stay, old city, Fatehpur Sikri road or Agra</li>
          <li>Dates checked against Republic Day weekend, Valentine&apos;s and the Holi run-up</li>
          <li>Early transport to the gate and early tea confirmed with the host</li>
          <li>Heating, hot water and parking confirmed</li>
          <li>Train booked with a fog buffer, or road route and daylight arrival planned</li>
          <li>Warm layers, binoculars and cash for the rickshaw or guide packed</li>
          <li>Current entry fee and park works checked at the gate or with your host</li>
          <li>Every guest declared; cancellation cut-off saved; all stay payments on Airbnb</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Booking a Bharatpur Trip With Help
        </h2>

        <p className="mb-8">
          A couple can usually book a well-reviewed guesthouse near the gate themselves. When two families, grandparents or a friends&apos; group are going, it helps to have someone confirm beds, ground-floor rooms, early transport and the real distance to the gate with the owner first. Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book apartments, villas, farmhouses and venues for stays, private celebrations, weddings and corporate events.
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
            Planning a Bharatpur Weekend?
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
