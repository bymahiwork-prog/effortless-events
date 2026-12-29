import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Where to Stay in Amritsar: Best Areas, Costs & Airbnb",

  description:
    "Where to stay in Amritsar from Delhi: compare the Golden Temple area, Ranjit Avenue, Mall Road and the station, with Airbnb prices, trains and Wagah tips.",

  keywords: [
    "where to stay in Amritsar",
    "best area to stay in Amritsar",
    "Airbnb in Amritsar",
    "stay near Golden Temple Amritsar",
    "Ranjit Avenue Amritsar stay",
    "Amritsar trip from Delhi",
    "Wagah border ceremony timing",
  ],

  alternates: { canonical: "/blogs/where-to-stay-in-amritsar" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Where to Stay in Amritsar: Best Areas, Costs & Airbnb",

    description:
      "Which part of Amritsar suits a pilgrimage, a family trip or a food weekend, what it costs this winter, how to reach from Delhi and what to ask a host.",

    images: ["/hp-3.webp"],
  },
};

const faqs = [
  {
    q: "Which is the best area to stay in Amritsar?",
    a: "For a first trip, stay in or near the walled city around the Golden Temple, so you can walk to the shrine early in the morning and late at night, and to Jallianwala Bagh and the old bazaars. Families who want quieter streets, parking and bigger flats often choose Ranjit Avenue or the Mall Road and Lawrence Road side and take a short auto or cab in.",
  },
  {
    q: "Is it better to stay near the Golden Temple or in Ranjit Avenue?",
    a: "Stay near the Golden Temple if the visit is the point of the trip and you will go more than once, especially at dawn or after dark. Stay in Ranjit Avenue if you want cafés, wider roads, easier parking and a calmer home base, and don't mind a cab ride of roughly 20–30 minutes in traffic (our estimate) each way.",
  },
  {
    q: "Can you stay inside the Golden Temple complex?",
    a: "The SGPC runs sarais (pilgrim rest houses) next to the Golden Temple, and some rooms can be booked online. The Tribune reported in June 2024 that SGPC accepts bookings only through its official website, www.sgpcsarai.com, with payments of about ₹500 to ₹1,100, and that fake sites using Golden Temple photos had cheated devotees. Never pay a sarai booking by QR code or WhatsApp.",
  },
  {
    q: "What is the Wagah border ceremony timing in winter?",
    a: "The timing follows sunset and changes through the year. A visitor guide checked on 25 December 2026 puts the winter slot at 4:30 to 5:00 PM since 16 November 2026, and suggests reaching about two hours early. The BSF moved it to 6:00 PM in summer, The Tribune reported, so confirm the time the day before you go.",
  },
  {
    q: "How many days are enough for Amritsar?",
    a: "Two nights suits most trips from Delhi NCR: one evening and early morning at the Golden Temple, an afternoon for the Wagah–Attari ceremony, and time for Jallianwala Bagh, the Partition Museum and the food lanes. Add a night if you want to see the Golden Temple at a quieter hour or combine Amritsar with Dharamshala.",
  },
  {
    q: "How do I reach Amritsar from Delhi?",
    a: "The fastest everyday options are the train and the plane. The 12013 Shatabdi leaves New Delhi at 16:30 and reaches Amritsar at 23:05, and the 22487 Vande Bharat leaves Old Delhi at 15:15 and arrives at 20:45 six days a week, per RailYatri. Flights take about an hour, and the airport is roughly 13 km from the Golden Temple. By road it takes about eight hours until the new expressway opens fully.",
  },
  {
    q: "Is Airbnb cheap in Amritsar?",
    a: "Compared with most tourist cities, yes. In December 2026 Airbnb's Amritsar page showed average nightly prices of about US$28–29 through the year, with January and February at US$29. Prices barely change by season, so the bigger saving comes from avoiding Gurpurab weekends and long weekends.",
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
  ["Best all-round base", "In or near the walled city around the Golden Temple, Heritage Street and Hall Bazaar"],
  ["Families wanting quiet and parking", "Ranjit Avenue, or the Mall Road and Lawrence Road side"],
  ["Late train or early departure", "Near Amritsar Junction, on Queens Road or the station side"],
  ["Groups and two families", "A whole house or villa in Ranjit Avenue, Green Avenue or on the city's outer roads"],
  ["From Delhi", "Shatabdi or Vande Bharat in 5.5–6.5 hours; about an hour by air; about 8 hours by road for now"],
  ["Airbnb on the page (Dec 2026)", "About 930 rentals, average about US$29 a night in January and February"],
  ["Rough night rate (estimate)", "₹800–₹2,500 for a guest-house room; ₹2,500–₹6,000 for a whole flat; ₹8,000–₹20,000+ for a large house or villa"],
  ["Busy dates ahead", "Lohri and Maghi (13–14 Jan), Republic Day weekend (23–26 Jan), Valentine's weekend (13–14 Feb), Holi (22 Mar) and Vaisakhi (14 Apr 2027)"],
];

const areaRows = [
  [
    "Walled city near the Golden Temple (Heritage Street, Hall Bazaar, Katra Ahluwalia)",
    "Pilgrims, first-timers, couples",
    "SGPC sarais, small hotels, guest houses and a few flats in old buildings",
    "Crowds, narrow lanes, very little parking; noise late into the night",
  ],
  [
    "Railway station side (Queens Road, Hall Gate edge)",
    "Late trains, early departures, short stays",
    "Budget and mid-range hotels close to Amritsar Junction",
    "Busy roads; check the room faces away from traffic",
  ],
  [
    "Mall Road, Lawrence Road and Court Road",
    "Families, food weekends",
    "Mid-range hotels, older bungalows, flats near shops and restaurants",
    "A cab or auto ride to the Golden Temple; jams at peak hours",
  ],
  [
    "Ranjit Avenue (including B, C and D blocks)",
    "Families, longer stays, café lovers",
    "Whole flats and houses on tree-lined streets near malls and cafés",
    "Farther from the walled city; plan rides for dawn visits",
  ],
  [
    "Green Avenue, Basant Avenue and nearby colonies",
    "Groups, two families, stays with a kitchen",
    "Independent floors and houses in residential blocks",
    "Society rules on visitors and parking; fewer shops at night",
  ],
  [
    "Outer roads (GT Road, Airport Road, Majitha and Batala roads)",
    "Road trips, large groups, wedding guests",
    "Bigger hotels, banquet hotels and villas with lawns",
    "Long rides into the old city; check the drive time to the temple",
  ],
];

const travellerRows = [
  ["Pilgrimage, dawn and night darshan", "Walled city or an SGPC sarai", "You can walk in at any hour without a cab"],
  ["Couple on a first weekend", "Near Heritage Street, or a flat near Mall Road", "Walk the old city by day, eat out in the evening"],
  ["Family with elders", "A hotel or ground-floor flat with car access, on the Mall Road side or in Ranjit Avenue", "Fewer stairs, parking at the door, short ride to the temple"],
  ["Group of friends or two families", "A whole house in Ranjit Avenue or Green Avenue", "Space, a kitchen and parking for less per head"],
  ["Late Shatabdi arrival", "Near Amritsar Junction for the first night", "The 12013 reaches at 23:05, too late for a long ride"],
  ["Amritsar with Dharamshala", "Two nights Amritsar, then the hills", "Both trips start on the same road north from Delhi"],
];

const datesRows = [
  ["Wed 13 – Thu 14 Jan 2027", "Lohri and Maghi", "Punjab festival week; local family travel and busy gurdwaras"],
  ["Mid-January 2027", "Guru Gobind Singh Ji's Prakash Purab", "AstroSage lists 15 Jan (lunar date); Gurpurabs draw very large crowds"],
  ["Sat 23 – Tue 26 Jan 2027", "Republic Day long weekend", "Trains and stays fill from Delhi NCR; Moderate-policy cut-off is 18 Jan"],
  ["January – February weekdays", "Coldest, quietest weeks", "Best value; dress for fog and cold mornings at the temple"],
  ["Sat 13 – Sun 14 Feb 2027", "Valentine's weekend", "Flats near Heritage Street and Mall Road fill early"],
  ["Mon 22 Mar 2027", "Holi, with Hola Mohalla at Anandpur Sahib from about 23 Mar", "Long weekend from Delhi NCR; Anandpur Sahib draws large crowds"],
  ["Wed 14 Apr 2027", "Vaisakhi", "One of the busiest days of the year at the Golden Temple"],
];

const typeRows = [
  ["SGPC sarai room", "Pilgrims, short stays", "About ₹500–₹1,100 (Tribune, 2024)", "Book only on the official site; simple rooms, house rules"],
  ["Guest-house or small hotel room", "Couples, solo travellers", "₹800–₹2,500", "Heater, hot water, lift or stairs, distance to the temple"],
  ["Whole flat (Airbnb)", "Families, couples wanting a kitchen", "₹2,500–₹6,000", "Heating, parking, floor and lift, caretaker"],
  ["Large house or villa", "Groups, two families, wedding guests", "₹8,000–₹20,000+", "Beds for everyone, bathrooms, society rules, power backup"],
];

const costRows = [
  ["Stay (2 nights)", "₹2,000–₹12,000", "₹6,000–₹30,000 (whole flat or house)"],
  ["Airbnb service fee and taxes", "Shown at checkout", "Shown at checkout"],
  ["Delhi–Amritsar return (train, or fuel and tolls)", "₹4,000–₹9,000", "₹8,000–₹16,000"],
  ["Food", "₹2,000–₹5,000", "₹5,000–₹10,000"],
  ["Local autos, cabs and the Wagah trip", "₹1,500–₹3,500", "₹2,500–₹5,000"],
  ["Rough total before fees", "₹9,500–₹29,500", "₹21,500–₹61,000"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="where-to-stay-in-amritsar"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-29"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/hp-3.webp"
          width={1024}
          height={682}
          fetchPriority="high"
          decoding="async"
          alt="Where to stay in Amritsar: a rooftop terrace at sunset with white day beds, cushions and paper lanterns over the trees, the kind of shared terrace guests use at a city apartment stay"
          className="w-full max-w-xl mx-auto rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Where to Stay in Amritsar: Best Areas, Airbnb Costs and Tips for a Trip From Delhi
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          Where to stay in Amritsar depends on one question: how often you want to walk to the Golden Temple. The shrine sits in a crowded walled city with narrow lanes and very little parking, while the calmer flats, cafés and bigger homes are a cab ride away in Ranjit Avenue and around Mall Road. With Lohri, the Republic Day weekend and Valentine&apos;s ahead, this guide compares the main areas, with Airbnb prices, Delhi trains, the winter Wagah timing and the questions to ask a host.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For a first trip from Delhi NCR, stay in or near the walled city
            around the Golden Temple, close to Heritage Street, so you can walk
            to the shrine at dawn and after dark. Families wanting quiet
            streets, parking and a whole flat do better in Ranjit Avenue or on
            the Mall Road side, and late-train arrivals near Amritsar Junction.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Amritsar Stay Guide at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Night rates, ride times and budgets here are rough estimates for January to April 2027, not quotes. Airbnb counts and prices come from Airbnb&apos;s Amritsar page as shown in December 2026; Airbnb rules are linked to its Help Centre, and news, train times and distances to the pages they come from.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Where to Stay in Amritsar: Which Area Is Best?
        </h2>

        <p className="mb-6">
          The best area to stay in Amritsar is the walled city near the Golden Temple if the shrine is the reason for the trip, and Ranjit Avenue if you want a quiet, modern base. Airbnb&apos;s own <a href="https://www.airbnb.com/amritsar-india/stays" target="_blank" rel="noopener noreferrer" className="underline">Amritsar page</a> makes the same split: it says many travellers stay near the Golden Temple area for the atmosphere and access to the main sights, and that Ranjit Avenue is often suggested for its cafés, tree-lined streets and quieter feel. The rest of the city fills the gaps between those two.
        </p>

        <Table
          headers={["Area", "Best for", "What you find here", "Watch out for"]}
          rows={areaRows}
        />

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          The walled city: walk to the Golden Temple
        </h3>

        <p className="mb-6">
          Staying inside or at the edge of the old city means you can walk to the Golden Temple before sunrise and again after dinner, when it is lit up, and reach Jallianwala Bagh and the bazaars on foot. The trade-off is crowds and parking. More than two lakh devotees visit on Gurpurabs and weekends, and the Saragarhi parking lot is too small, so cars spill onto roads and markets inside the walled city, <a href="https://www.tribuneindia.com/news/amritsar/amritsar-parking-crunch-defunct-bollards-spell-trouble-for-golden-temple-visitors/" target="_blank" rel="noopener noreferrer" className="underline">The Tribune reported in October 2026</a>. The same report says Heritage Street is meant to be vehicle-free but about 20 automatic bollards there were out of order. If you drive, ask your host exactly where the car will stay.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          SGPC sarais: simple rooms next to the shrine
        </h3>

        <p className="mb-6">
          The SGPC runs pilgrim sarais beside the complex, and some rooms can be booked online. SGPC told <a href="https://www.tribuneindia.com/news/amritsar/fake-websites-dupe-golden-temple-devotees-on-pretext-of-booking-sarai-628723" target="_blank" rel="noopener noreferrer" className="underline">The Tribune in June 2024</a> that bookings are taken only through its official site, www.sgpcsarai.com, which issues a receipt, with payments of about ₹500 to ₹1,100. Fake portals using Golden Temple photos had asked devotees for ₹850 to ₹4,200 by QR code or wallet and then gone silent. SGPC says it never asks for payment through a QR code or a link on another platform.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Ranjit Avenue and Mall Road: quieter, with space
        </h3>

        <p className="mb-6">
          Ranjit Avenue is a planned area of wide roads, malls and cafés, and many of Amritsar&apos;s whole-flat Airbnbs are listed there, including in its B, C and D blocks. Mall Road, Lawrence Road and Court Road sit between it and the old city, with older bungalows, mid-range hotels and well-known places to eat. Both suit families with elders and longer stays: you get parking, lifts and quieter nights, and pay with a cab ride of roughly 20–30 minutes (our estimate) to the Golden Temple at busy hours.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          The station side and the outer roads
        </h3>

        <p className="mb-8">
          Hotels around Amritsar Junction and Queens Road make sense for one night when you arrive on the late Shatabdi or leave early. Bigger hotels, banquet properties and villas with lawns sit on the outer roads such as GT Road and Airport Road; they suit wedding guests and large groups travelling by car, but check the drive time into the old city before you book.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Area Suits Your Kind of Trip?
        </h2>

        <Table
          headers={["Trip", "Where to stay", "Why"]}
          rows={travellerRows}
        />

        <p className="mb-8">
          Many Delhi NCR travellers pair Amritsar with the hills; our guide on <Link href="/blogs/where-to-stay-in-mcleodganj" className="underline">where to stay in McLeodganj</Link> compares Bhagsu, Dharamkot and lower Dharamshala for the second leg. If you are weighing a whole flat against a hotel room for a family, see <Link href="/blogs/airbnb-vs-hotel-delhi" className="underline">Airbnb vs hotel for a family or group trip</Link>; the same trade-offs apply in Amritsar.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Is the Wagah Border Ceremony Timing, and How Do You Plan It?
        </h2>

        <p className="mb-6">
          In winter the Beating Retreat at the Attari–Wagah border runs in the late afternoon, and the slot moves with sunset. A visitor guide last checked on 25 December 2026 puts it at <a href="https://suzutravels.com/wagah-border-ceremony/" target="_blank" rel="noopener noreferrer" className="underline">4:30 to 5:00 PM since 16 November 2026</a>, and advises reaching about two hours early to clear security. In summer the BSF moved it to 6:00–6:30 PM from 1 May 2026, <a href="https://www.tribuneindia.com/news/amritsar/beating-retreat-at-attari-wagah-border-gets-new-timing-heres-the-new-schedule/" target="_blank" rel="noopener noreferrer" className="underline">The Tribune reported</a>, so always confirm the time the day before.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Distance:</strong> about 28–30 km west of the city, around 45 minutes by car, per the same guide. Your stay&apos;s location barely matters for this trip; book a cab or a shared tour from wherever you are.</li>
          <li><strong>Entry:</strong> free, with no official paid VIP ticket; sites selling &quot;VIP passes&quot; are selling transport or tours. Indian visitors should carry government photo ID, and foreigners their original passport.</li>
          <li><strong>What to leave behind:</strong> bags, food and large water bottles are not allowed. Leave them at your stay or locked in the car.</li>
          <li><strong>What has changed:</strong> since May 2025 the gates stay shut during the drill and the handshake between commanders has been dropped, while the flag-lowering continues, the guide notes.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Are Amritsar Stays Busiest in 2027?
        </h2>

        <p className="mb-6">
          Book these weeks first and save the cancellation cut-off date.
        </p>

        <Table
          headers={["Dates", "What is on", "What it means for stays"]}
          rows={datesRows}
        />

        <p className="mb-8">
          Gurpurab dates differ between the Nanakshahi and lunar calendars, and <a href="https://www.astrosage.com/2027/sikh-holidays-2027.asp" target="_blank" rel="noopener noreferrer" className="underline">AstroSage</a> lists Maghi on 14 January, Hola Mohalla from about 23 March and Vaisakhi on 14 April 2027, while advising readers to confirm with the SGPC Jantri. Holi falls on Monday 22 March per <a href="https://hindutone.com/festivals/holi-2027/" target="_blank" rel="noopener noreferrer" className="underline">Hindutone</a>, and the Republic Day weekend follows from 26 January falling on a Tuesday. Amritsar&apos;s Airbnb prices hardly move through the year (about US$27–29 a night on average), so the saving comes from avoiding these dates, not from picking a month.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do You Get From Delhi to Amritsar?
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>By train:</strong> the daily 12013 Shatabdi leaves New Delhi at 16:30 and reaches Amritsar at 23:05, covering 448 km, per <a href="https://www.railyatri.in/trains/route-12013-Shatabdi-Express" target="_blank" rel="noopener noreferrer" className="underline">RailYatri</a>. The 22487 Vande Bharat leaves Old Delhi at 15:15 and arrives at 20:45 six days a week, and the return 22488 leaves Amritsar at 08:20 and reaches Old Delhi at 13:50, per <a href="https://www.railyatri.in/trains/route-22488-Vande-Bharat-Express" target="_blank" rel="noopener noreferrer" className="underline">RailYatri</a>. Check IRCTC for fog-season changes before you travel.</li>
          <li><strong>By air:</strong> Sri Guru Ram Dass Jee International Airport is about 11 km northwest of the city centre and about 13 km, or 20–30 minutes, from the Golden Temple, according to <a href="https://www.goindigo.in/airport-directory/india/amritsar-atq.html" target="_blank" rel="noopener noreferrer" className="underline">IndiGo&apos;s airport guide</a>. Morning flights can be held up by winter fog, so keep the first evening light.</li>
          <li><strong>By road:</strong> Delhi to Amritsar takes about eight hours today, and should drop to about four once the Delhi–Amritsar–Katra Expressway is complete. NHAI is targeting March 2027 for the main corridor, but the whole route may not be open by then, <a href="https://www.businesstoday.in/india/story/planning-a-trip-to-amritsar-or-vaishno-devi-this-new-expressway-could-save-up-to-8-hours-573144-2026-12-14" target="_blank" rel="noopener noreferrer" className="underline">Business Today reported on 14 December 2026</a>. In fog season, leave after sunrise.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Type of Stay Suits an Amritsar Trip?
        </h2>

        <p className="mb-6">
          Amritsar has a large, low-cost Airbnb market. In December 2026, Airbnb&apos;s Amritsar page listed about 930 rentals with more than 14,860 reviews and a 4.6 average rating; about 830 had Wi-Fi, 450 were marked family-friendly, 440 had a workspace, 290 were pet-friendly and 60 had a pool. It showed average temperatures of about 13°C in January and 15°C in December, so ask about heating. Filter the map by area, because &quot;near Golden Temple&quot; in a title can mean a 5-minute walk or a 25-minute ride.
        </p>

        <Table
          headers={["Stay type", "Best for", "Rough night rate (estimate)", "Check before booking"]}
          rows={typeRows}
        />

        <p className="mb-8">
          Pool villas are rare in Amritsar and mostly sit on the outer roads; in January the pool is for looks unless the host confirms it is heated. For a wider look at whole-home bookings, our guide to <Link href="/blogs/airbnb-booking-weekend-getaway-delhi-ncr" className="underline">booking an Airbnb for a weekend getaway</Link> covers the basics.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does an Amritsar Weekend From Delhi Cost?
        </h2>

        <p className="mb-6">
          As a rough estimate, a couple can do two nights in Amritsar from Delhi NCR for about ₹9,500–₹29,500, and a group of four sharing a whole flat or house for about ₹21,500–₹61,000 in total, before Airbnb&apos;s fees and taxes. Langar at the Golden Temple is free for everyone, which keeps food costs down for pilgrims.
        </p>

        <Table
          headers={["Cost line (estimate)", "Couple, 2 nights", "Group of 4, 2 nights"]}
          rows={costRows}
        />

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Know Before Booking a Stay in Amritsar?
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Golden Temple etiquette:</strong> cover your head, remove shoes and wash your feet before entering, and avoid alcohol, tobacco and meat in and around the complex. Hosts in the walled city often set similar house rules, so read them first.</li>
          <li><strong>Fake booking sites:</strong> scams target pilgrims looking for sarais and hotels near the temple, as The Tribune&apos;s 2024 report shows. Our guide to <Link href="/blogs/fake-airbnb-listing-scams-delhi-ncr" className="underline">fake Airbnb listing scams</Link> lists the warning signs, from UPI discounts to fake support numbers.</li>
          <li><strong>Parties at the stay:</strong> Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/2704/" target="_blank" rel="noopener noreferrer" className="underline">party and events rules</a> ban disruptive gatherings and open-invite parties regardless of size, which matters for Lohri and wedding-season groups in houses.</li>
          <li><strong>Foreign guests:</strong> hosts must report foreign guests through Form C, as Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/1641" target="_blank" rel="noopener noreferrer" className="underline">India guidance</a> explains, so expect to share passport and visa details.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Ask an Amritsar Host Before Booking?
        </h2>

        <p className="mb-6">
          Ask these in the Airbnb chat so the answers stay on record:
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li><strong>Exact location:</strong> how many minutes on foot, or by auto, to the Golden Temple&apos;s main entrance, and is the route open to cars late at night?</li>
          <li><strong>Parking:</strong> is there a dedicated spot, or will the car sit on the street or in a paid lot?</li>
          <li><strong>Floor and lift:</strong> old-city buildings often have steep stairs; ask about the floor and whether there is a lift if elders are coming.</li>
          <li><strong>Heating and hot water:</strong> a heater in every bedroom, a working geyser, blankets and power backup for winter nights.</li>
          <li><strong>Guest count:</strong> Airbnb asks guests to <a href="https://www.airbnb.com/help/article/1515/what-should-i-do-if-my-guest-wants-to-bring-extra-people" target="_blank" rel="noopener noreferrer" className="underline">check with the host before bringing extra people</a>, so declare everyone, including a driver who needs a bed.</li>
          <li><strong>House rules:</strong> Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/4168" target="_blank" rel="noopener noreferrer" className="underline">house rules and fees policy</a> says rules must be shown before you book and cannot be added afterwards. Read them on visitors, cooking, alcohol, quiet hours and check-out time.</li>
          <li><strong>Payments:</strong> keep the booking on Airbnb. Its <a href="https://www.airbnb.com/help/article/199/paying-outside-airbnb" target="_blank" rel="noopener noreferrer" className="underline">off-platform payment rules</a> allow only certain optional extras to be paid separately.</li>
          <li><strong>Cancellation cut-off:</strong> under Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/475" target="_blank" rel="noopener noreferrer" className="underline">cancellation policies</a>, a Flexible listing refunds in full until 24 hours before check-in and a Moderate one until five days before. Our <Link href="/blogs/airbnb-cancellation-policy-india" className="underline">Airbnb cancellation policy guide</Link> explains each option.</li>
        </ol>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          A Simple Two-Night Amritsar Plan
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Friday:</strong> take the afternoon Vande Bharat or Shatabdi, check in, and walk to the Golden Temple at night if you are staying close.</li>
          <li><strong>Saturday:</strong> return to the Golden Temple before sunrise, then breakfast and Jallianwala Bagh, Heritage Street and the Partition Museum. Leave for Wagah around 2:30 PM for the winter slot, and eat in the old city on the way back.</li>
          <li><strong>Sunday:</strong> a slow morning in the food lanes or the bazaars, then the 08:20 Vande Bharat if you need to be back early, or a later flight.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Amritsar Stay Booking Checklist
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Base chosen by trip type: walled city, sarai, station side, Mall Road or Ranjit Avenue</li>
          <li>Walk or ride time to the Golden Temple confirmed with the host</li>
          <li>Dates checked against Lohri, Gurpurabs, Republic Day weekend, Valentine&apos;s, Holi and Vaisakhi</li>
          <li>Parking, floor and lift confirmed, especially in the old city</li>
          <li>Heaters, hot water, blankets and power backup confirmed</li>
          <li>Every guest declared, including a driver</li>
          <li>House rules read: visitors, alcohol, cooking, quiet hours and check-out</li>
          <li>Sarai booked only on SGPC&apos;s official site, if you want one</li>
          <li>Wagah timing rechecked the day before; ID packed, bags left behind</li>
          <li>Cancellation cut-off date saved; all stay payments on Airbnb</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Booking an Amritsar Trip With Help
        </h2>

        <p className="mb-8">
          When grandparents, two families or a wedding party are travelling, it helps to have someone confirm the beds, heating, parking and real distance to the temple with the owner first. Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book apartments, villas, farmhouses and venues for stays, private celebrations, weddings and corporate events.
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
            Planning an Amritsar Trip?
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
