import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "School Picnic at a Farmhouse Near Delhi: Planning Guide",

  description:
    "Planning a one-day school picnic at a farmhouse near Delhi? Winter dates, cost per student, consent and safety rules, a day plan and a teacher checklist.",

  keywords: [
    "school picnic at farmhouse near Delhi",
    "one day picnic for school students near Delhi",
    "school picnic spots near Delhi",
    "school picnic cost per student Delhi",
    "school trip safety checklist",
    "farmhouse day outing for students Gurgaon",
  ],

  alternates: { canonical: "/blogs/school-picnic-farmhouse-near-delhi" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "School Picnic at a Farmhouse Near Delhi: Planning Guide",
    description:
      "How Delhi NCR schools can plan a one-day picnic at a farmhouse or activity farm: the best winter weeks, private farmhouse vs package farm, cost per student, consent forms, CBSE study-tour safety measures, bus and pool safety, a day plan and a teacher checklist.",
    images: ["/farmhouse04.webp"],
  },
};

const faqs = [
  {
    q: "Which is the best place for a school picnic near Delhi?",
    a: "For a one-day trip, the best places are within about 60–90 minutes of the school by bus, so most Delhi NCR schools look at activity farms and private farmhouses around Gurgaon, Sohna Road, Faridabad, Chattarpur and the Noida Expressway. Pick a fenced property with open lawns, clean toilets, shade or heated indoor space and a pool that can be closed off.",
  },
  {
    q: "How much does a school picnic cost per student in Delhi NCR?",
    a: "As a rough late-2026 estimate, a one-day picnic usually costs about ₹800–1,800 per student including the bus, breakfast, lunch and activities. One Delhi school charged ₹1,000 per student for a February 2026 day picnic to an activity farm in Gurugram. A private farmhouse for a large group often lands in the same range once the rent is split.",
  },
  {
    q: "What permissions are needed for a school picnic?",
    a: "Start with written approval from the head of school and a signed consent slip from a parent or guardian for every student. CBSE's 2014 study-tour safety guidelines also ask for a briefing, a senior teacher and a senior lady teacher with mixed groups, prior permission from the place being visited, and a first-aid box and emergency numbers.",
  },
  {
    q: "What is the best time for a school picnic in Delhi?",
    a: "Late November to mid-February is the usual picnic season because days are cool and dry. Avoid days when air quality is very poor or GRAP Stage III or IV is in force, dense-fog mornings, the early-January winter break and board-exam weeks. Most schools prefer late January or early February for Classes VI to XI.",
  },
  {
    q: "How many teachers should go on a school picnic?",
    a: "There is no single official ratio in the CBSE guidelines, which ask for a senior teacher and, with girls in the group, a senior lady teacher. As a planning rule of thumb, many organisers use about one adult for every 10 younger students and one for every 15 older students, plus a first-aid lead.",
  },
  {
    q: "Is a farmhouse with a swimming pool safe for a school picnic?",
    a: "It can be, if the pool is fenced, covered or roped off and staffed for the whole day. The safest default for a school group is no swimming at all; if swimming is planned, get separate parent consent, a qualified lifeguard and a written owner confirmation of depth and supervision.",
  },
  {
    q: "What should students carry for a school picnic?",
    a: "A school ID card, a water bottle, a light snack, a cap, a warm jacket in winter, any personal medicines with a note for the teacher, a small towel and a spare mask on smoggy days. Leave valuables, cash beyond a small amount and anything sharp at home.",
  },
];

const glance = [
  ["Best season", "Late November to mid-February; most schools pick late January or early February"],
  ["Who it suits", "Classes I–XI, house or club outings, school staff days, college department trips"],
  ["Ideal travel time", "60–90 minutes each way by bus from school"],
  ["Day length", "About 8:30 AM to 4:30 PM, back before dark and before evening fog"],
  ["Cost (estimate)", "About ₹800–1,800 per student with bus, food and activities"],
  ["Paperwork", "Head-of-school approval, parent consent slips, venue permission, student and guardian contact list"],
  ["Non-negotiables", "Fenced property, pool closed off, clean toilets, first aid, shade or heated indoor space, no alcohol anywhere on site"],
];

