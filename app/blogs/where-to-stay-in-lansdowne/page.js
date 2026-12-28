import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Where to Stay in Lansdowne: Best Areas, Costs & Airbnb",

  description:
    "Where to stay in Lansdowne from Delhi: compare the cantonment, Jaiharikhal, the Kotdwar road and Gumkhal, with Airbnb costs, trains and host checks.",

  keywords: [
    "where to stay in Lansdowne",
    "best area to stay in Lansdowne",
    "Airbnb in Lansdowne",
    "Lansdowne homestay",
    "Jaiharikhal or Lansdowne stay",
    "Lansdowne weekend trip from Delhi",
    "Lansdowne in January",
  ],

  alternates: { canonical: "/blogs/where-to-stay-in-lansdowne" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Where to Stay in Lansdowne: Best Areas, Costs & Airbnb",

    description:
      "Which part of Lansdowne suits a quiet couple's weekend, a family trip or a group with a car, what it costs this winter and what to ask a host before you book.",

    images: ["/farmhouse03.webp"],
  },
};

const faqs = [
  {
    q: "Which is the best area to stay in Lansdowne?",
    a: "For a first weekend from Delhi NCR, stay in or right next to the cantonment town, near the market and Gandhi Chowk, so Tip-n-Top, Bhulla Tal and the churches are a short drive or walk away. Rooms there are few, so most visitors stay in resorts and homestays on the roads outside town, such as Jaiharikhal, Deriyakhal and Palkot on the Kotdwar road, or Gumkhal on the Rishikesh road.",
  },
  {
    q: "Can you stay inside Lansdowne cantonment?",
    a: "Yes, but options are limited. Lansdowne is a cantonment town run by a Cantonment Board and home to the Garhwal Rifles regimental centre, so the centre has only a few hotels plus GMVN's state-run property. Most newer stays are just outside, and certain army areas, such as the war memorial, need prior permission to visit.",
  },
  {
    q: "Does it snow in Lansdowne?",
    a: "Rarely, and it seldom settles. A December 2026 Lansdowne guide notes the last brief in-town snowfall was on 22 February 2024, as reported by Amar Ujala. On clear winter mornings you can see snow on distant Himalayan peaks from Tip-n-Top, but for snow underfoot, Dhanaulti, Chopta or Himachal are better bets.",
  },
  {
    q: "How many days are enough for Lansdowne?",
    a: "Two nights is right for most people: one day for Tip-n-Top, Bhulla Tal, the churches and the regimental museum, and one for Tarkeshwar Mahadev or simply a slow day at your stay. The drive from Delhi takes six to seven hours each way, so a one-night trip spends more time on the road than in the hills.",
  },
  {
    q: "How do I reach Lansdowne from Delhi by train?",
    a: "Take the daily 12038 Siddhabali Jan Shatabdi from Old Delhi at 07:00 to Kotdwara, arriving at 13:50, per eRail, then a taxi about 44 km up the hill, which takes around an hour and a half. The return 12037 leaves Kotdwara at 15:35 and reaches Delhi at 22:20, per etrain.info.",
  },
  {
    q: "Is Lansdowne better than Mussoorie for a weekend?",
    a: "Lansdowne is better if you want quiet, forest walks and a small town with little to do; Mussoorie is better for cafés, shopping, Mall Road evenings and a bigger choice of stays. Mussoorie is now faster to reach on the Delhi–Dehradun expressway, while Lansdowne still involves a single hill road from Kotdwar.",
  },
  {
    q: "Is Lansdowne being renamed?",
    a: "A renaming has been proposed but we found no final decision. In April 2026 the Lansdowne Cantonment Board issued a public notice inviting objections to renaming the town Jaswant Garh, and the local BJP MLA wrote to the Defence Minister opposing it, ETV Bharat reported. Bookings still use the name Lansdowne.",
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
  ["Best all-round base", "In or next to the cantonment town, near the market and Gandhi Chowk"],
  ["Quiet pine-forest resort", "Jaiharikhal, a few kilometres beyond the town"],
  ["Families and groups with a car", "A resort or whole cottage on the Kotdwar road: Deriyakhal, Palkot, Bhilangi"],
  ["On the way to Rishikesh", "Gumkhal and Asankhet, about 12 km from the main market"],
  ["Late arrival by train", "Kotdwar for the first night, then 44 km up the hill in daylight"],
  ["From Delhi", "About 240–250 km and 6–7 hours by road via Meerut, Bijnor, Najibabad and Kotdwar; or train to Kotdwara"],
  ["Rough night rate (estimate)", "₹1,500–₹3,500 for a guest-house room; ₹3,500–₹8,000 for a resort room or whole cottage; ₹9,000–₹20,000+ for a large villa"],
  ["Busy dates ahead", "New Year weekend, Republic Day weekend (23–26 Jan), Valentine's weekend (13–14 Feb), Holi (21–22 Mar 2027) and May–June"],
];

const areaRows = [
  [
    "Cantonment town (market, Gandhi Chowk, Tip-n-Top side)",
    "First-timers, couples, anyone without a car",
    "GMVN's state-run rooms and cottages, a few older hotels and homestays",
    "Very few rooms; books out first; army areas have their own rules",
  ],
  [
    "Jaiharikhal",
    "Couples and families wanting a quiet resort",
    "Resorts and hotels in a forested setting near the Jaiharikhal toll point",
    "A short drive into town; little to do at night",
  ],
  [
    "Kotdwar road: Deriyakhal, Palkot, Bhilangi, Upper Gounu",
    "Families and groups with a car",
    "Valley-view resorts, cottages and homestays on the road up from Kotdwar",
    "The further down, the longer every trip into town; hairpin bends after dark",
  ],
  [
    "Gumkhal, Asankhet and the Rishikesh road",
    "Groups pairing Lansdowne with Rishikesh",
    "Resorts and cottages on the Silogi–Rishikesh road",
    "About 12 km from the main market; check road and parking",
  ],
  [
    "Dugadda and Fatehpur, lower down",
    "Budget trips, late arrivals by road",
    "Smaller hotels and homestays nearer the plains",
    "Warmer and less scenic; you drive up for every sight",
  ],
  [
    "Kotdwar town",
    "Train travellers arriving after dark",
    "City hotels near the station",
    "No hill views; 44 km and about 1.5 hours up to Lansdowne",
  ],
];

const travellerRows = [
  ["Couple on a first weekend", "In or next to the cantonment town", "Walk or short drive to Tip-n-Top, Bhulla Tal and the churches"],
  ["Couple wanting a quiet resort", "Jaiharikhal", "Forest setting, a few minutes from town"],
  ["Family with elders", "A resort with car access to the door on the Kotdwar road or in Jaiharikhal", "Fewer steps, restaurant on site"],
  ["Group of friends with a car", "A whole cottage or villa at Deriyakhal, Palkot or Gumkhal", "Space, parking and a kitchen for less per head"],
  ["Train trip without a car", "In town, with a pre-booked taxi from Kotdwara", "You won't need a car once you're up"],
  ["Lansdowne with Rishikesh", "Two nights Lansdowne (Gumkhal side), then Rishikesh", "The Gumkhal road leads towards Rishikesh"],
];

const datesRows = [
  ["Thu 31 Dec 2026 – Sun 3 Jan 2027", "New Year weekend", "Rooms already scarce after a full Christmas; arrive in daylight"],
  ["Sat 23 – Tue 26 Jan 2027", "Republic Day long weekend", "Heavy Delhi NCR traffic towards Meerut; book now"],
  ["January – February weekdays", "Coldest, quietest weeks", "Best value; clearest Himalayan views on dry mornings"],
  ["Sat 13 – Sun 14 Feb 2027", "Valentine's weekend", "Couple-friendly resorts fill early"],
  ["Sun 21 – Mon 22 Mar 2027", "Holika Dahan and Holi", "Long weekend from Delhi NCR"],
  ["May – June", "Summer school holidays", "Lansdowne's busiest and priciest months; hotels full on weekends"],
];

const typeRows = [
  ["Guest-house or small hotel room", "Couples, short trips", "₹1,500–₹3,500", "Heater, hot water, steps from the road"],
  ["GMVN room or cottage (state-run)", "Couples and families wanting a central base", "Check GMVN's booking site", "Book early; ask about heating"],
  ["Resort room (Jaiharikhal or Kotdwar road)", "Couples, families with elders", "₹3,500–₹8,000", "Meals included or not, distance to town, car access"],
  ["Whole cottage or homestay (Airbnb)", "Small families, couples wanting a kitchen", "₹3,500–₹8,000", "Heating, caretaker, cooking rules, parking"],
  ["Large villa or two-family cottage", "Groups and two families", "₹9,000–₹20,000+", "Beds for everyone, bathrooms, meals, power backup"],
];

const costRows = [
  ["Stay (2 nights)", "₹3,000–₹16,000", "₹10,000–₹40,000 (whole cottage or villa)"],
  ["Airbnb service fee and taxes", "Shown at checkout", "Shown at checkout"],
  ["Delhi–Lansdowne return (train and taxi, or fuel and tolls)", "₹4,000–₹7,000", "₹6,000–₹10,000"],
  ["Food", "₹2,500–₹5,000", "₹6,000–₹12,000"],
  ["Local cab, Tarkeshwar outing, museum and boating", "₹1,500–₹3,500", "₹2,500–₹6,000"],
  ["Rough total before fees", "₹11,000–₹31,500", "₹24,500–₹68,000"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="where-to-stay-in-lansdowne"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-28"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/farmhouse03.webp"
          width={1440}
          height={959}
          fetchPriority="high"
          decoding="async"
          alt="Where to stay in Lansdowne: a glass-fronted two-storey villa with a pool, surrounded by tall trees, the kind of private resort-style stay groups book on the roads outside a hill town"
          className="w-full max-w-xl mx-auto rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Where to Stay in Lansdowne: Best Areas, Airbnb Costs and Tips for a Trip From Delhi
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          Where to stay in Lansdowne is a bigger decision than the town&apos;s size suggests. Lansdowne is a small army cantonment with only a handful of rooms in the centre, so most stays are spread along the roads to Kotdwar, Jaiharikhal and Gumkhal, some of them half an hour from the sights. With rooms in and around the town fully booked over Christmas 2026 and the New Year, Republic Day and Valentine&apos;s weekends ahead, this guide compares the main areas, with rough Airbnb costs, Delhi travel options, local rules and the questions to ask a host.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For a first weekend from Delhi NCR, stay in or right next to the
            cantonment town, near the market and Gandhi Chowk, close to
            Tip-n-Top and Bhulla Tal. Couples who want a quiet
            resort choose Jaiharikhal, groups with a car get more
            space at Deriyakhal or Palkot on the Kotdwar road, and trips going
            on to Rishikesh stay at Gumkhal.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Lansdowne Stay Guide at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Night rates, distances and budgets here are rough estimates for January to March 2027, not quotes. Airbnb counts and prices come from Airbnb&apos;s Lansdowne page as shown in late December 2026; Airbnb rules are linked to its Help Centre, and news, train times and distances to the pages they come from.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Where to Stay in Lansdowne: Which Area Is Best?
        </h2>

        <p className="mb-6">
          The best area to stay in Lansdowne is as close to the town as your budget and group size allow, because every sight is in or near the cantonment and the roads outside are narrow and winding. Lansdowne sits at about 1,700 m, 44 km above Kotdwar railway station, and was developed as the training centre of the Garhwal Rifles, whose first battalion moved here in 1887, according to <a href="https://en.wikipedia.org/wiki/Lansdowne,_India" target="_blank" rel="noopener noreferrer" className="underline">Wikipedia</a>. The regiment is still based here, and a Cantonment Board runs the town; the centre has relatively few places to stay, so most rooms are on the roads outside it.
        </p>

        <Table
          headers={["Area", "Best for", "What you find here", "Watch out for"]}
          rows={areaRows}
        />

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          The cantonment town: central, but few rooms
        </h3>

        <p className="mb-6">
          Staying in town puts Tip-n-Top, St Mary&apos;s Church, Bhulla Tal, the market and the regimental museum within a short walk or drive. The state tourism corporation GMVN runs a central property here; a state investment brochure describes it as five cottages and six rooms with a restaurant on about 2.67 acres in the town centre, with the main sights 1–1.5 km away (<a href="https://destinationuttarakhand.uk.gov.in/investorsummit/investible_project/Tourism_Divestment_of_GMVN_Lansdowne_17.pdf" target="_blank" rel="noopener noreferrer" className="underline">Destination Uttarakhand</a>). The same document lists it for private redevelopment, so check its current status and rates on GMVN&apos;s own booking site before planning around it.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Jaiharikhal: the quiet resort base
        </h3>

        <p className="mb-6">
          Jaiharikhal, a few kilometres past the town, has resorts and hotels in a quieter, forested setting. It suits couples and families who want a quiet stay with a restaurant on site and do not mind a short drive into Lansdowne for the sights.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          The Kotdwar road: space for families and groups
        </h3>

        <p className="mb-6">
          Most of the larger resorts, cottages and homestays sit on the road up from Kotdwar, at places such as Deriyakhal (roughly 3.5–5 km from town), Palkot (about 7 km before the centre), Bhilangi (roughly halfway down) and Upper Gounu, according to a <a href="https://housing.com/news/resorts-in-lansdowne-for-a-beautiful-vacation" target="_blank" rel="noopener noreferrer" className="underline">Housing.com resort roundup</a>. In June 2026, when hotels in Lansdowne were full, Amar Ujala listed Deriyakhal, Palkot, Bhilangi, Dhobighat, Fatehpur, Jaiharikhal, Gumkhal and Asankhet among the places that had also filled, a good map of where the rooms are (<a href="https://www.amarujala.com/uttarakhand/chamoli/tourists-flocked-to-lansdowne-over-the-weekend-even-hotel-rooms-were-unavailable-gopeshwar-news-c-49-1-kdr1001-124344-2026-06-13" target="_blank" rel="noopener noreferrer" className="underline">Amar Ujala, Hindi</a>). The closer to Deriyakhal, the shorter each trip into town.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Gumkhal and the Rishikesh road
        </h3>

        <p className="mb-8">
          Gumkhal, on the Silogi–Rishikesh road about 12 km from the main market, has resorts that suit groups heading on to Rishikesh. Our guide on <Link href="/blogs/where-to-stay-in-rishikesh" className="underline">where to stay in Rishikesh</Link> compares Tapovan, Laxman Jhula and the riverside camps for the second half of that trip.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Area Suits Your Kind of Trip?
        </h2>

        <Table
          headers={["Trip", "Where to stay", "Why"]}
          rows={travellerRows}
        />

        <p className="mb-8">
          If you want more cafés and evening walks than Lansdowne offers, our guide on <Link href="/blogs/where-to-stay-in-mussoorie" className="underline">where to stay in Mussoorie</Link> compares Mall Road, Landour and Dhanaulti, and for a safari weekend on a similar drive, see <Link href="/blogs/where-to-stay-in-jim-corbett" className="underline">where to stay in Jim Corbett</Link>. For a similar small cantonment town on the Himachal side, see <Link href="/blogs/where-to-stay-in-kasauli" className="underline">where to stay in Kasauli</Link>.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Does It Snow in Lansdowne, and When Is the Best Time to Go?
        </h2>

        <p className="mb-6">
          Lansdowne rarely gets snow, so go for quiet and mountain views, not snowfall. A <a href="https://suzutravels.com/lansdowne-in-december/" target="_blank" rel="noopener noreferrer" className="underline">December 2026 Lansdowne guide</a> notes that the last in-town snowfall it found was a brief fall on 22 February 2024 that did not settle, while on clear January mornings visitors have counted 30-plus snowy peaks from Tip-n-Top, both as reported by Amar Ujala. Using IMD normals for nearby Tehri, it puts January days at about 15°C and nights at about 3.5°C, so heating matters more than anything else in a winter booking.
        </p>

        <p className="mb-8">
          Weekend demand is strong. Over Christmas 2026 all hotels, resorts and homestays were full, hundreds of visitors had to turn back without rooms and some spent the night in their cars, <a href="https://www.amarujala.com/uttarakhand/kotdwar/crowds-of-tourists-flock-to-lansdowne-markets-buzz-with-activity-kotdwar-news-c-49-1-kdr1001-129091-2026-12-26" target="_blank" rel="noopener noreferrer" className="underline">Amar Ujala reported</a>. Do not drive up on a holiday weekend without a confirmed booking.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Are Lansdowne Stays Busiest in 2027?
        </h2>

        <p className="mb-6">
          Book these weeks first and save the cancellation cut-off date.
        </p>

        <Table
          headers={["Dates", "What is on", "What it means for stays"]}
          rows={datesRows}
        />

        <p className="mb-8">
          The Republic Day weekend follows from 26 January 2027 falling on a Tuesday, and Holi 2027 falls on Monday 22 March per <a href="https://hindutone.com/festivals/holi-2027/" target="_blank" rel="noopener noreferrer" className="underline">Hindutone</a>. Airbnb&apos;s <a href="https://www.airbnb.co.uk/lansdowne-india/stays" target="_blank" rel="noopener noreferrer" className="underline">Lansdowne page</a> (UK site) shows average nightly prices of about £45 in January and £43 in February, against £63 in December and £74 in June, so January and February weekdays are the cheapest window.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do You Get From Delhi to Lansdowne?
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>By road:</strong> Lansdowne is around 240 km from Delhi and is often called the nearest hill station to the capital, per <a href="https://www.outlookindia.com/traveller/ot-itinerary-your-2-day-quick-guide-to-lansdowne" target="_blank" rel="noopener noreferrer" className="underline">Outlook Traveller</a>. The usual route is the Delhi–Meerut Expressway, then Meerut, Bijnor, Najibabad and Kotdwar, followed by 44 km on a single hill road; allow six to seven hours and drive the hill section in daylight, the December 2026 guide advises. On foggy winter mornings, leave Delhi after sunrise rather than before.</li>
          <li><strong>By train:</strong> the daily 12038 Siddhabali Jan Shatabdi leaves Old Delhi at 07:00 and reaches Kotdwara at 13:50, covering 231 km, per <a href="https://erail.in/train-enquiry/12038/DSA/KTW" target="_blank" rel="noopener noreferrer" className="underline">eRail</a>. The return 12037 leaves Kotdwara at 15:35 and reaches Delhi at 22:20, with fares of about ₹460 in AC chair car and ₹140 in second sitting, per <a href="https://etrain.info/train/Siddhabali-Exp-12037/schedule" target="_blank" rel="noopener noreferrer" className="underline">etrain.info</a>. Pre-book a taxi for the roughly 1.5-hour climb, and check IRCTC for fog-season changes.</li>
          <li><strong>By air:</strong> Jolly Grant Airport near Dehradun is about 152 km away, per Wikipedia, so flying rarely saves time from Delhi.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Type of Stay Suits a Lansdowne Trip?
        </h2>

        <p className="mb-6">
          Lansdowne is a resort-and-homestay town more than an Airbnb town. In late December 2026 Airbnb&apos;s Lansdowne page listed only about 20 rentals with just over 70 guest reviews, and its search results mixed in homes from Mussoorie, Rishikesh and Dehradun, so filter the map to Lansdowne itself before you book.
        </p>

        <Table
          headers={["Stay type", "Best for", "Rough night rate (estimate)", "Check before booking"]}
          rows={typeRows}
        />

        <p className="mb-8">
          If you are deciding between a whole home and a hotel for a family, our guide to <Link href="/blogs/airbnb-booking-weekend-getaway-delhi-ncr" className="underline">booking an Airbnb for a weekend getaway</Link> covers the basics.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does a Lansdowne Weekend From Delhi Cost?
        </h2>

        <p className="mb-6">
          As a rough estimate, a couple can do two nights in Lansdowne from Delhi NCR for about ₹11,000–₹31,500, and a group of four sharing a whole cottage or villa for about ₹24,500–₹68,000 in total, before Airbnb&apos;s fees and taxes. Weekday nights in January and February are the easiest way to save.
        </p>

        <Table
          headers={["Cost line (estimate)", "Couple, 2 nights", "Group of 4, 2 nights"]}
          rows={costRows}
        />

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Local Rules Should You Know Before Booking?
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Army areas:</strong> the Garhwal Rifles war memorial at the Parade Ground needs prior permission from military authorities, per Wikipedia, and the regimental museum and memorial are listed as closed on Sundays and holidays in the December 2026 guide. Follow photography rules on site.</li>
          <li><strong>The renaming proposal:</strong> in April 2026 the Cantonment Board invited objections to renaming the town Jaswant Garh, and the local MLA opposed it, <a href="https://www.etvbharat.com/en/state/renaming-lansdowne-will-hit-tourism-local-economy-uttarakhand-bjp-mla-writes-to-defence-minister-enn26042504613" target="_blank" rel="noopener noreferrer" className="underline">ETV Bharat reported</a>. Bookings and maps still use Lansdowne.</li>
          <li><strong>Parties at the stay:</strong> Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/2704/" target="_blank" rel="noopener noreferrer" className="underline">party and events rules</a> ban disruptive gatherings and open-invite parties regardless of size, which matters for New Year groups.</li>
          <li><strong>Foreign guests:</strong> hosts must report foreign guests through Form C, as Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/1641" target="_blank" rel="noopener noreferrer" className="underline">India guidance</a> explains, so expect to share passport and visa details.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Ask a Lansdowne Host Before Booking?
        </h2>

        <p className="mb-6">
          Ask these in the Airbnb chat so the answers stay on record:
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li><strong>Exact location:</strong> how many kilometres and minutes is the stay from Gandhi Chowk? &quot;Lansdowne&quot; on a listing can mean 30 minutes away on the Kotdwar road.</li>
          <li><strong>Road and parking:</strong> can a car reach the door, is there parking, and is the last stretch paved? Ask about the road after dark.</li>
          <li><strong>Heating and hot water:</strong> a heater in every bedroom, a working geyser and extra blankets. Ask whether heaters run on power backup during cuts.</li>
          <li><strong>Food:</strong> is there a cook or a kitchen, and what is open nearby in the evening? Outside town, the stay may be your only option for dinner.</li>
          <li><strong>Guest count:</strong> Airbnb asks guests to <a href="https://www.airbnb.com/help/article/1515/what-should-i-do-if-my-guest-wants-to-bring-extra-people" target="_blank" rel="noopener noreferrer" className="underline">check with the host before bringing extra people</a>, so declare everyone, including a driver who needs a bed.</li>
          <li><strong>House rules:</strong> Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/4168" target="_blank" rel="noopener noreferrer" className="underline">house rules and fees policy</a> says rules must be shown before you book and cannot be added afterwards. Read them on visitors, pets, bonfires and check-out time.</li>
          <li><strong>Payments:</strong> keep the booking on Airbnb. Its <a href="https://www.airbnb.com/help/article/199/paying-outside-airbnb" target="_blank" rel="noopener noreferrer" className="underline">off-platform payment rules</a> allow only certain optional extras to be paid separately. A discount for paying the whole stay on UPI is a red flag; our guide to <Link href="/blogs/fake-airbnb-listing-scams-delhi-ncr" className="underline">fake Airbnb listing scams</Link> lists the other signs.</li>
          <li><strong>Cancellation cut-off:</strong> under Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/475" target="_blank" rel="noopener noreferrer" className="underline">cancellation policies</a>, a Flexible listing refunds in full until 24 hours before check-in and a Moderate one until five days before. Our <Link href="/blogs/airbnb-cancellation-policy-india" className="underline">Airbnb cancellation policy guide</Link> explains each option.</li>
        </ol>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          A Simple Two-Night Lansdowne Plan
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Friday:</strong> leave Delhi after sunrise, or take the 07:00 train to Kotdwara; climb the hill road in daylight and check in by late afternoon.</li>
          <li><strong>Saturday:</strong> Tip-n-Top before 9 AM for the clearest Himalayan views, then St Mary&apos;s Church, the regimental museum (not on Sundays), Bhulla Tal and the market; sunset from your stay.</li>
          <li><strong>Sunday:</strong> a morning walk to Bhim Pakora or a drive to Tarkeshwar Mahadev, then head down by early afternoon to clear the hill road before dark, or catch the 15:35 train from Kotdwara.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Lansdowne Stay Booking Checklist
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Base chosen by trip type: town, Jaiharikhal, the Kotdwar road, Gumkhal or Kotdwar</li>
          <li>Distance and drive time from Gandhi Chowk confirmed with the host</li>
          <li>Dates checked against New Year, Republic Day weekend, Valentine&apos;s, Holi and summer peak</li>
          <li>Car access, parking and the road after dark confirmed</li>
          <li>Heaters, hot water, blankets and power backup confirmed</li>
          <li>Dinner plan sorted: cook, kitchen or restaurant nearby</li>
          <li>Every guest declared, including a driver</li>
          <li>House rules read: visitors, pets, bonfires and check-out</li>
          <li>Cancellation cut-off date saved; all stay payments on Airbnb</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Booking a Lansdowne Trip With Help
        </h2>

        <p className="mb-8">
          When grandparents, two families or a group of friends are going, it helps to have someone confirm the beds, heating, road access and distance from town with the owner first. Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book apartments, villas, farmhouses and venues for stays, private celebrations, weddings and corporate events.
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
            Planning a Lansdowne Weekend?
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
