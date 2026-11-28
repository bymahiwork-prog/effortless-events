import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Pahadi Wedding at a Farmhouse in Delhi NCR: Rituals & Cost",

  description:
    "Planning a Pahadi wedding at a Delhi NCR farmhouse? Garhwali and Kumaoni rituals mapped to venue days, 2026–27 dates, the hill menu and cost estimates.",

  keywords: [
    "Pahadi wedding at farmhouse Delhi NCR",
    "Garhwali wedding rituals in order",
    "Kumaoni wedding rituals",
    "Dhuliarghya ceremony meaning",
    "Suwal pathai ceremony",
    "Pahadi wedding food menu",
    "Garhwali wedding cost Delhi",
  ],

  alternates: { canonical: "/blogs/pahadi-wedding-farmhouse-delhi-ncr" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Pahadi Wedding at a Farmhouse in Delhi NCR: Rituals & Cost",
    description:
      "How to host a Garhwali or Kumaoni wedding at a Delhi NCR farmhouse: suwal pathai, haldi, dhuliarghya, kanyadaan, saptapadi and vidai mapped to venue days, 2026–27 dates, dhol-damau and the 10 PM rule, the Pahadi menu and cost estimates by guest count.",
    images: ["/decoration-3.webp"],
  },
};

const faqs = [
  {
    q: "What are the rituals of a Garhwali or Kumaoni wedding in order?",
    a: "A common order is kundli matching and fixing the lagna, the sagai, the tilak (a small group from the groom's side visits with gifts), suwal pathai, haldi and Ganesh puja. The wedding day has the baraat and dhuliarghya welcome, the feast, kanyadaan, aanchal bandhan, saptapadi and dahi-bataasha, then the vidai. Families and villages vary the order, so confirm it with your priest.",
  },
  {
    q: "What is Dhuliarghya in a Pahadi wedding?",
    a: "Dhuliarghya is the welcome of the groom and baraat at the bride's home, traditionally at twilight. The bride's father honours the groom on a small platform while women sing mangal geet. At a farmhouse it happens at the entrance or a decorated platform on the lawn, right after the baraat arrives.",
  },
  {
    q: "What is Suwal Pathai?",
    a: "Suwal pathai is a pre-wedding Kumaoni custom where women of the family make suwal, crisp rice-flour papad, along with black sesame laddoos, while singing songs that invite the ancestors to the wedding. In Delhi NCR it is usually done at home a few days before, or as a short morning session on the first farmhouse day.",
  },
  {
    q: "How is a Kumaoni wedding different from a Garhwali wedding?",
    a: "Both are Pahadi Hindu weddings from Uttarakhand and share the haldi, baraat, dhuliarghya, kanyadaan, saptapadi and vidai. Kumaoni families often stress suwal pathai, the rangwali pichhoda and specific customs such as gaduve ki dhaar, while Garhwali families have their own mangal geet, the tehri nath and dishes. The differences are in songs, dress and small rituals rather than the venue plan.",
  },
  {
    q: "What does a Pahadi bride wear?",
    a: "Many Garhwali and Kumaoni brides wear a lehenga or ghagra with a rangwali pichhoda, a yellow-and-red dupatta, and a large nath, often the tehri nath, along with jewellery such as the guluband and pahunchi. Grooms often wear a sherwani or dhoti-kurta with a Pahadi topi or safa.",
  },
  {
    q: "What food is served at a Pahadi wedding?",
    a: "Popular Garhwali and Kumaoni dishes include kafuli, aloo ke gutke, bhatt ki churkani, gahat dal, phaanu, jhangora ki kheer and Kumaoni raita, with sweets such as arsa, singori and bal mithai. Many families mix these with a North Indian buffet and add buransh (rhododendron) juice as a welcome drink.",
  },
  {
    q: "How much does a Pahadi wedding at a farmhouse cost in Delhi NCR?",
    a: "As a rough late-2026 planning estimate, a 200-guest Pahadi wedding day at a Delhi NCR farmhouse often totals about ₹6–15 lakh for venue and food, mandap and décor, dhol-damau and DJ, photography, heaters and the priest, before clothes and jewellery. A haldi and suwal pathai day adds roughly ₹1.5–4 lakh.",
  },
];

