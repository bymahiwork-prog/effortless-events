import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Corporate Sports Day in Delhi NCR: Venue, Cost & Events",

  description:
    "Plan a corporate sports day in Delhi NCR: best dates around smog and fog, farmhouse vs ground vs box-cricket venues, ground rates, events and a budget.",

  keywords: [
    "corporate sports day Delhi NCR",
    "corporate sports day ideas for employees",
    "corporate cricket tournament Delhi NCR",
    "sports ground booking for corporate event Delhi",
    "office sports day events list",
    "corporate sports day cost per employee",
    "sports day at farmhouse Gurgaon",
  ],

  alternates: { canonical: "/blogs/corporate-sports-day-delhi-ncr" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Corporate Sports Day in Delhi NCR: Venue, Cost & Events",
    description:
      "When to hold it, farmhouse vs sports complex vs box-cricket turf, published ground rates, an events list for every fitness level, a sample budget and a 10-week checklist for HR teams.",
    images: ["/farmhouse15.webp"],
  },
};

const faqs = [
  {
    q: "What is a corporate sports day?",
    a: "A corporate sports day is a company event where employees compete in team sports and fun games, such as cricket, football, relays and tug of war, usually over one day at a ground, sports complex, farmhouse or resort. It mixes fitness, team-building and an award ceremony, and is often run once a year.",
  },
  {
    q: "When is the best time for a corporate sports day in Delhi NCR?",
    a: "Late January to mid-March is usually the best window: the weather is cool, fog has mostly lifted and air quality is generally better than in November and December. In December 2025 the Commission for Air Quality Management asked NCR states to suspend outdoor sports because of severe pollution, so avoid planning around early-winter dates.",
  },
  {
    q: "How much does a corporate sports day cost per employee?",
    a: "As a rough planning estimate, a one-day sports day in Delhi NCR often costs around ₹1,500–₹3,000 per employee for a basic event at a ground or turf, and ₹3,000–₹6,000 per employee at a farmhouse or resort with food, referees, T-shirts, trophies and transport. Venue, headcount and the number of sports move the figure most.",
  },
  {
    q: "What games can be played on a sports day for employees?",
    a: "Combine a few competitive team sports (box cricket, 5-a-side football, volleyball, badminton) with fun games anyone can play (tug of war, relay races, sack and three-legged races, lemon-and-spoon) and indoor options (carrom, chess, table tennis). This mix lets non-athletic employees take part.",
  },
  {
    q: "Where can we book a ground for a corporate cricket tournament in Delhi?",
    a: "Options include DDA sports complexes, which publish corporate ground rates, private cricket grounds and academies, and box-cricket turfs in areas such as Badshahpur, Baliawas and Noida. For a fun mixed event, a farmhouse with a large flat lawn can host box cricket and field games together.",
  },
  {
    q: "How do you organise a sports day for employees?",
    a: "Set a budget and goal, survey employees on dates and sports, pick a venue sized for the headcount, form mixed teams, book referees, equipment, food and first aid, publish fixtures and rules, and close with a short award ceremony. Start 8–10 weeks ahead for 100+ employees.",
  },
  {
    q: "Can a farmhouse host a corporate sports day?",
    a: "Yes, for about 40–300 employees, if it has a large flat lawn, enough washrooms, parking, shade, power backup and a fenced or closed pool. A farmhouse works best for fun games and box cricket; full-size cricket or football needs a proper ground.",
  },
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="corporate-sports-day-delhi-ncr"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-02"
      />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/farmhouse15.webp"
          width={1382}
          height={921}
          fetchPriority="high"
          decoding="async"
          alt="Corporate sports day venue in Delhi NCR: a modern farmhouse with a front lawn and stone path at sunset, with open space for team games"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Corporate Sports Day in Delhi NCR: Venue, Cost, Dates and Events
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Corporate Events • Last updated: December 2026
        </p>
      </section>

      {/* =====================================================
          ARTICLE
      ===================================================== */}

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          A corporate sports day in Delhi NCR is one of the cheapest ways to
          get teams from different floors, shifts and offices playing on the
          same side. But the region adds its own problems: winter smog, fog,
          short days and grounds that fill up fast. This guide is for HR,
          admin and engagement teams planning a sports day for early 2027.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            To plan a corporate sports day in Delhi NCR, pick a Saturday
            between late January and mid-March, when it is cool and the air
            is usually cleaner. Book a ground, box-cricket turf or farmhouse
            lawn sized for your headcount, mix two or three team sports with
            fun games for everyone, and budget roughly ₹1,500–₹6,000 per
            employee as an estimate.
          </p>
        </div>

        {/* =====================================================
            AT A GLANCE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Corporate Sports Day at a Glance
        </h2>

        <div className="overflow-x-auto mb-12">
          <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-4 text-left">Item</th>
                <th className="border border-gray-300 p-4 text-left">
                  What to plan for
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-4">Best dates</td>
                <td className="border border-gray-300 p-4">
                  Saturdays from late January to mid-March 2027
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">Lead time</td>
                <td className="border border-gray-300 p-4">
                  8–10 weeks for 100+ employees; 4–6 weeks for a small team
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">Timing</td>
                <td className="border border-gray-300 p-4">
                  About 9:30 AM to 5 PM, finishing before dark
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">Venue types</td>
                <td className="border border-gray-300 p-4">
                  Public sports complex, private ground, box-cricket turf,
                  farmhouse lawn or resort
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">Events</td>
                <td className="border border-gray-300 p-4">
                  2–3 team sports, 4–6 fun games, 1–2 indoor games, award
                  ceremony
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Cost (estimate)
                </td>
                <td className="border border-gray-300 p-4">
                  ₹1,500–₹3,000 per employee basic; ₹3,000–₹6,000 with a
                  farmhouse or resort, food, kit and transport
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">Must-haves</td>
                <td className="border border-gray-300 p-4">
                  First aid or a physio, referees, drinking water, shade,
                  washrooms, an AQI and rain fallback
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* =====================================================
            WHAT IS IT
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Is a Corporate Sports Day and Why Hold One?
        </h2>

        <p className="mb-8">
          A corporate sports day is a company-run day of team sports and fun
          games for employees, usually ending with medals and trophies. It is
          different from a{" "}
          <Link
            href="/blogs/corporate-team-outing-farmhouse-delhi-ncr"
            className="underline"
          >
            team outing
          </Link>
          , which is mostly leisure, and from a{" "}
          <Link
            href="/blogs/corporate-family-day-delhi-ncr"
            className="underline"
          >
            corporate family day
          </Link>
          , which is built around employees&apos; children and parents. A
          sports day is about friendly competition between departments.
        </p>

        <p className="mb-8">
          Demand for this kind of event is visible in Delhi NCR. In October
          2026,{" "}
          <a
            href="https://theprint.in/ground-reports/gurugram-box-cricket-business-farmland/3080271/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            ThePrint reported
          </a>{" "}
          that box-cricket turfs are spreading across Gurugram&apos;s rural
          fringe, in Badshahpur, Baliawas and New Gurugram, and that one
          operator had hosted more than 20 corporate events in its first
          year. The same report cited Playo data showing box-cricket bookings
          rising from 4.62 lakh (January–August 2024) to 8.66 lakh
          (January–August 2026). Industry bodies run inter-company events
          too: PHDCCI&apos;s{" "}
          <a
            href="https://www.phdcci.in/wp-content/uploads/2026/01/PHDCCI-Corporate-Super-Sixes-Cricket-Tournament-2026-Registrations.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Corporate Super Sixes cricket tournament
          </a>{" "}
          was a one-day event in Gurugram on 7 March 2026.
        </p>

        {/* =====================================================
            WHEN
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Is the Best Time for a Corporate Sports Day in Delhi NCR?
        </h2>

        <p className="mb-8">
          The best window is late January to mid-March. It is cool enough to
          run all day, fog has mostly lifted and air quality is usually better
          than in early winter. That is why booking now, in December, matters:
          good Saturdays in February and March go to weddings, family days
          and other company events.
        </p>

        <div className="overflow-x-auto mb-12">
          <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-4 text-left">
                  Window
                </th>
                <th className="border border-gray-300 p-4 text-left">
                  Fit for a sports day
                </th>
                <th className="border border-gray-300 p-4 text-left">
                  Watch out for
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-4">
                  November – mid-December
                </td>
                <td className="border border-gray-300 p-4">Risky</td>
                <td className="border border-gray-300 p-4">
                  Smog and GRAP curbs; outdoor sports may be asked to stop
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Late December – mid-January
                </td>
                <td className="border border-gray-300 p-4">Weak</td>
                <td className="border border-gray-300 p-4">
                  Cold mornings, dense fog, holiday leave and short days
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Late January – February
                </td>
                <td className="border border-gray-300 p-4">Very good</td>
                <td className="border border-gray-300 p-4">
                  Wedding-date Saturdays push up farmhouse rates; Republic Day
                  weekend travel
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  March (before Holi and year-end close)
                </td>
                <td className="border border-gray-300 p-4">Best weather</td>
                <td className="border border-gray-300 p-4">
                  Financial-year-end workload; afternoons start to warm up
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">April – June</td>
                <td className="border border-gray-300 p-4">Poor outdoors</td>
                <td className="border border-gray-300 p-4">
                  Heat; move indoors or run only early-morning games
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          Can pollution rules stop an outdoor sports day?
        </h3>

        <p className="mb-8">
          Yes, it has happened. On 13 December 2025 the Commission for Air
          Quality Management wrote to Delhi, Haryana, Rajasthan and Uttar
          Pradesh asking for the immediate suspension of outdoor physical
          sports, directed at schools, educational institutions, sports
          bodies and local authorities, as{" "}
          <a
            href="https://www.tribuneindia.com/news/delhi/caqm-warns-of-health-risks-orders-suspension-of-outdoor-sports-in-delhi-ncr"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            The Tribune reported
          </a>
          . A private company event may not be named in such an order, but
          running a sprint-heavy day in very poor air is a health
          risk and looks bad internally. Check the AQI and the current GRAP
          stage a week out; our{" "}
          <Link
            href="/blogs/grap-rules-weddings-parties-delhi-ncr"
            className="underline"
          >
            GRAP rules guide
          </Link>{" "}
          explains how each stage affects generators, vehicles and events.
        </p>

        {/* =====================================================
            VENUE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Where Can You Hold a Corporate Sports Day in Delhi NCR?
        </h2>

        <p className="mb-8">
          Choose a proper ground for full-size cricket or football, a
          box-cricket turf for short, fast matches, and a farmhouse or resort
          when the day is more about fun games, food and mixing than serious
          competition. Many companies combine a turf in the morning with a
          farmhouse lunch and awards.
        </p>

        <div className="overflow-x-auto mb-12">
          <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-4 text-left">
                  Venue
                </th>
                <th className="border border-gray-300 p-4 text-left">
                  Best for
                </th>
                <th className="border border-gray-300 p-4 text-left">
                  Trade-offs
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-4">
                  Public sports complex (e.g. DDA)
                </td>
                <td className="border border-gray-300 p-4">
                  Full-size cricket and football, multi-sport days, clear
                  published rates
                </td>
                <td className="border border-gray-300 p-4">
                  Availability and paperwork; food, tents and décor must be
                  arranged separately
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Private ground or academy
                </td>
                <td className="border border-gray-300 p-4">
                  Cricket tournaments with 6–16 teams
                </td>
                <td className="border border-gray-300 p-4">
                  Often basic washrooms and little shade; quality varies
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Box-cricket or multi-sport turf
                </td>
                <td className="border border-gray-300 p-4">
                  20–100 players, short matches, floodlit evening games
                </td>
                <td className="border border-gray-300 p-4">
                  Small spectator area; little room for fun games or lunch
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Private farmhouse
                </td>
                <td className="border border-gray-300 p-4">
                  40–300 employees, fun games, box cricket on the lawn, lunch
                  and awards in one place
                </td>
                <td className="border border-gray-300 p-4">
                  Not for full-size matches; check lawn size, washrooms and
                  pool safety
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Resort near Delhi
                </td>
                <td className="border border-gray-300 p-4">
                  Packaged day outings with sports, food and indoor fallback
                </td>
                <td className="border border-gray-300 p-4">
                  Shared with other guests; less control over layout and
                  vendors
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          Which areas suit a sports day?
        </h3>

        <p className="mb-8">
          Pick the area closest to where most employees live or work, and
          keep the drive under about an hour. Gurgaon teams often look at
          Sohna Road, Gwal Pahari, Badshahpur and Manesar. Delhi teams look at
          Chattarpur, Bijwasan and the DDA complexes. Noida teams look at the
          Noida Expressway farm belt and Greater Noida. Share a map pin and a
          parking plan, and run shuttle buses if many people commute by metro.
        </p>

        {/* =====================================================
            EVENTS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Games Should a Corporate Sports Day Include?
        </h2>

        <p className="mb-8">
          The best sports days give every employee something to play, not
          just the regular cricketers. Pick two or three competitive team
          sports, add four to six fun games that need no skill, and keep one
          or two indoor games for people who prefer not to run.
        </p>

        <div className="overflow-x-auto mb-12">
          <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-4 text-left">
                  Game
                </th>
                <th className="border border-gray-300 p-4 text-left">
                  Team size
                </th>
                <th className="border border-gray-300 p-4 text-left">
                  Space needed
                </th>
                <th className="border border-gray-300 p-4 text-left">
                  Why include it
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-4">Box cricket</td>
                <td className="border border-gray-300 p-4">6–8</td>
                <td className="border border-gray-300 p-4">
                  Turf or a large lawn with nets
                </td>
                <td className="border border-gray-300 p-4">
                  Short matches; the most popular choice
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  5-a-side football
                </td>
                <td className="border border-gray-300 p-4">5 + subs</td>
                <td className="border border-gray-300 p-4">
                  Mini football ground or turf
                </td>
                <td className="border border-gray-300 p-4">
                  Fast, high energy, 20-minute matches
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">Volleyball</td>
                <td className="border border-gray-300 p-4">6</td>
                <td className="border border-gray-300 p-4">
                  Court or a flat lawn with a net
                </td>
                <td className="border border-gray-300 p-4">
                  Easy to set up, good for mixed teams
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">Tug of war</td>
                <td className="border border-gray-300 p-4">8–10</td>
                <td className="border border-gray-300 p-4">Any lawn</td>
                <td className="border border-gray-300 p-4">
                  Loud, quick and great to watch
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">Relay races</td>
                <td className="border border-gray-300 p-4">4</td>
                <td className="border border-gray-300 p-4">
                  A straight lawn of 50–100 m
                </td>
                <td className="border border-gray-300 p-4">
                  Department pride; add a mixed relay
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Sack, three-legged and lemon-and-spoon races
                </td>
                <td className="border border-gray-300 p-4">1–2</td>
                <td className="border border-gray-300 p-4">Any lawn</td>
                <td className="border border-gray-300 p-4">
                  No skill needed; lots of laughs
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Badminton and table tennis
                </td>
                <td className="border border-gray-300 p-4">1–2</td>
                <td className="border border-gray-300 p-4">
                  Covered court or hall
                </td>
                <td className="border border-gray-300 p-4">
                  Works in light wind or as an indoor fallback
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Carrom, chess and quiz
                </td>
                <td className="border border-gray-300 p-4">1–4</td>
                <td className="border border-gray-300 p-4">
                  Shaded seating area
                </td>
                <td className="border border-gray-300 p-4">
                  Includes people who will not run
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          How do you make teams fair?
        </h3>

        <ul className="list-disc pl-8 space-y-3 mb-10">
          <li>
            Mix departments and seniority in every team, rather than letting
            sales play against tech, so the day builds new connections.
          </li>
          <li>
            Set a minimum number of women players per team in mixed games, and
            run separate events where that suits your workforce.
          </li>
          <li>
            Give points for fun games as well as team sports so one strong
            cricket side does not win everything.
          </li>
          <li>
            Publish rules, fixtures and timings a week ahead, and appoint
            neutral referees (outside umpires for cricket help avoid
            arguments).
          </li>
          <li>
            Ask people to declare injuries or health conditions and make
            every event opt-in.
          </li>
        </ul>

        {/* =====================================================
            COST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does a Corporate Sports Day Cost in Delhi NCR?
        </h2>

        <p className="mb-8">
          As a planning estimate, a corporate sports day in Delhi NCR often
          costs around ₹1,500–₹3,000 per employee for a basic day at a ground
          or turf, and ₹3,000–₹6,000 per employee at a farmhouse or resort with
          catering, kit, referees, trophies and transport. Here are some real
          published prices to anchor your budget.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-10">
          <li>
            <strong>DDA sports complex.</strong> A{" "}
            <a
              href="https://dda.gov.in/sites/default/files/sports/details_of_booking_of_grounds_at_hnsc_19092025.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              DDA booking-charges list
            </a>{" "}
            (file dated September 2025, rates including GST) shows a corporate
            cricket ground rate of ₹17,130 on weekdays and ₹25,700 on weekends
            or holidays, and full-day football at ₹18,210 (weekday) and ₹25,280
            (weekend) for corporate and private users. The sheet does not
            state the booking duration for cricket, so confirm it.
          </li>
          <li>
            <strong>Box-cricket turfs.</strong> ThePrint&apos;s October 2026
            report quoted Gurugram turfs at ₹1,200 and ₹2,000 per hour, and one
            operator&apos;s corporate event package at ₹2,000 per person.
          </li>
          <li>
            <strong>Inter-company tournaments.</strong> PHDCCI&apos;s 2026
            Super Sixes entry fee was ₹15,000 plus GST per company team, for a
            one-day event with 32 teams.
          </li>
        </ul>

        <div className="overflow-x-auto mb-12">
          <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-4 text-left">
                  Line item
                </th>
                <th className="border border-gray-300 p-4 text-left">
                  Typical range (estimate)
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-4">
                  Farmhouse day rent
                </td>
                <td className="border border-gray-300 p-4">
                  Can range from ₹50,000 to ₹3 lakh+ by size, area and date
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Food (breakfast, lunch, energy snacks, water)
                </td>
                <td className="border border-gray-300 p-4">
                  Around ₹700–₹1,800 per person
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Sports kit and equipment hire
                </td>
                <td className="border border-gray-300 p-4">
                  Often ₹25,000–₹80,000
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Referees, umpires and an anchor
                </td>
                <td className="border border-gray-300 p-4">
                  Often ₹30,000–₹80,000
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Team T-shirts or bibs
                </td>
                <td className="border border-gray-300 p-4">
                  Around ₹250–₹600 per person
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Trophies and medals
                </td>
                <td className="border border-gray-300 p-4">
                  Often ₹20,000–₹60,000
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  First aid, paramedic or physio
                </td>
                <td className="border border-gray-300 p-4">
                  Often ₹10,000–₹30,000
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Shade tents, sound and scoreboard
                </td>
                <td className="border border-gray-300 p-4">
                  Often ₹40,000–₹1.5 lakh
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">Shuttle buses</td>
                <td className="border border-gray-300 p-4">
                  Often ₹8,000–₹20,000 per bus per day
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          Sample budget: 150 employees at a farmhouse
        </h3>

        <p className="mb-8">
          Assume 150 employees, one day at a farmhouse with a big lawn, box
          cricket and fun games, breakfast and lunch, T-shirts, referees,
          trophies, a paramedic and three shuttle buses. Adding up the ranges
          above, that could land around ₹4–₹9 lakh, or roughly ₹2,700–₹6,000
          per employee. This is an illustrative estimate, not a quote; venue
          rent and the menu cause the biggest swings.
        </p>

        {/* =====================================================
            DAY PLAN
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Does a Sports Day Schedule Look Like?
        </h2>

        <p className="mb-8">
          A winter sports day works best from mid-morning to late afternoon,
          so people avoid early fog and finish before dark. Here is a sample
          plan for 100–200 employees.
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-10">
          <li>
            <strong>9:30 AM:</strong> Arrival, registration, team T-shirts,
            breakfast.
          </li>
          <li>
            <strong>10:15 AM:</strong> Opening by a senior leader, team
            parade, warm-up led by a trainer.
          </li>
          <li>
            <strong>10:45 AM – 1:15 PM:</strong> League matches (box cricket,
            football, volleyball) in parallel with indoor games.
          </li>
          <li>
            <strong>1:15 – 2:15 PM:</strong> Lunch in the shade, with light
            options and plenty of water.
          </li>
          <li>
            <strong>2:15 – 3:30 PM:</strong> Fun games: relays, sack race,
            tug of war rounds.
          </li>
          <li>
            <strong>3:30 – 4:30 PM:</strong> Semi-finals and finals with
            everyone watching.
          </li>
          <li>
            <strong>4:30 – 5:15 PM:</strong> Tea, award ceremony, group
            photos, shuttles leave.
          </li>
        </ol>

        <p className="mb-8">
          If you want a bigger stage moment for awards, our{" "}
          <Link
            href="/blogs/corporate-annual-day-award-night-delhi-ncr"
            className="underline"
          >
            annual day and award night guide
          </Link>{" "}
          covers stage, sound and running order for company award shows.
        </p>

        {/* =====================================================
            SAFETY
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do You Keep a Sports Day Safe?
        </h2>

        <p className="mb-8">
          Most sports-day injuries are sprains, falls and strains in people
          who rarely play, so plan for them. Give each of these a named owner.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-10">
          <li>
            A first-aid desk with a paramedic or physio, ice packs and the
            nearest hospital noted in the schedule.
          </li>
          <li>
            A compulsory warm-up before matches and no hard-ball cricket
            without proper gear.
          </li>
          <li>
            Plenty of drinking water and shade, even in winter.
          </li>
          <li>
            A walk of the lawn for holes, sprinklers and stones before play,
            and the pool fenced or closed at a farmhouse.
          </li>
          <li>
            An AQI and rain fallback: an indoor hall, a shorter programme or a
            reserve date agreed with the venue in writing.
          </li>
          <li>
            No alcohol until all games are over, and safe rides home if a bar
            opens at the end.
          </li>
        </ul>

        {/* =====================================================
            EFFORTLESS EVENTS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Who Can Help Plan a Corporate Sports Day in Delhi NCR?
        </h2>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery
          company that helps people book farmhouses, villas and venues for
          private parties, weddings and corporate events, including sports
          days and team outings. Share your headcount, preferred area and
          budget, and Effortless Events can shortlist suitable lawns and
          venues and help coordinate catering, kit, referees and logistics.
        </p>

        {/* =====================================================
            CHECKLIST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Corporate Sports Day Checklist
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-10">
          <li>
            10 weeks before: set the goal and budget; survey employees on
            dates and sports.
          </li>
          <li>
            8 weeks before: book the venue with a written headcount, timings,
            vendor policy and a reserve date.
          </li>
          <li>
            6 weeks before: book catering, referees, kit, T-shirts, trophies,
            first aid and buses.
          </li>
          <li>
            4 weeks before: open registrations, form mixed teams, publish
            rules and the points system.
          </li>
          <li>
            1–2 weeks before: share fixtures, map pin, parking and what to
            wear; check the AQI forecast.
          </li>
          <li>
            On the day: registration desk, warm-up, first-aid desk, water
            points, scoreboard and a headcount on every bus.
          </li>
        </ul>

        {/* =====================================================
            FINAL THOUGHTS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Final Thoughts
        </h2>

        <p className="mb-8">
          A good corporate sports day in Delhi NCR is planned around the
          weather and the air as much as the games. Lock a Saturday between
          late January and mid-March now, choose a venue that fits your
          headcount and sports, include games everyone can play, and keep a
          fallback ready. Done well, it gives teams stories they talk about
          for the rest of the year.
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
            Book Your Sports Day Venue Before the Best Saturdays Go
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your preferred date, headcount and area. Effortless Events
            can shortlist farmhouses and venues across Delhi NCR and help plan
            food, games and logistics.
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
              Plan Your Sports Day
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
