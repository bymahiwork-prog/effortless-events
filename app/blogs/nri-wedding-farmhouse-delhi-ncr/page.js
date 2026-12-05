import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "NRI Wedding in Delhi NCR: Farmhouse Planning Guide",

  description:
    "Planning an NRI wedding in Delhi NCR from abroad? Best months vs Kharmas, a 9-month timeline, two-trip plan, registration, guest logistics and costs.",

  keywords: [
    "NRI wedding in Delhi NCR",
    "planning a wedding in India from abroad",
    "best time for NRI wedding in India",
    "NRI marriage registration Delhi",
    "NRI wedding planner Delhi",
    "Delhi wedding for overseas guests",
  ],

  alternates: { canonical: "/blogs/nri-wedding-farmhouse-delhi-ncr" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "NRI Wedding in Delhi NCR: Farmhouse Planning Guide",
    description:
      "How to plan an NRI wedding in Delhi NCR from abroad: why the Christmas break clashes with Kharmas, which weeks work, a 9-month timeline with two India trips, marriage registration for NRIs and OCI holders, overseas-guest logistics, cost estimates and a checklist.",
    images: ["/event-gallery-2.webp"],
  },
};

const faqs = [
  {
    q: "Which month is best for an NRI wedding in Delhi?",
    a: "For most NRI families, late January to February works best in Delhi NCR: Hindu wedding dates resume after Kharmas (about 16 December to 14 January), dense fog usually eases, and flights are cheaper than in the Christmas peak. Early December is the other good window if guests can travel before the school holidays.",
  },
  {
    q: "Can we hold a Hindu wedding during the Christmas holidays?",
    a: "The Christmas–New Year break falls inside Kharmas, when most Hindu panchangs list no wedding muhurats. Families who want the holiday window often hold a reception, a court or Anand Karaj ceremony, or a non-muhurat function then, and keep the pheras for a listed date. Your family pandit makes the final call.",
  },
  {
    q: "How far in advance should NRIs plan a wedding in India?",
    a: "Start about 9–12 months ahead if you want a specific February Saturday, and no later than 6 months for a farmhouse wedding. One planning guide says premium venues on prime dates go 9–14 months ahead. Lock the date and venue first, because flights and guest leave depend on them.",
  },
  {
    q: "Is marriage registration compulsory for NRIs marrying in Delhi?",
    a: "Delhi has required marriages to be registered since a 2014 order, and the Law Commission (Report No. 287, February 2024) recommended making registration of NRI/OCI marriages with Indian citizens compulsory by a central law. That law has not been passed yet, but registering in India before you fly back is strongly advised, especially for spouse visas.",
  },
  {
    q: "Can OCI cardholders register a Hindu marriage in Delhi?",
    a: "It depends on both partners' religion and citizenship. In a September 2026 case, the Delhi High Court said two foreign nationals have a route under the Special Marriage Act, refused to waive its 30-day residence rule, and asked the government to consider passport or OCI login on the Aadhaar-only portal. Check your case with the registrar early.",
  },
  {
    q: "Can an NRI plan a Delhi wedding entirely from abroad?",
    a: "Mostly, yes. Couples typically shortlist venues and vendors on video calls, then make one India trip 4–6 months out for site visits and contracts and arrive 2–3 weeks before the wedding. A local family point-person or planner who can visit venues and pay vendors in rupees saves a lot of stress.",
  },
  {
    q: "How many days should NRI guests plan to be in Delhi for a wedding?",
    a: "Overseas guests usually need 5–7 days: one or two days to land and recover from jet lag, two to three days of functions, and a buffer for winter fog delays. Ask close family to arrive a week early if they are helping with shopping and rituals.",
  },
];

const glance = [
  ["Best window", "Late Jan–Feb (after Kharmas, less fog); early Dec is the other option"],
  ["The clash to know", "Christmas–New Year break falls inside Kharmas (~16 Dec–14 Jan), with no Hindu muhurats"],
  ["Start planning", "9–12 months ahead for a February Saturday; 6 months at the latest"],
  ["India trips", "One site-visit trip 4–6 months out; arrive 2–3 weeks before the wedding"],
  ["Why a farmhouse", "Several functions on one property, rooms for family, open lawns for winter afternoons"],
  ["Paperwork", "Register the marriage in Delhi before flying back; foreign nationals need an embassy marital-status certificate"],
  ["Guests' stay", "5–7 days for overseas guests, with a fog buffer"],
];