const rituals = [
  ["Kundli matching and lagna", "Horoscopes are matched and the family priest fixes the date and time", "Months earlier; home"],
  ["Sagai / ring ceremony", "Engagement and ring exchange between the families", "Weeks earlier; home or a small venue"],
  ["Tilak", "Five or seven people from the groom's side visit the bride's home with shagun trays", "1–2 weeks before; home or a farmhouse lunch"],
  ["Suwal pathai", "Women make rice-flour suwal and sesame laddoos, singing songs that invite the ancestors", "Days before at home, or Day 1 morning at the farmhouse"],
  ["Haldi", "Turmeric for the bride and groom in their own homes; a yellow thread is tied on", "Day 1 morning on a sunny lawn"],
  ["Ganesh puja", "Puja to begin the wedding rituals", "Day 1 or wedding-day morning, in the mandap"],
  ["Baraat", "Groom's procession with dhol-damau, masakbeen and, in some families, chholiya dancers", "Wedding day, 6–7 PM, ending at the gate"],
  ["Dhuliarghya", "Groom welcomed at twilight on a small platform; women sing mangal geet", "At the entrance or a lawn platform as the baraat arrives"],
  ["Varmala", "Garland exchange", "Wedding evening, on stage"],
  ["Feast", "Dinner for the baraat and guests before the late rituals", "Wedding evening, before 10 PM"],
  ["Kanyadaan and gaduve ki dhaar", "The bride is given away; water is poured over the joined hands", "In the mandap at the lagna time"],
  ["Aanchal bandhan, sindoor", "The couple's clothes are tied together; sindoor and aarti", "In the mandap"],
  ["Saptapadi", "Seven rounds of the fire; the bride's brother offers puffed rice", "In the mandap, with heaters on"],
  ["Dahi-bataasha", "The couple share curd and sugar drops", "Right after the pheras"],
  ["Vidai", "The bride leaves with the groom's family (traditionally in a doli)", "Next morning, before checkout"],
  ["Welcome at the groom's home, dooragaman", "Griha pravesh rituals and the bride's first return visit", "At home after the wedding"],
];

const dates = [
  ["December 2026", "2, 3, 4, 5, 6, 11, 12 Dec", "Sat 5, Sun 6, Sat 12 Dec"],
  ["January 2027", "15, 18, 19, 20, 24, 26, 27, 30, 31 Jan", "Sun 24, Sat 30, Sun 31 Jan"],
  ["February 2027", "2, 3, 9, 10, 11, 14, 15, 21, 22, 25, 26, 27, 28 Feb", "Sun 14, Sun 21, Sat 27, Sun 28 Feb"],
];

const venues = [
  ["Samaj sadan / community hall", "Low per-plate rates, central East Delhi locations, familiar to the community", "Small halls, few rooms, indoor only, limited décor and music hours", "Budget weddings up to about 200 guests"],
  ["Banquet hall", "All-weather, in-house catering and décor", "Fixed menus, little scope for a havan or Pahadi kitchen, tight time slots", "Evening-only weddings"],
  ["Farmhouse", "Lawn for haldi and baraat, room for a havan, outside Pahadi caterers often allowed, rooms to stay overnight", "Higher rent on peak dates, heaters and covered mandap needed in winter", "Two-day weddings with family staying over"],
];

