import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Where to Stay in Ayodhya: Best Areas, Costs & Airbnb",

  description:
    "Where to stay in Ayodhya from Delhi: compare Ram Path, the ghats, Faizabad and the Cantt side, with homestay costs, darshan timings and Vande Bharat times.",

  keywords: [
    "where to stay in Ayodhya",
    "best area to stay in Ayodhya",
    "Airbnb in Ayodhya",
    "homestay in Ayodhya near Ram Mandir",
    "stay near Ram Mandir Ayodhya",
    "Ayodhya trip from Delhi",
    "Ram Mandir darshan timings",
  ],

  alternates: { canonical: "/blogs/where-to-stay-in-ayodhya" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Where to Stay in Ayodhya: Best Areas, Costs & Airbnb",

    description:
      "Which part of Ayodhya suits a darshan trip, a family with elders or a group, what it costs this winter, how to reach from Delhi and what to ask a host.",

    images: ["/hp-1.webp"],
  },
};

const faqs = [
  {
    q: "Which is the best area to stay in Ayodhya?",
    a: "For a darshan trip, stay in the old town along Ram Path, near Hanuman Garhi, Kanak Bhawan or Ram Ki Paidi, so you can walk or take a short e-rickshaw ride to the Ram Mandir entry. Families with elders, cars or heavy bags often do better in Faizabad or near Ayodhya Cantt station, with wider roads and parking, and ride in for darshan.",
  },
  {
    q: "Are there homestays near Ram Mandir in Ayodhya?",
    a: "Yes. Ayodhya began registering homestays in December 2022, and the Ayodhya Development Authority's July 2025 guideline covered 1,186 registered homestays, which must provide parking, keep a guest register, have fire safety and report foreign guests to the police. The official Divya Ayodhya app lists registered homestays, and many also appear on Airbnb.",
  },
  {
    q: "What are the Ram Mandir darshan timings in winter?",
    a: "Under the winter schedule reported from 1 November 2026, the gates open at 4:00 AM for the 4:30 AM Mangala Aarti, Shringar Aarti is at 6:30 AM and regular darshan starts at 7:00 AM. Darshan pauses for Raj Bhog from 11:30 AM to noon and for rest from 12:30 to 1:30 PM, and the gates close at 10:00 PM after the 9:30 PM Shayan Aarti.",
  },
  {
    q: "Can I take my mobile phone inside Ram Mandir?",
    a: "No. The temple trust has banned mobile phones and other electronic devices inside the premises, and visitors deposit them in lockers or cloakrooms at the Pilgrim Facilitation Centre. Leaving your phone, smartwatch and bags at a stay within walking distance saves time in the queue.",
  },
  {
    q: "How many days are enough for Ayodhya?",
    a: "One full day covers Ram Mandir, Hanuman Garhi, Kanak Bhawan and the evening at Ram Ki Paidi or the Saryu ghats. Two nights is more comfortable from Delhi NCR, because the Vande Bharat arrives in the afternoon and a second morning lets you do darshan at a quieter hour and see Guptar Ghat.",
  },
  {
    q: "How do I reach Ayodhya from Delhi?",
    a: "The 22426 Vande Bharat leaves Anand Vihar Terminal at 06:10 and reaches Ayodhya Cantt at 14:30, covering 629 km, and the return 22425 leaves at 15:25 and reaches Anand Vihar at 23:40. Flights take about 1 to 1.5 hours to Maharishi Valmiki International Airport, roughly 10 km from the temple, and the drive is about 630–690 km, or 10–12 hours via Lucknow.",
  },
  {
    q: "When is Ayodhya most crowded?",
    a: "New Year week, the Pran Pratishtha anniversary (Pratishtha Dwadashi, expected around Tuesday 19 January 2027), the Republic Day long weekend, Holi, Ram Navami (Thursday 15 April 2027) and Deepotsav at Diwali are the busiest times. More than five lakh devotees visited Ram Lalla over 25–27 December 2026, one report said.",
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
  ["Best base for darshan", "The old town along Ram Path: Hanuman Garhi, Kanak Bhawan, Ram Ki Paidi and Naya Ghat"],
  ["Families with elders or a car", "Faizabad (Civil Lines and the city centre) or near Ayodhya Cantt station, with parking at the door"],
  ["Groups and two families", "A whole house or flat on Airbnb, or a registered homestay with several rooms"],
  ["Budget pilgrims", "Dharamshalas and ashrams near the temple, booked directly with the trust or society that runs them"],
  ["From Delhi", "Vande Bharat 06:10 → 14:30 (Anand Vihar → Ayodhya Cantt); about 1–1.5 hours by air; 10–12 hours by road"],
  ["Rough night rate (estimate)", "₹500–₹1,500 for a dharamshala room; ₹1,500–₹3,000 for a homestay room; ₹3,000–₹8,000 for a whole house"],
  ["Busy dates ahead", "New Year week, Pratishtha Dwadashi (around 19 Jan), Republic Day weekend (23–26 Jan), Holi (22 Mar) and Ram Navami (15 Apr 2027)"],
];

const areaRows = [
  [
    "Old town along Ram Path (Hanuman Garhi, Kanak Bhawan, Tedhi Bazar side)",
    "First-timers, darshan trips, early starts",
    "Hotels, registered homestays, dharamshalas and rooms above shops",
    "Crowds, queues and traffic diversions on festival days; some lanes closed to cars",
  ],
  [
    "Ram Ki Paidi, Naya Ghat and the Saryu ghats",
    "Evening aarti, couples, slow mornings by the river",
    "Ashrams, guest houses and homestays near the ghats",
    "Steps and lanes; ask how close a car or e-rickshaw can reach",
  ],
  [
    "Near Ayodhya Dham Junction",
    "Train arrivals, short trips, light luggage",
    "Newer hotels and homestays on the station roads",
    "Check which station your train uses: the Vande Bharat from Delhi ends at Ayodhya Cantt",
  ],
  [
    "Dharma Path and Lata Mangeshkar Chowk side",
    "Families who want a newer road and easy drop-offs",
    "Hotels and homestays off the main approach road",
    "Busy junctions on peak days; plan the ride to the temple",
  ],
  [
    "Faizabad city and Civil Lines",
    "Elders, cars, longer stays, wedding or work trips",
    "Larger hotels, flats and houses on wider roads",
    "A ride of roughly 20–40 minutes (our estimate) to the temple area, longer on festival days",
  ],
  [
    "Ayodhya Cantt station and the highway side",
    "Vande Bharat travellers, early departures, groups with cars",
    "Highway hotels, bigger houses and villas with parking",
    "Farthest from the ghats; budget a car or e-rickshaw for every trip in",
  ],
];

const travellerRows = [
  ["Darshan on a short trip", "Old town along Ram Path", "Walk or take a short e-rickshaw ride to the temple and Hanuman Garhi, early and late"],
  ["Family with elders", "A ground-floor homestay or hotel in Faizabad or near the Cantt with car access", "Fewer stairs, parking at the door, and a drop at the regulated point near the temple"],
  ["Couple or solo traveller", "Near Ram Ki Paidi or Naya Ghat", "The evening aarti and river walks on your doorstep"],
  ["Group of friends or two families", "A whole house on Airbnb or a homestay with 3–4 rooms", "Space and sometimes a kitchen for less per head"],
  ["Ayodhya with Varanasi or Prayagraj", "The Cantt side for trains and highway exits", "Easier onward road and rail links; Magh Mela runs 15 Jan–6 Mar 2027"],
  ["Elderly pilgrims on a budget", "A dharamshala or ashram near the temple", "Low cost, simple rooms, often with meals; book directly"],
];

const datesRows = [
  ["Thu 31 Dec 2026 – Sun 3 Jan 2027", "New Year darshan", "Very heavy crowds; over five lakh devotees visited over 25–27 December"],
  ["Around Tue 19 Jan 2027", "Pratishtha Dwadashi (Pran Pratishtha anniversary by the Hindu calendar)", "The trust has held several days of events around this date in past years; check its final schedule"],
  ["Fri 22 Jan 2027", "Calendar anniversary of the 2024 consecration", "Extra visitors who mark the English date"],
  ["Sat 23 – Tue 26 Jan 2027", "Republic Day long weekend", "Stays fill from Delhi NCR; a Moderate-policy listing for 23 Jan refunds in full only until 18 Jan"],
  ["Mon 22 Mar 2027", "Holi", "Long weekend from Delhi NCR; read house rules on colour and cleaning"],
  ["Thu 15 Apr 2027", "Ram Navami", "Ayodhya's biggest festival day; book weeks ahead and expect diversions"],
];

const typeRows = [
  ["Dharamshala or ashram room", "Elderly pilgrims, budget trips", "₹500–₹1,500", "Booking method, curfew or gate times, hot water, blankets"],
  ["Registered homestay room", "Couples, families, short trips", "₹1,500–₹3,000", "Registration, parking, heater, distance to the temple drop point"],
  ["Mid-range hotel room", "Families wanting a front desk and food", "₹2,500–₹6,000", "Location vs the temple, lift, breakfast, festival-day surcharges"],
  ["Whole house or flat (Airbnb)", "Groups, two families, longer stays", "₹3,000–₹8,000", "Beds for everyone, kitchen, parking, caretaker, heating"],
  ["Upscale hotel", "Special trips, elders who want comfort", "₹6,000–₹15,000+", "Transfers, distance in traffic, cancellation terms on peak dates"],
];

const costRows = [
  ["Stay (2 nights)", "₹3,000–₹12,000", "₹6,000–₹16,000 (whole house)"],
  ["Airbnb service fee and taxes", "Shown at checkout", "Shown at checkout"],
  ["Delhi–Ayodhya return (Vande Bharat chair car, or flights)", "₹6,000–₹18,000", "₹12,000–₹36,000"],
  ["Food", "₹1,500–₹3,500", "₹3,000–₹7,000"],
  ["E-rickshaws, local cab, Guptar Ghat trip", "₹1,000–₹3,000", "₹2,000–₹5,000"],
  ["Rough total before fees", "₹11,500–₹36,500", "₹23,000–₹64,000"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="where-to-stay-in-ayodhya"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-30"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/hp-1.webp"
          width={750}
          height={500}
          fetchPriority="high"
          decoding="async"
          alt="Where to stay in Ayodhya: a private rooftop terrace with cane chairs, a hanging swing chair and a green wall, the kind of outdoor space a homestay or city apartment offers families"
          className="w-full max-w-xl mx-auto rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Where to Stay in Ayodhya: Best Areas, Airbnb and Homestay Costs for a Trip From Delhi
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          Where to stay in Ayodhya depends on how you will reach the Ram Mandir. The temple, Hanuman Garhi, Kanak Bhawan and the Saryu ghats sit close together in the old town, where cars are diverted on busy days and you walk the last stretch, while parking, bigger rooms and the Vande Bharat terminus are on the Faizabad and Cantt side. With New Year crowds already in town and the Pran Pratishtha anniversary, the Republic Day weekend and Ram Navami ahead, this guide compares the main areas, with homestay and Airbnb costs, darshan timings, Delhi trains and the questions to ask a host.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For a darshan trip from Delhi NCR, stay in Ayodhya&apos;s old town
            along Ram Path, near Hanuman Garhi or Ram Ki Paidi, and walk or
            take a short e-rickshaw ride to the Ram Mandir. Families with
            elders, a car or heavy bags do better in Faizabad or near Ayodhya
            Cantt station, where the Delhi Vande Bharat ends.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Ayodhya Stay Guide at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Night rates, ride times and budgets here are rough estimates for January to April 2027, not quotes. Airbnb details come from Airbnb&apos;s Ayodhya page as shown in December 2026; Airbnb rules are linked to its Help Centre, and temple timings, news, train times and distances to the pages they come from. Temple schedules change with the season, so confirm on the temple trust&apos;s channels before you travel.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Where to Stay in Ayodhya: Which Area Is Best?
        </h2>

        <p className="mb-6">
          The best area to stay in Ayodhya is the old town along Ram Path if darshan is the reason for the trip, and Faizabad or the Cantt side if you need parking and space. Ram Path itself is a widened road of about 13 km from Sahadatganj to Naya Ghat, and short approach roads such as Bhakti Path and Janmabhoomi Path lead from it to the temple, per <a href="https://organiser.org/2023/12/21/212113/bharat/uttar-pradesh-roads-in-ayodhya-undergo-transformation-enhance-connectivity-to-ram-mandir-make-travel-easy-for-all" target="_blank" rel="noopener noreferrer" className="underline">Organiser&apos;s report on the new roads</a>. Airbnb&apos;s <a href="https://airbnb.com/ayodhya-india/stays" target="_blank" rel="noopener noreferrer" className="underline">Ayodhya page</a> names the same landmarks around its listings: Ram Janmabhoomi, Ram Path, Hanuman Garhi, Kanak Bhawan, the Saryu ghats, Guptar Ghat, Janki Vihar and both railway stations.
        </p>

        <Table
          headers={["Area", "Best for", "What you find here", "Watch out for"]}
          rows={areaRows}
        />

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          The old town along Ram Path: closest to the temple
        </h3>

        <p className="mb-6">
          Staying in the old town means you can reach the temple entry early, come back for a rest between darshan and the evening, and walk to Hanuman Garhi and Kanak Bhawan without a car. A <a href="https://chalbanjare.com/blog/uttar-pradesh/ayodhya-ram-mandir-darshan-entry-guide" target="_blank" rel="noopener noreferrer" className="underline">darshan entry guide updated in December 2026</a> says autos and e-rickshaws cover the open road section, with a walk where vehicles are restricted. The trade-off is crowds and diversions on peak days, so ask the host exactly where a car can stop.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Ram Ki Paidi and the Saryu ghats: evenings by the river
        </h3>

        <p className="mb-6">
          The ghats along the Saryu, including Ram Ki Paidi and Naya Ghat, are where many families spend the evening after darshan. Ashrams, guest houses and homestays nearby suit couples and anyone who wants a quiet morning walk by the river. Check the number of steps and the route from the nearest road, especially with elders.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Faizabad and the Cantt side: space and parking
        </h3>

        <p className="mb-8">
          Faizabad is the older city next to Ayodhya, and Ayodhya Cantt is the station formerly called Faizabad Junction. This side has larger hotels, flats and houses on wider roads, which suits elders, cars and groups. The catch is the ride: plan roughly 20–40 minutes (our estimate) to the temple area, and longer on festival days when traffic is diverted. Since the Vande Bharat from Delhi ends at Ayodhya Cantt, a first night here makes an afternoon arrival easy.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Area Suits Your Kind of Trip?
        </h2>

        <Table
          headers={["Trip", "Where to stay", "Why"]}
          rows={travellerRows}
        />

        <p className="mb-8">
          Many Delhi NCR families pair Ayodhya with other pilgrim towns; our guides on <Link href="/blogs/where-to-stay-in-varanasi" className="underline">where to stay in Varanasi</Link> and <Link href="/blogs/where-to-stay-in-vrindavan" className="underline">where to stay in Vrindavan</Link> use the same area-by-area approach. If you are weighing a whole house against hotel rooms for a family, see <Link href="/blogs/airbnb-vs-hotel-delhi" className="underline">Airbnb vs hotel for a family or group trip</Link>.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Are the Ram Mandir Darshan Timings and Entry Rules?
        </h2>

        <p className="mb-6">
          In winter, the Ram Mandir gates open at 4:00 AM and close at 10:00 PM, and regular darshan starts at 7:00 AM, according to the winter schedule from 1 November 2026 that <a href="https://www.businesstoday.in/latest/photo/ram-mandirs-winter-schedule-is-here-why-arriving-at-4-am-may-not-get-you-darshan-563996-2026-10-27" target="_blank" rel="noopener noreferrer" className="underline">Business Today reported</a>. That matters for where you stay: arriving at 4 AM does not mean early darshan, so a nearby stay lets you sleep a little longer and still join the queue in time.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Aartis:</strong> Mangala Aarti 4:30–4:40 AM, Shringar Aarti 6:30 AM, Raj Bhog Aarti at noon and Shayan Aarti at 9:30 PM, per the same report. Aarti attendance needs its own pass.</li>
          <li><strong>Breaks:</strong> a brief closure at 8:00–8:10 AM, Raj Bhog from 11:30 AM to noon and an afternoon rest from 12:30 to 1:30 PM, with darshan resuming at 1:35 PM.</li>
          <li><strong>Phones:</strong> the temple trust banned mobile phones and other electronic devices on the premises, <a href="https://www.outlooktraveller.com/News/planning-a-visit-to-the-ram-mandir-in-ayodhya-read-this-first" target="_blank" rel="noopener noreferrer" className="underline">Outlook Traveller reported</a>, with lockers and cloakrooms for belongings.</li>
          <li><strong>Lockers and footwear:</strong> the December 2026 entry guide places lockers, cloakrooms and footwear deposit at the Pilgrim Facilitation Centre, and lists large bags, sharp objects, tobacco and outside flowers or prasad among items to leave behind.</li>
          <li><strong>Passes:</strong> ordinary darshan is free. Free passes, where offered, are booked on the trust&apos;s official portal, so ignore anyone selling &quot;VIP darshan&quot; through WhatsApp.</li>
          <li><strong>Queues:</strong> a <a href="https://www.trivenicabs.in/blog/ayodhya-ram-mandir-complete-travel-guide-2026" target="_blank" rel="noopener noreferrer" className="underline">travel guide last updated in November 2026</a> says queues can take 2–4 hours at peak times and suggests weekday early mornings or late afternoons.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Are Ayodhya Stays Busiest in 2027?
        </h2>

        <p className="mb-6">
          Ayodhya is busiest from New Year to Ram Navami, and the dates below fill first. More than five lakh devotees visited Ram Lalla over three days around Christmas, with queues of about 500 metres at Hanuman Garhi, <a href="https://www.thehawk.in/news/states-and-uts/uttar-pradesh/faith-over-fatigue-devotees-wait-for-hours-as-holiday-footfall-soars-in-ayodhya" target="_blank" rel="noopener noreferrer" className="underline">The Hawk reported on 27 December 2026</a>. During Deepotsav week in November 2026, about 15 lakh people visited Ayodhya, against more than 8 lakh a year earlier, <a href="https://www.uniindia.com/north-india/festival-diwali-homestay/240921" target="_blank" rel="noopener noreferrer" className="underline">UNI reported</a>.
        </p>

        <Table
          headers={["Dates", "What is on", "What it means for stays"]}
          rows={datesRows}
        />

        <p className="mb-8">
          The temple marks its consecration anniversary by the Hindu calendar, on Pausha Shukla Dwadashi. In 2025–26 the trust&apos;s programme ran from 27 December to 2 January, with the main day on 31 December, <a href="https://www.etvbharat.com/en/state/ayodhya-ram-temple-pratishtha-dwadashi-celebrations-enn25122601517" target="_blank" rel="noopener noreferrer" className="underline">ETV Bharat reported</a>. For 2027, a <a href="https://yashtrology.com/festivals/ram-mandir-pratishtha-day-2027/" target="_blank" rel="noopener noreferrer" className="underline">panchang site</a> places the tithi on Tuesday 19 January for New Delhi, so treat the week of 16–22 January as busy until the trust publishes its schedule. Holi falls on Monday 22 March per <a href="https://hindutone.com/festivals/holi-2027/" target="_blank" rel="noopener noreferrer" className="underline">Hindutone</a>, and Ram Navami on Thursday 15 April 2027 per <a href="https://www.officeholidays.com/countries/india/ram_navami.php" target="_blank" rel="noopener noreferrer" className="underline">OfficeHolidays</a>.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do You Get From Delhi to Ayodhya?
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>By train:</strong> the 22426 Vande Bharat leaves Anand Vihar Terminal at 06:10 and reaches Ayodhya Cantt at 14:30, covering 629 km in 8 hours 20 minutes with stops including Aligarh, Kanpur and Lucknow, per <a href="https://www.railyatri.in/trains/route-22426-vande-bharat-express" target="_blank" rel="noopener noreferrer" className="underline">RailYatri</a>. The return 22425 leaves Ayodhya Cantt at 15:25 and reaches Anand Vihar at 23:40. It runs six days a week, so check the day before you book.</li>
          <li><strong>Fog:</strong> winter fog delays trains across north India; on 24 December 2026, 34 trains in the Delhi Division were running more than an hour late, <a href="https://newsonair.gov.in/dense-fog-conditions-in-north-india-impact-train-and-flight-operations-very-dense-fog-to-continue-in-east-uttar-pradesh/" target="_blank" rel="noopener noreferrer" className="underline">News on AIR reported</a>. Keep the first evening light and check the running status before you leave.</li>
          <li><strong>By air:</strong> Delhi–Ayodhya flights take about 1 to 1.5 hours, and Lucknow airport, about 130–150 km away, is the backup, per a <a href="https://happyfares.in/blog/delhi-to-ayodhya-flights-guide-2026/" target="_blank" rel="noopener noreferrer" className="underline">HappyFares route guide (2026)</a>. Maharishi Valmiki International Airport is roughly 10 km from the temple, according to the Triveni Cabs guide.</li>
          <li><strong>By road:</strong> the same guide puts the drive at about 630–690 km, or 10–12 hours via Lucknow. If you drive, a stay with parking on the Faizabad or Cantt side saves a daily search for space near the temple.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Are Homestays and Airbnb Good Options in Ayodhya?
        </h2>

        <p className="mb-6">
          Yes, for most families. Ayodhya opened homestay registration in December 2022, and the Ayodhya Development Authority&apos;s July 2025 guideline applied to 1,186 registered homestays, <a href="https://www.amarujala.com/uttar-pradesh/ayodhya/development-authoritys-new-guideline-for-1186-homestays-ayodhya-news-c-13-1-lko1045-1279088-2025-07-05" target="_blank" rel="noopener noreferrer" className="underline">Amar Ujala reported</a>. Under it, operators must provide guest parking, keep a register of guests, have fire-safety arrangements, install CCTV and report foreign or NRI guests to the local police station. Registered homestays are listed on the official Divya Ayodhya app, launched in January 2024, and <a href="https://www.thestatesman.com/india/ayodhya-homestays-thrive-as-tourist-influx-soars-1503398901.html" target="_blank" rel="noopener noreferrer" className="underline">The Statesman reported</a> typical homestay rates of ₹1,500–₹2,500 a night.
        </p>

        <p className="mb-6">
          Airbnb&apos;s Ayodhya page, as shown in December 2026, rated stays in the area 4.9 out of 5 on average, with its featured listings rated between 4.73 and 5.0. It lists kitchen, Wi-Fi, pool, free parking and air conditioning among popular filters, and gives winter temperatures of about 8–21°C, so ask about heaters and hot water. Many listings are rooms in homestays rather than whole homes, so check the listing type before you book.
        </p>

        <Table
          headers={["Stay type", "Best for", "Rough night rate (estimate)", "Check before booking"]}
          rows={typeRows}
        />

        <p className="mb-8">
          One point on cameras: the homestay guideline asks for CCTV, but Airbnb has <a href="https://news.airbnb.com/an-update-on-our-policy-on-security-cameras" target="_blank" rel="noopener noreferrer" className="underline">banned indoor security cameras</a> in listings since April 2024, and outdoor cameras must be disclosed. Expect cameras at the gate or entrance, never inside rooms. For the basics of whole-home bookings, see our guide to <Link href="/blogs/airbnb-booking-weekend-getaway-delhi-ncr" className="underline">booking an Airbnb for a weekend getaway</Link>.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does an Ayodhya Trip From Delhi Cost?
        </h2>

        <p className="mb-6">
          As a rough estimate, a couple can do two nights in Ayodhya from Delhi NCR for about ₹11,500–₹36,500, and a group of four sharing a whole house for about ₹23,000–₹64,000 in total, before Airbnb&apos;s fees and taxes. Travel is the biggest line, and festival dates push both fares and room rates up, so book early for the January and April peaks.
        </p>

        <Table
          headers={["Cost line (estimate)", "Couple, 2 nights", "Group of 4, 2 nights"]}
          rows={costRows}
        />

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Know Before Booking a Stay in Ayodhya?
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Fake booking sites and &quot;VIP darshan&quot; offers:</strong> pilgrim towns attract fake listings, copied photos and paid-darshan touts. Book darshan only through the trust, and read our guide to <Link href="/blogs/fake-airbnb-listing-scams-delhi-ncr" className="underline">fake Airbnb listing scams</Link> for the warning signs, from UPI discounts to fake support numbers.</li>
          <li><strong>Food and alcohol:</strong> some homestays, ashrams and dharamshalas near the temple keep vegetarian-only kitchens or do not allow alcohol. Read the house rules, or ask, if this matters to your group.</li>
          <li><strong>Parties at the stay:</strong> Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/2704/" target="_blank" rel="noopener noreferrer" className="underline">party and events rules</a> ban disruptive gatherings and open-invite parties regardless of size, which matters for wedding groups and Holi.</li>
          <li><strong>Foreign guests:</strong> hosts must report foreign guests through Form C, as Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/1641" target="_blank" rel="noopener noreferrer" className="underline">India guidance</a> explains, and the Ayodhya guideline also asks homestays to inform the police.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Ask an Ayodhya Host Before Booking?
        </h2>

        <p className="mb-6">
          Ask these in the Airbnb chat so the answers stay on record:
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li><strong>Distance in practice:</strong> how many minutes to the temple entry on foot or by e-rickshaw, and where cars are stopped on festival days?</li>
          <li><strong>Registration:</strong> is the homestay registered with the Ayodhya Development Authority or listed on the Divya Ayodhya app?</li>
          <li><strong>Parking:</strong> is there parking on the property, as the homestay guideline requires, and is it free?</li>
          <li><strong>Floor and stairs:</strong> is there a ground-floor room or a lift for elders?</li>
          <li><strong>Heating and hot water:</strong> a heater in every bedroom, a working geyser, blankets and power backup for winter nights.</li>
          <li><strong>Guest count:</strong> Airbnb asks guests to <a href="https://www.airbnb.com/help/article/1515/what-should-i-do-if-my-guest-wants-to-bring-extra-people" target="_blank" rel="noopener noreferrer" className="underline">check with the host before bringing extra people</a>, so declare everyone, including a driver who needs a bed.</li>
          <li><strong>House rules:</strong> Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/4168" target="_blank" rel="noopener noreferrer" className="underline">house rules and fees policy</a> says rules must be shown before you book and cannot be added afterwards. Read them on food, alcohol, visitors, quiet hours and check-out time.</li>
          <li><strong>Payments:</strong> keep the booking on Airbnb. Its <a href="https://www.airbnb.com/help/article/199/paying-outside-airbnb" target="_blank" rel="noopener noreferrer" className="underline">off-platform payment rules</a> allow only certain optional extras, such as a cab the host arranges, to be paid separately.</li>
          <li><strong>Cancellation cut-off:</strong> under Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/475" target="_blank" rel="noopener noreferrer" className="underline">cancellation policies</a>, a Flexible listing refunds in full until 24 hours before check-in and a Moderate one until five days before. Our <Link href="/blogs/airbnb-cancellation-policy-india" className="underline">Airbnb cancellation policy guide</Link> explains each option.</li>
        </ol>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          A Simple Two-Night Ayodhya Plan
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Day 1:</strong> take the 06:10 Vande Bharat from Anand Vihar, reach Ayodhya Cantt at 14:30, check in and spend the evening at Ram Ki Paidi and the Saryu ghats.</li>
          <li><strong>Day 2:</strong> leave your phone and bags at the stay, join the darshan queue before 7:00 AM, then visit Hanuman Garhi and Kanak Bhawan. Rest through the afternoon temple break, and see Guptar Ghat or the evening market later.</li>
          <li><strong>Day 3:</strong> a quiet second darshan or a river walk, then the 15:25 Vande Bharat back, which reaches Anand Vihar at 23:40.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Ayodhya Stay Booking Checklist
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Base chosen by trip type: old town along Ram Path, the ghats, Faizabad or the Cantt side</li>
          <li>Time to the temple entry and the nearest car drop confirmed with the host</li>
          <li>Dates checked against New Year, Pratishtha Dwadashi, Republic Day weekend, Holi and Ram Navami</li>
          <li>Homestay registration or Divya Ayodhya listing checked</li>
          <li>Stairs, floor and lift confirmed for elders; parking confirmed if driving</li>
          <li>Heaters, hot water, blankets and power backup confirmed</li>
          <li>Every guest declared, including a driver</li>
          <li>House rules read: food, alcohol, visitors, quiet hours and check-out</li>
          <li>Phone and bag plan made for the temple; darshan or aarti passes only from the trust</li>
          <li>Train running status checked for fog the day before</li>
          <li>Cancellation cut-off date saved; all stay payments on Airbnb</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Booking an Ayodhya Trip With Help
        </h2>

        <p className="mb-8">
          When grandparents, two families or a large group are travelling, it helps to have someone confirm the beds, heating, stairs, parking and the real distance to the temple with the owner first. Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book apartments, villas, farmhouses and venues for stays, private celebrations, weddings and corporate events.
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
            Planning an Ayodhya Trip?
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