const windows = [
  ["Early December (about 1–12 Dec)", "Listed muhurats (VedicFeed lists 2–6, 11, 12 Dec 2026)", "Before most school holidays abroad; flights rise from mid-Dec", "Good if guests can take leave; busiest vendor weeks"],
  ["Christmas–New Year (about 20 Dec–3 Jan)", "Inside Kharmas: no Hindu muhurats in most panchangs", "Peak holiday fares; dense fog risk", "Reception, court or Anand Karaj ceremony, family party"],
  ["Mid–late January", "Dates resume after 14 Jan (VedicFeed lists dates from 15 Jan 2027)", "Holidays over; fares ease", "Good for close family who can take leave; fog still possible"],
  ["February", "Many popular dates (WedMeGood lists 2, 10, 11, 12, 14, 20, 27 Feb 2027)", "Mid-term breaks in some countries", "Best weather; book venues earliest"],
  ["March–April", "Check your panchang (Holashtak and other pauses vary)", "Spring breaks abroad", "Warmer afternoons; India Weekly reports a spring-break NRI trend"],
];

const timeline = [
  ["9–12 months", "Fix the date with your pandit or priest, budget, rough guest list and who in India is your point-person"],
  ["8–9 months", "Video-call 5–8 farmhouses; ask for live walk-through videos and written quotes; hold a date"],
  ["6–7 months", "Book planner or core vendors (caterer, décor, photographer); send save-the-dates with travel advice"],
  ["4–6 months", "India trip 1: site visits, tastings, sign contracts, pay deposits, start outfit and jewellery orders"],
  ["3–4 months", "Guests book flights; block hotel rooms; check visas or OCI cards; share an itinerary"],
  ["6–8 weeks", "Final guest list; room list; airport pick-up list; liquor permit; registration documents ready"],
  ["2–3 weeks", "Arrive in Delhi; fittings, shopping, final walk-through with every vendor"],
  ["After the wedding", "Register the marriage, collect certificates and copies before flying back"],
];

const costs = [
  ["Farmhouse rent (per function or day)", "₹1.5–8 lakh", "Varies by area, date and guest count; two-day hire common"],
  ["Catering", "₹1,500–3,500 per plate", "More for live counters and imported bar setups"],
  ["Décor for 3–4 functions", "₹3–15 lakh", "Reuse one mandap and one lounge set across functions"],
  ["Wedding planner or coordinator", "₹1–6 lakh or a percentage", "Ask whether vendor payments and site visits on your behalf are included"],
  ["Guest hospitality desk", "₹30,000–1,50,000", "Airport pick-ups, welcome kits, a WhatsApp helpline"],
  ["Airport transfers", "₹2,500–6,000 per car trip", "Plan for night arrivals and fog delays"],
  ["Hotel rooms for guests", "₹5,000–15,000 per room per night", "Block early for February Saturdays"],
  ["Registration and paperwork", "Low fee; budget for affidavits, photos, notary", "Delhi lists ₹100 for HMA registration"],
];

