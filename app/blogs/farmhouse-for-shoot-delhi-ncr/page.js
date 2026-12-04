import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Farmhouse for Shoot in Delhi NCR: Rent, Rules & Checklist",

  description:
    "Renting a farmhouse for a shoot in Delhi NCR? Listed rates, per-hour vs per-day costs, permission and drone rules, best months and a recce checklist.",

  keywords: [
    "farmhouse for shoot in Delhi NCR",
    "farmhouse for video shoot in Gurgaon",
    "farmhouse for photoshoot in Delhi",
    "shoot location on rent per day Delhi",
    "music video shoot location Delhi NCR",
    "drone shoot permission Delhi",
  ],

  alternates: { canonical: "/blogs/farmhouse-for-shoot-delhi-ncr" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Farmhouse for Shoot in Delhi NCR: Rent, Rules & Checklist",

    description:
      "What a farmhouse shoot location costs in Delhi NCR, which areas suit which look, permission and drone rules, the best months to shoot and what to put in writing.",

    images: ["/farm-33.webp"],
  },
};

const faqs = [
  {
    q: "How much does it cost to rent a farmhouse for a shoot in Delhi NCR?",
    a: "Shoot-tagged Gurgaon farmhouses on Sloshout list about ₹17,000–₹35,000 a night (December 2026), and VenueLook's Delhi video-shoot venues show full-day card rates from about ₹12,000. As a planning estimate, a small farmhouse for a 4–6 hour shoot can cost ₹8,000–₹25,000, while a premium estate for an ad shoot can pass ₹1 lakh a day.",
  },
  {
    q: "Do I need permission to shoot at a private farmhouse in Delhi?",
    a: "Not from the city's e-Film Clearance portal in the usual way. Delhi's Film Policy 2022 guidelines say permission for private locations is taken by signing a location agreement with the owner, under intimation to DTTDC. Government locations, roads and public spaces need separate permission, and high-security zones need Ministry of Home Affairs approval.",
  },
  {
    q: "Can I fly a drone at a farmhouse shoot in Delhi NCR?",
    a: "Only where the airspace allows it. Under India's drone airspace map, green zones need no permission, yellow zones need air traffic control permission and red zones need Central Government permission. Areas within 5–12 km of an operational airport are restricted, so check the Digital Sky map for the exact farmhouse before promising aerial shots.",
  },
  {
    q: "What is the best time of year for an outdoor shoot in Delhi?",
    a: "Late January to March is usually the best window: the worst fog has lifted and the air is cleaner than in November and December. The Pioneer reported in February 2026 that Delhi received no film-shoot applications in December 2025, when air quality was severe, and that shoots returned in January and February.",
  },
  {
    q: "Is a farmhouse booked per hour or per day for a shoot?",
    a: "Both are common. Small shoots often book a 4–6 hour slot, while music videos and ad shoots book a full day of 10–12 hours, sometimes with an extra set-up day. Always agree the overtime rate per hour in writing, because shoots usually overrun.",
  },
  {
    q: "Can we use a generator at a farmhouse shoot during GRAP?",
    a: "It depends on the GRAP stage in force. Diesel generator use is restricted at higher stages in Delhi NCR, so ask whether the farmhouse has enough mains load or a compliant backup, and plan battery-powered lights where you can. Check the current stage the week of your shoot.",
  },
  {
    q: "What should a farmhouse shoot location agreement include?",
    a: "The date and hours, overtime rate, areas you can use, maximum crew and vehicles, power load, props and special effects allowed, whether the property can be named or shown, cleaning and damage terms, the deposit and refund timeline, and what happens if fog or rain forces a new date.",
  },
];

