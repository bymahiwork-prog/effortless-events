import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Basant Panchami Wedding at a Farmhouse in Delhi NCR: 2027",

  description:
    "Planning a Basant Panchami wedding on Thu 11 Feb 2027? Abujh muhurat timings, Thursday plan, farmhouse booking, yellow décor, cost estimates and rules.",

  keywords: [
    "Basant Panchami wedding farmhouse Delhi NCR",
    "Basant Panchami 2027 marriage date",
    "is Basant Panchami good for marriage",
    "abujh muhurat wedding 2027",
    "11 February 2027 wedding muhurat",
    "Basant Panchami wedding venue Delhi",
    "yellow theme wedding decor Basant Panchami",
  ],

  alternates: { canonical: "/blogs/basant-panchami-wedding-farmhouse-delhi-ncr" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Basant Panchami Wedding at a Farmhouse in Delhi NCR: 2027",
    description:
      "How to plan a Basant Panchami wedding on Thursday 11 February 2027 at a Delhi NCR farmhouse: the abujh muhurat and tithi timings, nearby February dates, a weekday plan, yellow décor and menu ideas, cost estimates, traffic and rules, and a booking timeline.",
    images: ["/decoration-5.webp"],
  },
};

const faqs = [
  {
    q: "When is Basant Panchami in 2027?",
    a: "Basant Panchami (Vasant Panchami) falls on Thursday 11 February 2027. Drik Panchang and Prokerala put the Panchami tithi from about 3:05 AM on 11 February to 3:18 AM on 12 February, and Drik Panchang gives the Saraswati Puja muhurat in New Delhi as 7:03 AM to 12:36 PM.",
  },
  {
    q: "Is Basant Panchami a good day for marriage?",
    a: "In North Indian tradition, yes. Basant Panchami is treated as an abujh (self-auspicious) day, so many families marry on it without searching for a separate muhurat. For 2027, VedicFeed also lists 11 February as a regular vivah muhurat, so the tradition and the published lists agree.",
  },
  {
    q: "What is an abujh muhurat?",
    a: "An abujh muhurat is a day considered auspicious in itself, so ceremonies such as weddings can be held without matching a separate muhurat to the couple. Basant Panchami and Akshaya Tritiya are the best-known examples. Many families still ask their pandit to fix the phera time.",
  },
  {
    q: "What is the shubh muhurat for marriage on 11 February 2027?",
    a: "VedicFeed lists the 11 February 2027 marriage window as 7:18 AM to 11:30 PM (Revati nakshatra, Panchami tithi). That covers both a day wedding and a normal evening wedding. Your family pandit fixes the exact phera time from the couple's details.",
  },
  {
    q: "Do we still need a pandit to fix the time on Basant Panchami?",
    a: "Most families do. The day is abujh, but a pandit still sets the phera time, checks the couple's kundli if the family follows it, and leads the rituals. Pandits are very busy on Basant Panchami, so book yours early and get the time confirmed in writing.",
  },
  {
    q: "What colour should we use for a Basant Panchami wedding?",
    a: "Yellow is the colour of Basant Panchami, linked to spring and mustard fields, so many families pick a yellow and marigold theme for décor, the haldi and family outfits. The bride's main outfit can still be red or any colour she likes; yellow works best for accents.",
  },
  {
    q: "How early should we book a farmhouse for a Basant Panchami wedding?",
    a: "As early as you can, ideally by mid-December 2026, about eight weeks ahead. Basant Panchami is one of February's most popular wedding dates, so good farmhouses, caterers, bands and pandits fill first, and late bookings usually pay more or settle for less.",
  },
];

const glance = [
  ["Date", "Thursday 11 February 2027 (Basant / Vasant Panchami)"],
  ["Panchami tithi", "About 3:05 AM Thu 11 Feb to 3:18 AM Fri 12 Feb (Drik Panchang, Prokerala)"],
  ["Marriage window", "7:18 AM to 11:30 PM per VedicFeed's February 2027 list"],
  ["Why it is busy", "Traditionally an abujh (self-auspicious) day, so families marry without a separate muhurat"],
  ["Catch", "It is a weekday; CBSE Class 10 and 12 board exams begin on 16 February 2027"],
  ["Book the venue by", "Mid-December 2026 (about 8 weeks ahead) for the best choice"],
  ["Cost for 200 guests (estimate)", "About ₹7–16 lakh for venue, food, décor, music and photography; peak-date quotes run higher"],
];

