import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Budget Destination Wedding Near Delhi: Farmhouse Guide",

  description:
    "Plan a budget destination wedding near Delhi: farmhouse vs Neemrana vs hills, drive times, rooms for 100 guests, Jan–Feb 2027 dates and cost estimates.",

  keywords: [
    "budget destination wedding near Delhi",
    "farmhouse destination wedding near Delhi",
    "destination wedding near Delhi for 100 guests",
    "destination wedding near Delhi cost",
    "wedding venue with rooms near Delhi",
    "weekend wedding at farmhouse with stay",
  ],

  alternates: { canonical: "/blogs/budget-destination-wedding-near-delhi" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Budget Destination Wedding Near Delhi: Farmhouse Guide",
    description:
      "How to plan a budget destination wedding near Delhi: an NCR-edge farmhouse with rooms vs the Neemrana–Alwar belt vs Jaipur or the hills, real drive times, the room maths for 100 guests, January–February 2027 weekend dates, cost estimates, a two-day plan and a checklist.",
    images: ["/farmhouse05.webp"],
  },
};

const faqs = [
  {
    q: "Which is the best place for a budget destination wedding near Delhi?",
    a: "For most families on a budget, the best option is a farmhouse or villa with rooms on the edge of NCR, such as Sohna Road, Manesar or the Sonipat side, because guests can drive there in about an hour and there are no flights or long coach hires. The Neemrana–Alwar belt, about two to three hours away, is the next step up if you want a 'travelled' feel.",
  },
  {
    q: "How much does a destination wedding near Delhi cost for 100 guests?",
    a: "As an estimate, a two-day wedding for 100 guests at an NCR-edge farmhouse with stay typically costs about ₹12–25 lakh, and about ₹18–35 lakh in the Neemrana–Alwar belt. WeddingWire puts about ₹30 lakh as a minimum for 100–150 guests in Jaipur. Rooms, meals and décor across several functions drive the total.",
  },
  {
    q: "Can you have a destination wedding at a farmhouse near Delhi?",
    a: "Yes. Many families book a farmhouse or villa with rooms for two days, keep the couple and close family on site, and hold haldi, mehendi, sangeet and the pheras on its lawns. Check room count, kitchen space for the caterer, the 10 PM outdoor music limit and the state's liquor permit before you sign.",
  },
  {
    q: "How many rooms do we need for a destination wedding with 100 guests?",
    a: "If everyone stays, plan for roughly 40–50 rooms at two to three people per room. Most farmhouses have only about 4–15 rooms, so the usual budget plan is to house 25–40 core family members on site and let the rest stay at a nearby hotel or come for the wedding day only.",
  },
  {
    q: "Which dates in January and February 2027 suit a weekend destination wedding?",
    a: "Weekend dates from published lists include Sat 30 and Sun 31 January (VedicFeed) and Fri 12, Sun 14, Sat 20 and Sat 27 February 2027 (WedMeGood's popular dates). Kharmas, roughly 16 December to 14 January, has no Hindu wedding muhurats. Your family pandit fixes the final date.",
  },
  {
    q: "How far is Neemrana from Delhi?",
    a: "About 108 km by road, which Zingbus puts at roughly two hours. Allow more on Friday evenings, on the NH-48 stretch near Gurugram and on foggy winter mornings. Alwar city is further, at about 147 km.",
  },
  {
    q: "Do we need a liquor licence for a destination wedding near Delhi?",
    a: "Usually yes, and the rule depends on the state where the venue is. Delhi uses the P-10 licence (₹15,000 per event under an October 2026 Excise notice), Haryana and UP have their own occasional permits, and Rajasthan charges a fee for private functions such as weddings. Ask the venue which permit applies and who applies for it.",
  },
];