const costs = [
  ["Farmhouse rent (per day)", "₹1.5–5 lakh", "Higher on Saturdays in December and February"],
  ["Catering (per plate)", "₹1,100–2,300", "Pahadi counters may cost extra; haldi lunch usually cheaper"],
  ["Mandap and décor", "₹80,000–3.5 lakh", "Mandap, stage, dhuliarghya platform, flowers"],
  ["Haldi and suwal pathai setup", "₹25,000–80,000", "Seating, marigold backdrop, a cooking corner"],
  ["Dhol-damau, masakbeen team", "₹15,000–60,000", "Depends on team size, hours and travel"],
  ["DJ and sound", "₹30,000–1 lakh", "Must finish outdoors by 10 PM"],
  ["Photography and video", "₹1–3 lakh", "Two days of coverage"],
  ["Priest and samagri", "₹11,000–41,000", "Both families' pujas"],
  ["Heaters and lighting", "₹30,000–1.5 lakh", "Patio heaters, warm lighting, power backup"],
];

const totals = [
  ["100 guests", "₹3.5–8 lakh", "₹1–2.5 lakh"],
  ["200 guests", "₹6–15 lakh", "₹1.5–4 lakh"],
  ["350 guests", "₹10–24 lakh", "₹2.5–6 lakh"],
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
        slug="pahadi-wedding-farmhouse-delhi-ncr"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-11-28"
      />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/decoration-3.webp"
          width={736}
          height={840}
          fetchPriority="high"
          decoding="async"
          alt="Pahadi wedding at a farmhouse in Delhi NCR: a glass-walled hall with draped fabric, chandeliers and candlelit tables set for the wedding dinner, with hills outside"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Pahadi Wedding at a Farmhouse in Delhi NCR: Garhwali and Kumaoni
          Rituals, Dates and Cost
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
          Planning a Pahadi wedding at a farmhouse in Delhi NCR? The capital has
          one of the largest Uttarakhandi communities outside the hills;{" "}
          <ExtLink href="https://thepatriot.in/delhi-ncr/delhis-little-uttarakhand-when-the-hills-came-to-the-capital-78042/amp">
            The Patriot (November 2025)
          </ExtLink>{" "}
          gives a rough estimate of 20–25 lakh Uttarakhandis living in
          Delhi-NCR, from Vinod Nagar and Burari to Sarojini Nagar, and{" "}
          <ExtLink href="https://www.outlookindia.com/amp/story/national/news-analysis-delhi-elections-results-2020-how-purvanchali-and-pahadi-vote-blocs-helped-bjp-increase-its-vote-share-news-347165">
            Outlook
          </ExtLink>{" "}
          notes a heavy Pahadi presence in trans-Yamuna seats such as
          Patparganj and Laxmi Nagar. Many Garhwali and Kumaoni families who
          once used a samaj sadan or the home courtyard now book a farmhouse
          for the haldi, baraat and pheras. This guide maps each ritual to a
          farmhouse slot and covers 2026–27 dates, a two-day plan, the Pahadi
          menu, cost estimates and a checklist.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For a Garhwali or Kumaoni wedding in Delhi NCR, keep the tilak and
            suwal pathai at home and book a farmhouse for two days: haldi and
            Ganesh puja on day one, then the baraat with dhol-damau,
            dhuliarghya at twilight, kanyadaan and saptapadi on day two, and
            vidai the next morning. Budget roughly ₹6–15 lakh for 200 guests.
          </p>
        </div>

        {/* =====================================================
            AT A GLANCE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Pahadi Wedding at a Farmhouse: At a Glance
        </h2>

        <Table
          head={["Item", "What to plan for"]}
          rows={[
            ["Booking length", "2 days plus 1–2 nights for most families; 1 day if haldi stays at home"],
            ["Functions at the farmhouse", "Haldi, Ganesh puja, baraat, dhuliarghya, varmala, feast, kanyadaan, saptapadi, dahi-bataasha, vidai"],
            ["Usually at home", "Kundli and lagna, sagai, tilak, suwal pathai, griha pravesh, dooragaman"],
            ["Dates this season", "Early December 2026, then 15 January to February 2027"],
            ["Must-have spaces", "A platform or decorated spot for dhuliarghya, a covered mandap with a safe havan spot, a sunny lawn for haldi, heated rooms for both families"],
            ["Music", "Dhol-damau and masakbeen for the baraat; amplified music off outdoors by 10 PM"],
            ["Cost (estimate)", "About ₹6–15 lakh for a 200-guest wedding day"],
          ]}
        />

        {/* =====================================================
            RITUALS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Are the Rituals of a Garhwali or Kumaoni Wedding, in Order?
        </h2>

        <p className="mb-8">
          A Pahadi wedding runs from kundli matching and the tilak to suwal
          pathai and haldi, then the baraat, dhuliarghya, kanyadaan and
          saptapadi, and ends with the vidai. The order below draws on{" "}
          <ExtLink href="https://esamskriti.com/e/Culture/Ceremonies/Traditional-Kumaoni-Wedding-Rituals-1.aspx">
            eSamskriti&apos;s guide to Kumaoni wedding rituals (2018)
          </ExtLink>{" "}
          and{" "}
          <ExtLink href="https://perniaspopupshop.com/wedding-encyclopedia/uttarakhand/wedding">
            Pernia&apos;s Uttarakhand wedding guide
          </ExtLink>
          . The two sources differ in places, and customs vary between
          Garhwal and Kumaon and even between villages, so use this as a
          planning map and let your family priest settle the details.
        </p>

        <Table head={["Ritual", "What happens", "Farmhouse slot"]} rows={rituals} />

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          What Is Dhuliarghya, and Where Does It Happen at a Farmhouse?
        </h3>

        <p className="mb-8">
          Dhuliarghya is the formal welcome of the groom by the bride&apos;s
          family. eSamskriti describes it at twilight, with the groom honoured
          on a small platform while women sing mangal geet. At a farmhouse,
          set a low decorated platform or chowki near the gate or at the edge
          of the lawn, keep it lit, and time the baraat so it arrives around
          sunset or soon after. In December 2026 Delhi&apos;s sunset falls at
          about 5:24 PM on{" "}
          <ExtLink href="https://www.drikpanchang.com/panchang/sunrise/panchang-sunrise.html?date=08%2F12%2F2026">
            8 December
          </ExtLink>{" "}
          and 5:35 PM on{" "}
          <ExtLink href="https://www.drikpanchang.com/panchang/sunrise/panchang-sunrise.html?date=31%2F12%2F2026">
            31 December
          </ExtLink>{" "}
          (Drik Panchang), so a 6–7 PM arrival keeps the welcome close to
          the traditional time and leaves the band and dhol inside the 10 PM
          limit.
        </p>

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          How Is a Kumaoni Wedding Different From a Garhwali Wedding?
        </h3>

        <p className="mb-8">
          The core is the same: haldi, baraat, dhuliarghya, kanyadaan,
          saptapadi and vidai. The differences are mostly in songs, dress and
          small rituals. Kumaoni families give suwal pathai a big place, and
          the bride and women of the family often wear the rangwali pichhoda;
          eSamskriti also describes gaduve ki dhaar, where water is poured over
          the couple&apos;s joined hands. Pernia highlights the tehri nath,
          often gifted by the maternal uncle, and chholiya sword dancers with
          the baraat. For the venue, both need the same things: a havan-safe
          mandap, a welcome platform and space for a live folk band.
        </p>

        {/* =====================================================
            VENUE CHOICE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Samaj Sadan, Banquet or Farmhouse: Which Suits a Pahadi Wedding?
        </h2>

        <p className="mb-6">
          Many Delhi Pahadi weddings still happen at community halls. For
          example,{" "}
          <ExtLink href="https://www.theweddingcompany.com/wedding-venues/delhi/garhwal-samaj-sadan-laxmi-nagar">
            The Wedding Company lists Garhwal Samaj Sadan in Laxmi Nagar
          </ExtLink>{" "}
          with about 120 seated or 200 standing guests and per-plate rates
          from around ₹350. That is hard to beat on price. A farmhouse costs
          more but gives you the lawn, the overnight stay and the freedom to
          bring your own Pahadi cook.
        </p>

        <Table
          head={["Venue", "Strengths", "Limits", "Best for"]}
          rows={venues}
        />

        <p className="mb-8">
          If most of your family lives in East Delhi, Ghaziabad or Noida,
          farmhouses on the Noida Expressway or in Ghaziabad keep travel
          short; our{" "}
          <Link
            href="/blogs/farmhouse-in-noida-sector-135-for-party"
            className={linkClass}
          >
            Noida Sector 135 farmhouse guide
          </Link>{" "}
          compares that belt. South and central Delhi families usually look at
          Chattarpur, and families in Burari or North Delhi at the GT Karnal
          Road side.
        </p>

        {/* =====================================================
            DATES
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Are the Pahadi Wedding Dates in 2026–27?
        </h2>

        <p className="mb-8">
          Garhwali and Kumaoni families fix the date and lagna with their own
          priest, often from the family&apos;s home village, so general lists
          are only a starting point. Most Hindu calendars give two windows this
          winter: early December 2026, and mid-January to February 2027.
          Between them sits Kharmas, which{" "}
          <ExtLink href="https://hindupad.com/khar-maas/">
            Hindupad gives as about 16 December to 14 January
          </ExtLink>
          , when weddings are usually avoided.
        </p>

        <Table head={["Month", "Listed dates", "Weekend dates"]} rows={dates} />

        <p className="mb-8">
          These are VedicFeed&apos;s New Delhi lists for{" "}
          <ExtLink href="https://vedicfeed.com/shubh-marriage-dates/december-2026/">
            December 2026
          </ExtLink>
          ,{" "}
          <ExtLink href="https://vedicfeed.com/shubh-marriage-dates/january-2027/">
            January 2027
          </ExtLink>{" "}
          and{" "}
          <ExtLink href="https://vedicfeed.com/shubh-marriage-dates/february-2027">
            February 2027
          </ExtLink>
          . Confirm your date with your priest before you pay a farmhouse
          advance. Weekend dates in late January and February are where Delhi
          NCR farmhouses fill first, so families aiming for those should be
          shortlisting now.
        </p>

        {/* =====================================================
            SAMPLE PLAN
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Does a Two-Day Pahadi Wedding at a Farmhouse Look Like?
        </h2>

        <p className="mb-6">
          This sample plan assumes a winter wedding with a sunset baraat and a
          lagna around 9–11 PM. Shift it if your priest gives a different time.
          eSamskriti notes that in Kumaoni custom the bride&apos;s parents
          traditionally fast on the wedding day, so plan a quiet room and a
          meal for them after the rituals.
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li>
            <strong>Day 1, 10 AM:</strong> check-in; décor team sets the haldi
            area and starts the mandap.
          </li>
          <li>
            <strong>Day 1, 11 AM–1 PM:</strong> haldi with folk songs in the
            sunniest part of the lawn; tie the yellow thread.
          </li>
          <li>
            <strong>Day 1, 1–2:30 PM:</strong> Pahadi lunch.
          </li>
          <li>
            <strong>Day 1, 3–5 PM:</strong> Ganesh puja and, if not done at
            home, a short suwal pathai session with the women of the family.
          </li>
          <li>
            <strong>Day 1, 6–9:45 PM:</strong> mehendi and a Pahadi music
            evening with dhol and family dances; amplified music ends by 10 PM.
          </li>
          <li>
            <strong>Day 2, morning:</strong> rest, final décor, and setting
            the dhuliarghya platform.
          </li>
          <li>
            <strong>Day 2, 6–7 PM:</strong> baraat arrives with dhol-damau and
            masakbeen; dhuliarghya with mangal geet at the gate.
          </li>
          <li>
            <strong>Day 2, 7–9:45 PM:</strong> varmala, photos and the feast;
            band and DJ finish before 10 PM.
          </li>
          <li>
            <strong>Day 2, 10 PM onwards:</strong> kanyadaan, gaduve ki dhaar,
            aanchal bandhan, saptapadi and dahi-bataasha in the covered mandap
            with heaters on.
          </li>
          <li>
            <strong>Day 3, 8–10 AM:</strong> breakfast, vidai and checkout.
          </li>
        </ol>

        {/* =====================================================
            MENU
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Food Is Served at a Pahadi Wedding?
        </h2>

        <p className="mb-6">
          A Pahadi menu is what most guests will remember.{" "}
          <ExtLink href="https://weddingwire.in/wedding-tips/garhwali-sangeet--c7781">
            WeddingWire
          </ExtLink>{" "}
          and{" "}
          <ExtLink href="https://uttarakhandshadi.com/blog/5-tips-for-planning-a-modern-garhwali-pahadi-wedding">
            Uttarakhand Shadi
          </ExtLink>{" "}
          both suggest serving hill dishes alongside the usual buffet. Many
          Delhi NCR caterers can cook a few of these if briefed, but book a
          tasting, and check that the farmhouse allows an outside cook if you
          have a trusted Pahadi caterer from East Delhi.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>
            <strong>Haldi lunch:</strong> aloo ke gutke, bhatt ki churkani,
            gahat dal, rice and Kumaoni raita.
          </li>
          <li>
            <strong>Music evening:</strong> pakode, chai and a hot kafuli or
            phaanu counter for the cold.
          </li>
          <li>
            <strong>Wedding feast:</strong> a North Indian spread with a
            Pahadi corner: kafuli, aloo ka jhol, chainsoo and jhangora ki
            kheer.
          </li>
          <li>
            <strong>Sweets:</strong> arsa, singori and bal mithai in place of
            standard laddoos.
          </li>
          <li>
            <strong>Welcome drink:</strong> buransh (rhododendron) juice.
          </li>
        </ul>

        {/* =====================================================
            COST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does a Pahadi Wedding at a Farmhouse Cost in Delhi NCR?
        </h2>

        <p className="mb-8">
          A 200-guest Pahadi wedding day at a Delhi NCR farmhouse often costs
          about ₹6–15 lakh as a rough late-2026 estimate. The figures below are
          our planning estimates, not quotes; your final cost depends on the
          date, area, guest count and menu.
        </p>

        <Table
          head={["Item", "Typical range (estimate)", "Notes"]}
          rows={costs}
        />

        <Table
          head={["Guests", "Wedding day (estimate)", "Add a haldi day (estimate)"]}
          rows={totals}
        />

        <p className="mb-8">
          Not included above: outfits, the nath and other jewellery, gifts, a
          bar and rooms for relatives travelling from Uttarakhand. If you plan
          a bar at a Delhi farmhouse, the{" "}
          <ExtLink href="https://excise.delhi.gov.in/sites/default/files/Excise/circulars-orders/special_camp_p-10.pdf">
            Delhi Excise notice dated 22 October 2026
          </ExtLink>{" "}
          sets the P-10 permit at ₹15,000 per event; Noida, Ghaziabad and
          Gurgaon farmhouses follow Uttar Pradesh and Haryana rules. Our{" "}
          <Link
            href="/blogs/farmhouse-wedding-cost-delhi-ncr"
            className={linkClass}
          >
            farmhouse wedding cost guide
          </Link>{" "}
          breaks down per-plate and rent quotes in more detail.
        </p>

        {/* =====================================================
            RULES
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Rules Apply to a Farmhouse Wedding in Delhi NCR This Winter?
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>
            <strong>Music by 10 PM:</strong>{" "}
            <ExtLink href="https://www.indiatvnews.com/delhi/delhi-police-tightens-loudspeaker-rules-prior-permission-mandatory-fines-up-to-rs-1-lakh-for-violations-check-full-details-2025-04-17-985918">
              India TV&apos;s April 2025 report on Delhi Police rules
            </ExtLink>{" "}
            says loudspeakers need prior permission and outdoor use is not
            allowed between 10 PM and 6 AM. A sunset baraat fits this well;
            the mandap rituals can continue quietly afterwards.
          </li>
          <li>
            <strong>No firecrackers:</strong> the Supreme Court{" "}
            <ExtLink href="https://www.scconline.com/blog/post/2026/11/04/supreme-court-green-crackers-delhi-ncr-diwali-2026/">
              restored the firecracker ban in Delhi-NCR from 9 November 2026
            </ExtLink>
            , so let the dhol-damau carry the baraat entry.
          </li>
          <li>
            <strong>Bad-air days:</strong> diesel generators, coal tandoors and
            open burning can be restricted under GRAP. Ask the caterer to cook
            on gas and the farmhouse for grid power. Our{" "}
            <Link
              href="/blogs/grap-rules-weddings-parties-delhi-ncr"
              className={linkClass}
            >
              GRAP rules guide
            </Link>{" "}
            explains each stage.
          </li>
          <li>
            <strong>Gifts, not dowry:</strong> tilak and other gifts should be
            voluntary. Demanding dowry is an offence under the Dowry
            Prohibition Act, 1961.
          </li>
        </ul>

        {/* =====================================================
            FARMHOUSE CHECKS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Ask the Farmhouse Before Booking?
        </h2>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li>
            Where can we place a lit platform for dhuliarghya near the gate?
          </li>
          <li>
            Is a havan fire allowed in the mandap, and is the mandap covered
            for a foggy night?
          </li>
          <li>
            Are outside caterers allowed, and is there a kitchen or cooking
            space for a Pahadi cook?
          </li>
          <li>
            Can a live dhol-damau and masakbeen team play during the baraat,
            and who applies for loudspeaker permission?
          </li>
          <li>
            How many heated rooms are there, and can both families stay
            overnight?
          </li>
          <li>
            Is there an overtime charge if the lagna runs past midnight?
          </li>
          <li>
            What is the checkout time after the vidai, and is breakfast
            included?
          </li>
        </ol>

        {/* =====================================================
            CHECKLIST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Pahadi Wedding Checklist for a Farmhouse
        </h2>

        <ol className="list-decimal pl-8 space-y-3 mb-10">
          <li>
            <strong>8–10 weeks before:</strong> fix the date and lagna with
            your priest; book the farmhouse.
          </li>
          <li>
            <strong>6–8 weeks before:</strong> book the caterer with a tasting,
            a dhol-damau and masakbeen team, décor, photographer and mehendi
            artist.
          </li>
          <li>
            <strong>4 weeks before:</strong> tilak and invitations; order the
            pichhoda and nath; book rooms for relatives from Uttarakhand.
          </li>
          <li>
            <strong>2 weeks before:</strong> confirm the menu per function,
            loudspeaker permission, any bar permit and the dhuliarghya
            platform.
          </li>
          <li>
            <strong>Wedding week:</strong> suwal pathai at home; walk the site
            with the décor team and caterer.
          </li>
          <li>
            <strong>After:</strong> griha pravesh at the groom&apos;s home,
            then register the marriage.
          </li>
        </ol>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery
          company that helps families book farmhouses, villas and venues for
          weddings and functions such as the haldi, baraat and reception. Our{" "}
          <Link
            href="/blogs/baraat-at-farmhouse-wedding-delhi-ncr"
            className={linkClass}
          >
            baraat at a farmhouse guide
          </Link>{" "}
          helps with band timing and the route, and our{" "}
          <Link
            href="/blogs/winter-wedding-farmhouse-delhi-ncr"
            className={linkClass}
          >
            winter wedding guide
          </Link>{" "}
          covers heaters and fog plans for guests driving in from the hills.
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
            Find a Farmhouse for Your Pahadi Wedding
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Share your date, lagna time, guest count and functions. Effortless
            Events can shortlist farmhouses across Delhi NCR with a covered
            mandap, space for the dhuliarghya welcome, a kitchen for your
            Pahadi cook and rooms for both families.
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