const febDates = [
  ["Tue 2 – Wed 3 Feb", "Tue 5:47 PM to Wed 7:22 AM; Wed until 12:26 PM", "Weekday evening or night pheras"],
  ["Tue 9 – Wed 10 Feb", "Tue 3:40 AM to Wed 7:19 AM; Wed until 2:45 PM", "Day-before option; haldi or mehendi night for an 11 Feb wedding"],
  ["Thu 11 Feb (Basant Panchami)", "7:18 AM to 11:30 PM", "The headline date; highest demand"],
  ["Sun 14 – Mon 15 Feb", "Sun 4:46 AM to Mon 7:16 AM; Mon until 12:33 PM", "Weekend alternative; also Valentine's Day"],
  ["Sun 21 – Mon 22 Feb", "Sun 11:27 AM to 1:50 PM; Mon from 11:54 AM", "Sunday day wedding or Monday night"],
  ["Thu 25 – Sun 28 Feb", "Several windows, incl. Sat 27 night from 10:08 PM", "Late-February weekend; the Saturday window is a late-night one"],
];

const venueCompare = [
  ["Farmhouse (whole property)", "Your own lawn, caterer and décor; space for a day-and-night plan; rooms for close family", "Fills early on peak dates; check 10 PM music, power and heaters", "Families who want haldi, wedding and a quiet after-party at one place"],
  ["Banquet hall", "Weather-proof; packages are simple", "Several weddings in one building on a peak night; strict slot times", "Short, evening-only weddings"],
  ["Hotel", "Rooms for outstation guests; one bill", "Most expensive on peak dates; in-house caterer only", "Bigger budgets and many outstation guests"],
  ["Home or community hall + small lunch", "Lowest cost; easy for a day ceremony", "Limited space and parking", "Small families using the abujh date for a simple wedding"],
];

const costs = [
  ["Farmhouse rent or venue fee (one day)", "₹1.5–6 lakh", "Peak-date pricing is common; get the 11 Feb quote and a 14 or 21 Feb quote side by side"],
  ["Catering", "₹1,200–3,000 per plate", "Veg vs non-veg, live counters and the bar change it most"],
  ["Décor (mandap, entrance, stage, lights)", "₹1.5–6 lakh", "A yellow and marigold theme uses seasonal flowers and can save money"],
  ["Pandit, mandap samagri", "₹21,000–1,00,000", "Abujh-day demand is high; lock the time in writing"],
  ["Music: DJ, dhol, baraat band", "₹50,000–2,50,000", "Outdoor amplified music must stop at 10 PM"],
  ["Photo and video", "₹80,000–3 lakh", "Ask whether the team has a second wedding the same day"],
  ["Heaters, generator backup, lighting", "₹30,000–1,50,000", "February evenings are still cool; check the GRAP stage on generators"],
  ["Liquor permit (Delhi)", "₹15,000 per event (P-10)", "Haryana and UP use their own permits"],
];

const budgets = [
  ["50 guests, day wedding + lunch", "₹2.5–5 lakh", "Morning pheras, simple yellow décor, one-meal menu"],
  ["150 guests, evening wedding", "₹6–12 lakh", "Baraat, pheras, dinner, DJ till 10 PM"],
  ["300 guests, evening wedding", "₹12–24 lakh", "Larger farmhouse, bigger décor, bar and live counters"],
];

