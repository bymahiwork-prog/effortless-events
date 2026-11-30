import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Court Marriage and Reception at a Farmhouse in Delhi NCR",

  description:
    "Court marriage in Delhi, then a farmhouse reception? The 30-day notice timeline, witnesses, best dates, same-day plan and cost estimates for 30–150 guests.",

  keywords: [
    "court marriage and reception at farmhouse Delhi",
    "reception after court marriage",
    "court marriage process Delhi 30 days notice",
    "how to celebrate after court marriage",
    "court marriage cost Delhi",
    "small reception party venue Delhi NCR",
  ],

  alternates: { canonical: "/blogs/court-marriage-reception-farmhouse-delhi-ncr" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Court Marriage and Reception at a Farmhouse in Delhi NCR",
    description:
      "How to pair a Special Marriage Act (court) marriage in Delhi with a farmhouse reception: the 30-day notice timeline worked back from your party date, witnesses and documents, the no-muhurat winter window, four party formats, a same-day plan, cost estimates for 30, 80 and 150 guests and a checklist.",
    images: ["/event-gallery-1.webp"],
  },
};

const faqs = [
  {
    q: "How many days does a court marriage take in Delhi?",
    a: "Under the Special Marriage Act, the marriage can be solemnised only after a 30-day notice period, so plan for at least five to six weeks from filing the notice to the signing. The Delhi Revenue Department's FAQ gives about 60 days as the usual response time, so start eight weeks before the reception date if you can.",
  },
  {
    q: "Can we have a reception after a court marriage?",
    a: "Yes. A reception is a social event, not a legal step, so you can hold it on the same day as the signing, a few days later or months later. Many couples sign at the SDM office on a weekday morning and host lunch or an evening party at a farmhouse the same day or the following weekend.",
  },
  {
    q: "How many witnesses are needed for a court marriage in Delhi?",
    a: "Three. The Delhi Revenue Department says both parties and three witnesses must be present on the day of solemnisation under the Special Marriage Act, and the witnesses' names should be given to the office at least a day in advance. Each witness should carry identity and address proof.",
  },
  {
    q: "Can the 30-day notice period for court marriage be waived?",
    a: "Generally no. In a ruling reported by SCC Online in June 2026, the Delhi High Court refused to waive the 30-day period even though one partner had to leave for a job abroad, treating it as part of the law's scheme. Build the full 30 days into your plan.",
  },
  {
    q: "How much does a court marriage cost in Delhi?",
    a: "The government fee itself is small: Delhi district pages list fees in the range of about ₹10 to ₹100 depending on the service. Most of the real cost is optional help, such as a lawyer or facilitator, affidavits and attestation, which can add roughly ₹5,000–25,000 as an estimate. The reception is usually the biggest cost.",
  },
  {
    q: "Can the court marriage be done at the farmhouse itself?",
    a: "The Special Marriage Act allows a Marriage Officer to solemnise a marriage at another place within a reasonable distance of the office, on prescribed conditions and extra fees. In practice most Delhi couples sign at the SDM office, so ask your Marriage Officer first and never plan the party around an off-site signing that has not been approved in writing.",
  },
  {
    q: "Can we do pheras or a religious ceremony after a court marriage?",
    a: "Yes, couples often add pheras, a nikah-style blessing, a church blessing or a simple ring exchange at the reception for family reasons. The court marriage is already the legal marriage, so the later ceremony is your choice; check with your priest or family elders on what they will perform.",
  },
];

const glance = [
  ["Legal route", "Special Marriage Act, 1954: notice, 30-day wait, signing before the Marriage Officer (SDM/ADM) with 3 witnesses"],
  ["Minimum lead time", "About 5–6 weeks from filing notice; plan 8 weeks before the reception"],
  ["Best winter window", "16 December–14 January: no Hindu wedding muhurats, so farmhouse dates are easier to get"],
  ["Popular formats", "Same-day lunch, same-day evening reception, weekend reception, or signing now and a bigger party later"],
  ["Typical guest count", "20–40 for a lunch; 60–150 for an evening reception"],
  ["Reception cost (estimate)", "About ₹1.5–3 lakh for 30 guests to ₹6–12 lakh for 150 guests, before alcohol"],
  ["Must-checks", "Distance from SDM office, music cut-off at 10 PM, P-10 liquor licence in Delhi, heaters, GRAP stage"],
];