const glanceRows = [
  ["Good for", "Ad films, music videos, YouTube and reels, fashion and catalogue shoots, short films, maternity and family portraits"],
  ["Popular areas", "Chattarpur and South Delhi, Sohna Road and Aravali Retreat, Gwal Pahari and Mangar, Manesar, Noida Sector 135, Murthal for rustic looks"],
  ["Listed rents", "Gurgaon shoot-tagged farms ₹17,000–₹35,000 a night (Sloshout); Delhi video-shoot venues from about ₹12,000 a full day (VenueLook)"],
  ["Typical booking", "4–6 hour slot for small crews; 10–12 hour day for music videos and ads (estimate)"],
  ["Permission", "Location agreement with the owner for private property in Delhi; separate permission for roads, public places and drones"],
  ["Best months", "Late January to March; avoid post-Diwali smog and early-January fog"],
  ["Book ahead", "2–4 weeks for weekdays; longer for weekends in wedding season"],
];

const costRows = [
  ["Gurgaon farmhouses tagged for photo and video shoots", "₹17,000–₹35,000 a night across 15 listings (Sloshout, Dec 2026)"],
  ["Delhi venues listed for video shoots", "552 listed; full-day card rates from about ₹12,000 to ₹2.5 lakh (VenueLook)"],
  ["Small farmhouse, 4–6 hour slot", "About ₹8,000–₹25,000 (estimate)"],
  ["Mid-size farmhouse, 10–12 hour day", "About ₹20,000–₹60,000 (estimate)"],
  ["Premium estate for an ad or film shoot", "About ₹60,000–₹1.5 lakh+ a day (estimate)"],
  ["Overtime", "About ₹2,000–₹8,000 an hour (estimate)"],
  ["Set-up or recce day", "Often 30–50% of the shoot-day rate (estimate)"],
  ["Extra power or generator", "About ₹3,000–₹15,000 a day (estimate)"],
  ["Cleaning and housekeeping", "About ₹2,000–₹10,000 (estimate)"],
  ["Security deposit", "About ₹10,000–₹50,000, refundable (estimate)"],
];

const budgetRows = [
  ["YouTube or reel shoot, 6 people, 5 hours", "₹12,000 rent + ₹2,400 snacks and tea + ₹2,000 cleaning ≈ ₹16,400"],
  ["Independent music video, 25 crew and cast, 12-hour day", "₹35,000 rent + ₹8,000 two hours' overtime + ₹8,000 power + ₹12,500 meals (₹500 a head) + ₹5,000 cleaning ≈ ₹68,500"],
  ["Brand ad, 45 people, 1 set-up day + 1 shoot day", "₹1,00,000 shoot day + ₹40,000 set-up day + ₹15,000 power + ₹27,000 meals (₹300 a head a day) + ₹10,000 cleaning ≈ ₹1,92,000"],
];

const areaRows = [
  ["Chattarpur, Sultanpur, Mehrauli", "Large lawns, pools, grand driveways; quick for Delhi-based crews", "Close to the airport's restricted airspace in places; check the drone map"],
  ["Sohna Road, Aravali Retreat, Gwal Pahari, Mangar, Baliawas", "Aravalli greenery, rocky backdrops, modern villas; most Gurgaon shoot-tagged farms sit here", "Narrow approach roads for big vans; some land has forest-law questions"],
  ["Manesar", "Big open lawns and space to park production vehicles", "Longer drive from Noida and East Delhi"],
  ["Noida Sector 135 and Greater Noida", "Expressway farm belt, modern pool villas; good for Noida and East Delhi crews", "Check the owner allows commercial shoots, not just parties"],
  ["Bijwasan and Kapashera", "Wide farm plots near Dwarka", "Aircraft noise can ruin sync sound; drones heavily restricted near the airport"],
  ["Murthal and Sonipat", "Rustic fields, village and highway-dhaba looks", "Fog on NH-44 on winter mornings"],
];