const runOfShow = [
  ["Sun 7 Feb", "Haldi and mehendi at home or a smaller farmhouse slot (weekend, so friends can come)"],
  ["Wed 10 Feb, evening", "Sangeet or a family dinner; outdoor music off at 10 PM"],
  ["Thu 11 Feb, 10:00 AM", "Saraswati or Ganesh puja on the farmhouse lawn inside the morning puja window"],
  ["Thu 11 Feb, 4:00 PM", "Décor final check, heaters placed, pandit and caterer arrive"],
  ["Thu 11 Feb, 7:00 PM", "Baraat inside the property; varmala by 8 PM"],
  ["Thu 11 Feb, 8:00–10:00 PM", "Dinner, dance floor; amplified music ends at 10 PM"],
  ["Thu 11 Feb, 10:00–11:30 PM", "Pheras with only the pandit's mic, inside VedicFeed's window"],
  ["Sat 13 or Sun 14 Feb", "Reception or friends' party for guests who could not come on a Thursday"],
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
        slug="basant-panchami-wedding-farmhouse-delhi-ncr"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-01"
      />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/decoration-5.webp"
          width={736}
          height={1313}
          fetchPriority="high"
          decoding="async"
          alt="Basant Panchami wedding at a farmhouse in Delhi NCR: a warm gold stage backdrop of draped fabric, hanging fairy lights and peach and white flowers"
          className="w-full max-w-2xl mx-auto rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Basant Panchami Wedding at a Farmhouse in Delhi NCR (11 February
          2027)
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
          A Basant Panchami wedding at a farmhouse in Delhi NCR is one of the
          most sought-after plans of the 2027 season, because the festival
          falls on Thursday 11 February 2027 and many North Indian families
          treat it as a day that needs no separate muhurat. This guide covers
          the exact timings, the dates around it, how to handle a Thursday
          wedding, farmhouse booking, yellow décor and menu ideas, cost
          estimates, traffic, rules and a booking timeline.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            Basant Panchami 2027 is on Thursday 11 February. It is
            traditionally an abujh (self-auspicious) wedding day, and VedicFeed
            also lists a 7:18 AM to 11:30 PM marriage window. Expect heavy
            demand: book the farmhouse, pandit and caterer by mid-December,
            plan for a weekday, finish loud music by 10 PM and budget roughly
            ₹6–12 lakh for 150 guests (estimate).
          </p>
        </div>

        {/* =====================================================
            AT A GLANCE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Basant Panchami Wedding 2027: At a Glance
        </h2>

        <Table head={["Item", "What to plan for"]} rows={glance} />

        <p className="mb-8">
          Most pages that rank for this date are festival or astrology pages.
          They give the tithi but say nothing about venues, a weekday plan,
          vendors or costs. The sections below join the two, so a family can
          go from &quot;is this a good date?&quot; to a signed farmhouse
          booking.
        </p>

        {/* =====================================================
            DATE AND TIMINGS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Is Basant Panchami 2027, and What Are the Wedding Timings?
        </h2>

        <p className="mb-6">
          Basant Panchami falls on Thursday 11 February 2027.{" "}
          <ExtLink href="https://www.drikpanchang.com/hindu-festivals/vasant-panchami/vasant-panchami.html">
            Drik Panchang
          </ExtLink>{" "}
          gives the Saraswati Puja muhurat in New Delhi as 7:03 AM to 12:36
          PM (Noida and Gurgaon differ by about a minute), and{" "}
          <ExtLink href="https://www.prokerala.com/festivals/basant-panchami.html">
            Prokerala
          </ExtLink>{" "}
          puts the Panchami tithi from 3:05 AM on 11 February to 3:18 AM on
          12 February. Hindutone&apos;s{" "}
          <ExtLink href="https://hindutone.com/festivals/vasant-panchami-2027/">
            Vasant Panchami 2027 page
          </ExtLink>{" "}
          (October 2026) gives the same date and tithi end.
        </p>

        <p className="mb-8">
          For the wedding itself,{" "}
          <ExtLink href="https://vedicfeed.com/shubh-marriage-dates/february-2027/">
            VedicFeed&apos;s February 2027 marriage dates
          </ExtLink>{" "}
          list 11 February from 7:18 AM to 11:30 PM, under Revati nakshatra.
          That single window covers a morning ceremony, an afternoon day
          wedding and a regular evening wedding. Your family pandit fixes the
          exact phera time; panchangs differ in small ways, so treat any
          published time as a starting point.
        </p>

        {/* =====================================================
            GOOD FOR MARRIAGE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Is Basant Panchami a Good Day for Marriage?
        </h2>

        <p className="mb-6">
          Yes, in most North Indian families. Basant Panchami is counted as an
          abujh muhurat: a day auspicious enough that a wedding does not need
          a separate muhurat matched to the couple. A 2024{" "}
          <ExtLink href="https://www.patrika.com/jagdalpur-news/abujh-muhurat-for-marriage-on-basant-panchami-2024-8723322">
            Patrika report
          </ExtLink>{" "}
          described it the same way, as the day for couples who could not
          find another muhurat. Another 2024{" "}
          <ExtLink href="https://www.patrika.com/bhopal-news/highest-number-of-marriages-this-month-time-of-basant-panchami-8715772">
            Patrika story from Bhopal
          </ExtLink>{" "}
          expected more than 1,000 weddings in that one city on Basant
          Panchami, which gives a sense of the rush.
        </p>

        <p className="mb-8">
          Two caveats. First, pandits can still advise against a period when
          Venus (Shukra) or Jupiter (Guru) is combust; the same Bhopal story
          notes there were no lagna muhurats in May–June 2024 for that reason.
          For 2027, VedicFeed lists 11 February as a normal marriage date, so
          that concern does not seem to apply. Second, families who match
          kundlis may still want the pandit to check the couple&apos;s
          details. Ask early, because pandits are booked for several weddings
          on this day.
        </p>

        {/* =====================================================
            NEARBY DATES
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Other February 2027 Dates Are Close to Basant Panchami?
        </h2>

        <p className="mb-6">
          If 11 February is full or the weekday does not suit you, these are
          the nearby February windows on VedicFeed&apos;s list. WedMeGood&apos;s{" "}
          <ExtLink href="https://www.wedmegood.com/blog/best-hindu-wedding-dates-in-2027-auspicious-marriage-dates-for-your-big-day/">
            2027 popular-date list
          </ExtLink>{" "}
          also names 2, 10, 11, 12, 14, 20 and 27 February; the two lists do
          not match exactly, which is normal.
        </p>

        <Table
          head={["Dates", "VedicFeed window", "How families use it"]}
          rows={febDates}
        />

        <p className="mb-8">
          Before February, the{" "}
          <ExtLink href="https://hindupad.com/khar-maas/">Kharmas</ExtLink>{" "}
          pause (about 16 December 2026 to 14 January 2027) has no Hindu
          wedding muhurats, which is why late January and February dates fill
          quickly. If you prefer pheras in daylight, see our guide to a{" "}
          <Link href="/blogs/day-wedding-farmhouse-delhi-ncr" className={linkClass}>
            day wedding at a farmhouse
          </Link>
          , which lists fully daytime windows.
        </p>

        {/* =====================================================
            THURSDAY
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do You Plan a Thursday Wedding on Basant Panchami?
        </h2>

        <p className="mb-6">
          Split the functions so the weekday carries only the wedding. Guests
          who work can come for the evening, and the bigger parties move to
          the weekends on either side. A plan that works for many Delhi NCR
          families:
        </p>

        <Table head={["When", "What happens"]} rows={runOfShow} />

        <p className="mb-6">
          A few weekday points to settle early:
        </p>

        <ul className="list-disc pl-8 mb-8 space-y-3">
          <li>
            <strong>Board exams:</strong>{" "}
            <ExtLink href="https://newsonair.gov.in/cbse-releases-2027-board-exam-date-sheet-exams-begin-16th-february/">
              CBSE Class 10 and 12 exams begin on 16 February 2027
            </ExtLink>
            . Cousins in those classes may skip late nights, so keep the
            family events earlier in the evening.
          </li>
          <li>
            <strong>Office traffic:</strong> a Thursday baraat meets the
            evening rush. Start the baraat inside the property, not on the
            road, and send guests a 6:30 PM arrival time.
          </li>
          <li>
            <strong>Day wedding option:</strong> the whole day is Panchami, so
            pheras between about 11 AM and 2 PM, followed by lunch, avoid
            night cold, traffic and the 10 PM music limit.
          </li>
          <li>
            <strong>Reception later:</strong> a Saturday or Sunday reception
            lets friends attend. Our{" "}
            <Link href="/blogs/wedding-reception-farmhouse-delhi-ncr" className={linkClass}>
              farmhouse reception guide
            </Link>{" "}
            covers formats and costs.
          </li>
        </ul>

        {/* =====================================================
            VENUE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Farmhouse, Banquet or Hotel: Which Venue Suits a Basant Panchami
          Wedding?
        </h2>

        <p className="mb-6">
          On a high-demand date, a whole farmhouse is often the calmer choice:
          one wedding on the property instead of several in one building, and
          room for a day-to-night plan. Here is how the options compare.
        </p>

        <Table
          head={["Venue", "Strengths", "Watch out for", "Best for"]}
          rows={venueCompare}
        />

        <p className="mb-6">Before you sign a farmhouse, ask the owner:</p>

        <ol className="list-decimal pl-8 mb-8 space-y-3">
          <li>Is 11 February free for the whole day and night, in writing?</li>
          <li>Are you holding another event the same day or the night before?</li>
          <li>Can our caterer use your kitchen, and is there a tandoor or gas point?</li>
          <li>How many heaters and how much power backup come with the rent?</li>
          <li>Is there a covered area if it rains or the night is cold?</li>
          <li>Who applies for the liquor permit, and what is the music cut-off?</li>
          <li>How many rooms are there for the couple and close family?</li>
          <li>What is the cancellation and date-change policy?</li>
        </ol>

        {/* =====================================================
            YELLOW THEME
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do You Add Basant Panchami to the Décor and Menu?
        </h2>

        <p className="mb-6">
          Yellow is the colour of Basant Panchami, tied to spring and
          flowering mustard fields. February is also marigold season in North
          India, so a yellow theme is easy to source and photographs well on
          a farmhouse lawn. Ideas that do not look overdone:
        </p>

        <ul className="list-disc pl-8 mb-8 space-y-3">
          <li>
            <strong>Mandap:</strong> marigold strings with white flowers, and
            a few mustard-yellow drapes instead of a fully yellow set.
          </li>
          <li>
            <strong>Entrance:</strong> brass urlis with floating marigolds and
            diyas; a small Saraswati corner with a veena motif for the
            morning puja.
          </li>
          <li>
            <strong>Family outfits:</strong> a yellow dress code for the
            morning puja or haldi, while the bride wears her chosen colour.
            See our{" "}
            <Link href="/blogs/haldi-mehendi-farmhouse-delhi-ncr" className={linkClass}>
              haldi and mehendi farmhouse guide
            </Link>{" "}
            for that function.
          </li>
          <li>
            <strong>Menu:</strong> a festive sweet such as kesar rice or kesar
            halwa, sarson ka saag with makki ki roti (still in season in
            February), and a yellow dessert counter with jalebi and rabri.
          </li>
          <li>
            <strong>Favours:</strong> small boxes of kesar sweets or potted
            marigolds instead of generic return gifts.
          </li>
        </ul>

        {/* =====================================================
            COST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does a Basant Panchami Farmhouse Wedding Cost?
        </h2>

        <p className="mb-6">
          A 150-guest evening wedding at a Delhi NCR farmhouse on Basant
          Panchami typically costs about ₹6–12 lakh for venue, food, décor,
          music and photography (our estimate, before clothes and jewellery).
          The date itself pushes prices up, because farmhouses, caterers,
          bands and photographers can choose between bookings. The line items
          below are planning estimates, not quotes.
        </p>

        <Table head={["Item", "Typical range (estimate)", "Notes"]} rows={costs} />

        <Table head={["Plan", "Total (estimate)", "What it includes"]} rows={budgets} />

        <p className="mb-8">
          Three ways to keep the bill sane: ask for the same menu quoted for
          11 February and for 14 or 21 February, so you can see the
          peak-date premium; choose a day wedding with one main meal; and
          keep the guest list for the Thursday smaller than the weekend
          reception. Our{" "}
          <Link href="/blogs/farmhouse-wedding-cost-delhi-ncr" className={linkClass}>
            farmhouse wedding cost guide
          </Link>{" "}
          breaks down per-plate rates by area.
        </p>

        {/* =====================================================
            TRAFFIC AND RULES
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What About Traffic, Music and Liquor Rules on the Day?
        </h2>

        <p className="mb-6">
          Expect crowded roads. On big wedding nights Delhi sees tens of
          thousands of weddings at once; a{" "}
          <ExtLink href="https://theprint.in/india/traffic-chaos-awaits-delhiites-as-wedding-season-begins-4-5-lakh-marriages-to-be-held-in-3-weeks/2353603">
            PTI report carried by ThePrint
          </ExtLink>{" "}
          quoted the traders&apos; body CAIT estimating about 50,000 weddings
          in the capital on one peak November day. Basant Panchami on a
          Thursday adds office traffic on top.
        </p>

        <ul className="list-disc pl-8 mb-8 space-y-3">
          <li>
            <strong>Guest travel:</strong> share a location pin and a
            gate-specific note; run a tempo traveller from one metro station
            for older relatives.
          </li>
          <li>
            <strong>Music by 10 PM:</strong> outdoor amplified sound must stop
            at 10 PM in Delhi NCR (see{" "}
            <ExtLink href="https://www.indiatvnews.com/delhi/delhi-police-tightens-loudspeaker-rules-prior-permission-mandatory-fines-up-to-rs-1-lakh-for-violations-check-full-details-2025-04-17-985918">
              India TV&apos;s April 2025 report on Delhi Police rules
            </ExtLink>
            ). Late pheras with only the pandit&apos;s mic are fine to plan.
            Our{" "}
            <Link href="/blogs/baraat-at-farmhouse-wedding-delhi-ncr" className={linkClass}>
              farmhouse baraat guide
            </Link>{" "}
            times the procession around this.
          </li>
          <li>
            <strong>Liquor:</strong> a Delhi farmhouse needs a P-10 licence,
            ₹15,000 per event under a{" "}
            <ExtLink href="https://excise.delhi.gov.in/sites/default/files/Excise/circulars-orders/special_camp_p-10.pdf">
              Delhi Excise notice dated 22 October 2026
            </ExtLink>
            ; Gurgaon, Faridabad, Noida and Ghaziabad venues use Haryana or UP
            permits.
          </li>
          <li>
            <strong>No firecrackers:</strong> the Supreme Court{" "}
            <ExtLink href="https://www.scconline.com/blog/post/2026/11/04/supreme-court-green-crackers-delhi-ncr-diwali-2026/">
              restored the firecracker ban in Delhi-NCR from 9 November 2026
            </ExtLink>
            ; use cold pyros or flower showers only where the venue allows.
          </li>
          <li>
            <strong>Air quality:</strong> February is usually milder than
            November, but check the GRAP stage the week before, since higher
            stages limit diesel generators.
          </li>
        </ul>

        {/* =====================================================
            TIMELINE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Basant Panchami Wedding Checklist: What to Book and When
        </h2>

        <ol className="list-decimal pl-8 mb-8 space-y-3">
          <li>
            <strong>Now (early December):</strong> confirm the date and phera
            time with your pandit; agree on day vs evening and the guest
            count.
          </li>
          <li>
            <strong>By mid-December:</strong> visit two or three farmhouses;
            sign the one that confirms 11 February in writing with heaters,
            power and kitchen terms.
          </li>
          <li>
            <strong>During Kharmas (mid-Dec to mid-Jan):</strong> book the
            caterer, décor, photographer, DJ and baraat band while vendors
            have fewer weddings on their calendars.
          </li>
          <li>
            <strong>Mid-January:</strong> send invitations with the Thursday
            timing and the weekend reception details.
          </li>
          <li>
            <strong>4 weeks out:</strong> apply for the liquor permit; fix
            the menu and the yellow décor brief.
          </li>
          <li>
            <strong>1 week out:</strong> share the run-of-show with every
            vendor; check GRAP and the weather.
          </li>
          <li>
            <strong>Day before:</strong> confirm the pandit&apos;s arrival
            time and samagri; send guests the location pin and parking note.
          </li>
        </ol>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery
          company that helps families book farmhouses, villas and venues for
          weddings, pre-wedding functions and private celebrations, including
          high-demand dates such as Basant Panchami.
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
            Lock Your Basant Panchami Farmhouse Early
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Share your guest count, day or evening plan and budget. Effortless
            Events can shortlist farmhouses free on 11 February 2027, check
            rules and timings, and handle catering, décor and music for the
            wedding and the weekend functions.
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