const glance = [
  ["What it means here", "A 1–2 night wedding where guests travel a short way and stay together, instead of a one-evening event in the city"],
  ["Cheapest format", "NCR-edge farmhouse or villa with rooms, 30–90 minutes from Delhi"],
  ["Step up", "Neemrana–Alwar belt (about 108–147 km); Jaipur or the hills cost more"],
  ["Typical guest count", "50–150; budget plans keep the stay-over list to 25–40"],
  ["Cost for 100 guests (estimate)", "About ₹12–25 lakh at an NCR-edge farmhouse; ₹18–35 lakh in the Neemrana–Alwar belt"],
  ["Best upcoming window", "Mid-January to February 2027, after the Kharmas pause"],
  ["Book by", "About 10–12 weeks before; earlier for February Saturdays"],
];

const options = [
  ["NCR-edge farmhouse or villa (Sohna Road, Manesar, Gwal Pahari, Sonipat side)", "30–90 min", "4–15 rooms on site; extra rooms at nearby hotels", "Lowest; no coach hire for most guests", "Budget weddings, elderly guests, families who want a 'getaway' feel without travel"],
  ["Neemrana–Alwar belt (farm stays, resorts, heritage hotels)", "About 2–3.5 hrs", "Resorts and heritage hotels can house larger groups", "Medium; add coaches and one more night", "Couples who want a proper road-trip feel and a Rajasthan setting"],
  ["Jaipur", "About 3.5–6 hrs by road, or a short flight", "Large hotel stock", "Higher; WeddingWire gives about ₹30 lakh as a minimum for 100–150 guests", "Palace-style weddings with a bigger budget"],
  ["Rishikesh, Mussoorie or Corbett", "About 5–7 hrs", "Resorts; limited large venues", "Higher; travel, hill logistics and resort meal plans", "Small, nature-focused weddings with flexible guests"],
];

const roomMaths = [
  ["Couple + both immediate families", "12–20 people", "5–8 rooms", "On site"],
  ["Close relatives and wedding party", "15–25 people", "6–10 rooms", "On site or the nearest hotel"],
  ["Friends and extended family staying over", "20–40 people", "8–16 rooms", "Nearby hotel or a second villa"],
  ["Wedding-day-only guests", "30–60 people", "None", "Drive in for the evening, drive back"],
];

const costs = [
  ["Farmhouse or villa with rooms (2 nights, whole property)", "₹2–8 lakh", "Weekends and February muhurat dates cost more; ask for a written two-night quote"],
  ["Extra rooms nearby", "₹4,000–12,000 per room per night", "Depends on area and date; book a block early in wedding season"],
  ["Catering (all meals across 2 days)", "₹1,200–2,500 per plate per main meal", "Breakfasts and hi-teas cost less; count every meal, not just the wedding dinner"],
  ["Décor for 3–4 functions", "₹2–8 lakh", "Reuse the mehendi set for sangeet and keep one mandap"],
  ["Pandit, mandap and samagri", "₹25,000–1,00,000", "Ask what is included and whether they travel"],
  ["Music: DJ, dhol, band", "₹50,000–2,50,000", "Outdoor sound must stop at 10 PM"],
  ["Photo and video (2 days)", "₹1–4 lakh", "One team for all functions is cheaper"],
  ["Guest transport", "₹15,000–1,00,000", "Tempo travellers or a coach from one Delhi pick-up point"],
  ["Liquor permit", "Varies by state", "Delhi P-10 ₹15,000 per event; Haryana, UP and Rajasthan have their own"],
];

const budgets = [
  ["50 guests, NCR-edge farmhouse, 1 night", "₹6–12 lakh", "Everyone on site, haldi + wedding, simple décor"],
  ["100 guests, NCR-edge farmhouse, 2 nights", "₹12–25 lakh", "30–40 on site, rest at a hotel or day guests, 3–4 functions"],
  ["100 guests, Neemrana–Alwar belt, 2 nights", "₹18–35 lakh", "Resort or heritage stay, coaches from Delhi, 3–4 functions"],
];

const dates = [
  ["Fri 11 – Sat 12 December 2026", "VedicFeed lists 11 and 12 December", "Last weekend before the Kharmas pause; high demand"],
  ["Sat 30 – Sun 31 January 2027", "VedicFeed lists 30 and 31 January", "First full weekend pair after Kharmas"],
  ["Fri 12 – Sun 14 February 2027", "WedMeGood lists 12 and 14 February", "Valentine's weekend; book very early"],
  ["Sat 20 February 2027", "WedMeGood popular date", "Good for a Friday–Saturday plan"],
  ["Sat 27 February 2027", "WedMeGood popular date", "Last strong Saturday before March"],
];

