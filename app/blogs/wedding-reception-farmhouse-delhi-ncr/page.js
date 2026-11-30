import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Wedding Reception at a Farmhouse in Delhi NCR: 2026 Guide",

  description:
    "Plan a wedding reception at a Delhi NCR farmhouse: 2026 dates, cost by guest count, farmhouse vs banquet, run-of-show, music rules and a booking checklist.",

  keywords: [
    "wedding reception at farmhouse Delhi NCR",
    "reception party venue Delhi",
    "wedding reception cost Delhi NCR",
    "reception after destination wedding Delhi",
    "reception venue farmhouse Gurgaon",
    "wedding reception ideas India",
    "how long does a wedding reception last",
  ],

  alternates: { canonical: "/blogs/wedding-reception-farmhouse-delhi-ncr" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Wedding Reception at a Farmhouse in Delhi NCR: 2026 Guide",

    description:
      "When to hold the reception, 2026 dates, cost estimates for 150–500 guests, farmhouse vs banquet vs hotel, a 5-hour run-of-show, 10 PM music rules and a checklist.",

    images: ["/decoration.webp"],
  },
};

const faqs = [
  {
    q: "How much does a wedding reception at a farmhouse cost in Delhi NCR?",
    a: "As a rough 2026 planning estimate, a farmhouse reception for 300 guests in Delhi NCR costs about ₹9–20 lakh, covering venue and food, stage décor, sound and lights, photography and on-ground costs. A 150-guest reception can come in around ₹5–12 lakh and 500 guests around ₹14–29 lakh, before any bar costs.",
  },
  {
    q: "Is the reception held before or after the wedding?",
    a: "In most North Indian weddings the reception is held after the wedding, either the same night, the next evening or a few days later. Some families now hold it weeks later in Delhi after a destination wedding, so that relatives and colleagues who could not travel can meet the couple.",
  },
  {
    q: "Who traditionally hosts the wedding reception in India?",
    a: "Traditionally the groom's family hosts the reception to welcome the bride and introduce her to their wider circle. Many couples now host it jointly or pay for it themselves, especially when it doubles as the main party for friends and colleagues.",
  },
  {
    q: "How long does a wedding reception last?",
    a: "A typical Indian evening reception runs about four to five hours, for example from 7:30 PM to midnight, with guests arriving in waves. Because outdoor loudspeakers in Delhi NCR generally have to stop at 10 PM, plan the dancing and stage moments early in the evening.",
  },
  {
    q: "Can the wedding and reception be held on the same day?",
    a: "Yes. A same-day format puts the reception in the evening and the pheras late at night or the next morning, which saves one venue booking and one day of travel for guests. It is tiring for the couple, so many families keep the reception short and hold the pheras with close family only.",
  },
  {
    q: "How many guests usually attend a wedding reception?",
    a: "The reception is often the largest function of an Indian wedding, because it includes colleagues, neighbours and the wider family who do not attend every ritual. In Delhi NCR, 200 to 500 guests is common, though intimate receptions for 80 to 150 guests are growing.",
  },
  {
    q: "Can you play music after 10 PM at a reception in Delhi?",
    a: "Not on outdoor loudspeakers as a rule. Noise rules bar loudspeakers in open areas between 10 PM and 6 AM unless the authorities permit it, and Delhi Police made prior permission mandatory for loudspeaker use in April 2025. Plan dancing before 10 PM and use soft or indoor music after.",
  },
];

