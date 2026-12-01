import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Dealer Meet in Delhi NCR: Venue, Agenda & Cost Guide",

  description:
    "Planning a dealer meet in Delhi NCR before 31 March? Venue options, a sample agenda, per-dealer cost estimates, awards ideas, rules and a 10-week plan.",

  keywords: [
    "dealer meet in Delhi NCR",
    "dealer meet venue Gurgaon",
    "dealer meet agenda",
    "dealer meet ideas",
    "dealer meet cost per person Delhi",
    "how to organise a dealer meet",
    "channel partner meet venue Delhi NCR",
  ],

  alternates: { canonical: "/blogs/dealer-meet-delhi-ncr" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Dealer Meet in Delhi NCR: Venue, Agenda & Cost Guide",
    description:
      "How to plan a dealer or channel partner meet in Delhi NCR: when to hold it, formats by dealer count, hotel vs banquet vs farmhouse vs resort, a sample agenda, labelled cost estimates and a sample budget, awards ideas, liquor and GRAP rules, and a 10-week checklist.",
    images: ["/corporate.webp"],
  },
};

const faqs = [
  {
    q: "What is a dealer meet?",
    a: "A dealer meet is an event a company holds for its dealers, distributors or retail partners to review performance, announce targets and schemes, show new products and reward top performers. It usually mixes a business session with an awards segment and a dinner, and can run from a three-hour city evening to a two-day national conference.",
  },
  {
    q: "How do you organise a dealer meet?",
    a: "Fix the goal and dealer count first, then the date, then the venue. Book the venue 8–10 weeks ahead for a mid-size meet, lock the agenda and awards list, send invitations with travel details, brief AV and catering, and run a full rehearsal the day before. A dealer meet checklist and a written run-of-show stop most last-minute problems.",
  },
  {
    q: "What is the agenda of a dealer meet?",
    a: "A typical agenda runs: registration and welcome, a leadership address, a performance review, the new scheme or target announcement, a product showcase, a dealer Q&A, the awards, then entertainment and dinner. Keep the business part under three hours and put the awards before dinner so dealers stay for them.",
  },
  {
    q: "How much does a dealer meet cost in Delhi NCR?",
    a: "As a rough guide, a city dealer meet costs about ₹5,000–12,000 per dealer, and a two-day meet with hotel stay can cross ₹20,000 per dealer. One Delhi agency quotes ₹6,000 per delegate for a standard city meet up to ₹25,000+ for a luxury national convention. Venue, AV and travel are the biggest lines.",
  },
  {
    q: "What are good dealer meet ideas?",
    a: "Ideas that work: an awards night with clear, earned categories; a hands-on product zone instead of only slides; a short dealer spotlight where two top partners share what worked; an open Q&A with leadership; a theme tied to the year's target; and a family-friendly dinner. Dealers remember recognition and useful information more than décor.",
  },
  {
    q: "Where can I hold a dealer meet in Delhi NCR?",
    a: "Aerocity and Gurgaon hotels suit meets with many outstation dealers. Banquet halls across Delhi suit evening city meets on a budget. Farmhouses in Chattarpur, Gurgaon or Sohna Road suit an evening meet with an outdoor awards dinner. Resorts on NH-48 and Sohna Road suit two-day meets with stay.",
  },
  {
    q: "How early should we book a dealer meet venue in Delhi NCR?",
    a: "Book 8–10 weeks ahead for a mid-size meet and 12 weeks or more for a national convention. October to March is the busy season in Delhi NCR because it overlaps the wedding season and year-end corporate events, so good weekend dates in January and February go early.",
  },
];

const glance = [
  ["What it is", "A company event for dealers, distributors or retail partners: business review, targets, product showcase, awards and dinner"],
  ["Best window", "Mid-January to mid-March, before the 31 March financial year-end and after the worst fog and smog weeks"],
  ["Book the venue", "8–10 weeks ahead for a mid-size meet; 12+ weeks for a national convention"],
  ["Common formats", "3–4 hour city evening, full-day meet, 2-day national meet with stay, regional roadshow"],
  ["Venue options", "Hotel ballroom, banquet hall, farmhouse lawn, resort, convention centre"],
  ["Cost (estimate)", "About ₹5,000–12,000 per dealer for a city evening; ₹15,000–30,000+ with travel and hotel stay"],
  ["Rules to check", "Liquor permit (Delhi P-10), 10 PM outdoor music limit, GRAP stage for generators"],
];

