import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Airbnb Farmstay Near Delhi: Winter Weekend Guide & Costs",

  description:
    "Booking an Airbnb farmstay near Delhi this winter? Best areas, farm vs villa, heater and bonfire rules, cost estimates, host questions and a 2-night plan.",

  keywords: [
    "Airbnb farmstay near Delhi",
    "farm stay near Delhi for weekend",
    "farmstay near Gurgaon",
    "organic farm stay near Delhi",
    "farm stay near Delhi with bonfire",
    "winter weekend getaway near Delhi",
    "farmstay vs farmhouse",
  ],

  alternates: { canonical: "/blogs/airbnb-farmstay-near-delhi" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Airbnb Farmstay Near Delhi: Winter Weekend Guide & Costs",

    description:
      "Where to find a real farmstay on Airbnb near Delhi for a winter weekend, how to tell a working farm from a pool villa, heater and bonfire safety, cost estimates and a 2-night plan.",

    images: ["/farm-70.webp"],
  },
};

const faqs = [
  {
    q: "What is a farmstay on Airbnb?",
    a: "It is a stay on or beside farmland, from a cottage on a working organic farm to a private farmhouse villa with a lawn and pool. Around Delhi, many listings in Airbnb's farmstay category are farmhouse villas, so read the description and photos to see whether there are real fields, animals or a kitchen garden.",
  },
  {
    q: "Which is the best area for a farmstay near Delhi?",
    a: "It depends on what you want. The Gurgaon Aravallis and Sohna Road suit a quiet hill-and-forest weekend about 1–2 hours away (estimate). Manesar, Pataudi and Farrukhnagar have more real crop fields. South Delhi's Chhatarpur and Sainik Farm belt is closest but feels more like a garden villa than a farm.",
  },
  {
    q: "How much does a farmstay near Delhi cost per night?",
    a: "As a rough estimate, a room or cottage on a small farm often costs about ₹2,500–₹8,000 a night, and a whole farmhouse villa with a pool about ₹12,000–₹35,000 a night on winter weekends. Bonfire wood, meals, pool heating and cleaning fees are often extra, so compare the full total.",
  },
  {
    q: "Is a farmstay near Delhi good for a winter weekend?",
    a: "Yes, December to February is one of the best times: days are mild and sunny and evenings suit a bonfire. Plan for cold nights and morning fog, ask what heating the rooms have, and pick a flexible cancellation policy in case pollution or fog changes your plans.",
  },
  {
    q: "Can we have a bonfire at a farmstay near Delhi?",
    a: "Often yes, but only where the host allows it and local air-quality rules permit. Delhi NCR's GRAP measures restrict open burning of biomass in winter, so ask the host in writing whether a wood bonfire, a gas fire pit or patio heaters are provided, and never burn leaves, garbage or plastic.",
  },
  {
    q: "Are farmstays near Delhi pet-friendly?",
    a: "Many are. Airbnb's Gurugram farmstay page showed about 240 pet-friendly rentals out of 360 in late 2026. Still confirm the pet fee, whether there are farm animals or other dogs on site, and whether the boundary is fully fenced before you book.",
  },
  {
    q: "Is it safe to sleep with a coal angithi in a farmstay room?",
    a: "Avoid it. Delhi Fire Service has warned that coal braziers in closed rooms cause deaths every winter from toxic fumes. Ask for an electric or oil-filled heater instead, keep a window slightly open if any burner is used, and check whether the listing mentions a carbon monoxide alarm.",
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
  ["Best months", "December to February: sunny days, bonfire evenings; expect cold nights and fog"],
  ["Peak winter dates", "Christmas weekend (Fri 25 Dec), New Year weekend (Thu 31 Dec–Sun 3 Jan), Lohri (Wed 13 Jan), Republic Day (Tue 26 Jan 2027)"],
  ["Closest", "Chhatarpur, Sainik Farm, Bijwasan: about 30–60 min from central Delhi (estimate)"],
  ["Most 'farm' feel", "Manesar, Pataudi, Farrukhnagar and Sohna-side villages: about 1.5–2.5 h (estimate)"],
  ["Typical cost", "About ₹2,500–₹8,000/night for a farm cottage; ₹12,000–₹35,000/night for a pool villa (estimates)"],
  ["Must ask", "Heating in rooms, bonfire rules, meals, power backup, pets, cancellation policy"],
  ["Book", "3–6 weeks ahead for long weekends; pay only on Airbnb"],
];

const areaRows = [
  ["Chhatarpur, Sainik Farm, Satbari, Bijwasan (South/South-West Delhi)", "About 30–60 min", "Garden farmhouses and villas, some with kitchen gardens", "Closest; more villa than farm; good for one night"],
  ["Gwal Pahari, Palra, Mangar, Damdama (Aravallis, Gurgaon–Faridabad)", "About 1–1.5 h", "Cottages, eco-stays and villas near forest and hills", "Quiet nature weekend, walks, birding"],
  ["Sohna Road, Bhondsi, Raisina (South Gurgaon)", "About 1–2 h", "Farm cottages, villas, a few working farms", "Hills, lakes and a bigger range of prices"],
  ["Manesar, Bilaspur, Pataudi, Farrukhnagar (West Gurgaon)", "About 1.5–2.5 h", "Working farms, mud-and-brick cottages, larger estates", "The most 'real farm' feel: fields, animals, village walks"],
  ["Noida Sector 135 and the Yamuna Expressway side", "About 45–90 min from East Delhi/Noida", "Farmhouse villas, some with orchards", "Easy for Noida and East Delhi families"],
  ["Sonipat and Murthal (North, NH-44)", "About 1–1.5 h from North Delhi", "Farmhouses and farm cottages near fields", "Good for North and West Delhi; famous dhabas nearby"],
];

const typeRows = [
  ["Working or organic farm cottage", "Fields, kitchen garden, sometimes cows or poultry; simple rooms", "Couples, families with kids, slow weekends", "Heating, hot water, toilets, food being cooked fresh"],
  ["Farmhouse villa (entire home)", "Lawn, big living room, often a pool; few or no crops", "Groups of 8–20, birthday stays, family get-togethers", "Guest cap, noise rules, pool heating cost"],
  ["Eco-stay or mud cottage", "Mud, bamboo or stone huts, nature trails", "Couples and small groups who want quiet", "Insulation in winter, power backup, road access"],
  ["Room in a host's farmhouse", "Private room, shared lawn; the host lives on site", "Solo travellers and couples on a budget", "Privacy, house rules, meal options"],
];

const costRows = [
  ["Private room in a host's farmhouse", "About ₹2,500–₹5,000 a night (estimate)"],
  ["Cottage on a small or organic farm (2–4 guests)", "About ₹4,000–₹8,000 a night (estimate)"],
  ["Entire farmhouse villa, 3–5 bedrooms, with pool", "About ₹12,000–₹35,000 a night on winter weekends (estimate)"],
  ["Meals cooked by the caretaker", "About ₹300–₹800 per person per meal (estimate)"],
  ["Bonfire wood or gas fire pit", "About ₹500–₹2,000 a night (estimate)"],
  ["Pool heating (if offered)", "Often ₹3,000–₹10,000 a day, set by the host (estimate)"],
  ["Cleaning fee, extra guest fee, pet fee", "Set by the host and shown before you pay"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="airbnb-farmstay-near-delhi"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-06"
      />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/farm-70.webp"
          width={1382}
          height={921}
          fetchPriority="high"
          decoding="async"
          alt="Airbnb farmstay near Delhi: a wide green lawn with a stone path, palms and a pergola on a sunny winter day"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Airbnb Farmstay Near Delhi: How to Pick the Right One for a Winter
          Weekend
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      {/* =====================================================
          ARTICLE
      ===================================================== */}

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          An Airbnb farmstay near Delhi is one of the easiest winter escapes
          from the city: no flight, no long drive, just sun on a lawn, a
          bonfire after dark and food cooked on the farm. December to February
          is the best season for it, and the long weekends of Christmas, New
          Year, Lohri and Republic Day are when the good ones book out.
        </p>

        <p className="mb-8">
          The catch is that &quot;farmstay&quot; on Airbnb can mean very
          different things around Delhi. This guide explains which areas to
          look at, how to tell a working farm from a pool villa, what winter
          means for heating, fog and bonfires, what a weekend typically costs
          and what to ask the host before you pay. If you would rather drive
          five hours for a forest stay, see our guide on{" "}
          <Link href="/blogs/where-to-stay-in-jim-corbett" className="underline">
            where to stay in Jim Corbett
          </Link>
          .
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 mb-10">
          <p className="text-black font-semibold mb-2">Quick answer</p>
          <p>
            For a winter weekend, the best Airbnb farmstays near Delhi are
            usually in the Gurgaon Aravallis, along Sohna Road, and around
            Manesar and Pataudi, about 1–2.5 hours away (estimate). Check
            that rooms have proper heaters, ask about bonfire rules, choose a
            flexible cancellation policy for fog season, and expect roughly
            ₹4,000–₹35,000 a night depending on size.
          </p>
        </div>

        {/* =====================================================
            AT A GLANCE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Airbnb Farmstay Near Delhi at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        {/* =====================================================
            WHAT IS A FARMSTAY
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Counts as a Farmstay on Airbnb Near Delhi?
        </h2>

        <p className="mb-8">
          A farmstay is a stay on or next to farmland. On Airbnb near Delhi,
          that ranges from a simple cottage on an organic farm to a large
          farmhouse villa with a lawn and pool that has never grown a crop.
          Airbnb groups both under its farmstay category, so the label alone
          will not tell you which one you are booking.
        </p>

        <p className="mb-8">
          The numbers show how villa-heavy the category is. When we checked
          Airbnb&apos;s{" "}
          <a
            href="https://airbnb.com/gurugram-india/stays/farmstays"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Gurugram farmstay page
          </a>{" "}
          in late October 2026, it showed about 360 rentals, of which about
          290 were tagged with a pool and about 240 as pet-friendly. A
          working farm rarely has a pool, so most of those are farmhouse
          villas. That is not bad, but if you want fields, animals and
          farm-to-table food, you need to read the listing closely.
        </p>

        <Table
          headers={["Type", "What you get", "Best for", "Check in winter"]}
          rows={typeRows}
        />

        <p className="mb-8">
          Signs of a real farm in a listing: photos of crops, a vegetable
          patch or animals, mention of farm walks, milking or picking, meals
          from the farm&apos;s own produce, and a location outside the urban
          farmhouse belts. Signs of a villa: a pool in the first photo, a bar
          counter, a party lawn and a large guest count.
        </p>

        {/* =====================================================
            WHY WINTER
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Why Is Winter the Best Time for a Farmstay Near Delhi?
        </h2>

        <p className="mb-8">
          Winter gives Delhi NCR its best outdoor days. From December to
          February, afternoons are usually mild and sunny, ideal for sitting
          on a lawn, walking through fields or cycling a village road, and
          the evenings are cold enough to make a bonfire feel special. Around
          Haryana&apos;s farm belts, rabi crops such as wheat and mustard are
          growing through these months, which is what makes the countryside
          green and, later in the season, yellow.
        </p>

        <p className="mb-8">
          Demand follows the calendar. Airbnb&apos;s{" "}
          <a
            href="https://www.airbnb.com/delhi-india/stays/farmstays"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Delhi farmstay page
          </a>{" "}
          showed average nightly prices that were highest from October to
          February (peaking in February) and lowest in July when we checked
          it in late 2026. In practice, the dates that fill first this
          season are:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>
            <strong>Christmas weekend:</strong> Friday 25 December 2026 to
            Sunday 27 December.
          </li>
          <li>
            <strong>New Year weekend:</strong> Thursday 31 December 2026 to
            Sunday 3 January 2027. For a group party on New Year&apos;s Eve,
            read our guide to{" "}
            <Link
              href="/blogs/party-at-airbnb-delhi-ncr"
              className="underline"
            >
              Airbnb party rules in Delhi NCR
            </Link>{" "}
            first.
          </li>
          <li>
            <strong>Lohri:</strong> Wednesday 13 January 2027, with most
            celebrations on the weekend before. Planning a farmstay for a
            birthday instead? Our{" "}
            <Link
              href="/blogs/birthday-staycation-airbnb-near-delhi"
              className="underline"
            >
              birthday staycation near Delhi guide
            </Link>{" "}
            covers what hosts allow.
          </li>
          <li>
            <strong>Republic Day:</strong> Tuesday 26 January 2027; take
            Monday off and you have a four-day break.
          </li>
          <li>
            <strong>February weekends:</strong> warmer, clearer days and
            usually less fog, often the most pleasant time of all.
          </li>
        </ul>

        <p className="mb-8">
          The downsides are real too. Mid-December to January brings dense
          morning fog on highways and very cold nights, and air quality can
          be poor. GRAP Stage I came into force in Delhi NCR on 22 October
          2026 when the AQI slipped into the poor range, according to{" "}
          <a
            href="https://newsonair.gov.in/stage-one-measures-imposed-in-delhi-ncr-as-air-quality-slips-into-poor-category/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            News on AIR
          </a>
          , and stricter stages can follow. Plan drives for late morning, and
          check the AQI forecast before you leave.
        </p>

        {/* =====================================================
            AREAS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Where Are the Best Farmstay Areas Near Delhi?
        </h2>

        <p className="mb-8">
          The best area depends on whether you want to be close, quiet or
          truly rural. Drive times below are our estimates from central
          Delhi in normal traffic; add time for fog and holiday rush.
        </p>

        <Table
          headers={["Area", "Drive (estimate)", "What you find", "Best for"]}
          rows={areaRows}
        />

        <p className="mb-8">
          For a first farmstay with kids, the Aravalli and Sohna Road belts
          are a good middle ground: close enough to leave on Saturday
          morning, far enough to feel away. For the strongest village feel,
          go west towards Pataudi and Farrukhnagar and accept a longer drive.
          Families who want a villa with a pool and indoor space for the
          winter break can compare options in our{" "}
          <Link
            href="/blogs/family-staycation-villa-near-delhi"
            className="underline"
          >
            family staycation villa guide
          </Link>
          .
        </p>

        {/* =====================================================
            HEATING AND SAFETY
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do You Stay Warm and Safe at a Farmstay in Winter?
        </h2>

        <p className="mb-8">
          Ask for electric or oil-filled heaters in every bedroom, and never
          sleep in a closed room with a coal angithi. Farm cottages are often
          less insulated than city flats, and Delhi winters are colder than
          people expect at night. Coal braziers are the bigger danger:
          according to an{" "}
          <a
            href="https://www.siasat.com/deadly-winter-15-died-in-jan-after-inhaling-angithi-smoke-in-delhi-2967280/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            IANS report from January 2024
          </a>
          , 15 people died in Delhi that month from angithi fumes, and the
          director of the Delhi Fire Service said deaths across Delhi NCR exceeded 20.
          He advised keeping a window or door slightly open for ventilation
          and keeping heaters away from bedding.
        </p>

        <p className="mb-8">
          Airbnb&apos;s{" "}
          <a
            href="https://www.airbnb.com:443/help/article/2904"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Help Centre guidance on safety information
          </a>{" "}
          says hosts should state clearly whether a listing has smoke and
          carbon monoxide alarms, and should disclose hazards such as a pool
          or a body of water. Many farmstays near Delhi have open ponds,
          unfenced pools, tractors or farm dogs, so read that section and ask
          about anything that matters for children.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Heaters in each bedroom, and a geyser with enough hot water for the group.</li>
          <li>Power backup (inverter or generator) for heaters and lights; farm areas see more power cuts.</li>
          <li>Thick quilts and extra blankets; ask the host to count them for your group.</li>
          <li>A smoke or CO alarm if there is any gas or coal heating.</li>
          <li>Fenced or covered water bodies if you are bringing young children.</li>
          <li>Phone signal and the nearest clinic or hospital, especially in remote villages.</li>
        </ul>

        {/* =====================================================
            BONFIRE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Can You Have a Bonfire at an Airbnb Farmstay Near Delhi?
        </h2>

        <p className="mb-8">
          Usually yes, if the host allows it and pollution rules permit it on
          the day. Delhi NCR&apos;s GRAP plan restricts open burning of
          biomass in winter (see{" "}
          <a
            href="https://outlookindia.com/national/what-are-grap-i-measures-currently-in-effect-in-delhi-over-deteriorating-air-quality"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Outlook&apos;s summary of GRAP Stage I
          </a>
          ), and a big wood fire can fall under that, especially when the air
          is bad. Many hosts now offer a gas fire pit or patio heaters as an
          alternative.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Ask in writing, on Airbnb messages, whether a bonfire is allowed and what it costs.</li>
          <li>Prefer a gas fire pit or heaters on high-AQI days.</li>
          <li>Never burn leaves, garbage or plastic.</li>
          <li>Keep the fire away from dry grass, hay and parked cars, with water or sand ready.</li>
        </ul>

        <p className="mb-8">
          Planning a bigger bonfire evening with friends? Our{" "}
          <Link
            href="/blogs/winter-bonfire-party-farmhouse-delhi-ncr"
            className="underline"
          >
            winter bonfire party guide
          </Link>{" "}
          covers heaters, menus and the fire rules in more detail.
        </p>

        {/* =====================================================
            COST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does an Airbnb Farmstay Near Delhi Cost?
        </h2>

        <p className="mb-8">
          Most couples and small families pay roughly ₹4,000–₹8,000 a night
          for a farm cottage, while groups booking an entire farmhouse villa
          with a pool typically pay ₹12,000–₹35,000 a night on winter
          weekends (our estimates, not Airbnb data). Long weekends cost more
          and often need a two-night minimum.
        </p>

        <Table headers={["Item", "Typical price"]} rows={costRows} />

        <p className="mb-8">
          For a reference point from Airbnb itself, its Gurugram farmstay
          page showed average nightly prices of about US$145–US$172 across
          the months of the year when we checked it in late October 2026
          (Airbnb displays these in dollars). Always compare the final total
          with cleaning fees, extra-guest fees and taxes.
        </p>

        <p className="mb-8">
          Some extras may be paid on site. Airbnb&apos;s{" "}
          <a
            href="https://www.airbnb.com/help/article/199/paying-outside-airbnb"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            off-platform fees policy
          </a>{" "}
          allows a few optional extras, such as pool heating, to be paid
          offline, but the booking and any compulsory charge must be paid on
          Airbnb. If a host asks for the stay itself on UPI for a
          &quot;discount&quot;, read our{" "}
          <Link
            href="/blogs/fake-airbnb-listing-scams-delhi-ncr"
            className="underline"
          >
            guide to fake Airbnb listing scams
          </Link>{" "}
          before you pay anything.
        </p>

        {/* =====================================================
            CANCELLATION
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Cancellation Policy Should You Pick in Fog Season?
        </h2>

        <p className="mb-8">
          Pick a Flexible or Moderate policy for December and January trips.
          Fog, smog and sudden cold can all change plans, and Airbnb&apos;s{" "}
          <a
            href="https://www.airbnb.com/help/article/2930"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Major Disruptive Events Policy exclusions
          </a>{" "}
          say weather that is common enough to be foreseeable in a location
          is not covered. Delhi&apos;s winter fog comes every year, so the
          listing&apos;s own policy is what will decide your refund.
        </p>

        <p className="mb-8">
          Under Airbnb&apos;s{" "}
          <a
            href="https://www.airbnb.co.in/help/article/475"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            standard cancellation policies
          </a>{" "}
          for short stays, Flexible gives a full refund until 24 hours before
          check-in and Moderate until 5 days before, while Firm and Strict
          keep much more of your money in the final weeks. If you are booking
          a big villa for a long weekend weeks ahead, read the policy line on
          the listing before you pay. Our guide to the{" "}
          <Link href="/blogs/airbnb-cancellation-policy-india" className="underline">
            Airbnb cancellation policy in India
          </Link>{" "}
          works through refunds in rupees and the cut-off dates for New Year
          and Republic Day stays.
        </p>

        {/* =====================================================
            HOST QUESTIONS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Ask the Host Before Booking?
        </h2>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li>Is this a working farm? What grows here and can we walk the fields?</li>
          <li>Which rooms have heaters, and what kind (electric, oil-filled, gas)?</li>
          <li>Is there power backup, and does it run the heaters and geyser?</li>
          <li>Is a bonfire allowed? Wood or gas, and what is the charge?</li>
          <li>Who cooks? Is the food from the farm, and what does a meal cost per person?</li>
          <li>How many guests are allowed, including day visitors?</li>
          <li>Are pets allowed, and are there farm animals or dogs on site?</li>
          <li>Is the pool or pond fenced, and is pool heating available in winter?</li>
          <li>What is the road like for the last few kilometres, and is there parking?</li>
          <li>What is the noise rule at night, and is music allowed outdoors?</li>
        </ol>

        <p className="mb-8">
          Keep the answers inside Airbnb messages. If anything goes wrong,
          that written record is what you will use with the host or with
          Airbnb support.
        </p>

        {/* =====================================================
            SAMPLE PLAN
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Sample 2-Night Winter Farmstay Plan
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-10">
          <li>
            <strong>Saturday, 10:30 AM:</strong> leave Delhi after the
            morning fog lifts; stop for breakfast on the way.
          </li>
          <li>
            <strong>1:00 PM:</strong> check in (confirm early check-in with
            the host), lunch in the sun on the lawn.
          </li>
          <li>
            <strong>3:30 PM:</strong> farm walk, kitchen-garden picking or a
            village cycle ride while the light is good.
          </li>
          <li>
            <strong>6:30 PM:</strong> bonfire or fire pit with tea and
            snacks; dinner by 9 PM and indoor games after.
          </li>
          <li>
            <strong>Sunday:</strong> slow breakfast, a nature walk or nearby
            lake or fort visit, afternoon nap in the sun, quieter evening.
          </li>
          <li>
            <strong>Monday, 11:00 AM:</strong> check out and drive back
            before the evening rush.
          </li>
        </ul>

        {/* =====================================================
            EFFORTLESS EVENTS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Effortless Events Can Help
        </h2>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery
          company that helps people book farmhouses, villas, apartments and
          venues for stays, private celebrations, weddings and corporate
          events. If you want a winter farmhouse weekend for family or
          friends, share your dates, group size and preferred area, and we
          can help you shortlist farmhouses and villas that fit, with heating,
          food and bonfire plans sorted before you arrive.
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
            Planning a Winter Farmstay Weekend Near Delhi?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your dates, group size and the kind of stay you want.
            Effortless Events can help you find a farmhouse, villa or
            apartment for a relaxed winter weekend.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/farmhouses"
              className="inline-block bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition"
            >
              Browse Farmhouses &amp; Villas
            </Link>

            <Link
              href="/apartments"
              className="inline-block border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition"
            >
              Explore Apartments &amp; Stays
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