const seasonRows = [
  ["Late October to mid-November", "Post-Diwali smog; hazy skies and poor air for cast and crew", "Shoot indoors or plan buffer days"],
  ["December", "Often the worst air; Delhi had no film-shoot applications in December 2025 (The Pioneer)", "Avoid big outdoor shoots; indoor sets only"],
  ["Early January", "Dense morning fog", "Start after fog lifts; keep a reserve day"],
  ["Late January to March", "Cleaner air, mild sun, green lawns", "Best outdoor window; book early"],
  ["April to June", "Strong heat and harsh midday light", "Shoot before 11 AM or after 4 PM"],
  ["July to September", "Monsoon rain, lush greens", "Rain covers, non-slip floors and buffer days"],
];

const dayRows = [
  ["6:30–7:30 AM", "Crew call, parking, unload; power check with the caretaker"],
  ["7:30–9:00 AM", "Set-up, lighting, hair and make-up"],
  ["9:00 AM–12:30 PM", "Exterior scenes in soft morning light"],
  ["12:30–1:30 PM", "Lunch break; move to interiors during harsh light"],
  ["1:30–4:00 PM", "Interior scenes, pool or room set-ups"],
  ["4:00–5:30 PM", "Golden-hour exteriors (winter sunset is around 5:30 PM)"],
  ["5:30–7:30 PM", "Night and lit scenes; playback kept low"],
  ["7:30–8:30 PM", "Wrap, clean-up and walkthrough with the owner"],
];

const cell = "border border-gray-300 p-4";