const routes = [
  ["Who can use it", "Any two adults, whatever their religion, including interfaith couples", "Two Hindus (including Sikhs, Jains, Buddhists) who have already had a religious ceremony"],
  ["What happens at the office", "Notice, 30-day wait, then the marriage is solemnised and recorded", "An already-performed marriage is registered"],
  ["Waiting period", "30 days after notice is displayed", "No notice period; the certificate can be issued on the verification day"],
  ["Witnesses", "3 witnesses plus both partners on the signing day", "Witness rules set by the district; a Gazetted Officer who attended the marriage may be needed"],
  ["Where the party fits", "Reception after the signing, same day or later", "Ceremony and reception first, registration afterwards"],
];

const timeline = [
  ["8 weeks before", "Fix the reception date and shortlist farmhouses; check which SDM office covers your address"],
  ["7 weeks before", "Gather documents, photos and affidavits; file the notice of intended marriage"],
  ["6–2 weeks before", "Notice is displayed for 30 days; book the farmhouse, caterer, décor and photographer"],
  ["2 weeks before", "Confirm the signing slot, witness names and IDs; apply for the Delhi P-10 licence if serving liquor"],
  ["1 day before", "Give witness names to the office if not already done; brief the farmhouse on timings"],
  ["Signing day", "Office in the morning, then lunch or an evening reception"],
];

const formats = [
  ["Same-day lunch", "Sign by midday, lunch at a farmhouse 30–60 minutes away", "20–40 close family and friends"],
  ["Same-day evening reception", "Sign in the morning, rest, then a 7–10 PM party", "60–150 guests who want one big day"],
  ["Weekend reception", "Sign on a weekday, party on the Saturday or Sunday after", "Couples whose guests work weekdays"],
  ["Sign now, celebrate later", "Signing with family only; a bigger reception weeks or months later", "Visa, relocation or family-timing reasons"],
];

const costs = [
  ["Government fee", "About ₹10–₹100", "Delhi district pages list different amounts; confirm at your SDM office"],
  ["Lawyer or facilitator (optional)", "₹5,000–20,000", "Helps with forms, affidavits and the appointment"],
  ["Affidavits, attestation, photos", "₹500–3,000", "Stamp papers and Gazetted Officer attestation"],
  ["Farmhouse rent (lunch or evening slot)", "₹40,000–2,00,000", "Weekdays and the no-muhurat weeks are usually easier to negotiate"],
  ["Catering", "₹1,200–2,500 per plate", "Veg vs non-veg, live counters and service staff change the rate"],
  ["Décor and lighting", "₹40,000–3,00,000", "Entrance, stage or sweetheart table, fairy lights, heaters"],
  ["DJ or acoustic act", "₹25,000–80,000", "Sound must stop by 10 PM outdoors"],
  ["Photographer", "₹30,000–1,50,000", "Cover the office signing and the party with one team"],
  ["Delhi P-10 liquor licence", "₹15,000 per event", "Delhi Excise notice, October 2026; Haryana and UP have their own permits"],
];

const budgets = [
  ["30-guest lunch", "₹1.5–3 lakh", "Day rent, lunch buffet, simple florals, photographer"],
  ["80-guest evening reception", "₹3.5–7 lakh", "Evening rent, dinner, lights and stage, DJ, heaters, photographer"],
  ["150-guest reception", "₹6–12 lakh", "Larger farmhouse, fuller décor, DJ or band, bigger catering team"],
];

