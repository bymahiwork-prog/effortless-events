import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Where to Stay in Auli: Best Areas, Costs & Airbnb",

  description:
    "Auli slopes, the Auli road or Joshimath town? Compare bases by trip type, see Airbnb costs, the ropeway closure, ski course fees and Delhi travel options.",

  keywords: [
    "where to stay in Auli",
    "Auli vs Joshimath stay",
    "Airbnb in Auli",
    "Auli ropeway status",
    "Auli trip from Delhi",
    "Auli skiing course cost",
    "Auli in January",
  ],

  alternates: { canonical: "/blogs/where-to-stay-in-auli" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Where to Stay in Auli: Best Areas, Costs & Airbnb",

    description:
      "Which part of Auli suits a ski course, a family snow trip or a couple's winter break from Delhi NCR, what it costs this season and what to check before you book.",

    images: ["/farm-59.webp"],
  },
};

const faqs = [
  {
    q: "Where should I stay in Auli?",
    a: "Stay up on the Auli slopes if you are skiing or want to wake up in the snow, because the ski area, chairlift and Nanda Devi views are right outside. Stay in Joshimath (Jyotirmath) town, 14–16 km below, if you want cheaper rooms, more food options and an easier road out. Homestays and cottages along the Joshimath–Auli road sit in between and suit families and couples.",
  },
  {
    q: "Is it better to stay in Auli or Joshimath?",
    a: "Auli is better for skiing, snow and views; Joshimath is better for budget, food, shops and a quick getaway if snow blocks the upper road. With the ropeway closed, staying in Joshimath means a 45–60 minute drive up each day in winter, so skiers and anyone booking a ski course should stay on the slopes.",
  },
  {
    q: "Is the Auli ropeway working?",
    a: "No. The Joshimath–Auli ropeway has been suspended since January 2023, after the Joshimath land subsidence, and no restart had been announced, Pioneer Edge reported in December 2025 and winter guides still reported it shut in December 2026. Visitors use the road from Joshimath. GMVN's chairlift and ski lift inside Auli are separate and run in season, weather permitting.",
  },
  {
    q: "When does it snow in Auli?",
    a: "GMVN says Auli is usually snow-covered from January to March, with December as the start of the season. In 2026 the first snow fell around 10–12 December and then melted lower down, so January and February are the safest months to book if snow is the point of the trip.",
  },
  {
    q: "How many days are enough for Auli?",
    a: "Plan at least five days from Delhi NCR for a two-night Auli stay: the drive is about 500 km each way and most people break it in Rishikesh or on the way up. A GMVN beginner ski course alone takes three to seven days, so skiers should plan a week.",
  },
  {
    q: "How do I reach Auli from Delhi?",
    a: "Drive or take a bus to Rishikesh (about 250 km), then go up the Badrinath highway to Joshimath (about 245–255 km, roughly eight hours by Uttarakhand Tourism's estimate), and drive the last 14–16 km to Auli. The nearest airport is Jolly Grant, Dehradun, about 273 km from Auli by GMVN's count, and the nearest railheads are Rishikesh and Haridwar.",
  },
  {
    q: "Is it safe to stay in Joshimath?",
    a: "Thousands of people live in Joshimath and hotels operate, but the town is still sinking very slowly, and scientists told ETV Bharat in April 2026 that monsoon rain is the main risk. In winter, pick a building with no visible cracks, ask the host whether it was assessed after 2023, and avoid any property in an evacuated or red-marked zone.",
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
  ["Best for skiing and snow", "The Auli slopes, near the ski area and chairlift"],
  ["Best for budget and food", "Joshimath (Jyotirmath) town, 14–16 km below Auli"],
  ["Families and couples", "A homestay or cottage on the Joshimath–Auli road, or a slope-side resort with heating"],
  ["Ropeway", "Joshimath–Auli ropeway suspended since January 2023; use the road"],
  ["Snow season", "Usually January–March per GMVN; December snow comes and goes"],
  ["How long", "At least five days from Delhi NCR for two nights in Auli; a week for a ski course"],
  ["From Delhi", "About 500 km: Delhi–Rishikesh, then roughly 8 hours up the Badrinath highway to Joshimath"],
  ["Rough night rate (estimate)", "₹1,500–₹3,500 for a Joshimath homestay room; ₹4,000–₹12,000 for a slope-side hotel or resort room; ₹6,000–₹15,000 for a whole cottage"],
  ["Busy dates ahead", "New Year week, Republic Day weekend (23–26 Jan), National Winter Games (tentatively 2–6 Feb 2027) and Valentine's weekend"],
];

const areaRows = [
  [
    "Auli slopes (upper Auli)",
    "Skiers, ski-course students, snow lovers, photographers",
    "GMVN's ski resort and wooden huts, private resorts and hotels near the ski area and chairlift",
    "Highest prices and coldest nights; after heavy snow the road up may close or allow only 4x4 vehicles",
  ],
  [
    "Joshimath–Auli road",
    "Families, couples, longer stays",
    "Homestays, cottages and small villas between town and the slopes",
    "You still drive to the ski area; check how the host handles snow days and parking",
  ],
  [
    "Joshimath (Jyotirmath) town",
    "Budget trips, late arrivals, groups who want restaurants and shops",
    "Hotels, guest houses and homestays near the market, Narsingh temple and Auli Road",
    "45–60 minutes up to Auli each way in winter; ongoing land subsidence, so check the building",
  ],
  [
    "Villages around Joshimath (Airbnb lists stays near Urgam, Pandukeshwar and Merag Valley)",
    "Slow travellers, trekkers, people who want village life",
    "Homestays, cabins and glamping-style stays",
    "Longer, darker roads; little to do in deep winter beyond the walk and the view",
  ],
  [
    "A night on the way (Rishikesh, Rudraprayag or Karnaprayag)",
    "Anyone driving from Delhi NCR",
    "A halfway stop that cuts the mountain drive in two",
    "Adds a night; mountain roads are best driven in daylight",
  ],
];

const travellerRows = [
  ["First-time skiers on a GMVN course", "GMVN's Auli resort or a slope-side hotel", "Classes start on the slope; no daily drive up"],
  ["Family with kids or grandparents", "Slope-side resort with heating, or a cottage on the Auli road", "Warm rooms, food on site, short drive to the snow"],
  ["Couple", "A cottage or resort with a view, on the slopes or the Auli road", "Quiet evenings and Nanda Devi from the window"],
  ["Friends' group on a budget", "A whole homestay in Joshimath or on the Auli road", "Shared kitchen and lower per-head cost"],
  ["Day trip to the snow only", "Joshimath town", "Cheapest base; go up once the road is clear"],
  ["Trekkers (Gorson Bugyal, Kuari Pass side)", "Auli or a village homestay", "Closer to trailheads; ask about guides and permits"],
];

const dateRows = [
  ["Thu 31 Dec 2026 – Sun 3 Jan 2027", "New Year week", "Highest demand; snow not guaranteed this early"],
  ["January 2027", "Snow season proper; GMVN ski courses usually begin", "Best odds of snow; book slope-side rooms early"],
  ["Sat 23 – Tue 26 Jan 2027", "Republic Day long weekend", "Delhi NCR crowds on the Badrinath highway and in Auli"],
  ["Tentatively 2–6 Feb 2027", "National Ski Championship / Auli National Winter Games", "Teams and officials fill slope-side rooms; dates depend on snow"],
  ["Sat 13 – Sun 14 Feb 2027", "Valentine's weekend", "Couples' cottages fill early"],
  ["March 2027", "Late season; snow thins lower down", "Better value; good for views and treks"],
];

const costRows = [
  ["Stay (3 nights)", "₹6,000–₹30,000 (homestay room to slope-side hotel)", "₹18,000–₹45,000 (resort rooms or a whole cottage)"],
  ["Airbnb service fee and taxes", "Shown at checkout", "Shown at checkout"],
  ["Halfway night on the way up", "₹2,000–₹5,000", "₹4,000–₹9,000"],
  ["Delhi–Joshimath return", "₹4,000–₹8,000 (bus or shared travel for two)", "₹25,000–₹40,000 (hired car with driver) or fuel and tolls in your own car"],
  ["Chairlift, ski hire or lessons", "₹2,000–₹6,000", "₹4,000–₹12,000"],
  ["Food", "₹4,000–₹8,000", "₹10,000–₹18,000"],
  ["Local taxis and 4x4 on snow days", "₹1,500–₹6,000", "₹3,000–₹8,000"],
  ["Rough total before fees", "₹19,500–₹63,000", "₹64,000–₹1,32,000"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="where-to-stay-in-auli"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-27"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/farm-59.webp"
          width={1600}
          height={1066}
          fetchPriority="high"
          decoding="async"
          alt="Where to stay in Auli: a white two-storey cottage with a balcony, a lawn and a small gazebo under a grey winter sky, the kind of whole-house homestay families book below a hill resort"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Where to Stay in Auli: Best Areas, Airbnb Costs and Snow Tips for a Trip From Delhi
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          Where to stay in Auli is a bigger decision than it used to be. The ropeway that once carried visitors from Joshimath up to the slopes has been shut since January 2023, so a room in town now means a winter drive up every day. January and February are Auli&apos;s best snow months, and the Republic Day weekend and the National Winter Games are both ahead. This guide compares the Auli slopes, the Joshimath–Auli road and Joshimath town, with rough Airbnb costs, ski course fees and Delhi travel options.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            Stay on the Auli slopes if you are skiing, booking a GMVN ski
            course or want to wake up in the snow. Stay in Joshimath
            (Jyotirmath), 14–16 km below, for cheaper rooms, food and an easy
            exit if the upper road closes. A homestay or cottage on the
            Joshimath–Auli road suits families and couples.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Auli Stay Guide at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Night rates, travel costs and budgets here are rough estimates for January to March 2027, not quotes. Airbnb figures come from Airbnb&apos;s Joshimath and Auli pages as shown in December 2026; ropeway, snow, ski course and event details are linked to the pages they come from, and Airbnb rules to its Help Centre. Ski courses, lifts and the GMVN resort are run by Garhwal Mandal Vikas Nigam, and timings and fees can change.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Area Is Best to Stay in Auli?
        </h2>

        <p className="mb-6">
          The best area to stay in Auli is the slopes for skiers, the Joshimath–Auli road for families and couples, and Joshimath town for budget trips. Auli is a ski meadow above the town of Joshimath, officially renamed Jyotirmath, in Chamoli district. GMVN puts the ski slopes between about 2,915 m and 3,049 m, per its <a href="https://gmvnonline.com/skiing" target="_blank" rel="noopener noreferrer" className="underline">skiing page</a>, and the town is 14–16 km below by road. It is a small rental market: Airbnb&apos;s <a href="https://www.airbnb.com/joshimath-india/stays" target="_blank" rel="noopener noreferrer" className="underline">Joshimath page</a> lists about 40 rentals with over 170 reviews and a 4.7 average rating, mostly homestay rooms, cottages, cabins and a few domes and campsites, and its <a href="https://www.airbnb.co.uk/auli-laga-joshimath-india/stays" target="_blank" rel="noopener noreferrer" className="underline">Auli Laga Joshimath page</a> shows about 20 stays with a 4.8 rating.
        </p>

        <Table
          headers={["Area", "Best for", "What you find here", "Watch out for"]}
          rows={areaRows}
        />

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          The Auli slopes: for skiing and snow
        </h3>

        <p className="mb-6">
          Staying up on the slopes means the ski area, the chairlift and the view of Nanda Devi are right outside your door. GMVN runs the Auli Ski Resort here with 110 beds, heating, hot water and food, per its skiing page, and its ski courses start on the slope, so students save a daily drive. Private hotels and resorts sit near the ski area too. This is the most expensive and coldest base, and after heavy snow the road up can close for a while or open to four-wheel-drive vehicles only; a Joshimath-side lodge&apos;s <a href="https://www.vaadi.life/auli-snow-today" target="_blank" rel="noopener noreferrer" className="underline">snow log</a> says drivers then charge roughly ₹3,000–₹6,000 a ride. Carry a few days&apos; buffer in your plans.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          The Joshimath–Auli road: the middle ground
        </h3>

        <p className="mb-6">
          Homestays, cottages and small villas along the road between town and the slopes are quieter than town and cheaper than the slopes. They suit a family that wants a warm house, a kitchen and a short drive to the snow, or a couple after a view. Ask how close the snowline usually gets in January, where you park when the road is icy, and whether the host can arrange a 4x4 on snow days.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Joshimath (Jyotirmath) town: cheaper, with a check to make
        </h3>

        <p className="mb-8">
          Town has the most hotels, guest houses and restaurants, the Narsingh temple, and the road out if the weather turns. The drive up takes 45–60 minutes in winter, per a <a href="https://www.lovingtrails.in/blog/auli-snowfall-ropeway-skiing-guide" target="_blank" rel="noopener noreferrer" className="underline">December 2026 winter guide</a>. Joshimath is also the town that cracked in 2023. Scientists from the Wadia Institute told <a href="https://www.etvbharat.com/en/bharat/joshimath-still-in-danger-zone-subsidence-on-need-continuous-monitoring-scientists-enn26042501813" target="_blank" rel="noopener noreferrer" className="underline">ETV Bharat</a> in April 2026 that the town is still sinking very slowly and that monsoon rain is the main risk; NDMA counted 1,403 of 2,152 houses affected and 181 critically unstable buildings evacuated. In winter, choose a building with no visible cracks, ask whether it was assessed after 2023, and skip anything in an evacuated zone.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Area Suits Your Kind of Trip?
        </h2>

        <Table
          headers={["Trip", "Where to stay", "Why"]}
          rows={travellerRows}
        />

        <p className="mb-8">
          Auli is a long trip, so most people from Delhi NCR break the journey. Our guide on <Link href="/blogs/where-to-stay-in-rishikesh" className="underline">where to stay in Rishikesh</Link> compares the town&apos;s areas for a night on the way up. If you only have a long weekend and want snow, compare it with <Link href="/blogs/where-to-stay-in-manali" className="underline">where to stay in Manali</Link>, which has more stays but heavier winter crowds.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Is the Auli Ropeway Open, and How Do You Get Up?
        </h2>

        <p className="mb-6">
          The Joshimath–Auli ropeway is not running. It has been suspended since January 2023, when land subsidence hit Joshimath, and locals said in December 2025 that no work had begun on restarting it or widening the single-lane road, <a href="https://www.pioneeredge.in/auli-tourist-footfall-declines-locals-continue-to-suffer/" target="_blank" rel="noopener noreferrer" className="underline">Pioneer Edge reported</a>. A <a href="https://buzzytrip.com/auli-in-winter/" target="_blank" rel="noopener noreferrer" className="underline">December 2026 status roundup</a> found no restart notice and warned that some official pages still describe the ride as running. Plan on the road.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>The road:</strong> 14–16 km from Joshimath, on a narrow mountain road that can jam on busy weekends and turn icy after snow.</li>
          <li><strong>Chairlift and ski lift:</strong> GMVN runs a chairlift and a ski lift inside Auli, separate from the ropeway, per its skiing page. Winter guides quote roughly ₹300–₹500 per person for the chairlift, paid on site and weather permitting; treat that as a guide and check on the day.</li>
          <li><strong>Snow-making and ice rink:</strong> Auli&apos;s snow guns, installed for the 2011 South Asian Winter Games, were repaired and tested in December 2026, and its ice rink froze solid for the first time on 20 December, with full use expected in January 2027, per a <a href="https://www.uttarakhandheaven.in/2026/12/auli-ice-skating-rink.html" target="_blank" rel="noopener noreferrer" className="underline">roundup citing PTI and ETV Bharat</a>. Public sessions and fees were not announced.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Is the Best Time to Book an Auli Stay?
        </h2>

        <p className="mb-6">
          Book for January or February if snow is the reason for the trip. GMVN says Auli is usually snow-covered from January to March, with December as the start of the season. This winter the first snow fell around 10–12 December and then melted lower down, leaving patches on the slope by 20 December, per the status roundup and the lodge&apos;s snow log. Late December snow is a bonus, not a promise.
        </p>

        <Table
          headers={["Dates", "What's on", "What it means"]}
          rows={dateRows}
        />

        <p className="mb-8">
          The Bharatiya Ski and Snowboard Association lists the <a href="https://www.bssa.in/events/national-ski-championship-2027" target="_blank" rel="noopener noreferrer" className="underline">National Ski Championship 2027</a> at Auli tentatively for 2–6 February, as part of the Auli National Winter Games, and warns the dates may move with the snow. Last season&apos;s carnival and championship ran from 13 to 16 February 2026 with 17 teams and over 300 athletes, <a href="https://www.lokmattimes.com/other-sports/uttarakhand-shitalkin-winter-carnival-begins-in-auli/" target="_blank" rel="noopener noreferrer" className="underline">Lokmat Times reported</a>. The Republic Day weekend comes from 26 January 2027 falling on a Tuesday, per <a href="https://happyfares.in/blog/republic-day-2027-long-weekend-flight-planning/" target="_blank" rel="noopener noreferrer" className="underline">HappyFares</a>. Badrinath is closed for winter, so the highway is quieter than in the yatra season, but Auli itself fills on these dates.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Does a Ski Course in Auli Cost?
        </h2>

        <p className="mb-6">
          GMVN&apos;s ski courses at Auli cost ₹4,800 for three days and ₹10,000 for seven days for Indian adults without boarding, or ₹8,900 and ₹19,900 with boarding, per its 2025–26 programme on the <a href="https://gmvnonline.com/skiing" target="_blank" rel="noopener noreferrer" className="underline">GMVN skiing page</a>. The 2026–27 programme had not been published when we checked. If you are booking a course, stay on the slopes.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Courses:</strong> 3-day and 7-day non-certificate courses, and a 14-day certificate course (₹19,000 without boarding, ₹39,000 with boarding for Indian adults). The 2025–26 season ran January to March.</li>
          <li><strong>Hire and lessons (2025–26):</strong> skis ₹800 a pair for adults, a ski lesson ₹400 a day, goggles ₹200 and gloves ₹400 a day; snowboard ₹1,200 a day and a snowboard lesson ₹600 a day.</li>
          <li><strong>Booking:</strong> GMVN takes enquiries through its site and confirms the slot, course and price; seats per batch are limited.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does an Auli Stay Cost This Winter?
        </h2>

        <p className="mb-6">
          Airbnb&apos;s Joshimath page shows average nightly prices of about US$48 in December, US$36 in January, US$31 in February and US$32 in March, against about US$29–30 in late spring and summer. A three-night Auli trip from Delhi typically costs about ₹19,500–₹63,000 for a couple travelling by bus and ₹64,000–₹1,32,000 for a family of four with a hired car, before Airbnb fees. These are our rough estimates, not quotes:
        </p>

        <Table
          headers={["Cost line", "Couple (bus)", "Family of 4 (car)"]}
          rows={costRows}
        />

        <p className="mb-8">
          Before you pay, read our guide to the <Link href="/blogs/airbnb-cancellation-policy-india" className="underline">Airbnb cancellation policy in India</Link>. Snow that blocks a road is a foreseeable mountain risk, and Airbnb&apos;s <a href="https://www.airbnb.com/help/article/2930" target="_blank" rel="noopener noreferrer" className="underline">Major Disruptive Events policy</a> does not cover foreseeable weather, so the listing&apos;s own cancellation tier decides your refund. Pay for the stay only on Airbnb; its <a href="https://www.airbnb.com/help/article/199/paying-outside-airbnb" target="_blank" rel="noopener noreferrer" className="underline">off-platform payments policy</a> lets hosts take only some optional extras, such as a 4x4 transfer, outside the app.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do You Get From Delhi to Auli?
        </h2>

        <p className="mb-6">
          Auli is roughly 500 km from Delhi, via Haridwar or Rishikesh and the Badrinath highway through Devprayag, Rudraprayag, Karnaprayag and Nandaprayag. Most people take two days or travel overnight.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>By road:</strong> Delhi to Rishikesh is about 250 km, then Rishikesh to Joshimath is about 245–255 km, which Uttarakhand Tourism puts at roughly eight hours, per the status roundup. Add 14–16 km up to Auli. Drive the mountain section in daylight, and in your own car carry snow chains or hire a local 4x4 for the last stretch.</li>
          <li><strong>By bus:</strong> overnight buses run from Delhi to Haridwar and Rishikesh, and local buses and shared jeeps continue to Joshimath. Check current departures locally; they leave early in the morning.</li>
          <li><strong>By train:</strong> Haridwar and Rishikesh are the nearest useful railheads. The Rishikesh–Karnaprayag rail line, which will bring trains much closer, now targets completion in December 2029, <a href="https://swarajyamag.com/news-brief/rs-37000-crore-rishikesh-karnaprayag-railway-project-targets-december-2029-completion-crosses-78-per-cent-mark" target="_blank" rel="noopener noreferrer" className="underline">Swarajya reported</a> in August 2026.</li>
          <li><strong>By air:</strong> Jolly Grant Airport, Dehradun, is about 273 km from Auli by GMVN&apos;s count, so flying saves the plains drive but not the mountain one.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Questions to Ask an Auli Host Before You Book
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Exactly where is the property: on the slopes, on the Auli road or in Joshimath town, and how far from the ski area?</li>
          <li>How are rooms heated, is there power backup, and does hot water run in the morning?</li>
          <li>What happens if snow closes the road: can you arrange a 4x4, and what does it cost?</li>
          <li>Where do we park, and is the approach driveable after snow?</li>
          <li>For Joshimath stays: was the building checked after 2023, and is it outside any evacuated zone?</li>
          <li>Do you serve meals, and can you pack food for a ski day?</li>
          <li>Is there a New Year or holiday surcharge on our dates?</li>
          <li>Which cancellation tier applies if we have to turn back because of weather?</li>
        </ul>

        <p className="mb-8">
          Declare every guest, including a driver; Airbnb asks hosts and guests to use a trip change for extra people, per its <a href="https://www.airbnb.com/help/article/1515/what-should-i-do-if-my-guest-wants-to-bring-extra-people" target="_blank" rel="noopener noreferrer" className="underline">extra guests guidance</a>. House rules shown at booking are what count, per its <a href="https://www.airbnb.co.in/help/article/4168" target="_blank" rel="noopener noreferrer" className="underline">house rules policy</a>, and its <a href="https://www.airbnb.co.in/help/article/2704/" target="_blank" rel="noopener noreferrer" className="underline">party rules</a> ban disruptive gatherings. Foreign guests should expect the host to collect details for the C-Form, per Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/1641" target="_blank" rel="noopener noreferrer" className="underline">India guest registration note</a>, and cancellation tiers are on the <a href="https://www.airbnb.co.in/help/article/475" target="_blank" rel="noopener noreferrer" className="underline">cancellation policies page</a>.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Auli Stay Booking Checklist
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Base chosen by trip type: Auli slopes, the Auli road or Joshimath town</li>
          <li>Dates in January or February if snow matters; New Year, Republic Day weekend and Winter Games dates checked</li>
          <li>At least five days from Delhi NCR, with a halfway night and a weather buffer</li>
          <li>Ski course booked with GMVN first, if you want one, then a slope-side room</li>
          <li>Heating, power backup, hot water and meals confirmed with the host</li>
          <li>Snow-day plan agreed: 4x4 contact, parking and a fallback night in Joshimath</li>
          <li>Joshimath building checked for cracks and assessment</li>
          <li>Warm layers, gloves, sunglasses and snow boots packed</li>
          <li>Every guest declared; cancellation cut-off saved; all stay payments on Airbnb</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Booking an Auli Trip With Help
        </h2>

        <p className="mb-8">
          A couple can usually book a well-reviewed room and sort the drive themselves. When grandparents, young kids or a big group of friends are going, it helps to have someone confirm heating, beds, meals and snow-day transport with the owner first. Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book apartments, villas, farmhouses and venues for stays, private celebrations, weddings and corporate events.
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
            Planning an Auli Trip?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your dates, how many people are coming and what the trip
            is for. Effortless Events can help you find a stay for the trip,
            or a winter getaway closer to Delhi NCR, and confirm the details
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