const formats = [
  ["City evening meet", "50–200", "4–5 hours, 5 PM to 10 PM", "Local dealers; scheme launch, awards and dinner"],
  ["Full-day dealer meet", "100–300", "9:30 AM to 9 PM", "Training, product sessions and an awards dinner"],
  ["2-day national meet", "150–500", "Arrival dinner + one full conference day", "Outstation dealers; annual plan, awards, gala"],
  ["Regional roadshow", "30–100 per city", "3–4 hours per stop", "New scheme or product explained city by city"],
  ["Top-dealer retreat", "20–60", "1–2 nights", "Reward trip for the top performers with a short business session"],
];

const venues = [
  ["5-star hotel ballroom (Aerocity, Gurgaon)", "Rooms on site, strong AV, airport close by for outstation dealers", "Highest per-plate cost; in-house caterer and AV mark-ups", "2-day national meets, many flying-in dealers"],
  ["Convention centre (Yashobhoomi, Bharat Mandapam, India Expo Centre)", "Very large halls, exhibition space for product zones", "Needs a full production team; dates go to trade fairs first", "500+ dealers or meets with a big expo element"],
  ["Banquet hall", "Simple per-plate packages; many options across Delhi", "Shared building on wedding nights; fixed slot times", "City evening meets on a budget"],
  ["Farmhouse with lawn or hangar", "Private property, own caterer and décor, outdoor awards dinner", "Weather, power backup and 10 PM music limit need planning", "Evening meets for 80–400 that want a gala feel"],
  ["Resort (NH-48, Sohna Road, Manesar, Neemrana)", "Stay, conference hall and leisure in one place", "Travel time from Delhi; transport adds cost", "2-day meets and top-dealer retreats"],
];

const costs = [
  ["Venue + food (hotel)", "₹2,000–4,500 per plate", "Packages usually include the hall; check AV, taxes and service charge"],
  ["Venue + food (banquet)", "₹1,000–2,500 per plate", "VenueLook says most Delhi dealer-meet venues fall in this range"],
  ["Farmhouse rent + catering", "₹1.5–5 lakh rent + ₹1,200–2,500 per plate", "Bring your own caterer; add tent or hangar if the weather turns"],
  ["Stage, LED wall, sound, lights", "₹1.5–8 lakh", "Size of LED wall and number of cameras change it most"],
  ["Branding, print, standees, backdrop", "₹50,000–3 lakh", "Reuse modular branding across regional meets"],
  ["Awards and trophies", "₹500–5,000 per trophy", "Plus certificates and a photographer at the stage"],
  ["Emcee and entertainment", "₹25,000 to ₹10 lakh+", "A good anchor costs far less than a celebrity and matters more"],
  ["Dealer gifts / kits", "₹1,000–5,000 per dealer", "Useful over flashy; check company gift policy"],
  ["Travel and hotel for outstation dealers", "₹6,000–15,000 per room-night", "Book a room block early; Jan–Feb weekends clash with weddings"],
  ["Liquor permit, Delhi", "₹15,000 per event (P-10)", "Haryana and UP venues use their own state permits"],
  ["Event management fee", "Often 10–20% of production cost", "Or a fixed fee; ask what is included"],
];

const budget = [
  ["Banquet or farmhouse, food and bar for ~200 covers", "₹3–5.5 lakh"],
  ["Stage, LED, sound and lights", "₹2–4 lakh"],
  ["Branding, backdrop and print", "₹75,000–1.5 lakh"],
  ["Awards (40 trophies) and certificates", "₹60,000–1.2 lakh"],
  ["Emcee and one live act", "₹1–3 lakh"],
  ["Dealer kits (150)", "₹1.5–4.5 lakh"],
  ["Photo and video", "₹60,000–1.5 lakh"],
  ["Permits, heaters, power backup, contingency", "₹75,000–1.5 lakh"],
  ["Total (estimate)", "≈ ₹11–23 lakh, or about ₹7,000–15,000 per dealer"],
];