const dayPlan = [
  ["9:00 AM", "Reach the SDM office with both partners, three witnesses, originals and copies"],
  ["9:30 AM–1:00 PM", "Office hours listed by the Delhi Revenue Department: verification, signing, photos outside"],
  ["1:30 PM", "Leave for the farmhouse; family follows"],
  ["2:30 PM", "Option A: lunch with 20–40 guests, toasts and cake"],
  ["4:00 PM", "Couple rests and changes; décor team finishes the evening set-up"],
  ["7:00 PM", "Option B: evening reception opens; welcome drinks and starters"],
  ["8:00 PM", "Entry, ring exchange or short blessing, speeches"],
  ["8:30 PM", "Dinner and dance floor"],
  ["9:55 PM", "Outdoor music off; move to an indoor lounge or wind down"],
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
        slug="court-marriage-reception-farmhouse-delhi-ncr"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-11-30"
      />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/event-gallery-1.webp"
          width={1166}
          height={656}
          fetchPriority="high"
          decoding="async"
          alt="Court marriage and reception at a farmhouse in Delhi NCR: a white floral entrance arch with hanging lanterns and fairy lights leading into a farmhouse lawn at dusk"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Court Marriage and Reception at a Farmhouse in Delhi NCR: Timeline,
          Dates and Cost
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
          A court marriage and reception at a farmhouse in Delhi NCR is a
          simple way to marry: you sign before the Marriage Officer at the SDM
          office, then celebrate with family and friends at a private lawn the
          same day or soon after. This guide is for couples, and the parents
          and siblings helping them, who want the legal part quick and the
          party personal. It covers how the Special Marriage Act timeline
          works, when to file, which dates are easiest this winter, four party
          formats, a same-day plan, cost estimates and a checklist.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            File the notice of intended marriage at the SDM office for your
            area at least six to eight weeks before the party, because the law
            requires a 30-day wait. Sign on a weekday morning with three
            witnesses, then host lunch or an evening reception at a farmhouse
            nearby. Budget roughly ₹1.5–3 lakh for 30 guests or ₹6–12 lakh for
            150 (estimates).
          </p>
        </div>

        {/* =====================================================
            AT A GLANCE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Court Marriage and Farmhouse Reception: At a Glance
        </h2>

        <Table head={["Item", "What to plan for"]} rows={glance} />

        <p className="mb-8">
          The format is growing. A November 2026 feature in{" "}
          <ExtLink href="https://thenodmag.com/content/court-weddings-indian-couples-trend">
            The Nod Mag
          </ExtLink>{" "}
          described Indian couples choosing a quick court or registry signing
          over a multi-day wedding for reasons of cost, intimacy and fewer
          family clashes, including a Delhi couple who signed with family only
          in October and then had friends throw them a party with décor, a DJ
          and food. A farmhouse is a natural fit for that second half: one
          private property, a lawn for 30 to 150 people, a kitchen for the
          caterer and parking.
        </p>

        {/* =====================================================
            WHAT IS A COURT MARRIAGE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Does &ldquo;Court Marriage&rdquo; Mean in Delhi?
        </h2>

        <p className="mb-6">
          In Delhi, &ldquo;court marriage&rdquo; usually means a marriage
          solemnised under the Special Marriage Act, 1954 before a Marriage
          Officer, who is the SDM, ADM or Deputy Commissioner of the district.
          It does not happen in a courtroom. People also use the phrase for
          registering a marriage that already took place under the Hindu
          Marriage Act, which is a different process.
        </p>

        <Table
          head={["Question", "Special Marriage Act (court marriage)", "Hindu Marriage Act registration"]}
          rows={routes}
        />

        <p className="mb-8">
          The details above follow the{" "}
          <ExtLink href="https://revenue.delhi.gov.in/hi/node/7684">
            Delhi Revenue Department&apos;s marriage registration FAQ
          </ExtLink>{" "}
          and the{" "}
          <ExtLink href="https://dccentral.delhi.gov.in/dccentral/marriage-certificates">
            Central District page on marriage certificates
          </ExtLink>
          . The Revenue Department says one partner must have lived in Delhi
          for more than 30 days before giving notice, shown by a document such
          as a ration card or a report from the local police station. If you
          plan a religious ceremony first, our{" "}
          <Link
            href="/blogs/arya-samaj-marriage-farmhouse-reception-delhi-ncr"
            className={linkClass}
          >
            Arya Samaj marriage and farmhouse reception guide
          </Link>{" "}
          covers that route. This is general information, not legal advice; a
          lawyer can confirm what applies to your situation.
        </p>

        {/* =====================================================
            HOW LONG
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Long Does a Court Marriage Take in Delhi?
        </h2>

        <p className="mb-6">
          A court marriage in Delhi takes at least 30 days after the notice is
          filed, and realistically five to eight weeks from start to signing.
          The notice is put up on the office notice board, anyone may object
          within 30 days, and with no objection the marriage can be solemnised
          after that period. The Revenue Department&apos;s FAQ lists about 60
          days as the response time for Special Marriage Act work.
        </p>

        <p className="mb-6">
          Two rules shape the party date. First, the 30 days cannot be
          skipped: in a case reported by{" "}
          <ExtLink href="https://www.scconline.com/blog/post/2026/06/20/special-marriage-act-30-day-notice-period-waiver-overseas-employment-delhi-hc/">
            SCC Online in June 2026
          </ExtLink>
          , the Delhi High Court declined to waive the period for a couple
          whose notice was filed at the Kalkaji Marriage Officer and where one
          partner had to join a job abroad. Second, under Section 16 of the{" "}
          <ExtLink href="https://www.indiacode.nic.in/bitstream/123456789/1387/1/A1954-43E.pdf">
            Special Marriage Act
          </ExtLink>
          , a notice lapses if the marriage is not solemnised within three
          calendar months, so do not file too early either.
        </p>

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          Timeline worked back from the reception
        </h3>

        <Table head={["When", "What to do"]} rows={timeline} />

        <p className="mb-8">
          Worked example: a notice filed in the first week of December 2026
          becomes eligible for signing in the first week of January 2027, and
          lapses in early March. That fits a reception on a January weekend
          with room to spare if the signing slot moves.
        </p>

        {/* =====================================================
            WHEN
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Is the Best Time for a Court Marriage Reception This Winter?
        </h2>

        <p className="mb-6">
          The easiest weeks are 16 December 2026 to 14 January 2027. That is
          Kharmas, when traditional Hindu weddings pause (
          <ExtLink href="https://hindupad.com/khar-maas/">Hindupad</ExtLink>
          ). A court marriage needs no muhurat, so you can use those weeks when
          farmhouses, caterers and decorators are less booked than on peak
          wedding dates such as 2–6, 11 and 12 December (
          <ExtLink href="https://vedicfeed.com/shubh-marriage-dates/december-2026/">
            VedicFeed
          </ExtLink>
          ). Owners may also be more open to negotiation on dates
          without a wedding rush, though this is not guaranteed.
        </p>

        <ul className="list-disc pl-8 mb-8 space-y-2">
          <li>
            <strong>Weekend receptions in the window:</strong> Sat 19 and Sun
            20 December, Sat 26 and Sun 27 December, Sat 2 and Sun 3 January,
            and Sat 9 and Sun 10 January.
          </li>
          <li>
            <strong>Signing days:</strong> SDM offices work on weekdays, so
            sign on a weekday and party the same evening or that weekend.
          </li>
          <li>
            <strong>Watch out for:</strong> Christmas (Fri 25 December) and New
            Year&apos;s Eve, when farmhouses fill with parties; dense fog in
            late December and early January; and GRAP restrictions on bad air
            days.
          </li>
          <li>
            <strong>To hit this window:</strong> notices filed in early to mid
            December reach the 30-day mark in early to mid January.
          </li>
        </ul>

        {/* =====================================================
            FORMATS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Can You Celebrate After a Court Marriage?
        </h2>

        <p className="mb-6">
          You can celebrate after a court marriage with a same-day lunch, a
          same-day evening reception, a weekend party or a bigger reception
          later. Pick by guest count and by how tiring you want the day to
          be.
        </p>

        <Table head={["Format", "How it works", "Best for"]} rows={formats} />

        <p className="mb-8">
          Many couples add a short moment that gives the party a centre: a
          ring exchange, a garland exchange, a family blessing, a few pheras
          led by a priest, or a reading. For a larger evening event, see our{" "}
          <Link
            href="/blogs/wedding-reception-farmhouse-delhi-ncr"
            className={linkClass}
          >
            wedding reception at a farmhouse guide
          </Link>{" "}
          for run-of-show and cost by guest count.
        </p>

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          Can the signing happen at the farmhouse?
        </h3>

        <p className="mb-8">
          Section 12 of the Act lets the Marriage Officer solemnise a marriage
          at another place within a reasonable distance of the office, on
          conditions and extra fees set by the rules. Few Delhi couples do
          this, and approval is the officer&apos;s call. Plan to sign at the
          office and treat an off-site signing as a bonus only if you get it
          approved in writing.
        </p>

        {/* =====================================================
            SAME-DAY PLAN
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Does a Same-Day Court Marriage and Reception Look Like?
        </h2>

        <p className="mb-6">
          A same-day plan works best when the farmhouse is within about an
          hour of the SDM office. The Delhi Revenue Department lists office
          hours of 9:30 AM to 1:00 PM on working days, so build the day
          around a morning signing.
        </p>

        <Table head={["Time", "What happens"]} rows={dayPlan} />

        <p className="mb-8">
          Keep a buffer of at least two hours between the expected end of the
          signing and the first guest arrival. Offices can run late, and you
          do not want guests waiting at the farmhouse without the couple.
        </p>

        {/* =====================================================
            COST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does a Court Marriage and Farmhouse Reception Cost in
          Delhi?
        </h2>

        <p className="mb-6">
          The legal part costs very little; the reception is where the money
          goes. All figures below are Effortless Events estimates for late
          2026 in Delhi NCR, except the P-10 fee, which comes from a{" "}
          <ExtLink href="https://excise.delhi.gov.in/sites/default/files/Excise/circulars-orders/special_camp_p-10.pdf">
            Delhi Excise Department notice
          </ExtLink>
          . Quotes vary by area, season and guest count.
        </p>

        <Table head={["Item", "Estimated cost", "Notes"]} rows={costs} />

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          Sample budgets by guest count
        </h3>

        <Table head={["Party", "Estimated total", "What it includes"]} rows={budgets} />

        <p className="mb-8">
          These totals exclude alcohol, outfits, jewellery and guest stays.
          Serving liquor at a Delhi farmhouse needs a P-10 licence per event;
          our{" "}
          <Link
            href="/blogs/cocktail-party-farmhouse-delhi-ncr"
            className={linkClass}
          >
            cocktail party at a farmhouse guide
          </Link>{" "}
          explains the licence and how Haryana and Uttar Pradesh differ.
        </p>

        {/* =====================================================
            DOCUMENTS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Documents and Witnesses Do You Need for a Court Marriage in
          Delhi?
        </h2>

        <p className="mb-6">
          You need proof of age and address for both partners, photographs,
          affidavits and three witnesses with ID. The Delhi pages list these
          items; your district office may ask for more, so call before you
          go.
        </p>

        <ul className="list-disc pl-8 mb-8 space-y-2">
          <li>Signed application or notice form</li>
          <li>Date-of-birth proof for both partners</li>
          <li>Address proof, including proof that one partner has lived in Delhi for more than 30 days</li>
          <li>Affidavits on age, marital status and nationality, in the office&apos;s format</li>
          <li>Passport-size photographs, attested where asked</li>
          <li>Divorce decree or death certificate of a former spouse, if either partner was married before</li>
          <li>Three witnesses with photo ID and address proof; give their names to the office at least a day before</li>
        </ul>

        <p className="mb-8">
          Under the Act, both partners must meet the legal minimum age, must
          be of sound mind and must not have a living spouse. The notice is
          displayed publicly at the office during the 30 days, which some
          couples want to know about in advance.
        </p>

        {/* =====================================================
            FARMHOUSE CHECKS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Check Before Booking the Farmhouse?
        </h2>

        <p className="mb-6">
          Check distance from the SDM office, timings, music rules, liquor
          rules and winter comfort before you pay a deposit. A farmhouse that
          is perfect for a Saturday party can be wrong for a weekday same-day
          plan.
        </p>

        <ul className="list-disc pl-8 mb-8 space-y-2">
          <li>
            <strong>Distance:</strong> south Delhi signings pair well with
            Chattarpur, Mehrauli or Gurgaon farmhouses; west Delhi with
            Bijwasan or Najafgarh; east Delhi with Noida or Ghaziabad. Aim for
            under an hour in weekday traffic.
          </li>
          <li>
            <strong>Slot:</strong> can you get a lunch slot, an evening slot or
            both, and when can the décor team enter?
          </li>
          <li>
            <strong>Music:</strong> outdoor amplified sound should stop by 10
            PM; ask if there is an indoor space for later.
          </li>
          <li>
            <strong>Liquor:</strong> who applies for the P-10 in Delhi, or the
            state permit in Haryana or UP, and who pays for it.
          </li>
          <li>
            <strong>Winter:</strong> patio heaters, a covered area, a warm
            room for elders, and a fog plan for guests driving home.
          </li>
          <li>
            <strong>GRAP:</strong> whether the generator and any tandoor are
            allowed at higher stages, and a free date change if air quality
            forces one.
          </li>
          <li>
            <strong>Privacy:</strong> a whole-property booking with no other
            event on site the same day.
          </li>
        </ul>

        <p className="mb-8">
          For a deeper list of owner questions, see our{" "}
          <Link
            href="/blogs/intimate-farmhouse-wedding-delhi-ncr"
            className={linkClass}
          >
            intimate farmhouse wedding guide
          </Link>
          .
        </p>

        {/* =====================================================
            CHECKLIST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Court Marriage and Reception Checklist
        </h2>

        <ol className="list-decimal pl-8 mb-8 space-y-3">
          <li>
            <strong>8 weeks out:</strong> pick the reception date and format;
            confirm which SDM office covers your address.
          </li>
          <li>
            <strong>7 weeks out:</strong> collect documents and file the
            notice; note the date it lapses (three months later).
          </li>
          <li>
            <strong>6 weeks out:</strong> book the farmhouse with a written
            quote covering rent, timings, heaters, power backup and cleaning.
          </li>
          <li>
            <strong>5 weeks out:</strong> book the caterer, decorator,
            photographer and DJ; send a save-the-date.
          </li>
          <li>
            <strong>2 weeks out:</strong> confirm the signing slot and three
            witnesses; apply for the liquor licence if needed.
          </li>
          <li>
            <strong>3 days out:</strong> final head count; share the
            run-of-show with the farmhouse and vendors.
          </li>
          <li>
            <strong>Signing day:</strong> originals, copies, photos, witnesses
            and a pen; one family member stays at the farmhouse to receive
            vendors.
          </li>
          <li>
            <strong>After:</strong> collect the marriage certificate and keep
            copies for passports, bank records and name changes.
          </li>
        </ol>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery
          company that helps couples and families book farmhouses, villas and
          venues for receptions, intimate weddings and private celebrations,
          and can coordinate the party around your signing date.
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
            Plan Your Reception After the Signing
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Share your signing date, SDM office, guest count and budget.
            Effortless Events can shortlist farmhouses within easy reach,
            check slots and rules, and handle catering, décor and music so you
            can focus on the paperwork and the people.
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