const guestPlan = [
  ["Before they book", "Share dates, nearest airport (IGI, Delhi), the venue area and a hotel list"],
  ["Visas and OCI", "OCI cardholders travel on their OCI card; other foreign-passport guests usually need an Indian visa, so check the official portal early"],
  ["Arrival", "Arrange pick-ups; avoid scheduling a function within 24 hours of long-haul arrivals"],
  ["Winter", "Delhi winter nights can drop to low single digits (°C); pack a shawl or jacket for outdoor functions"],
  ["Money and SIMs", "Point guests to an airport SIM or eSIM and UPI-friendly cards for shopping"],
  ["Health", "Bottled water, a doctor on call, and a quiet room at the venue for elderly guests"],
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
        slug="nri-wedding-farmhouse-delhi-ncr"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-02"
      />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/event-gallery-2.webp"
          width={1296}
          height={729}
          fetchPriority="high"
          decoding="async"
          alt="NRI wedding in Delhi NCR: a bride and groom seated under a pink and white floral mandap on an open lawn, with a draped dining tent behind"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          NRI Wedding in Delhi NCR: How to Plan a Farmhouse Wedding From
          Abroad
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Weddings • Last updated: December 2026
        </p>
      </section>

      {/* =====================================================
          ARTICLE
      ===================================================== */}

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          An NRI wedding in Delhi NCR is planned on a different clock from a
          local one: you are choosing dates around foreign school holidays,
          long-haul flights and leave, signing vendors over video calls, and
          hosting guests who land jet-lagged in a foggy Delhi winter. This
          guide is for couples and parents living abroad who want to marry at
          a farmhouse in Delhi NCR. It covers the best months, the timeline,
          registration, guest logistics and costs.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For most NRI families, the best time for a Delhi NCR wedding is
            late January to February: Hindu wedding dates resume after
            Kharmas, fog usually eases and fares fall after Christmas. Start
            9–12 months ahead, make one India trip 4–6 months before for site
            visits, arrive 2–3 weeks early, and register the marriage in
            Delhi before you fly back.
          </p>
        </div>

        {/* =====================================================
            AT A GLANCE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          NRI Wedding in Delhi NCR: At a Glance
        </h2>

        <Table head={["Question", "Short answer"]} rows={glance} />

        {/* =====================================================
            WHEN
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Is the Best Time for an NRI Wedding in Delhi?
        </h2>

        <p className="mb-8">
          The best time is usually late January to February. The obvious
          choice, the Christmas and New Year break when families abroad are
          off work and school, clashes with Kharmas, a roughly month-long
          pause from about 16 December to 14 January when most Hindu
          panchangs list no wedding muhurats (
          <ExtLink href="https://hindupad.com/khar-maas/">Hindupad</ExtLink>
          ). That single clash shapes most NRI wedding calendars.
        </p>

        <p className="mb-8">
          There are other reasons to avoid the holiday weeks. Fares rise
          sharply: Gulf News reported that UAE–India return fares for late
          November to early January travel were well above shoulder-season
          averages, driven by a four-week school break (
          <ExtLink href="https://gulfnews.com/business/aviation/planning-to-fly-home-for-the-winter-holidays-uae-india-flight-prices-are-climbing-fast-1.500296771">
            Gulf News, Oct 2025
          </ExtLink>
          ). One NRI planning guide calls the Christmas stretch the hardest
          time for NRI logistics and suggests late November, early December
          or late January into February instead (
          <ExtLink href="https://allblogs.in/post/best-time-to-do-wedding-in-india-for-nri">
            AllBlogs, Apr 2026
          </ExtLink>
          ). And Delhi's dense fog peaks around late December and January;
          on one January 2025 morning, over 270 flights were delayed at Delhi
          airport (
          <ExtLink href="https://scroll.in/latest/1077519/delhi-over-270-flights-delayed-17-cancelled-due-to-dense-fog">
            Scroll
          </ExtLink>
          ).
        </p>

        <Table
          head={["Window", "Wedding dates", "Travel", "Best for"]}
          rows={windows}
        />

        <p className="mb-8">
          Date sources:{" "}
          <ExtLink href="https://vedicfeed.com/shubh-marriage-dates/december-2026/">
            VedicFeed December 2026
          </ExtLink>
          ,{" "}
          <ExtLink href="https://vedicfeed.com/shubh-marriage-dates/january-2027/">
            VedicFeed January 2027
          </ExtLink>
          ,{" "}
          <ExtLink href="https://www.wedmegood.com/blog/best-hindu-wedding-dates-in-2027-auspicious-marriage-dates-for-your-big-day/">
            WedMeGood 2027 dates
          </ExtLink>{" "}
          and{" "}
          <ExtLink href="https://www.indiaweekly.biz/nris-spring-break-indian-weddings-march-april-2026">
            India Weekly, Apr 2026
          </ExtLink>
          . Panchangs differ, so your family pandit fixes the final date.
        </p>

        <h3 className="text-black text-2xl font-bold mt-8 mb-4">
          Can we still use the Christmas holidays?
        </h3>

        <p className="mb-8">
          Yes, for the right function. Families often use the holiday weeks
          for a reception, a Sikh Anand Karaj at a gurdwara (which does not
          follow Hindu muhurats; see our{" "}
          <Link
            href="/blogs/sikh-wedding-farmhouse-delhi-ncr"
            className="text-black underline font-semibold"
          >
            Sikh wedding guide
          </Link>
          ), a Christian wedding, or a{" "}
          <Link
            href="/blogs/court-marriage-reception-farmhouse-delhi-ncr"
            className="text-black underline font-semibold"
          >
            court marriage followed by a farmhouse reception
          </Link>
          . Farmhouses are also often easier to book in those weeks because
          local Hindu weddings pause.
        </p>

        {/* =====================================================
            WHY FARMHOUSE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Why Do NRI Families Choose a Farmhouse in Delhi NCR?
        </h2>

        <p className="mb-8">
          A farmhouse lets you run several functions on one property with
          family staying close by, which matters when half the guests do not
          know Delhi. Compared with banquet halls, you get open lawns for
          sunny winter afternoons, space for haldi, mehendi and sangeet sets,
          and usually a kitchen your own caterer can use.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-10">
          <li>
            <strong>One base for 2–3 days:</strong> fewer car trips across
            the city for guests who are unfamiliar with Delhi traffic.
          </li>
          <li>
            <strong>Rooms for close family:</strong> many farmhouses have a
            handful of rooms; book a hotel block nearby for the rest.
          </li>
          <li>
            <strong>Airport access:</strong> Chattarpur, Bijwasan, Gwal
            Pahari and Sohna Road are typically 30–75 minutes from IGI
            Airport outside rush hour (estimate).
          </li>
          <li>
            <strong>Flexibility:</strong> you can choose your own decorator,
            caterer and music, within the property's rules.
          </li>
        </ul>

        <p className="mb-8">
          If many guests are staying over, read our guide to{" "}
          <Link
            href="/blogs/wedding-guest-accommodation-delhi-ncr"
            className="text-black underline font-semibold"
          >
            wedding guest accommodation in Delhi NCR
          </Link>{" "}
          before you pick a farmhouse area.
        </p>

        {/* =====================================================
            TIMELINE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Far in Advance Should NRIs Plan a Wedding in India?
        </h2>

        <p className="mb-8">
          Plan 9–12 months ahead for a popular February Saturday and at least
          6 months for any farmhouse wedding. One NRI guide notes that some
          premium venues on prime dates are booked 9–14 months ahead (
          <ExtLink href="https://allblogs.in/post/best-time-to-do-wedding-in-india-for-nri">
            AllBlogs
          </ExtLink>
          ). The timeline below assumes you live abroad and can make one
          planning trip.
        </p>

        <Table head={["Before the wedding", "What to do"]} rows={timeline} />

        <h3 className="text-black text-2xl font-bold mt-8 mb-4">
          How to plan from abroad without being cheated
        </h3>

        <ul className="list-disc pl-8 space-y-3 mb-10">
          <li>
            Ask for a <strong>live video walk-through</strong> of each
            farmhouse, not just photos, including rooms, washrooms, kitchen
            and the generator.
          </li>
          <li>
            Get <strong>written quotes</strong> with dates, timings, guest
            limits, music cut-off, power backup and cancellation terms.
          </li>
          <li>
            Pay deposits only after a family member or planner in India has
            <strong> visited the property</strong> and met the owner.
          </li>
          <li>
            Name <strong>one local point-person</strong> who can attend
            tastings and pay vendors in rupees.
          </li>
          <li>
            Fix <strong>time zones</strong> for vendor calls and use one
            shared sheet for contracts, payments and the guest list.
          </li>
        </ul>

        <p className="mb-8">
          Our guide to{" "}
          <Link
            href="/blogs/how-to-book-farmhouse-safely-delhi-ncr"
            className="text-black underline font-semibold"
          >
            booking a farmhouse safely
          </Link>{" "}
          lists the common scams and hidden charges to check before you pay.
        </p>

        {/* =====================================================
            REGISTRATION
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Is Marriage Registration Compulsory for NRIs in Delhi?
        </h2>

        <p className="mb-8">
          Register before you fly back. Delhi has required marriages to be
          registered since 2014, and a registered certificate is what spouse
          visas, passports and name changes abroad usually ask for. The Law
          Commission's Report No. 287 (February 2024) recommended a central
          law making registration of marriages between NRIs/OCIs and Indian
          citizens compulsory, and linking spouses' passports (
          <ExtLink href="https://pib.gov.in/PressReleasePage.aspx?PRID=2006558">
            PIB
          </ExtLink>
          ). That law has not been passed yet.
        </p>

        <p className="mb-8">
          For a Hindu Marriage Act registration, the South Delhi district page
          lists a ₹100 fee, separate affidavits from both spouses, proof of
          date of birth and address (a passport works for both), the
          invitation card and attested photographs. You apply in the district
          where either of you lives, or where the marriage took place if
          neither lives in Delhi. Foreign nationals need a certificate from
          their embassy stating their current marital status (
          <ExtLink href="https://dmsouth.delhi.gov.in/service/registration-of-marriages/">
            Delhi DM South
          </ExtLink>
          ).
        </p>

        <p className="mb-8">
          If either partner holds a foreign passport, check the route early.
          In a September 2026 judgment, the Delhi High Court said two foreign
          nationals can marry under the Special Marriage Act, declined to
          waive its 30-day residence rule, and asked the government to
          consider allowing passport or OCI-card login on the Aadhaar-only
          portal and video-conference appearances (
          <ExtLink href="https://www.livelaw.in/pdf_upload/2026/10/01/68730092026cw109932026143307-703795.pdf">
            Delhi HC judgment via LiveLaw
          </ExtLink>
          ). This is general information, not legal advice; confirm your case
          with the registrar or a lawyer.
        </p>

        {/* =====================================================
            GUESTS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do You Look After Overseas Guests at a Delhi Wedding?
        </h2>

        <p className="mb-8">
          Give overseas guests a clear plan before they book flights, and
          build a buffer for jet lag and fog. Most need 5–7 days in India.
          A small hospitality desk with a WhatsApp number is worth far more
          than another décor upgrade.
        </p>

        <Table head={["Stage", "What to arrange"]} rows={guestPlan} />

        <p className="mb-8">
          For outdoor evening functions, plan heaters, a covered area and
          blankets; our{" "}
          <Link
            href="/blogs/winter-wedding-farmhouse-delhi-ncr"
            className="text-black underline font-semibold"
          >
            winter wedding guide
          </Link>{" "}
          has heater counts and a fog plan.
        </p>

        {/* =====================================================
            COSTS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does an NRI Wedding in Delhi NCR Cost?
        </h2>

        <p className="mb-8">
          The core costs are the same as any farmhouse wedding; NRI weddings
          add coordination, guest hospitality and transfers. The figures
          below are typical Delhi NCR estimates for planning, not quotes, and
          change with date, area and guest count.
        </p>

        <Table head={["Item", "Typical estimate", "Notes"]} rows={costs} />

        <p className="mb-8">
          As a rough estimate, a two-day farmhouse wedding for about 150
          guests often lands around ₹20–45 lakh before outfits and jewellery.
          See our{" "}
          <Link
            href="/blogs/farmhouse-wedding-cost-delhi-ncr"
            className="text-black underline font-semibold"
          >
            farmhouse wedding cost guide
          </Link>{" "}
          for a per-plate breakdown.
        </p>

        {/* =====================================================
            SAMPLE PLAN
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Does a Sample NRI Wedding Week Look Like?
        </h2>

        <p className="mb-8">
          Here is a simple week for a Saturday wedding in February, built for
          guests flying in from abroad.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-10">
          <li>
            <strong>Sunday–Monday:</strong> overseas guests land; airport
            pick-ups; rest days (for very late landings, an{" "}
            <Link href="/blogs/airbnb-near-delhi-airport" className="underline">
              Airbnb near Delhi airport
            </Link>{" "}
            saves a night-time drive).
          </li>
          <li>
            <strong>Tuesday:</strong> family lunch at home; shopping and
            fittings.
          </li>
          <li>
            <strong>Wednesday:</strong> free day or a short Delhi outing for
            first-time visitors.
          </li>
          <li>
            <strong>Thursday afternoon:</strong> haldi and mehendi on the
            farmhouse lawn in daylight.
          </li>
          <li>
            <strong>Friday evening:</strong> sangeet or cocktail; outdoor
            music off by 10 PM.
          </li>
          <li>
            <strong>Saturday:</strong> baraat, varmala and pheras at the
            muhurat, then dinner.
          </li>
          <li>
            <strong>Sunday–Monday:</strong> brunch for guests; marriage
            registration on the next working day.
          </li>
        </ul>

        {/* =====================================================
            CHECKLIST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          NRI Wedding Checklist for Delhi NCR
        </h2>

        <ol className="list-decimal pl-8 mb-8 space-y-3">
          <li>Date checked against Kharmas and your guests' holidays.</li>
          <li>Local point-person or planner named and briefed.</li>
          <li>Farmhouse seen on a live video call and visited by family.</li>
          <li>
            Written quote: timings, guest cap, 10 PM music, power backup,
            heaters, rooms, cancellation.
          </li>
          <li>Hotel block and airport pick-up list confirmed.</li>
          <li>Guests' visas or OCI cards checked 3–4 months out.</li>
          <li>Liquor permit (Delhi P-10 or the state's permit) arranged.</li>
          <li>
            Registration documents, affidavits and embassy certificate (if
            needed) ready before arrival.
          </li>
          <li>Fog buffer: no key function within 24 hours of landing.</li>
          <li>Certificates and copies collected before you fly back.</li>
        </ol>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery
          company that helps families, including NRI families planning from
          abroad, book farmhouses, villas and venues for weddings,
          pre-wedding functions and private celebrations.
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
            Planning a Delhi Wedding From Abroad?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Share your dates, guest count, where your guests are flying from
            and your budget. Effortless Events can shortlist farmhouses on
            video calls, visit them for you, and coordinate catering, décor,
            music and guest logistics.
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
              Plan Your Wedding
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