export default function Page() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="wedding-reception-farmhouse-delhi-ncr"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-10-21"
      />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/decoration.webp"
          width={700}
          height={700}
          fetchPriority="high"
          decoding="async"
          alt="Wedding reception at a farmhouse in Delhi NCR: a white and gold reception stage with a couple's sofa, chandeliers and flower-lined walkway on a lawn"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Wedding Reception at a Farmhouse in Delhi NCR: 2026 Planning Guide
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Weddings • Last updated: October 2026
        </p>
      </section>

      {/* =====================================================
          ARTICLE
      ===================================================== */}

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          A wedding reception at a farmhouse in Delhi NCR gives you what a
          banquet hall rarely can: an open lawn for a big guest list, a stage
          you can design from scratch, your own caterer and a whole evening
          without another wedding next door. This guide is for families and
          couples in Delhi, Gurgaon, Noida and Faridabad planning a reception
          for roughly 100 to 600 guests in the 2026–27 wedding season,
          including receptions held in Delhi after a destination wedding.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            To plan a farmhouse wedding reception in Delhi NCR, fix the date
            first (same night, next evening or after a destination wedding),
            book the farmhouse 8–12 weeks ahead for a November–December
            weekend, and budget roughly ₹9–20 lakh for 300 guests (estimate).
            Confirm power backup, parking, heaters, the outside-caterer policy
            and the 10 PM outdoor music cut-off before you pay.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Farmhouse Wedding Reception: At a Glance
        </h2>

        <div className="overflow-x-auto mb-12">
          <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-4 text-left">
                  Decision
                </th>
                <th className="border border-gray-300 p-4 text-left">
                  What works for most Delhi NCR receptions
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-4">Best season</td>
                <td className="border border-gray-300 p-4">
                  Mid-November to February: dry evenings, peak wedding dates
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">Typical slot</td>
                <td className="border border-gray-300 p-4">
                  Evening, about 7 PM to midnight (4–5 hours)
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">Booking lead time</td>
                <td className="border border-gray-300 p-4">
                  8–12 weeks for a Nov–Dec Saturday; 4–8 weeks for a weekday
                  or a January date
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">Guest count</td>
                <td className="border border-gray-300 p-4">
                  Commonly 200–500; intimate receptions 80–150
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Budget for 300 guests*
                </td>
                <td className="border border-gray-300 p-4">
                  About ₹9–20 lakh before bar costs
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">Must-checks</td>
                <td className="border border-gray-300 p-4">
                  Power backup, parking, heaters and a covered area, outside
                  caterer and decorator policy, music cut-off, P-10 for alcohol
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-base text-gray-500 mb-10">
          *All prices in this guide are indicative planning estimates based on
          typical Delhi NCR farmhouse and vendor quotes, not fixed rates.
          Actual costs depend on the property, date, guest count, menu and
          inclusions; check whether quotes include GST.
        </p>

        {/* =====================================================
            WHEN
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Should You Hold the Wedding Reception?
        </h2>

        <p className="mb-8">
          Most North Indian families hold the reception after the wedding,
          and the timing you choose decides almost everything else: whether
          you need one venue or two, how tired the couple will be and how
          many guests can come. These are the four common formats. (For a
          Sikh wedding, where the Anand Karaj stays at the gurdwara, see our{" "}
          <Link
            href="/blogs/sikh-wedding-farmhouse-delhi-ncr"
            className="underline"
          >
            Sikh wedding at a farmhouse guide
          </Link>
          ; for a short mandir ceremony followed by a farmhouse party, see our{" "}
          <Link
            href="/blogs/arya-samaj-marriage-farmhouse-reception-delhi-ncr"
            className="underline"
          >
            Arya Samaj marriage and farmhouse reception guide
          </Link>
          ; and for a church service followed by a lawn reception, see our{" "}
          <Link
            href="/blogs/christian-wedding-farmhouse-delhi-ncr"
            className="underline"
          >
            Christian wedding at a farmhouse guide
          </Link>
          ; for a late-lagna wedding night followed by a bou bhaat, see our{" "}
          <Link
            href="/blogs/bengali-wedding-farmhouse-delhi-ncr"
            className="underline"
          >
            Bengali wedding at a farmhouse guide
          </Link>
          .)
        </p>

        <div className="overflow-x-auto mb-8">
          <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-4 text-left">Format</th>
                <th className="border border-gray-300 p-4 text-left">
                  How it works
                </th>
                <th className="border border-gray-300 p-4 text-left">
                  Best for
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-4">Same evening</td>
                <td className="border border-gray-300 p-4">
                  Reception from about 7 PM, pheras later that night at the
                  same farmhouse
                </td>
                <td className="border border-gray-300 p-4">
                  One venue, one décor build, guests travel once
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">Next evening</td>
                <td className="border border-gray-300 p-4">
                  Wedding one night, reception the following evening
                </td>
                <td className="border border-gray-300 p-4">
                  Families who want a separate, relaxed party for the couple
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  A few days later
                </td>
                <td className="border border-gray-300 p-4">
                  Reception 2–7 days after the wedding, often in the
                  groom&apos;s city
                </td>
                <td className="border border-gray-300 p-4">
                  Weddings held in the bride&apos;s home town or another city
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  After a destination wedding
                </td>
                <td className="border border-gray-300 p-4">
                  Reception in Delhi NCR 1–4 weeks after a wedding in Rajasthan,
                  Goa, the hills or abroad
                </td>
                <td className="border border-gray-300 p-4">
                  Colleagues, elders and the wider circle who could not travel
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mb-8">
          Because a reception has no rituals, it is not tied to a muhurat in
          the way pheras are, but in practice it follows the wedding dates.
          Published 2026 calendars such as{" "}
          <a
            href="https://theweddingfocus.com/blog/wedding-dates-2026/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            this wedding-dates list
          </a>{" "}
          show a short burst of wedding dates in late November and early
          December 2026, followed by many more in January and February 2027.
          That makes the weekends below the busiest reception evenings of the
          season.
        </p>

        <div className="overflow-x-auto mb-8">
          <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-4 text-left">
                  Wedding dates
                </th>
                <th className="border border-gray-300 p-4 text-left">
                  Likely reception evenings
                </th>
                <th className="border border-gray-300 p-4 text-left">
                  Farmhouse demand
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-4">Sat 21 Nov 2026</td>
                <td className="border border-gray-300 p-4">
                  Sat 21 – Mon 23 Nov
                </td>
                <td className="border border-gray-300 p-4">
                  High — first weekend of the season
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Tue 24 – Thu 26 Nov 2026
                </td>
                <td className="border border-gray-300 p-4">
                  Wed 25 – Sun 29 Nov
                </td>
                <td className="border border-gray-300 p-4">
                  High on Fri 27 and Sat 28
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Tue 1 – Fri 4 Dec 2026
                </td>
                <td className="border border-gray-300 p-4">
                  Wed 2 – Sun 6 Dec
                </td>
                <td className="border border-gray-300 p-4">
                  Very high on Sat 5 Dec
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Fri 11 – Sun 13 Dec 2026
                </td>
                <td className="border border-gray-300 p-4">
                  Sat 12 – Tue 15 Dec
                </td>
                <td className="border border-gray-300 p-4">
                  Very high — the last cluster before Kharmas
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  January–February 2027
                </td>
                <td className="border border-gray-300 p-4">
                  Same night to one week after each date
                </td>
                <td className="border border-gray-300 p-4">
                  More choice; plan heaters and fog cover
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mb-8">
          Many Hindu families avoid auspicious ceremonies during{" "}
          <a
            href="https://hindupad.com/khar-maas/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            Kharmas
          </a>
          , which runs from mid-December 2026 to mid-January 2027. Some
          families also avoid holding a reception in that window and others
          do not, so agree on it within both families before you book. The
          late-December holidays are popular for receptions after a
          destination wedding, because relatives living abroad are often home
          then.
        </p>

        {/* =====================================================
            FARMHOUSE VS BANQUET
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Farmhouse, Banquet Hall or Hotel: Which Is Best for a Reception?
        </h2>

        <p className="mb-8">
          A farmhouse is the best fit for a large, open-air evening reception
          with a custom stage and your own vendors; a banquet hall is simpler
          and weather-proof; a hotel suits families who want everything
          handled under one roof. Compare them on what matters for a
          reception rather than for the wedding rituals.
        </p>

        <div className="overflow-x-auto mb-8">
          <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-4 text-left">Factor</th>
                <th className="border border-gray-300 p-4 text-left">
                  Farmhouse
                </th>
                <th className="border border-gray-300 p-4 text-left">
                  Banquet hall
                </th>
                <th className="border border-gray-300 p-4 text-left">
                  Hotel ballroom
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-4">Space</td>
                <td className="border border-gray-300 p-4">
                  Large lawns; 300–1,000+ guests at bigger estates
                </td>
                <td className="border border-gray-300 p-4">
                  Fixed hall size; may share the building
                </td>
                <td className="border border-gray-300 p-4">
                  Fixed ballroom plus pre-function area
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">Stage and décor</td>
                <td className="border border-gray-300 p-4">
                  Fully custom stage, entry walkway and lighting
                </td>
                <td className="border border-gray-300 p-4">
                  Often limited to the in-house decorator
                </td>
                <td className="border border-gray-300 p-4">
                  Custom within ceiling and fire limits
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">Catering</td>
                <td className="border border-gray-300 p-4">
                  In-house or a choice of empanelled caterers
                </td>
                <td className="border border-gray-300 p-4">
                  Usually in-house per-plate package
                </td>
                <td className="border border-gray-300 p-4">
                  In-house only, usually the priciest per plate
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">Weather risk</td>
                <td className="border border-gray-300 p-4">
                  Cold, fog or rare winter rain; needs heaters and a
                  covered area
                </td>
                <td className="border border-gray-300 p-4">Low</td>
                <td className="border border-gray-300 p-4">Low</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">Late music</td>
                <td className="border border-gray-300 p-4">
                  Outdoor loudspeakers stop at 10 PM
                </td>
                <td className="border border-gray-300 p-4">
                  Indoor, so easier to continue at low volume
                </td>
                <td className="border border-gray-300 p-4">
                  Indoor; hotel sets its own cut-off
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">Guest rooms</td>
                <td className="border border-gray-300 p-4">
                  A few rooms at most
                </td>
                <td className="border border-gray-300 p-4">Rarely</td>
                <td className="border border-gray-300 p-4">
                  Yes, often with a room block
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mb-8">
          If many guests are travelling in for the reception, plan their stay
          early: our guide to{" "}
          <Link
            href="/blogs/wedding-guest-accommodation-delhi-ncr"
            className="text-black underline font-semibold"
          >
            wedding guest accommodation in Delhi NCR
          </Link>{" "}
          compares hotel room blocks, villas and farmhouse rooms.
        </p>

        {/* =====================================================
            COST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does a Wedding Reception at a Farmhouse Cost?
        </h2>

        <p className="mb-8">
          As a rough 2026 planning estimate, a farmhouse reception in Delhi
          NCR costs about ₹9–20 lakh for 300 guests, before any bar costs.
          Venue and food take the biggest share: published listings such as{" "}
          <a
            href="https://www.sloshout.com/delhi/farmhouse-for-wedding-in-chattarpur/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            SloShout&apos;s Chattarpur wedding-farmhouse page
          </a>{" "}
          show per-plate rates from under ₹1,000 to around ₹4,000, and most
          families land in a ₹1,500–₹3,000 mid band.
        </p>

        <div className="overflow-x-auto mb-8">
          <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-4 text-left">
                  Line item (estimate)
                </th>
                <th className="border border-gray-300 p-4 text-left">
                  150 guests
                </th>
                <th className="border border-gray-300 p-4 text-left">
                  300 guests
                </th>
                <th className="border border-gray-300 p-4 text-left">
                  500 guests
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-4">
                  Venue and food (₹1,500–₹3,000 per plate)
                </td>
                <td className="border border-gray-300 p-4">₹2.25–4.5 lakh</td>
                <td className="border border-gray-300 p-4">₹4.5–9 lakh</td>
                <td className="border border-gray-300 p-4">₹7.5–15 lakh</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Stage, entry and lawn décor
                </td>
                <td className="border border-gray-300 p-4">₹1–3 lakh</td>
                <td className="border border-gray-300 p-4">₹2–5 lakh</td>
                <td className="border border-gray-300 p-4">₹3–7 lakh</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Sound, lights and DJ
                </td>
                <td className="border border-gray-300 p-4">₹0.5–1.5 lakh</td>
                <td className="border border-gray-300 p-4">₹0.75–2 lakh</td>
                <td className="border border-gray-300 p-4">₹1–2.5 lakh</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Photography and video
                </td>
                <td className="border border-gray-300 p-4">₹0.75–2 lakh</td>
                <td className="border border-gray-300 p-4">₹1–2.5 lakh</td>
                <td className="border border-gray-300 p-4">₹1.5–3 lakh</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">
                  Heaters, power backup, valet, security, misc.
                </td>
                <td className="border border-gray-300 p-4">₹0.5–1 lakh</td>
                <td className="border border-gray-300 p-4">₹0.75–1.5 lakh</td>
                <td className="border border-gray-300 p-4">₹1–2 lakh</td>
              </tr>
              <tr className="bg-gray-50 font-semibold">
                <td className="border border-gray-300 p-4">
                  Total (before bar)
                </td>
                <td className="border border-gray-300 p-4">About ₹5–12 lakh</td>
                <td className="border border-gray-300 p-4">About ₹9–20 lakh</td>
                <td className="border border-gray-300 p-4">About ₹14–29 lakh</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-base text-gray-500 mb-8">
          Estimates only. Rounded; premium estates, celebrity entertainment,
          imported flowers or a December Saturday can push costs well above
          these ranges.
        </p>

        <p className="mb-4">Where reception budgets usually go over:</p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>
            <strong>Guest list creep:</strong> receptions attract the most
            last-minute additions. Every 50 extra guests at ₹2,000 a plate
            adds about ₹1 lakh in food alone.
          </li>
          <li>
            <strong>Bar:</strong> in Delhi, serving alcohol at a private
            function needs a{" "}
            <a
              href="https://www.tribuneindia.com/news/delhi/delhi-excise-dept-relaxes-norms-to-apply-for-p-10-licence-required-to-serve-liquor-at-parties-320091"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black underline font-semibold"
            >
              P-10 licence
            </a>
            , plus stock, bar staff, glassware and ice; Gurgaon and Noida
            follow their own state permit rules.
          </li>
          <li>
            <strong>Overtime:</strong> an hourly charge once the event runs
            past the booked slot.
          </li>
          <li>
            <strong>Two-venue formats:</strong> holding the wedding and
            reception at different farmhouses means two rentals and two décor
            builds.
          </li>
        </ul>

        <p className="mb-8">
          For a full line-by-line wedding budget, including pheras and
          pre-wedding functions, see our{" "}
          <Link
            href="/blogs/farmhouse-wedding-cost-delhi-ncr"
            className="text-black underline font-semibold"
          >
            farmhouse wedding cost guide for Delhi NCR
          </Link>
          . Hosting a walima instead? Our{" "}
          <Link
            href="/blogs/nikah-walima-farmhouse-delhi-ncr"
            className="text-black underline font-semibold"
          >
            nikah and walima at a farmhouse guide
          </Link>{" "}
          covers dates before Ramadan, halal catering and separate seating.
        </p>

        {/* =====================================================
            DESTINATION WEDDING
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do You Plan a Delhi Reception After a Destination Wedding?
        </h2>

        <p className="mb-8">
          Hold it one to four weeks after the destination wedding, invite the
          people who could not travel, and keep it a party rather than a
          repeat of the wedding. A Delhi NCR farmhouse suits this well
          because it can host a large guest list close to where most of them
          live. The same applies to a reception after a registry signing; see
          our{" "}
          <Link
            href="/blogs/court-marriage-reception-farmhouse-delhi-ncr"
            className="text-black underline font-semibold"
          >
            court marriage and farmhouse reception guide
          </Link>
          .
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-10">
          <li>
            <strong>Book the farmhouse with the destination venue.</strong>{" "}
            Couples often lock the destination first and find the Delhi
            weekends gone; reserve both at the same time.
          </li>
          <li>
            <strong>Pick the area by where guests live.</strong> Chattarpur
            and the Mehrauli–Gurgaon Road belt suit South and West Delhi and
            Gurgaon guests; Noida and Greater Noida farmhouses suit East Delhi
            and Noida guests; Faridabad suits the southern side.
          </li>
          <li>
            <strong>Show the wedding.</strong> A short highlights film or a
            photo wall from the destination wedding lets guests who missed it
            share the moment.
          </li>
          <li>
            <strong>Change the look.</strong> Use a different stage style,
            colours and outfits from the destination wedding so photos feel
            new.
          </li>
          <li>
            <strong>Reuse vendors where it helps.</strong> The same
            photographer keeps the album consistent; a Delhi caterer and
            decorator usually cost less than flying a team in.
          </li>
        </ul>

        {/* =====================================================
            WHAT TO CHECK
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Check Before Booking a Farmhouse for a Reception?
        </h2>

        <p className="mb-8">
          Check capacity, power, parking, weather cover and the
          property&apos;s rules on vendors, music and alcohol before you pay
          an advance. A reception has a bigger crowd arriving in a shorter
          window than most functions, so the practical details matter more
          than the lawn photos.
        </p>

        <h3 className="text-black text-2xl font-bold mt-8 mb-4">
          Space and setup
        </h3>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>
            Real seated and standing capacity for your guest count, not just
            the advertised maximum.
          </li>
          <li>
            Where the stage goes, how the couple&apos;s entry walkway will run
            and whether guests can queue for photos without blocking the
            buffet.
          </li>
          <li>
            A covered or indoor area for elders, and a bridal room for outfit
            changes and touch-ups.
          </li>
          <li>
            Patio heaters or permission to bring them, and a plan for fog or
            a rare winter shower (see our{" "}
            <Link
              href="/blogs/winter-wedding-farmhouse-delhi-ncr"
              className="underline"
            >
              winter wedding cold and fog guide
            </Link>
            ).
          </li>
        </ul>

        <h3 className="text-black text-2xl font-bold mt-8 mb-4">
          Logistics and rules
        </h3>

        <ul className="list-disc pl-8 space-y-3 mb-10">
          <li>
            Parking spaces and valet capacity; at 2–3 guests per car, 300
            guests can mean roughly 100–150 cars (estimate).
          </li>
          <li>
            Grid power load and backup for stage lighting, heaters and live
            counters. Winter pollution curbs under GRAP can restrict diesel
            generator use, so ask what backup the property relies on.
          </li>
          <li>
            Outside caterer and decorator policy, and any fee for bringing
            your own.
          </li>
          <li>
            The music cut-off, the end time of the slot and the overtime rate,
            in writing.
          </li>
          <li>
            Who arranges the P-10 or state liquor permit, and whether the
            property allows outside bar service.
          </li>
          <li>
            Washroom count and cleaning through the evening, and the
            security deposit terms.
          </li>
        </ul>

        {/* =====================================================
            MUSIC & RUN OF SHOW
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Is a Good Run-of-Show for a Farmhouse Reception?
        </h2>

        <p className="mb-8">
          Start early and put the couple&apos;s entry, speeches and dancing
          before 10 PM. India&apos;s noise rules bar loudspeakers in open
          areas between 10 PM and 6 AM unless the authorities permit it, and
          in April 2025 Delhi Police made{" "}
          <a
            href="https://www.indiatvnews.com/delhi/delhi-police-tightens-loudspeaker-rules-prior-permission-mandatory-fines-up-to-rs-1-lakh-for-violations-check-full-details-2025-04-17-985918"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            prior permission mandatory for loudspeaker use
          </a>
          . A sample timeline:
        </p>

        <div className="overflow-x-auto mb-8">
          <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-4 text-left">Time</th>
                <th className="border border-gray-300 p-4 text-left">
                  What happens
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-4">4:00 PM</td>
                <td className="border border-gray-300 p-4">
                  Décor, sound and heater checks; couple arrives to get ready
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">7:00 PM</td>
                <td className="border border-gray-300 p-4">
                  Guests arrive; welcome drinks, snacks and soft live music
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">8:00 PM</td>
                <td className="border border-gray-300 p-4">
                  Couple&apos;s entry and welcome on stage
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">8:15 PM</td>
                <td className="border border-gray-300 p-4">
                  Short speeches, family introductions, first dance or a
                  family performance
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">8:30 PM</td>
                <td className="border border-gray-300 p-4">
                  Dinner opens; stage photos with guests by family group
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">9:00–10:00 PM</td>
                <td className="border border-gray-300 p-4">
                  DJ and dance floor at full volume
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">10:00 PM</td>
                <td className="border border-gray-300 p-4">
                  Outdoor sound off; soft or indoor music, desserts, chai and
                  photos continue
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-4">11:30 PM</td>
                <td className="border border-gray-300 p-4">
                  Farewell, return gifts and valet
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mb-8">
          If you are choosing between a DJ, a live band or both for the
          evening, our guide to{" "}
          <Link
            href="/blogs/dj-or-live-band-farmhouse-party-delhi-ncr"
            className="text-black underline font-semibold"
          >
            DJ or live band for a farmhouse party
          </Link>{" "}
          compares costs and setups. For the pre-wedding dance night, see the{" "}
          <Link
            href="/blogs/sangeet-night-farmhouse-delhi-ncr"
            className="text-black underline font-semibold"
          >
            sangeet night farmhouse guide
          </Link>
          .
        </p>

        {/* =====================================================
            IDEAS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Are Good Wedding Reception Ideas for a Farmhouse?
        </h2>

        <p className="mb-8">
          The best farmhouse reception ideas use the open lawn and the
          evening: a long lit walkway, a stage that photographs well at night
          and food that keeps guests warm. Ideas that work well in a Delhi
          NCR winter:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-10">
          <li>
            <strong>Walkway entry:</strong> a flower- or candle-lined path
            from the gate to the stage for the couple&apos;s entry. Ask the
            venue before using cold pyro or confetti.
          </li>
          <li>
            <strong>Warm food counters:</strong> soups, tandoor, chaat, jalebi
            with rabri and a chai or kahwa station. Ask for gas or electric
            tandoors rather than coal.
          </li>
          <li>
            <strong>Seated family dinner:</strong> a separate table for the
            two families so elders are not left standing in the buffet line.
          </li>
          <li>
            <strong>Photo flow:</strong> an anchor or coordinator calls family
            groups to the stage in turn, so the photo queue moves.
          </li>
          <li>
            <strong>Lounge clusters:</strong> sofas around heaters for guests
            who come to talk rather than dance.
          </li>
          <li>
            <strong>Story wall:</strong> photos from the couple&apos;s
            childhood, roka, sangeet or destination wedding.
          </li>
          <li>
            <strong>Return gifts:</strong> boxed sweets, dry fruits or a
            small plant handed out at the exit.
          </li>
        </ul>

        <p className="mb-8">
          For menu planning and food quantities by guest count, see our{" "}
          <Link
            href="/blogs/farmhouse-party-catering-menu-delhi-ncr"
            className="text-black underline font-semibold"
          >
            farmhouse party catering guide
          </Link>
          .
        </p>

        {/* =====================================================
            CHECKLIST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Farmhouse Wedding Reception Checklist
        </h2>

        <p className="mb-6">
          Work backwards from the reception date:
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-10">
          <li>
            <strong>8–12 weeks before:</strong> fix the format and date with
            both families, set the guest count and budget, shortlist and visit
            two or three farmhouses, and pay the advance against a written
            contract.
          </li>
          <li>
            <strong>6–8 weeks before:</strong> book the caterer, decorator,
            photographer and DJ or band; agree the stage design and menu
            tasting date.
          </li>
          <li>
            <strong>4–6 weeks before:</strong> send invitations, apply for
            the P-10 or state liquor permit if serving alcohol, and book guest
            rooms.
          </li>
          <li>
            <strong>2–3 weeks before:</strong> confirm heaters, power backup,
            valet and security; finalise speeches, performances and the
            run-of-show.
          </li>
          <li>
            <strong>1 week before:</strong> give the final guest count to the
            caterer, share the timeline and contact list with every vendor and
            confirm the music cut-off with the property.
          </li>
          <li>
            <strong>Day before:</strong> walk through the setup, check
            lighting after dark and pack an emergency kit for the couple.
          </li>
          <li>
            <strong>After:</strong> get the security deposit back, collect
            photos and send thank-you messages.
          </li>
        </ol>

        {/* =====================================================
            ENTITY
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Plan Your Reception With Effortless Events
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
          people book farmhouses, villas and venues for wedding receptions,
          pre-wedding functions, private parties and corporate events.
        </p>

        <p className="mb-8">
          For a reception, that means finding a farmhouse that fits your guest
          count and area, checking power, parking and music rules before you
          pay, and coordinating décor, catering and the evening&apos;s
          timeline so your family can be with guests instead of vendors.
        </p>

        {/* =====================================================
            FINAL THOUGHTS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Final Thoughts
        </h2>

        <p className="mb-8">
          A farmhouse reception works best when the date is fixed early, the
          guest list is honest and the evening is built around the 10 PM
          outdoor music cut-off. Book your November or December weekend now,
          check the practical details before paying, and save the big
          moments for the first three hours of the night.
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
            Find a Farmhouse for Your Wedding Reception
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Share your date, guest count, preferred area and budget.
            Effortless Events can help you find a farmhouse with the space,
            stage setup and evening slot your reception needs.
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
              Plan Your Reception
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