const formats = [
  ["Package day at an activity farm", "Fixed per-head price with rides, rural games and meals; you share the site with other groups", "Large batches that want everything bundled"],
  ["Private farmhouse, whole property", "Only your school on site; you choose food, games and timings", "A class, house or staff group of 40–250 that wants control and privacy"],
  ["Resort day outing", "Pool, lawns and a restaurant; usually priced per head", "Senior classes and staff days with a bigger budget"],
  ["Nature or heritage spot", "Bird sanctuary, biodiversity park or monument with a picnic lunch", "Study-linked trips where the outing must tie to the syllabus"],
];

const months = [
  ["Late November", "Good weather but smog risk; watch GRAP stages", "Book only with a free date change"],
  ["December (first half)", "Cool, mostly clear afternoons; exam calendars vary", "Good for primary and middle classes"],
  ["Late December to mid-January", "Coldest weeks, dense fog, winter break in many schools", "Avoid or keep it short and indoors-heavy"],
  ["Late January to mid-February", "Sunny afternoons, cold mornings", "Peak picnic window for Classes VI–XI"],
  ["From mid-February", "Board exams for Classes X and XII", "Junior classes only"],
];

const costs = [
  ["Bus (40–50 seater, within NCR, one day)", "₹8,000–18,000 per bus", "Book a school-approved operator; confirm a female attendant if needed"],
  ["Package farm entry with meals and activities", "₹700–1,500 per student", "Check exactly which rides and games are included"],
  ["Private farmhouse day rent", "₹20,000–80,000", "Lower on weekdays; larger lawns cost more"],
  ["Breakfast, lunch and evening snack", "₹300–650 per head", "Vegetarian, no-onion-garlic and allergy options"],
  ["Activities and games", "₹15,000–60,000", "Bouncy castle, tug of war gear, treasure hunt, magician, nature walk guide"],
  ["Medical cover", "₹3,000–10,000", "A nurse or paramedic for the day for larger batches"],
];

const plan = [
  ["7:45 AM", "Arrive at school, attendance, bus allocation by class"],
  ["8:15 AM", "Buses leave; teacher with a printed list on every bus"],
  ["9:30 AM", "Arrive, head count, toilets, breakfast"],
  ["10:15 AM", "Safety briefing: boundaries, buddy pairs, meeting point, pool off-limits"],
  ["10:30 AM", "Rotation 1: games on the lawn or nature walk by class"],
  ["12:00 PM", "Rotation 2: team activities, art, treasure hunt"],
  ["1:15 PM", "Lunch in shifts by class"],
  ["2:15 PM", "Quiet time: music, magic show or storytelling in the shade or indoors"],
  ["3:15 PM", "Head count, toilets, snack, board buses"],
  ["4:30 PM", "Back at school; parents collect against the list"],
];

const th = "border border-gray-300 p-4 text-left";
const td = "border border-gray-300 p-4";
const linkClass = "underline";

function ExtLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      {children}
    </a>
  );
}