const agenda = [
  ["4:30 PM", "Registration, welcome drink, kit and seating card; product zone opens"],
  ["5:30 PM", "Welcome by the emcee; short brand film"],
  ["5:45 PM", "Leadership address: the year so far and where the company is heading"],
  ["6:15 PM", "Performance review and the Q4 / next-year target and scheme announcement"],
  ["6:45 PM", "Product launch or demo; dealers move to the product zone"],
  ["7:15 PM", "Dealer spotlight (two partners, 5 minutes each) and open Q&A"],
  ["7:45 PM", "Awards: region-wise, then national top dealers"],
  ["8:30 PM", "Group photos, entertainment and dinner"],
  ["10:00 PM", "Outdoor amplified music ends; transport and ride-home support"],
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
        slug="dealer-meet-delhi-ncr"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-01"
      />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/corporate.webp"
          width={736}
          height={1104}
          fetchPriority="high"
          decoding="async"
          alt="Dealer meet in Delhi NCR: a ballroom set for a corporate dealer conference with round dinner tables, a stage, a large presentation screen and blue stage lighting"
          className="w-full max-w-2xl mx-auto rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Dealer Meet in Delhi NCR: Venue, Agenda and Cost Guide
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
          A dealer meet in Delhi NCR is how many companies close the
          financial year: dealers and distributors are brought together
          before 31 March to review the year, hear next year&apos;s targets
          and schemes, see new products and collect awards. This guide covers
          when to hold it, which format fits your dealer count, where to hold
          it, a sample agenda, labelled cost estimates, rules and a 10-week
          checklist.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For a dealer meet in Delhi NCR, aim for mid-January to mid-March,
            book the venue 8–10 weeks ahead, and pick by dealer count: a hotel
            in Aerocity or Gurgaon for outstation dealers, a banquet hall or
            farmhouse for a city evening meet, a resort for two days. Budget
            roughly ₹5,000–12,000 per dealer for a city evening (estimate).
          </p>
        </div>

        {/* =====================================================
            AT A GLANCE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Dealer Meet in Delhi NCR: At a Glance
        </h2>

        <Table head={["Item", "What to plan for"]} rows={glance} />

        <p className="mb-8">
          Search for a dealer meet venue in Delhi and page one is mostly
          venue listings and agency service pages. VenueLook alone has a{" "}
          <ExtLink href="https://www.venuelook.com/dealers-meet-venues-in-delhi">
            dealers meet category with over 1,260 Delhi venues
          </ExtLink>
          , but a long list does not tell a sales or marketing team which
          format to run, what it costs or how to plan it. That is what the
          sections below do.
        </p>

        {/* =====================================================
            WHAT IS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Is a Dealer Meet, and What Should It Achieve?
        </h2>

        <p className="mb-6">
          A dealer meet is a company-hosted event for the partners who sell
          its products: dealers, distributors, stockists or retailers. The
          same event is also called a channel partner meet, distributor meet
          or dealer conference. It has three jobs: share the business plan
          and the new scheme, show the products dealers will sell next, and
          make dealers feel valued enough to push your brand over a
          competitor&apos;s.
        </p>

        <p className="mb-6">
          Recent examples show the usual shape. Force Motors&apos; National
          Dealer Meet 2026 brought together{" "}
          <ExtLink href="https://www.mediainfoline.com/automobiles/percept-powers-force-motors-national-dealer-meet-2026">
            over 300 dealer partners for two days
          </ExtLink>{" "}
          of leadership keynotes, business reviews, a product showcase and a
          dealer awards segment. SML Mahindra&apos;s first annual dealer
          conference hosted{" "}
          <ExtLink href="https://www.motorindiaonline.in/sml-mahindra-hosts-first-annual-dealer-conference-2025/">
            110 dealer partners
          </ExtLink>{" "}
          with a roadmap briefing, a Q&amp;A, an evening awards ceremony and a
          gala dinner. Closer to home, Modish Home Appliances held its{" "}
          <ExtLink href="https://up18news.com/modish-home-appliances-hosts-dealers-meet-2026-celebrates-strong-partnerships-and-a-shared-vision-for-growth/">
            Dealer&apos;s Meet 2026 as an evening at a Shahdara banquet
          </ExtLink>{" "}
          with its brand ambassador on stage. Big or small, the pattern is the
          same: business first, recognition next, celebration last.
        </p>

        <p className="mb-8">
          Before you book anything, write down one sentence on what the meet
          must achieve, for example &quot;every dealer leaves knowing the Q4
          scheme and the two new products&quot;. That sentence decides the
          format, the agenda and where the money goes.
        </p>

        {/* =====================================================
            WHEN
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Is the Best Time to Hold a Dealer Meet in Delhi NCR?
        </h2>

        <p className="mb-6">
          Mid-January to mid-March works best for most companies. The meet
          lands in the last quarter of the financial year, when a target push
          and a preview of next year&apos;s scheme matter most, and Delhi NCR
          weather is good for an outdoor awards dinner. Dealer meets do
          happen all year, but this window gives you the most business value.
        </p>

        <ul className="list-disc pl-8 mb-6 space-y-3">
          <li>
            <strong>Book early because of weddings.</strong> January and
            February 2027 are full of wedding dates (see{" "}
            <ExtLink href="https://vedicfeed.com/shubh-marriage-dates/january-2027/">
              VedicFeed&apos;s January list
            </ExtLink>{" "}
            and{" "}
            <ExtLink href="https://vedicfeed.com/shubh-marriage-dates/february-2027/">
              February list
            </ExtLink>
            ). Banquets, farmhouses, caterers and hotel room blocks are
            shared with weddings, so weekend dates go first. One Delhi agency,{" "}
            <ExtLink href="https://delhieventcompany.co.in/dealer-meet/">
              Delhi Event Co.
            </ExtLink>
            , advises booking 8–10 weeks ahead for a mid-size meet and 12+
            weeks for a national convention, and notes that October to March
            venues sell out earlier.
          </li>
          <li>
            <strong>Avoid big expo weeks if you are in auto.</strong> The
            next Bharat Mobility Global Expo is set for 4–9 February 2027,
            per{" "}
            <ExtLink href="https://www.autocarindia.com/industry/next-bharat-mobility-global-expo-dates-confirmed-436000">
              Autocar India
            </ExtLink>
            . Hotels near the venues fill and many dealers will be busy that
            week, so either plan around it or tie your meet to it on purpose.
          </li>
          <li>
            <strong>Plan for December and early January air.</strong> GRAP
            stages are often in force in winter; Stage 3 was invoked in
            November 2026, per{" "}
            <ExtLink href="https://newsonair.gov.in/caqm-in-ncr-and-adjoining-areas-invoked-stage-3-of-grap-with-immediate-effect/">
              News on AIR
            </ExtLink>
            . That can limit diesel generators and outdoor plans, and fog
            delays flights for outstation dealers.
          </li>
          <li>
            <strong>Pick weekdays for a city evening meet.</strong> A Tuesday
            to Thursday evening is often cheaper at banquets and farmhouses
            than a Saturday, and most dealers can close their showroom early.
          </li>
        </ul>

        <p className="mb-8">
          Working back: for a meet in the second half of February 2027, shortlist
          venues by mid-December 2026 and sign by early January.
        </p>

        {/* =====================================================
            FORMATS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Dealer Meet Format Fits Your Dealer Count?
        </h2>

        <p className="mb-6">
          Start with how many dealers are coming and from how far. Local
          dealers can come for an evening; dealers flying in from other states
          need a dinner, a night&apos;s stay and a full day.
        </p>

        <Table
          head={["Format", "Dealers", "Length", "Best for"]}
          rows={formats}
        />

        <p className="mb-8">
          If you have dealers in several states, a regional roadshow (four or
          five short meets) often costs less than flying everyone to Delhi,
          and each meet can be in the dealers&apos; own language. Keep a
          single national meet for the top performers as the reward.
        </p>

        {/* =====================================================
            WHERE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Where Should You Hold a Dealer Meet in Delhi NCR?
        </h2>

        <p className="mb-6">
          The right venue depends on dealer count, how many need rooms, and
          whether you want a formal conference or a celebration. This table
          compares the main options.
        </p>

        <Table
          head={["Venue type", "Strengths", "Watch out for", "Best for"]}
          rows={venues}
        />

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          Which areas work best?
        </h3>

        <ul className="list-disc pl-8 mb-6 space-y-3">
          <li>
            <strong>Aerocity and Dwarka:</strong> closest to the airport, so
            the easiest for outstation dealers; Yashobhoomi in Dwarka adds
            convention-scale space.
          </li>
          <li>
            <strong>Gurgaon (NH-48, Golf Course Road, Sohna Road):</strong>
            hotels, banquets and farmhouses within a short drive of each other.
          </li>
          <li>
            <strong>South Delhi (Chattarpur, Mehrauli):</strong> farmhouses
            and lawns for an evening meet with an outdoor awards dinner.
          </li>
          <li>
            <strong>Noida and Greater Noida:</strong> good for UP dealer
            networks; India Expo Centre suits meets with a big product display.
          </li>
          <li>
            <strong>Manesar, Sohna and Neemrana:</strong> resorts for two-day
            meets and top-dealer retreats away from the city.
          </li>
        </ul>

        <p className="mb-8">
          A farmhouse works well when the meet is more celebration than
          classroom: a short business session under a hangar tent, then
          awards and dinner on the lawn. For a session-heavy meet, our{" "}
          <Link href="/blogs/conference-venue-checklist-delhi-ncr" className={linkClass}>
            conference venue checklist for Delhi NCR
          </Link>{" "}
          covers seating, AV and space per guest in detail.
        </p>

        {/* =====================================================
            AGENDA
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should a Dealer Meet Agenda Look Like?
        </h2>

        <p className="mb-6">
          Keep business before dinner and keep it tight: three hours at most.
          Here is a sample agenda for a city evening meet with 150 dealers.
          Vendor run-of-shows such as{" "}
          <ExtLink href="https://fionapremium.com/event-formats/dealer-meets/">
            Fiona Premium&apos;s
          </ExtLink>{" "}
          follow the same order: welcome, leadership, products and policy,
          recognition, entertainment, dinner.
        </p>

        <Table head={["Time", "What happens"]} rows={agenda} />

        <p className="mb-8">
          For a full-day meet, add morning breakouts by region or product
          line, a working lunch and a training session before the evening
          awards. For a two-day meet, use the arrival evening for an informal
          welcome dinner and keep the awards for the second night.
        </p>

        {/* =====================================================
            COST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does a Dealer Meet Cost in Delhi NCR?
        </h2>

        <p className="mb-6">
          A city evening dealer meet typically costs about ₹5,000–12,000 per
          dealer, and a two-day meet with hotel stay can cost ₹15,000–30,000
          or more per dealer (our estimates). That is in line with Delhi Event
          Co.&apos;s published range of ₹6,000 per delegate for a standard
          city meet to ₹25,000+ for a luxury national convention.
        </p>

        <p className="mb-6">
          The figures below are estimates from typical Delhi NCR quotes.
          Prices move with the date, the venue and the scale of production,
          and most exclude GST.
        </p>

        <Table
          head={["Cost line", "Typical range (estimate)", "Notes"]}
          rows={costs}
        />

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          Sample budget: city evening meet for 150 dealers
        </h3>

        <p className="mb-6">
          Assumes about 200 covers (dealers plus company staff), a banquet or
          farmhouse on a weekday evening, a mid-size LED stage, 40 awards and
          a bar.
        </p>

        <Table head={["Item", "Estimate"]} rows={budget} />

        <p className="mb-8">
          The two biggest levers are the venue type and the stage. A banquet
          with an in-house screen can save lakhs over a hotel ballroom with a
          custom LED set. For a wider view of agency fees and line items,
          see{" "}
          <Link href="/blogs/how-much-does-event-management-cost-delhi-ncr" className={linkClass}>
            how much event management costs in Delhi NCR
          </Link>
          .
        </p>

        {/* =====================================================
            IDEAS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Are Good Dealer Meet Ideas That Dealers Remember?
        </h2>

        <p className="mb-6">
          Dealers remember being recognised and leaving with something
          useful. Ideas that tend to work:
        </p>

        <ol className="list-decimal pl-8 mb-6 space-y-3">
          <li>
            <strong>Earned award categories.</strong> Top volume by region,
            fastest growth, best new dealer, best service score. Publish the
            rules in advance so wins feel fair.
          </li>
          <li>
            <strong>A hands-on product zone.</strong> Let dealers touch and
            test new products before the slides, not after.
          </li>
          <li>
            <strong>Dealer spotlight.</strong> Two partners share, in five
            minutes each, what worked for them this year.
          </li>
          <li>
            <strong>Open Q&amp;A with leadership.</strong> Collect questions
            by form beforehand so the hard ones still get asked.
          </li>
          <li>
            <strong>A theme tied to the target.</strong> A simple line used on
            the backdrop, kits and awards, the way large meets use a theme
            such as Force Motors&apos; &quot;Nayi Soch, Nayi Udaan&quot;.
          </li>
          <li>
            <strong>Family dinner.</strong> Inviting the dealer&apos;s spouse
            or family to dinner builds loyalty at little extra cost.
          </li>
          <li>
            <strong>Useful kits.</strong> Scheme booklet, product cards and
            one good gift beat a bag of branded clutter.
          </li>
        </ol>

        <p className="mb-8">
          If your meet is mostly an awards night, many ideas in our{" "}
          <Link href="/blogs/corporate-annual-day-award-night-delhi-ncr" className={linkClass}>
            annual day and award night guide
          </Link>{" "}
          (stage flow, award categories, entertainment) apply directly.
        </p>

        {/* =====================================================
            RULES
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Rules Apply to a Dealer Meet in Delhi NCR?
        </h2>

        <ul className="list-disc pl-8 mb-6 space-y-3">
          <li>
            <strong>Liquor permit.</strong> Serving alcohol at a Delhi venue
            without its own bar licence needs a P-10 occasional licence; the
            Delhi Excise Department&apos;s{" "}
            <ExtLink href="https://excise.delhi.gov.in/sites/default/files/Excise/circulars-orders/special_camp_p-10.pdf">
              October 2026 notice
            </ExtLink>{" "}
            puts the fee at ₹15,000 per event per farmhouse. Haryana and UP
            venues follow their own state permits.
          </li>
          <li>
            <strong>Music after 10 PM.</strong> Outdoor amplified music and
            loudspeakers should stop at 10 PM, so plan awards and speeches
            before that.
          </li>
          <li>
            <strong>GRAP stages.</strong> At higher stages, diesel generator
            use is restricted, so ask the venue about grid power and approved
            backup before you sign.
          </li>
          <li>
            <strong>Invoices and GST.</strong> Get GST invoices from the
            venue, caterer and agency in the company&apos;s name; finance
            teams need them before the year closes.
          </li>
          <li>
            <strong>Safe travel home.</strong> If there is a bar, arrange
            drivers or cabs for dealers who drove themselves.
          </li>
        </ul>

        <p className="mb-8">
          Farmhouse venues have their own house rules on guest count,
          timings and outside vendors. Get them in writing before paying the
          advance.
        </p>

        {/* =====================================================
            CHECKLIST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Dealer Meet Checklist: A 10-Week Plan
        </h2>

        <ol className="list-decimal pl-8 mb-6 space-y-3">
          <li>
            <strong>10 weeks out:</strong> fix the goal, dealer count, budget
            and date; check wedding-heavy and expo weeks.
          </li>
          <li>
            <strong>9 weeks out:</strong> shortlist 3 venues, visit them, and
            confirm power, parking, AV and house rules.
          </li>
          <li>
            <strong>8 weeks out:</strong> sign the venue; block hotel rooms
            for outstation dealers; send save-the-dates.
          </li>
          <li>
            <strong>6 weeks out:</strong> lock the agenda, award categories
            and speakers; book stage, AV, emcee and photography.
          </li>
          <li>
            <strong>5 weeks out:</strong> send formal invitations with RSVP,
            travel and dress code; order trophies and kits.
          </li>
          <li>
            <strong>4 weeks out:</strong> apply for the liquor permit; fix the
            menu; brief the branding designer.
          </li>
          <li>
            <strong>2 weeks out:</strong> final presentations from every
            speaker; confirm the awards list with sales heads.
          </li>
          <li>
            <strong>1 week out:</strong> share the run-of-show with every
            vendor; confirm RSVPs and seating; check GRAP and the weather.
          </li>
          <li>
            <strong>Day before:</strong> full technical rehearsal with slides,
            videos and award walk-ups.
          </li>
          <li>
            <strong>Day after:</strong> send photos and a thank-you note with
            the scheme summary; collect feedback.
          </li>
        </ol>

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          Common mistakes to avoid
        </h3>

        <ul className="list-disc pl-8 mb-8 space-y-3">
          <li>Too many speakers and slides, so dealers tune out before awards.</li>
          <li>Awards after dinner, when half the room has left.</li>
          <li>No product time, only a presentation about products.</li>
          <li>Booking late in wedding season and settling for a shared hall.</li>
          <li>No rehearsal, so videos fail and names are mispronounced on stage.</li>
        </ul>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery
          company that helps businesses book farmhouses, banquets, resorts and
          venues for dealer meets, award nights, conferences and team events,
          and can manage the stage, catering and logistics end to end.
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
            Plan Your Dealer Meet Before the Year Closes
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Share your dealer count, city mix, date range and budget.
            Effortless Events can shortlist venues across Delhi NCR, build the
            agenda and awards flow, and handle stage, catering and logistics
            for a meet before 31 March.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/venues"
              className="inline-block bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition"
            >
              Explore Venues
            </Link>

            <Link
              href="/services"
              className="inline-block border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition"
            >
              Plan Your Dealer Meet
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