const twoDay = [
  ["Day 1, 12:00 PM", "Family arrives, check-in, lunch"],
  ["Day 1, 3:00 PM", "Haldi on the lawn while it is warm and bright"],
  ["Day 1, 6:00 PM", "Mehendi with tea and snacks; outstation guests arrive"],
  ["Day 1, 8:00–10:00 PM", "Sangeet or cocktail; outdoor music off at 10 PM, then indoor lounge"],
  ["Day 2, 9:00 AM", "Breakfast, rest; décor team turns the lawn into the wedding set"],
  ["Day 2, 4:00 PM", "Day-only guests arrive; welcome drinks"],
  ["Day 2, 6:30 PM", "Baraat inside the property, varmala, pheras at the muhurat"],
  ["Day 2, 8:00–10:00 PM", "Dinner and dance floor; vidaai or a late family dinner after"],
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
        slug="budget-destination-wedding-near-delhi"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-11-30"
      />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/farmhouse05.webp"
          width={1536}
          height={1024}
          fetchPriority="high"
          decoding="async"
          alt="Budget destination wedding near Delhi: a farmhouse with guest rooms and a lit swimming pool on a lawn at night"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Budget Destination Wedding Near Delhi: Farmhouse vs Neemrana vs the
          Hills
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Weddings • Last updated: November 2026
        </p>
      </section>

      {/* =====================================================
          ARTICLE
      ===================================================== */}

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          A budget destination wedding near Delhi gives you the best parts of
          a destination wedding, with everyone together for a day or two,
          functions on one property and no city traffic between events,
          without flights or a resort bill for 300 people. This guide is for
          couples and parents comparing an NCR-edge farmhouse with rooms, the
          Neemrana–Alwar belt and the hills. It covers drive times, the room
          maths for 100 guests, cost estimates, January–February 2027 dates, a
          two-day plan and a checklist.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For the lowest cost, book a farmhouse or villa with rooms 30–90
            minutes from Delhi, such as Sohna Road or Manesar, for one or two
            nights. House 25–40 close family on site and let other guests
            stay nearby or come for the wedding day. Budget roughly ₹12–25
            lakh for 100 guests (estimate); Neemrana or Alwar typically costs
            more.
          </p>
        </div>

        {/* =====================================================
            AT A GLANCE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Budget Destination Wedding Near Delhi: At a Glance
        </h2>

        <Table head={["Item", "What to plan for"]} rows={glance} />

        <p className="mb-8">
          Most published guides to this topic are lists of resorts or palace
          hotels with no costs, or India-wide budgets. WeddingWire&apos;s{" "}
          <ExtLink href="https://www.weddingwire.in/wedding-tips/destination-wedding-cost--c692">
            destination wedding cost guide
          </ExtLink>{" "}
          (updated July 2025) says a destination wedding in India can range
          from about ₹20 lakh to several crores, and that 50–100 guests is the
          economical size. The cheapest way to stay inside that range near
          Delhi is to keep the travel short and the stay-over list small.
        </p>

        {/* =====================================================
            WHERE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Is the Best Place for a Budget Destination Wedding Near Delhi?
        </h2>

        <p className="mb-6">
          For most budgets, the best place is a farmhouse or villa with rooms
          on the edge of NCR, because travel is short and you rent one
          property instead of a resort&apos;s room-and-meal package. The
          further you go, the more you add in coaches, extra nights and hotel
          meal plans.
        </p>

        <Table
          head={["Option", "Drive from Delhi", "Rooms", "Relative cost", "Best for"]}
          rows={options}
        />

        <p className="mb-6">
          Drive times are approximate and vary with traffic and fog.{" "}
          <ExtLink href="https://www.zingbus.com/distance/distance-from-delhi-to-neemrana">
            Zingbus
          </ExtLink>{" "}
          puts Neemrana at about 108 km and roughly two hours by road, and{" "}
          <ExtLink href="https://www.zingbus.com/distance/distance-from-delhi-to-alwar">
            Alwar
          </ExtLink>{" "}
          at about 147 km. Savaari&apos;s route guides give about{" "}
          <ExtLink href="https://www.savaari.com/blog/delhi/delhi-to-jaipur/">
            280 km to Jaipur
          </ExtLink>
          , about{" "}
          <ExtLink href="https://www.savaari.com/blog/delhi/delhi-to-rishikesh/">
            233 km to Rishikesh
          </ExtLink>{" "}
          and about{" "}
          <ExtLink href="https://www.savaari.com/blog/delhi/delhi-to-ramnagar/">
            282 km to Ramnagar
          </ExtLink>{" "}
          for Corbett. Outlook Traveller reported in July 2025 that a{" "}
          <ExtLink href="https://www.outlooktraveller.com/News/delhi-to-jaipur-in-3-hours-all-you-need-to-know-about-the-new-expressway-route">
            new expressway link
          </ExtLink>{" "}
          could bring Jaipur down to about three to three and a half hours.
        </p>

        <p className="mb-8">
          Within NCR, Sohna Road and Manesar suit guests coming from Gurgaon
          and South Delhi; Sonipat suits North Delhi families. Our{" "}
          <Link href="/blogs/farmhouse-in-alwar-for-party" className={linkClass}>
            Alwar farmhouse guide
          </Link>{" "}
          covers the Neemrana, Sariska and Bhiwadi areas in more detail,
          including the Rajasthan rules.
        </p>

        {/* =====================================================
            FARMHOUSE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Can You Have a Destination Wedding at a Farmhouse Near Delhi?
        </h2>

        <p className="mb-6">
          Yes. A farmhouse with rooms works as a small destination venue: the
          couple and close family check in, haldi and mehendi happen on the
          lawn, and the wedding takes place on the same property the next
          evening. It feels like a getaway, but grandparents and day guests
          can still drive in.
        </p>

        <p className="mb-4">Look for these before you shortlist:</p>

        <ul className="list-disc pl-8 mb-8 space-y-3">
          <li>
            <strong>Rooms on site:</strong> at least 6–10 for the couple and
            both immediate families, with attached bathrooms and hot water.
          </li>
          <li>
            <strong>Two usable spaces:</strong> a lawn for the wedding and a
            covered or indoor area for the sangeet and a cold or foggy
            evening.
          </li>
          <li>
            <strong>Kitchen access:</strong> space for an outside caterer to
            run four or five meals, not just one dinner.
          </li>
          <li>
            <strong>Hotels nearby:</strong> a hotel or second villa within
            10–15 minutes for the overflow.
          </li>
          <li>
            <strong>Power backup and heaters:</strong> confirm what is allowed
            under the current GRAP stage, since diesel generators can be
            restricted.
          </li>
          <li>
            <strong>Fire and mandap space:</strong> a safe spot for the havan
            away from tents and drapes.
          </li>
        </ul>

        {/* =====================================================
            ROOM MATHS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Many Rooms Do You Need for 100 Guests?
        </h2>

        <p className="mb-6">
          If all 100 guests stay, you need roughly 40–50 rooms at two to
          three people per room. Few farmhouses near Delhi have that, so
          budget weddings split guests into tiers and only the first two
          stay on site.
        </p>

        <Table
          head={["Guest group", "People (estimate)", "Rooms", "Where they stay"]}
          rows={roomMaths}
        />

        <p className="mb-8">
          This split is the biggest budget lever. Rooms are scarce in wedding
          season: a{" "}
          <ExtLink href="https://newskarnataka.com/finance/delhi-hotel-rates-skyrocket-as-weddings-winter-travel-and-flight-chaos-collide/13122025/">
            December 2025 report
          </ExtLink>{" "}
          described Delhi hotel occupancy at around 76–80% with last-minute
          rooms selling 10–25% higher, partly because families were booking
          whole properties for weddings. Block your overflow rooms as soon as
          the date is fixed. Our{" "}
          <Link href="/blogs/wedding-guest-accommodation-delhi-ncr" className={linkClass}>
            wedding guest accommodation guide
          </Link>{" "}
          explains how to size and hold a room block.
        </p>

        {/* =====================================================
            COST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does a Destination Wedding Near Delhi Cost?
        </h2>

        <p className="mb-6">
          For 100 guests over two days, an NCR-edge farmhouse typically
          costs about ₹12–25 lakh and the Neemrana–Alwar belt about ₹18–35
          lakh. These are our planning estimates, not quotes. Jaipur and the
          hills usually cost more because of hotel meal plans and travel.
        </p>

        <Table head={["Line item", "Typical range (estimate)", "Notes"]} rows={costs} />

        <Table head={["Scenario", "Total (estimate)", "What it includes"]} rows={budgets} />

        <p className="mb-8">
          For outside reference points, WeddingWire&apos;s 2025 guide gives
          about ₹30 lakh as a minimum for 100–150 guests in Jaipur and
          mentions ₹20 lakh packages for about 100 guests in Udaipur. A 2026
          planning guide from{" "}
          <ExtLink href="https://www.countyhotels.in/post/top-20-destination-wedding-venues-in-delhi-ncr-with-locations-estimated-rates">
            County Hotels
          </ExtLink>{" "}
          gives an indicative ₹15–30 lakh band for budget weddings of 100–200
          guests in Delhi NCR. For how farmhouse per-plate rates and hidden
          charges add up, see our{" "}
          <Link href="/blogs/farmhouse-wedding-cost-delhi-ncr" className={linkClass}>
            farmhouse wedding cost guide
          </Link>
          .
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          How Can You Cut the Cost Without It Feeling Cheap?
        </h3>

        <ul className="list-disc pl-8 mb-8 space-y-3">
          <li>Keep the stay-over list to 25–40 people; invite others for the wedding evening only.</li>
          <li>Pick a Friday–Saturday plan so you pay for one weekend night, not two.</li>
          <li>Hold haldi and mehendi in daylight on the same afternoon to save one décor set and heater costs.</li>
          <li>Use one photo-video team and one décor vendor across all functions.</li>
          <li>Run one Delhi pick-up point with a coach instead of many cabs.</li>
          <li>Choose a winter menu with fewer live counters but hot, fresh food.</li>
        </ul>

        {/* =====================================================
            DATES
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Dates in Winter 2026–27 Suit a Weekend Destination Wedding?
        </h2>

        <p className="mb-6">
          The easiest weekend pairs are the last two before Kharmas in
          December and the weekends from late January to February 2027.{" "}
          <ExtLink href="https://hindupad.com/khar-maas/">Hindupad</ExtLink>{" "}
          places Kharmas from about 16 December to 14 January, when most
          families do not hold Hindu weddings.
        </p>

        <Table head={["Weekend", "Source", "Note"]} rows={dates} />

        <p className="mb-8">
          Dates come from VedicFeed&apos;s{" "}
          <ExtLink href="https://vedicfeed.com/shubh-marriage-dates/december-2026/">
            December 2026
          </ExtLink>{" "}
          and{" "}
          <ExtLink href="https://vedicfeed.com/shubh-marriage-dates/january-2027/">
            January 2027
          </ExtLink>{" "}
          lists
          and{" "}
          <ExtLink href="https://www.wedmegood.com/blog/best-hindu-wedding-dates-in-2027-auspicious-marriage-dates-for-your-big-day/">
            WedMeGood&apos;s 2027 wedding dates
          </ExtLink>
          . Panchangs sometimes disagree, so your family pandit should fix
          the final muhurat. A two-day wedding needs about 10–12 weeks of
          planning, which is why late-January and February weekends need to
          be booked now. If you want a non-muhurat date in the Kharmas weeks,
          our{" "}
          <Link href="/blogs/intimate-farmhouse-wedding-delhi-ncr" className={linkClass}>
            intimate farmhouse wedding guide
          </Link>{" "}
          covers smaller formats.
        </p>

        {/* =====================================================
            TWO-DAY PLAN
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Does a Two-Day Farmhouse Destination Wedding Look Like?
        </h2>

        <p className="mb-6">
          A typical plan puts haldi, mehendi and sangeet on day one and the
          wedding on day two, with all loud outdoor events ending by 10 PM.
          Adjust the pheras to your muhurat.
        </p>

        <Table head={["When", "What happens"]} rows={twoDay} />

        {/* =====================================================
            RULES
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Rules Apply to a Destination Wedding Near Delhi?
        </h2>

        <p className="mb-6">
          The rules depend on the state where the venue sits, so check them
          before you pick between Delhi, Haryana, UP and Rajasthan.
        </p>

        <ul className="list-disc pl-8 mb-8 space-y-3">
          <li>
            <strong>Liquor:</strong> Delhi venues need a P-10 licence, ₹15,000
            per event under a{" "}
            <ExtLink href="https://excise.delhi.gov.in/sites/default/files/Excise/circulars-orders/special_camp_p-10.pdf">
              Delhi Excise notice of October 2026
            </ExtLink>
            . Haryana (Sohna Road, Manesar, Sonipat) and UP have their own
            occasional permits. In Rajasthan, an{" "}
            <ExtLink href="https://www.newkerala.com/news/a/rajasthan-excise-department-announces-penalty-rs-50000-serving-706.htm">
              IANS report
            </ExtLink>{" "}
            on the 2025–29 excise policy put the private-function fee at
            ₹2,500.
          </li>
          <li>
            <strong>Music:</strong> India&apos;s noise rules bar outdoor
            loudspeakers between 10 PM and 6 AM, so finish the dance floor
            outdoors by 10 PM.
          </li>
          <li>
            <strong>Air quality:</strong> GRAP stages can limit diesel
            generators and open fires in NCR in winter; ask the venue for its
            plan B for power and heating.
          </li>
          <li>
            <strong>Fog:</strong> dense fog delays flights and road travel in
            January. A{" "}
            <ExtLink href="https://scroll.in/latest/1077519/delhi-over-270-flights-delayed-17-cancelled-due-to-dense-fog">
              January 2025 report
            </ExtLink>{" "}
            counted over 270 delayed flights at Delhi in one morning, so ask
            outstation guests to arrive the day before. Guests flying in from
            abroad need a longer buffer; see our{" "}
            <Link
              href="/blogs/nri-wedding-farmhouse-delhi-ncr"
              className="text-black underline font-semibold"
            >
              NRI wedding planning guide
            </Link>
            .
          </li>
        </ul>

        {/* =====================================================
            CHECKLIST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Budget Destination Wedding Checklist
        </h2>

        <ol className="list-decimal pl-8 mb-8 space-y-3">
          <li>
            <strong>12 weeks out:</strong> fix the date with your pandit,
            the budget and the stay-over list; pick NCR-edge or
            Neemrana–Alwar.
          </li>
          <li>
            <strong>11 weeks out:</strong> visit two or three farmhouses;
            get written two-night quotes covering rooms, timings, kitchen,
            power backup, heaters and cleaning.
          </li>
          <li>
            <strong>10 weeks out:</strong> pay the venue deposit and block
            overflow rooms nearby.
          </li>
          <li>
            <strong>8 weeks out:</strong> book the caterer, décor, pandit,
            photographer and music; send save-the-dates with the address.
          </li>
          <li>
            <strong>4 weeks out:</strong> confirm guest transport, the room
            list and the liquor permit.
          </li>
          <li>
            <strong>1 week out:</strong> share the two-day run-of-show and
            the room list with the venue and vendors.
          </li>
          <li>
            <strong>Day before:</strong> check the GRAP stage and fog
            forecast; send guests the pick-up time and location pin.
          </li>
        </ol>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery
          company that helps families book farmhouses, villas and venues for
          weddings, pre-wedding functions and private celebrations, including
          properties with rooms for a weekend wedding.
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
            Plan a Destination Wedding Close to Home
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Share your date, guest count, stay-over list and budget.
            Effortless Events can shortlist farmhouses and villas with rooms
            near Delhi, check dates and rules, and handle catering, décor and
            music for every function.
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