function Table({ head, rows }) {
  return (
    <div className="overflow-x-auto mb-8">
      <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
        <thead>
          <tr className="bg-gray-100">
            {head.map((h) => (
              <th key={h} className={th}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (
                <td key={i} className={td}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="school-picnic-farmhouse-near-delhi"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-11-29"
      />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/farmhouse04.webp"
          width={1600}
          height={1066}
          fetchPriority="high"
          decoding="async"
          alt="School picnic at a farmhouse near Delhi: a sunny farmhouse with shaded seating, open paving, trees and a pool that can be roped off for a student group"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          School Picnic at a Farmhouse Near Delhi: Dates, Cost per Student,
          Safety and a Day Plan
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Planning Guides • Last updated: November 2026
        </p>
      </section>

      {/* =====================================================
          ARTICLE
      ===================================================== */}

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          A school picnic at a farmhouse near Delhi is one of the easiest
          one-day trips a school can run in winter: a fenced property, open
          lawns, toilets and a kitchen, all within a short bus ride. Picnic
          season in Delhi NCR runs from late November to mid-February, and
          schools that want a weekday slot in late January usually book in
          December. This guide is for principals, activity coordinators, class
          teachers and parent committees. It covers when to go, which kind of
          venue to pick, cost per student, the consent and safety rules, a
          sample day plan and a checklist.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For a school picnic near Delhi, book a fenced farmhouse or activity
            farm within 60–90 minutes of school for a weekday in late January
            or early February. Budget roughly ₹800–1,800 per student for the
            bus, meals and activities. Get head-of-school approval and signed
            parent consent, close off the pool, take a first-aid kit, and have
            everyone back at school before dark.
          </p>
        </div>

        {/* =====================================================
            AT A GLANCE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          School Picnic at a Farmhouse: At a Glance
        </h2>

        <Table head={["Item", "What to plan for"]} rows={glance} />

        {/* =====================================================
            WHY A FARMHOUSE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Why Choose a Farmhouse for a School Picnic Near Delhi?
        </h2>

        <p className="mb-6">
          A farmhouse gives a school group a closed, private space, which a park
          or a monument cannot. Teachers can count students at one gate, keep
          classes in sight on one lawn and run games without strangers walking
          through. Most farmhouses also have toilets, a kitchen for a caterer,
          covered verandas or halls for a cold or hazy afternoon, and parking
          for several buses.
        </p>

        <p className="mb-8">
          Schools in Delhi NCR already use this format. A circular from{" "}
          <ExtLink href="https://www.ramjasschoolrkpuram.com/circular2026/January/22.%20Information%20regarding%20Picnic%20for%20Classes%20VI%20to%20XII.pdf">
            Ramjas School, R.K. Puram (31 January 2026)
          </ExtLink>{" "}
          set out a picnic for Classes VI to XII on a Friday in mid-February
          2026 at an ethnic-village activity farm in Gurugram. Buses left
          school at 8:20 AM and returned around 5 PM, and the day included
          breakfast, lunch, rural rides, games and adventure activities. Parents
          paid ₹1,000 per student and signed a consent slip.
        </p>

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          Package farm, private farmhouse or resort?
        </h3>

        <Table head={["Format", "What you get", "Best for"]} rows={formats} />

        <p className="mb-8">
          A package farm is simplest for 200 or more students because rides,
          games and meals come bundled. A private farmhouse suits a single
          class, a house group, a primary wing or a staff day: only your
          school is on site, and you choose the food, the games and the
          timings. Our{" "}
          <Link
            href="/blogs/day-use-vs-overnight-farmhouse-delhi-ncr"
            className={linkClass}
          >
            day-use vs overnight farmhouse guide
          </Link>{" "}
          explains how day slots are usually priced.
        </p>

        {/* =====================================================
            WHEN
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Is the Best Time for a School Picnic in Delhi?
        </h2>

        <p className="mb-6">
          The best time for a school picnic in Delhi NCR is late January to
          mid-February, with early December as the second choice. Afternoons
          are sunny and comfortable, and the smog of November and the dense
          fog of late December and early January have usually eased.
        </p>

        <Table head={["Period", "Conditions", "Verdict"]} rows={months} />

        <p className="mb-6">
          Air quality is the main risk in November and December. When the
          Commission for Air Quality Management invoked GRAP Stage III on 6
          November 2026, the Delhi Directorate of Education told schools to
          run classes up to Class 5 in hybrid mode, according to{" "}
          <ExtLink href="https://www.businesstoday.in/india/story/as-grap-iii-kicks-in-delhi-ncr-schools-directed-to-shift-classes-1-5-to-hybrid-mode-566315-2026-11-07">
            Business Today (7 November 2026)
          </ExtLink>
          . Stage III was withdrawn after a small improvement in air quality,
          and schools returned to offline classes, as{" "}
          <ExtLink href="https://www.careerindia.com/news/delhi-ncr-schools-to-resume-offline-classes-after-grap-3-restrictions-lifted-068829.html">
            CareerIndia reported on 18 November 2026
          </ExtLink>
          . Stages can come back within days, so check the GRAP stage and the
          AQI forecast 48 hours before the picnic, and book with a free date
          change. Our{" "}
          <Link
            href="/blogs/grap-rules-weddings-parties-delhi-ncr"
            className={linkClass}
          >
            GRAP rules guide
          </Link>{" "}
          explains what each stage means for events.
        </p>

        <p className="mb-8">
          Weekdays are better than weekends for a school group: farmhouses
          are quieter, many owners charge less, and buses run against the
          traffic. Winter sunset in Delhi is around 5:30 PM, so plan to have
          every bus back at school by about 4:30 PM.
        </p>

        {/* =====================================================
            WHERE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Where Are the Best Farmhouse Areas for a School Picnic Near Delhi?
        </h2>

        <p className="mb-6">
          The best area is the one closest to your school, because a long bus
          ride eats into the day and tires younger children. As a rough guide:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>
            <strong>South Delhi and Gurgaon schools:</strong> Chattarpur,
            Gwal Pahari, Sohna Road and the Aravalli side of Gurgaon.
          </li>
          <li>
            <strong>Noida and East Delhi schools:</strong> the Noida Expressway
            farm belt around Sector 135 and Greater Noida.
          </li>
          <li>
            <strong>Faridabad schools:</strong> Surajkund Road and the
            Faridabad farm belt.
          </li>
          <li>
            <strong>West and North Delhi schools:</strong> Bijwasan,
            Najafgarh and GT Karnal Road towards Alipur.
          </li>
        </ul>

        {/* =====================================================
            COST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does a School Picnic Cost per Student?
        </h2>

        <p className="mb-6">
          A one-day school picnic at a farmhouse or activity farm near Delhi
          usually costs about ₹800–1,800 per student, including the bus,
          breakfast, lunch and activities. That is our late-2026 planning
          estimate. The ₹1,000 per student in the Ramjas circular above is a
          real data point at the lower end. The figures below are estimates
          too. Get written quotes before you set the fee.
        </p>

        <Table
          head={["Line item", "Typical range (estimate)", "Notes"]}
          rows={costs}
        />

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          Sample budget: 120 students at a private farmhouse
        </h3>

        <ul className="list-disc pl-8 space-y-3 mb-6">
          <li>Farmhouse day rent (weekday): ₹40,000</li>
          <li>Food for 132 people (120 students + 12 adults) at ₹450: ₹59,400</li>
          <li>3 buses at ₹12,000: ₹36,000</li>
          <li>Games, props and a magician: ₹25,000</li>
          <li>Nurse or paramedic for the day: ₹5,000</li>
          <li>
            <strong>Total: about ₹1,65,400, or roughly ₹1,380 per student</strong>
          </li>
        </ul>

        <p className="mb-8">
          Larger batches bring the per-student cost down because rent and
          activities are shared. Teachers&apos; and helpers&apos; meals are
          usually built into the student fee or paid by the school.
        </p>

        {/* =====================================================
            PERMISSIONS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Permissions and Paperwork Does a School Picnic Need?
        </h2>

        <p className="mb-6">
          A school picnic needs approval from the head of school and a signed
          consent slip from a parent or guardian for every student. CBSE&apos;s{" "}
          <ExtLink href="https://cbseacademic.nic.in/web_material/Circulars/2014/40_Standard_Safety_Measures.pdf">
            circular on standard safety measures for study tours (October 2014)
          </ExtLink>{" "}
          is still the most-cited reference for affiliated schools. In summary,
          it asks schools to:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-6">
          <li>make sure the trip benefits students;</li>
          <li>
            issue identity cards and keep a list of guardian contact details;
          </li>
          <li>take written permission from a parent or local guardian;</li>
          <li>
            send a senior teacher, and a senior lady teacher when girls are in
            the group;
          </li>
          <li>brief students, parents and teachers on safety beforehand;</li>
          <li>
            check the weather and each student&apos;s health, and carry a first-aid
            box, emergency phone numbers and torches;
          </li>
          <li>
            get prior permission from the place being visited, and consider
            travel and health insurance;
          </li>
          <li>
            use a local tour operator when more than ten students travel.
          </li>
        </ul>

        <p className="mb-8">
          Some schools and states add their own rules, so follow your school
          management&apos;s and board&apos;s latest instructions. For a private
          farmhouse, also get the owner&apos;s written confirmation of the date,
          timings, the number of people, exclusive use, the pool closure and
          that no alcohol or other event will be on site that day.
        </p>

        {/* =====================================================
            SAFETY
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do You Keep Students Safe at a Farmhouse Picnic?
        </h2>

        <p className="mb-6">
          Keep students safe by fixing the boundaries, the head counts and the
          water rules before anyone gets off the bus. These are our planning
          suggestions, not official rules:
        </p>

        <Table
          head={["Risk", "What to do"]}
          rows={[
            ["Swimming pool", "Default to no swimming. Have it fenced, covered or roped off, with a staff member posted beside it all day. Swimming needs separate consent and a qualified lifeguard."],
            ["Wandering off", "Walk the boundary on arrival; one gate open, with a teacher on it; buddy pairs and a fixed meeting point"],
            ["Head counts", "At every move: bus, arrival, each activity, lunch, departure. Each teacher owns a named list"],
            ["Supervision", "Rule of thumb: about 1 adult per 10 younger students and 1 per 15 older students, plus a first-aid lead"],
            ["Food", "Freshly cooked, served hot; label allergens; bottled or RO water; no leftovers on the bus"],
            ["Cold and haze", "Indoor or covered space; jackets; outdoor games after 10:30 AM; masks if AQI rises"],
            ["Animals and rides", "Use only staff-led rides with helmets or harnesses; keep students away from dogs and livestock"],
            ["Medical", "First-aid kit, student medicine list, nearest hospital mapped, one car on standby"],
          ]}
        />

        <p className="mb-8">
          Ask the owner whether any construction, open pits, water tanks,
          electrical panels or generator sheds are on the property. Have them
          locked or taped off before students arrive.
        </p>

        {/* =====================================================
            DAY PLAN
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Does a School Picnic Day Plan Look Like?
        </h2>

        <p className="mb-6">
          A good school picnic runs as a timed rotation, so classes never crowd
          the same spot. Here is a sample for 120 students:
        </p>

        <Table head={["Time", "What happens"]} rows={plan} />

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          Activity ideas that work at a farmhouse
        </h3>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Treasure hunt with clues about trees, birds and farm crops</li>
          <li>Tug of war, sack race, lemon-and-spoon and relay races by house</li>
          <li>Nature walk and leaf or bird spotting worksheet</li>
          <li>Kite making or clay modelling under a shamiana</li>
          <li>Magic show, puppet show or storytelling for primary classes</li>
          <li>Mini cricket, football or frisbee for senior classes</li>
          <li>Music and dance in a covered area, with speakers kept low</li>
        </ul>

        <p className="mb-8">
          Our{" "}
          <Link
            href="/blogs/corporate-team-outing-farmhouse-delhi-ncr"
            className={linkClass}
          >
            team outing guide
          </Link>{" "}
          has more group games that also suit staff picnics and senior
          classes.
        </p>

        {/* =====================================================
            CHECKLIST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          School Picnic Checklist for Teachers
        </h2>

        <ol className="list-decimal pl-8 space-y-3 mb-10">
          <li>
            <strong>6–8 weeks before:</strong> get approval from the head of
            school, fix the classes and budget, and shortlist two or three
            venues within 90 minutes.
          </li>
          <li>
            <strong>5–6 weeks before:</strong> visit the venue. Check the
            boundary, toilets, kitchen, pool closure, shade, covered space and
            bus parking. Book with a free date change for bad air or fog.
          </li>
          <li>
            <strong>4 weeks before:</strong> book buses and the caterer; send
            the circular with the date, fee, timings, what to carry and the
            consent slip.
          </li>
          <li>
            <strong>2 weeks before:</strong> collect consent slips and fees,
            medical notes and allergy lists, and assign teachers to buses and
            groups.
          </li>
          <li>
            <strong>2 days before:</strong> check the GRAP stage, AQI and fog
            forecast; confirm the menu, head count and timings with the owner.
          </li>
          <li>
            <strong>On the day:</strong> do attendance and head counts at every
            move, keep first aid at the base point and the pool closed, and
            hand students back to parents against the list.
          </li>
        </ol>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery
          company that helps schools, companies and families book farmhouses,
          villas and venues for day outings, picnics and celebrations. For a
          Class 12 send-off later in the season, see our{" "}
          <Link
            href="/blogs/farewell-party-farmhouse-delhi-ncr"
            className={linkClass}
          >
            farewell party at a farmhouse guide
          </Link>
          .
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
            Find a Farmhouse for Your School Picnic
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Share your date, number of students, classes and budget per
            student. Effortless Events can shortlist fenced farmhouses near
            your school with open lawns, covered space, a closable pool and
            parking for your buses.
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
              Plan Your Picnic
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