export default function Page() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="farmhouse-for-shoot-delhi-ncr"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-04"
      />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/farm-33.webp"
          width={675}
          height={844}
          fetchPriority="high"
          decoding="async"
          alt="Farmhouse for a shoot in Delhi NCR: a modern farmhouse behind a wide green lawn and shady trees, a natural outdoor set for photo and video shoots"
          className="w-full max-w-2xl mx-auto rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Farmhouse for a Shoot in Delhi NCR: Rent, Rules and Checklist
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Venues • Last updated: December 2026
        </p>
      </section>

      {/* =====================================================
          ARTICLE
      ===================================================== */}

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          A farmhouse for a shoot in Delhi NCR gives a production something a
          studio cannot: lawns, trees, a pool, a driveway and several furnished
          rooms in one private place, with no crowds walking into frame. Brands
          rent them for ad films and catalogue shoots, musicians for music
          videos, and creators for YouTube videos and reels. This guide covers
          what a farmhouse shoot location costs, which part of NCR suits which
          look, the permission and drone rules, the best months to shoot and
          what to put in writing with the owner.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            Expect roughly ₹8,000–₹25,000 for a short slot at a small farmhouse
            and ₹17,000–₹35,000 or more for a full day at a Gurgaon shoot farm.
            Private property in Delhi needs a signed location agreement with
            the owner, not a city permit. Check drone airspace first, and shoot
            outdoors between late January and March for the cleanest air.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Farmhouse Shoot Location at a Glance
        </h2>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
            <tbody>
              {glanceRows.map((row) => (
                <tr key={row[0]}>
                  <td className={`${cell} font-semibold text-black w-1/3`}>
                    {row[0]}
                  </td>
                  <td className={cell}>{row[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-base text-gray-500 mb-10">
          Listed prices come from Sloshout and VenueLook pages seen in December
          2026; rows marked &quot;estimate&quot; are planning ranges, not
          quotes. Rates vary by property, date, hours and crew size. Always get
          a written quote.
        </p>

        {/* =====================================================
            WHY A FARMHOUSE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Why Rent a Farmhouse Instead of a Studio or Public Location?
        </h2>

        <p className="mb-6">
          A farmhouse is the cheapest way to get many looks in one day without
          moving the unit. You can shoot a lawn scene in the morning, a living
          room at noon, a poolside set in the afternoon and a lit driveway at
          dusk, all under one booking.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>
            <strong>Privacy and control.</strong> No passers-by, no crowd
            control and no other teams waiting for the same spot.
          </li>
          <li>
            <strong>Simpler paperwork.</strong> In Delhi, private locations
            need an agreement with the owner rather than the multi-agency
            permissions that roads, markets and monuments require.
          </li>
          <li>
            <strong>Base camp on site.</strong> Rooms work as green rooms,
            make-up rooms and equipment stores, and lawns take vans and
            catering.
          </li>
          <li>
            <strong>Looks that read as &quot;premium&quot;.</strong> Modern
            villas suit lifestyle, fashion and real-estate style ads, while
            older farms suit rustic, wedding and period scenes.
          </li>
        </ul>

        <p className="mb-8">
          Couples planning photos before their wedding have different needs
          (outfit changes, golden-hour light, a smaller team); our guide to a{" "}
          <Link
            href="/blogs/pre-wedding-shoot-farmhouse-delhi-ncr"
            className="text-black underline font-semibold"
          >
            pre-wedding shoot at a farmhouse in Delhi NCR
          </Link>{" "}
          covers that in detail. This guide is for commercial, music and
          creator shoots.
        </p>

        {/* =====================================================
            COST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does It Cost to Rent a Farmhouse for a Shoot in Delhi NCR?
        </h2>

        <p className="mb-6">
          Most farmhouses for shoots in Delhi NCR cost between ₹8,000 for a
          short slot and ₹1 lakh or more for a full day at a premium estate.
          Listed prices give a useful floor. Sloshout&apos;s{" "}
          <a
            href="https://sloshout.com/gurgaon/farmhouse-photo-video-shoot"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            Gurgaon photo and video shoot farmhouse page
          </a>{" "}
          showed 15 properties at ₹17,000–₹35,000 a night in December 2026,
          mostly on Sohna Road and in Aravali Retreat. VenueLook&apos;s{" "}
          <a
            href="https://www.venuelook.com/video-shoots-venues-in-delhi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            Delhi video-shoot venues page
          </a>{" "}
          lists 552 spaces, with full-day card rates from about ₹12,000 up to
          ₹2.5 lakh, and its FAQ puts half-day rentals at about ₹10,000 to
          over ₹1 lakh. Both pages mix party pricing with shoot pricing, so
          treat them as a starting point and ask for a shoot quote.
        </p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
            <thead>
              <tr className="bg-gray-100 text-black">
                <th className={`${cell} text-left`}>Item</th>
                <th className={`${cell} text-left`}>Typical range</th>
              </tr>
            </thead>
            <tbody>
              {costRows.map((row) => (
                <tr key={row[0]}>
                  <td className={`${cell} font-semibold text-black`}>
                    {row[0]}
                  </td>
                  <td className={cell}>{row[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          What pushes the price up?
        </h3>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>
            <strong>Commercial use.</strong> Owners often charge more for a
            brand ad than for a reel, because the property may appear in paid
            media.
          </li>
          <li>
            <strong>Crew size and vehicles.</strong> A 40-person unit with a
            generator van and catering truck needs more space and more
            clean-up than six creators with a car.
          </li>
          <li>
            <strong>Weekends in wedding season.</strong> Saturdays from
            December to February are often held for parties and weddings, so
            weekday shoots are easier to book and may cost less.
          </li>
          <li>
            <strong>Special effects.</strong> Smoke, rain machines, coloured
            powder, fire or water in the pool usually add a fee and a bigger
            deposit.
          </li>
        </ul>

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          Sample shoot budgets
        </h3>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
            <thead>
              <tr className="bg-gray-100 text-black">
                <th className={`${cell} text-left`}>Shoot</th>
                <th className={`${cell} text-left`}>Location costs (estimate)</th>
              </tr>
            </thead>
            <tbody>
              {budgetRows.map((row) => (
                <tr key={row[0]}>
                  <td className={`${cell} font-semibold text-black`}>
                    {row[0]}
                  </td>
                  <td className={cell}>{row[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-base text-gray-500 mb-10">
          These budgets cover the location, power, meals and cleaning only, not
          crew fees, equipment or post-production. Deposits and GST are
          extra. All figures are estimates for planning.
        </p>

        {/* =====================================================
            AREAS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Area of Delhi NCR Is Best for a Farmhouse Shoot?
        </h2>

        <p className="mb-6">
          Pick the area by the look you need and where your crew starts. Every
          extra hour on the road is an hour of paid crew time, so a South Delhi
          unit will usually save money in Chattarpur or on Sohna Road, and a
          Noida unit on the Expressway.
        </p>

        <div className="overflow-x-auto mb-8">
          <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
            <thead>
              <tr className="bg-gray-100 text-black">
                <th className={`${cell} text-left`}>Area</th>
                <th className={`${cell} text-left`}>Good for</th>
                <th className={`${cell} text-left`}>Watch out for</th>
              </tr>
            </thead>
            <tbody>
              {areaRows.map((row) => (
                <tr key={row[0]}>
                  <td className={`${cell} font-semibold text-black`}>
                    {row[0]}
                  </td>
                  <td className={cell}>{row[1]}</td>
                  <td className={cell}>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mb-8">
          Sound matters as much as looks. Farms under flight paths near the
          airport, beside highways or next to wedding lawns can make sync sound
          impossible on some days. Visit at the same time of day you plan to
          shoot and listen for a few minutes before you sign.
        </p>

        {/* =====================================================
            PERMISSION
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Do You Need Permission to Shoot at a Private Farmhouse in Delhi?
        </h2>

        <p className="mb-6">
          For private property in Delhi, the main permission is a signed
          agreement with the owner. The{" "}
          <a
            href="https://delhitourism.gov.in/dt/efilm/docs/OPERATIONAL_GUIDELINES_DFP_2022_260224.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            operational guidelines of the Delhi Film Policy 2022
          </a>{" "}
          say that permission for private locations can be taken through a
          location agreement with the owner, with intimation to DTTDC (Delhi
          Tourism). Government locations are applied for on the{" "}
          <a
            href="https://delhitourism.gov.in/dt/efilm/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            e-Film Clearance portal
          </a>
          , which promises a decision within 15 calendar days and charges no
          registration fee. High-security zones such as Rashtrapati Bhavan and
          India Gate need Ministry of Home Affairs permission.
        </p>

        <p className="mb-6">
          If your script also needs a public road or a market outside the
          farmhouse, budget for it separately. The Pioneer reported in{" "}
          <a
            href="https://dailypioneer.com/trending-news/delhi-slashes-film-shoot-fees-to-woo-filmmakers"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            September 2025
          </a>{" "}
          that the MCD cut its daily filming fee from ₹75,000 to ₹25,000,
          while Delhi Metro shoots still cost ₹2–3 lakh. Farmhouses in Gurgaon,
          Faridabad, Noida or Sonipat fall under Haryana or Uttar Pradesh, so
          confirm local requirements with the owner; for a large crew, telling
          the local police station in advance is sensible practice.
        </p>

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          Can you fly a drone at a farmhouse shoot?
        </h3>

        <p className="mb-6">
          Only after checking the airspace. The Civil Aviation Ministry&apos;s{" "}
          <a
            href="https://pib.gov.in/PressReleasePage.aspx?PRID=1757850"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            drone airspace map (September 2021)
          </a>{" "}
          splits India into three zones:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>
            <strong>Green zone:</strong> no permission needed for drones up to
            500 kg, up to 400 feet, or only 200 feet between 8 and 12 km from
            an operational airport.
          </li>
          <li>
            <strong>Yellow zone:</strong> includes the area 5–8 km from an
            airport; needs air traffic control permission.
          </li>
          <li>
            <strong>Red zone:</strong> a no-drone zone; flights need Central
            Government permission.
          </li>
        </ul>

        <p className="mb-8">
          Farm belts close to Delhi&apos;s airport, such as Bijwasan and parts
          of South Delhi, can fall in restricted airspace. Ask your drone
          operator to check the Digital Sky map for the exact farmhouse and to
          carry their registration and pilot certificate on the day.
        </p>

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          Music playback, generators and other rules
        </h3>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>
            <strong>Loud playback:</strong> outdoor loudspeakers are not
            allowed between 10 PM and 6 AM under the Noise Pollution Rules, so
            schedule lip-sync and dance scenes before 10 PM or move indoors.
          </li>
          <li>
            <strong>Generators:</strong> diesel generators are restricted at
            higher GRAP stages in Delhi NCR. Our guide to{" "}
            <Link
              href="/blogs/grap-rules-weddings-parties-delhi-ncr"
              className="text-black underline font-semibold"
            >
              GRAP rules for weddings and parties
            </Link>{" "}
            explains each stage; ask the owner about mains load and plan LED
            and battery lights.
          </li>
          <li>
            <strong>Fire and smoke:</strong> agree in writing before using
            flames, sparklers, smoke machines or anything near thatch, tents
            or trees.
          </li>
        </ul>

        {/* =====================================================
            BEST TIME
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Is the Best Time for an Outdoor Shoot in Delhi NCR?
        </h2>

        <p className="mb-6">
          Late January to March is usually the best outdoor window in Delhi
          NCR. The Pioneer reported in{" "}
          <a
            href="https://dailypioneer.com/delhi/film-shoots-return-to-city-as-air-quality-improves"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            February 2026
          </a>{" "}
          that Delhi received no film-shoot applications in December 2025,
          when air quality was severe, three in October and November, and five
          in January and February as the air improved. A{" "}
          <a
            href="https://lineproducersindia.in/wp-content/uploads/2025/11/Delhi-Proudction-Checklist.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            Delhi production checklist
          </a>{" "}
          from a line-production firm also advises avoiding early-January shoots
          because of fog and early mornings after Diwali because of smog.
        </p>

        <div className="overflow-x-auto mb-8">
          <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
            <thead>
              <tr className="bg-gray-100 text-black">
                <th className={`${cell} text-left`}>Period</th>
                <th className={`${cell} text-left`}>Conditions</th>
                <th className={`${cell} text-left`}>What to do</th>
              </tr>
            </thead>
            <tbody>
              {seasonRows.map((row) => (
                <tr key={row[0]}>
                  <td className={`${cell} font-semibold text-black`}>
                    {row[0]}
                  </td>
                  <td className={cell}>{row[1]}</td>
                  <td className={cell}>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mb-8">
          That makes now the time to lock February and March shoot dates,
          especially for spring and summer campaigns, Holi content and music
          releases. Weekday slots are the easiest to get, because many
          farmhouses keep weekends for parties and weddings until February.
        </p>

        {/* =====================================================
            AGREEMENT
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should a Farmhouse Shoot Agreement Include?
        </h2>

        <p className="mb-6">
          A one- or two-page location agreement prevents most shoot-day
          arguments. Put these points in it:
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li>
            <strong>Date, call time and wrap time</strong>, plus the overtime
            rate per hour.
          </li>
          <li>
            <strong>Areas included:</strong> lawn, pool, rooms, kitchen,
            terrace, driveway, and any areas that are off limits.
          </li>
          <li>
            <strong>Maximum crew and vehicles</strong>, and where vans and the
            generator can park.
          </li>
          <li>
            <strong>Power:</strong> available load, who pays for electricity
            and diesel, and whether a generator is allowed.
          </li>
          <li>
            <strong>Props, set changes and effects:</strong> moving
            furniture, wall hangings, smoke, water and fire.
          </li>
          <li>
            <strong>Use of images:</strong> whether the property can be named,
            tagged or shown in ads, and for how long.
          </li>
          <li>
            <strong>Cleaning, damage and deposit:</strong> the deposit amount,
            what counts as damage and when the refund is paid.
          </li>
          <li>
            <strong>Bad weather:</strong> whether fog, rain or a GRAP order
            allows a free date change.
          </li>
        </ol>

        <p className="mb-8">
          Many of these points match what party hosts check too; our guide to{" "}
          <Link
            href="/blogs/farmhouse-rules-before-booking-delhi-ncr"
            className="text-black underline font-semibold"
          >
            farmhouse rules to check before booking
          </Link>{" "}
          goes deeper on deposits and owner terms, and{" "}
          <Link
            href="/blogs/how-to-book-farmhouse-safely-delhi-ncr"
            className="text-black underline font-semibold"
          >
            how to book a farmhouse safely
          </Link>{" "}
          explains how to verify an owner before you pay an advance.
        </p>

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          Recce checklist: what to check on the visit
        </h3>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Light direction on the lawn in the morning and late afternoon</li>
          <li>Noise from aircraft, highways, construction or nearby events</li>
          <li>Phone signal and Wi-Fi for client review</li>
          <li>Sockets, load and backup in each room you will use</li>
          <li>Rooms for make-up, wardrobe and equipment, with toilets</li>
          <li>Road width and gate size for vans</li>
          <li>Pool depth, cleanliness and whether cast may enter the water</li>
          <li>Heaters or shade for cast between takes</li>
          <li>Any branding, signboards or artwork that must be hidden</li>
        </ul>

        {/* =====================================================
            DAY PLAN
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Sample Farmhouse Shoot-Day Plan
        </h2>

        <p className="mb-6">
          A winter day gives about ten hours of usable light. This sample plan
          for a 12-hour music video or ad day puts exteriors in soft light and
          interiors at midday:
        </p>

        <div className="overflow-x-auto mb-8">
          <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
            <thead>
              <tr className="bg-gray-100 text-black">
                <th className={`${cell} text-left`}>Time</th>
                <th className={`${cell} text-left`}>What happens</th>
              </tr>
            </thead>
            <tbody>
              {dayRows.map((row) => (
                <tr key={row[0]}>
                  <td className={`${cell} font-semibold text-black w-1/3`}>
                    {row[0]}
                  </td>
                  <td className={cell}>{row[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mb-8">
          For a short creator shoot, a 4–6 hour slot is usually enough. Our
          comparison of{" "}
          <Link
            href="/blogs/day-use-vs-overnight-farmhouse-delhi-ncr"
            className="text-black underline font-semibold"
          >
            day-use vs overnight farmhouse bookings
          </Link>{" "}
          explains typical day slots and check-out times.
        </p>

        {/* =====================================================
            ENTITY
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Find a Shoot Farmhouse With Effortless Events
        </h2>

        <p className="mb-8">
          <a
            href="https://effortlessevents.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            Effortless Events
          </a>{" "}
          is a Delhi NCR event planning and venue discovery company that helps
          people book farmhouses, villas and venues for private parties,
          weddings, corporate events and photo and video shoots across Delhi,
          Gurgaon, Noida and nearby areas.
        </p>

        <p className="mb-8">
          Share your shoot date, crew size, the looks you need and your budget.
          Effortless Events can shortlist farmhouses that allow commercial
          shoots, confirm hours, power and overtime with the owner before you
          pay, and help arrange a recce.
        </p>

        {/* =====================================================
            FINAL THOUGHTS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Final Thoughts
        </h2>

        <p className="mb-8">
          The right farmhouse for a shoot in Delhi NCR is close to your crew,
          quiet enough for sound and clear on power, overtime and image use.
          Compare full-day totals rather than headline rents, sign a location
          agreement, check the drone map before promising aerials, and aim for
          late January to March if most of the shoot is outdoors.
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
            Looking for a Farmhouse to Shoot At?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your date, crew size and the looks you need. Effortless
            Events can shortlist shoot-friendly farmhouses across Delhi NCR and
            check the terms with the owner before you pay an advance.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/farmhouses"
              className="inline-block bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition"
            >
              Explore Farmhouses
            </Link>

            <Link
              href="/services"
              className="inline-block border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition"
            >
              Get Planning Help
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
