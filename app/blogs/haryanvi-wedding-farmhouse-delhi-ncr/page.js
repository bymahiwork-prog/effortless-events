import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Haryanvi Wedding at a Farmhouse in Delhi NCR: Rituals & Cost",

  description:
    "Planning a Haryanvi or Jat wedding at a Delhi NCR farmhouse? Bann to vidaai mapped to venue days, 2026–27 dates, the desi menu, new wedding rules and cost.",

  keywords: [
    "Haryanvi wedding at farmhouse Delhi NCR",
    "Haryanvi wedding rituals in order",
    "Jat wedding rituals",
    "Bann ceremony Haryanvi wedding",
    "How many days is a Haryanvi wedding",
    "Haryanvi wedding food menu",
    "Haryanvi wedding cost Delhi",
  ],

  alternates: { canonical: "/blogs/haryanvi-wedding-farmhouse-delhi-ncr" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Haryanvi Wedding at a Farmhouse in Delhi NCR: Rituals & Cost",
    description:
      "How to host a Haryanvi or Jat wedding at a Delhi NCR farmhouse: sagai, bann, jakdi, bhaat, baraat, dwar rokai, pheras and vidaai mapped to venue days, 2026–27 dates, the desi menu, khap and community wedding rules, the 10 PM limit and cost estimates by guest count.",
    images: ["/decoration-1.webp"],
  },
};

const faqs = [
  {
    q: "What are the rituals of a Haryanvi wedding in order?",
    a: "A common order is sagai and misri, the bhaat invitation to the maternal uncle, bann with tael chadhana and batna, jakdi song nights, mehendi, the bhaat itself, then on the wedding day the baraat, dwar puja and dwar rokai, jaimala, gotra puja, kanyadaan, saat phere and sindoor, and finally vidaai and griha pravesh. Villages and communities vary the order, so confirm it with your family elders and priest.",
  },
  {
    q: "How many days is a Haryanvi wedding?",
    a: "Traditionally the build-up runs for about five days of bann at home, with bhaat invited around ten days before, according to Sahapedia's account of Jat weddings. In Delhi NCR most families now keep the bann at home and book a farmhouse for one or two days: a mehendi and bhaat day, then the wedding day, with vidaai the next morning.",
  },
  {
    q: "What is bann in a Haryanvi wedding?",
    a: "Bann is the pre-wedding period, often five days, when the bride or groom stays at home and relatives take turns to host the family for dinner. It starts with tael chadhana, where women apply mustard oil, henna, curd and turmeric with blades of grass while singing, and batna (ubtan) is applied daily until the wedding.",
  },
  {
    q: "What is dwar rokai in a Haryanvi wedding?",
    a: "Dwar rokai is when the bride's brothers and cousins block the entrance and ask the groom for money before letting the baraat in, after the bride's mother welcomes him with aarti and tilak at the dwar puja. At a farmhouse it happens at the main gate or a decorated entry arch.",
  },
  {
    q: "What food is served at a Haryanvi wedding?",
    a: "Popular dishes include kadhi pakora, bajra khichdi, sarson ka saag with makki ki roti in winter, aloo puri, churma, halwa and kheer, with lassi as a welcome drink. Many village weddings still serve in a seated pangat; in Delhi NCR families often add a pangat-style desi counter to a regular buffet.",
  },
  {
    q: "Are DJs and liquor banned at Haryanvi weddings?",
    a: "There is no state-wide ban, but several community panchayats in Haryana have passed resolutions against DJs, liquor and celebratory firing at weddings, such as the Phogat khap in Dadri (2020) and a Gurjar mahapanchayat in Rewari (2025). Separately, amplified music outdoors is not allowed between 10 PM and 6 AM, and celebratory firing is a criminal offence.",
  },
  {
    q: "How much does a Haryanvi wedding at a farmhouse cost in Delhi NCR?",
    a: "As a rough late-2026 planning estimate, a 300-guest Haryanvi wedding day at a Delhi NCR farmhouse often totals about ₹8–18 lakh for venue and food, décor, dhol and DJ, photography, heaters and the priest, before clothes, jewellery and gifts. A mehendi and bhaat day adds roughly ₹2–5 lakh.",
  },
];

const rituals = [
  ["Sagai and misri", "Families agree the match; jewellery or a ring, sweets and misri are exchanged; Jat families often exchange shawls between elders", "Weeks earlier; home or a farmhouse lunch"],
  ["Bhaat nyotna", "The mother invites her brother's family to bring the bhaat", "About 10 days before; at the maternal home"],
  ["Bann and tael chadhana", "Oil, henna, curd and turmeric applied with grass, feet to head, while women sing; relatives host dinners each evening", "About 5 days before; at home"],
  ["Batna (ubtan)", "Barley flour, turmeric and mustard oil paste applied by the women", "Daily during bann, or one haldi morning on the farmhouse lawn"],
  ["Jakdi and women's songs", "Neighbourhood women sing and dance late into the night", "Nights at home; a final evening at the farmhouse ending by 10 PM outdoors"],
  ["Mehendi", "Women-only evening for the bride; folk songs", "Day 1 evening at the farmhouse"],
  ["Bhaat (mayra)", "The maternal uncle's family arrives with clothes, jewellery and shagun and is welcomed by the sister", "Day 1 afternoon or wedding-day lunch"],
  ["Ratjaga", "Family stays up singing and telling folk tales on the last night", "Indoor hall after 10 PM, without speakers"],
  ["Baraat (ghudchadi)", "Groom rides a decorated mare, led by dhol or a brass band", "Wedding day, arriving 6–7 PM"],
  ["Dwar puja and dwar rokai", "Bride's mother does aarti and tilak; her brothers block the gate for neg", "At the main gate"],
  ["Jaimala", "Garland exchange, with cousins lifting the couple", "On the lawn stage, before dinner"],
  ["Gotra puja and kanyadaan", "Priest confirms both gotras; father gives the bride away with the mama beside him", "In the covered mandap at the muhurat"],
  ["Saat phere and sindoor", "Seven rounds of the fire with vows, then sindoor", "In the mandap, heaters on"],
  ["Patda pherna", "Bride turns over a low wooden stool to mark her new role", "In the mandap after the pheras"],
  ["Vidaai", "Bride throws rice behind her and leaves; women sing farewell songs", "Next morning, before checkout"],
  ["Griha pravesh, munh dikhai, pag phera", "Welcome at the groom's home, elders unveil and bless the bride, first return visit", "At home after the wedding"],
];

const dates = [
  ["December 2026", "2, 3, 4, 5, 6, 11, 12 Dec", "Sat 5, Sun 6, Sat 12 Dec"],
  ["January 2027", "15, 18, 19, 20, 24, 26, 27, 30, 31 Jan", "Sun 24, Sat 30, Sun 31 Jan"],
  ["February 2027", "2, 3, 9, 10, 11, 14, 15, 21, 22, 25, 26, 27, 28 Feb", "Sun 14, Sun 21, Sat 27, Sun 28 Feb"],
];

const reforms = [
  ["Phogat khap, Dadri (Swarajya, Jan 2020)", "No liquor, no DJ after 10 PM, no celebratory firing; weddings to be completed by 10 PM"],
  ["Sarv Jatiya Athgama khap, Charkhi Dadri (ThePrint, Dec 2024)", "Celebratory firing banned after a 13-year-old girl was killed during a baraat; fine, police report and social boycott for offenders"],
  ["Gurjar mahapanchayat, Rewari (Tribune, Mar 2025)", "No DJ and no liquor at weddings"],
  ["Vaishya Agrawal mahapanchayat, Palwal (ThePrint, Nov 2026)", "No DJ, no liquor stalls, 300–400 guests, 21–31 dishes, digital invites and day-time pheras"],
];

const costs = [
  ["Farmhouse rent (per day)", "₹1.5–5 lakh", "Higher on Saturdays in December and February"],
  ["Catering (per plate)", "₹900–2,200", "Desi or pangat counters can cost less than a multi-cuisine buffet"],
  ["Mandap, stage and décor", "₹80,000–3.5 lakh", "Mandap, jaimala stage, entry gate for dwar rokai"],
  ["Mehendi and bhaat setup", "₹30,000–1 lakh", "Seating, floor mattresses for women's songs, marigold backdrop"],
  ["Dhol, band and mare", "₹25,000–1 lakh", "Depends on band size, hours and the ghodi"],
  ["DJ and sound", "₹30,000–1 lakh", "Must finish outdoors by 10 PM"],
  ["Photography and video", "₹1–3 lakh", "Two days of coverage"],
  ["Priest and samagri", "₹11,000–41,000", "Both families' pujas"],
  ["Heaters and lighting", "₹30,000–1.5 lakh", "Patio heaters, warm lighting, power backup"],
];

const totals = [
  ["150 guests", "₹5–10 lakh", "₹1.5–3 lakh"],
  ["300 guests", "₹8–18 lakh", "₹2–5 lakh"],
  ["500 guests", "₹13–28 lakh", "₹3–7 lakh"],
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
        slug="haryanvi-wedding-farmhouse-delhi-ncr"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-11-29"
      />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/decoration-1.webp"
          width={800}
          height={989}
          fetchPriority="high"
          decoding="async"
          alt="Haryanvi wedding at a farmhouse in Delhi NCR: a green lawn under string lights with a white floral stage and rows of chairs set for the jaimala"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Haryanvi Wedding at a Farmhouse in Delhi NCR: Jat Rituals, Dates,
          Rules and Cost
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
          Planning a Haryanvi wedding at a farmhouse in Delhi NCR? Gurgaon,
          Faridabad, Sonipat, Bahadurgarh and Palwal are all in Haryana, and
          many of Delhi&apos;s own villages, from Najafgarh to Narela, have deep
          Haryanvi and Jat roots. Families that once held the whole wedding in
          the village chaupal or the home courtyard now often keep the bann at
          home and book a farmhouse for the bhaat, baraat and pheras. This
          guide maps each Haryanvi ritual to a farmhouse slot and covers
          2026–27 dates, the new community rules on DJs, liquor and guest
          numbers, a two-day plan, the desi menu, cost estimates and a
          checklist.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For a Haryanvi or Jat wedding in Delhi NCR, keep the sagai, bann
            and jakdi nights at home and book a farmhouse for two days: mehendi
            and the bhaat on day one, then the baraat, dwar rokai, jaimala and
            pheras on day two, with vidaai the next morning. Budget roughly
            ₹8–18 lakh for 300 guests, and finish the baraat and DJ by 10 PM.
          </p>
        </div>

        {/* =====================================================
            AT A GLANCE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Haryanvi Wedding at a Farmhouse: At a Glance
        </h2>

        <Table
          head={["Item", "What to plan for"]}
          rows={[
            ["Booking length", "2 days plus 1 night for most families; 1 day if mehendi and bhaat stay at home"],
            ["Functions at the farmhouse", "Mehendi, bhaat, a last jakdi evening, baraat, dwar puja and dwar rokai, jaimala, dinner, gotra puja, kanyadaan, pheras, vidaai"],
            ["Usually at home", "Sagai, bhaat nyotna, bann with tael chadhana and batna, most jakdi nights, griha pravesh, munh dikhai, pag phera"],
            ["Dates this season", "Early December 2026, then 15 January to February 2027"],
            ["Must-have spaces", "A wide gate for the mare and dwar rokai, a covered mandap with a safe havan spot, floor seating for women's songs, a kitchen for a desi caterer, heated rooms"],
            ["Rules to plan around", "Outdoor music off by 10 PM, no firecrackers in Delhi-NCR, no celebratory firing, a liquor permit if there is a bar"],
            ["Cost (estimate)", "About ₹8–18 lakh for a 300-guest wedding day"],
          ]}
        />

        {/* =====================================================
            RITUALS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Are the Rituals of a Haryanvi Wedding, in Order?
        </h2>

        <p className="mb-8">
          A Haryanvi wedding runs from the sagai and the bhaat invitation to
          the bann, jakdi nights and bhaat, then the baraat, dwar rokai,
          kanyadaan and pheras, and ends with the vidaai. The order below draws
          on{" "}
          <ExtLink href="https://www.sahapedia.org/jat-haryanvi-marriage-rituals-and-songs">
            Sahapedia&apos;s essay on Jat Haryanvi marriage rituals and songs
          </ExtLink>
          ,{" "}
          <ExtLink href="https://www.azafashions.com/blog/haryana-wedding-ceremonies-traditions-rituals-guide-2026/">
            Aza Fashions&apos; 2026 Haryana wedding guide
          </ExtLink>{" "}
          and{" "}
          <ExtLink href="https://www.perniaspopupshop.com/wedding-encyclopedia/haryana/wedding">
            Pernia&apos;s Haryana wedding encyclopedia
          </ExtLink>
          . The three disagree in places, and Sahapedia itself stresses that
          songs and customs change from village to village, so use this as a
          planning map and let your elders and priest settle the details.
        </p>

        <Table head={["Ritual", "What happens", "Farmhouse slot"]} rows={rituals} />

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          How Many Days Is a Haryanvi Wedding?
        </h3>

        <p className="mb-8">
          Traditionally, the wedding takes over the family for well over a
          week. Sahapedia describes the bhaat invitation going out about ten
          days before and a five-day bann at home, when relatives host the
          family for dinner each evening. Pernia instead lists a shorter ban
          baithana with banori and ratjaga on the last day, and gives pag phera
          as the day after the wedding, where Aza says three to seven days
          after. In practice, most Delhi NCR families now do the bann at home
          and book the farmhouse for the last one or two days, when the guest
          list jumps from close family to the whole biradari.
        </p>

        <h3 className="text-black text-2xl font-semibold mt-8 mb-4">
          Where Does the Bhaat Fit at a Farmhouse?
        </h3>

        <p className="mb-8">
          The bhaat, when the mother&apos;s brother and his family arrive with
          clothes, jewellery and shagun, is one of the most emotional moments of
          a Haryanvi wedding, with its own songs about the brother and sister.
          At a farmhouse it works best as a daytime function on day one or a
          lunch on the wedding day: set a welcome spot near the entrance for the
          sister&apos;s tilak and aarti, and a display table for the gifts. Our{" "}
          <Link
            href="/blogs/bhaat-mayra-ceremony-farmhouse-delhi-ncr"
            className={linkClass}
          >
            bhaat (mayra) ceremony guide
          </Link>{" "}
          covers the invitation, the gift list and costs in detail.
        </p>

        {/* =====================================================
            RULES AND REFORMS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Are DJs, Liquor and Late-Night Pheras Being Banned at Haryanvi
          Weddings?
        </h2>

        <p className="mb-6">
          There is no state-wide ban on DJs or liquor at weddings, but several
          caste and village panchayats in Haryana have passed their own wedding
          rules, and the latest one came this month. These are community
          resolutions, not laws, and they apply only to the villages or
          communities that adopted them, but many families follow them, so ask
          both sides early.
        </p>

        <Table head={["Who and when", "What they asked for"]} rows={reforms} />

        <p className="mb-8">
          Sources:{" "}
          <ExtLink href="https://swarajyamag.com/amp/story/insta/khap-panchayat-in-haryanas-dadri-bans-liquor-consumption-celebratory-firing-and-djs-post-10-pm-in-marriages">
            Swarajya
          </ExtLink>
          ,{" "}
          <ExtLink href="https://theprint.in/india/khap-in-charkhi-dadri-bans-celebratory-firing-offenders-to-face-fine-police-action-social-boycott/2405540">
            ThePrint (Charkhi Dadri)
          </ExtLink>
          ,{" "}
          <ExtLink href="https://www.tribuneindia.com/news/haryana/gurjar-community-panchayat-decides-to-ban-dj-liquor-at-weddings-in-rewari/amp">
            The Tribune
          </ExtLink>{" "}
          and{" "}
          <ExtLink href="https://theprint.in/india/no-dj-no-liquor-no-pre-wedding-shoot-agrawal-mahapanchayat-frames-8-rules-for-couples/3089496/">
            ThePrint (Palwal, 3 November 2026)
          </ExtLink>
          . The Palwal meeting was attended by families from Faridabad,
          Gurugram and Delhi, and its push for day-time pheras matches a
          wider trend; our{" "}
          <Link href="/blogs/day-wedding-farmhouse-delhi-ncr" className={linkClass}>
            day wedding at a farmhouse guide
          </Link>{" "}
          lists the fully daytime muhurats this season. Whatever your community
          decides, a farmhouse makes a &quot;dry&quot; or DJ-free wedding easy:
          dhol, a folk singer or a ragni group can carry the baraat and the
          evening without a sound system.
        </p>

        {/* =====================================================
            DATES
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Are the Haryanvi Wedding Dates in 2026–27?
        </h2>

        <p className="mb-8">
          Haryanvi families fix the date with their own pandit, so general lists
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
          . Confirm your date with your pandit before you pay a farmhouse
          advance. Weekend dates in late January and February fill first in
          Gurgaon, Faridabad and on Sohna Road, so families aiming for those
          should be shortlisting now.
        </p>

        {/* =====================================================
            SAMPLE PLAN
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Does a Two-Day Haryanvi Wedding at a Farmhouse Look Like?
        </h2>

        <p className="mb-6">
          This sample plan assumes a winter wedding with an early-evening
          baraat and pheras soon after dinner. Shift it if your pandit gives a
          different muhurat, or move the pheras into the afternoon for a day
          wedding.
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li>
            <strong>Day 1, 10 AM:</strong> check-in; décor team sets the
            mehendi area and starts the mandap and gate.
          </li>
          <li>
            <strong>Day 1, 12–3 PM:</strong> bhaat: the mama&apos;s family
            arrives, tilak and aarti at the entrance, gifts displayed, then a
            desi lunch.
          </li>
          <li>
            <strong>Day 1, 3–6 PM:</strong> mehendi on a sunny lawn with
            women&apos;s songs and dholak.
          </li>
          <li>
            <strong>Day 1, 7–9:45 PM:</strong> a last jakdi and family dance
            evening; amplified music ends by 10 PM.
          </li>
          <li>
            <strong>Day 1, after 10 PM:</strong> ratjaga indoors with songs
            and stories, no speakers.
          </li>
          <li>
            <strong>Day 2, morning:</strong> rest, ghara puja or batna if your
            family keeps it, final décor.
          </li>
          <li>
            <strong>Day 2, 6–7 PM:</strong> baraat arrives with dhol and the
            groom on the mare; dwar puja and dwar rokai at the gate.
          </li>
          <li>
            <strong>Day 2, 7–9:45 PM:</strong> jaimala, photos and dinner; band
            and DJ finish before 10 PM.
          </li>
          <li>
            <strong>Day 2, 10 PM onwards:</strong> gotra puja, kanyadaan, saat
            phere, sindoor and patda pherna in the covered mandap with heaters
            on.
          </li>
          <li>
            <strong>Day 3, 8–10 AM:</strong> breakfast, vidaai and checkout.
          </li>
        </ol>

        {/* =====================================================
            MENU
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Food Is Served at a Haryanvi Wedding?
        </h2>

        <p className="mb-6">
          A Haryanvi wedding menu is hearty, ghee-rich and mostly vegetarian.{" "}
          <ExtLink href="https://www.azafashions.com/blog/haryana-wedding-ceremonies-traditions-rituals-guide-2026/">
            Aza&apos;s guide
          </ExtLink>{" "}
          lists kadhi pakora, bajra khichdi, sarson ka saag with makki ki roti,
          aloo puri, churma, halwa and kheer, with lassi to welcome guests, and
          notes that village weddings are often served in a seated pangat.
          Most Delhi NCR caterers can cook these, but book a tasting, and check
          that the farmhouse allows an outside halwai if you have a trusted
          one from your village.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>
            <strong>Bhaat lunch:</strong> kadhi pakora, aloo puri, bajra
            khichdi with ghee and shakkar, and kheer.
          </li>
          <li>
            <strong>Mehendi and jakdi evening:</strong> chai, pakode and a hot
            jalebi or gulgule counter for the cold.
          </li>
          <li>
            <strong>Wedding dinner:</strong> a regular North Indian spread with
            a desi corner: sarson ka saag, makki ki roti with white butter,
            churma and halwa.
          </li>
          <li>
            <strong>Welcome drink:</strong> lassi or hot milk with jaggery on
            a cold night.
          </li>
          <li>
            <strong>Pangat option:</strong> floor or low-table seating for
            elders, served by family members, alongside the buffet.
          </li>
        </ul>

        {/* =====================================================
            COST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does a Haryanvi Wedding at a Farmhouse Cost in Delhi NCR?
        </h2>

        <p className="mb-8">
          A 300-guest Haryanvi wedding day at a Delhi NCR farmhouse often costs
          about ₹8–18 lakh as a rough late-2026 estimate. Haryanvi guest lists
          tend to be large because the whole extended family and village are
          invited. The figures below are our planning estimates, not quotes;
          your final cost depends on the date, area, guest count and menu.
        </p>

        <Table
          head={["Item", "Typical range (estimate)", "Notes"]}
          rows={costs}
        />

        <Table
          head={["Guests", "Wedding day (estimate)", "Add a mehendi and bhaat day (estimate)"]}
          rows={totals}
        />

        <p className="mb-8">
          Not included above: outfits, jewellery, the bhaat gifts, shagun, a bar
          and rooms for relatives from the village. If you plan a bar, Delhi
          farmhouses need a P-10 permit, which the{" "}
          <ExtLink href="https://excise.delhi.gov.in/sites/default/files/Excise/circulars-orders/special_camp_p-10.pdf">
            Delhi Excise notice dated 22 October 2026
          </ExtLink>{" "}
          sets at ₹15,000 per event, while Gurgaon, Faridabad and Sonipat
          farmhouses follow Haryana&apos;s own permit (ask the owner and the
          district excise office). Our{" "}
          <Link
            href="/blogs/farmhouse-wedding-cost-delhi-ncr"
            className={linkClass}
          >
            farmhouse wedding cost guide
          </Link>{" "}
          breaks down per-plate and rent quotes in more detail.
        </p>

        {/* =====================================================
            LEGAL RULES
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Rules Apply to a Farmhouse Wedding in Delhi NCR This Winter?
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>
            <strong>Music by 10 PM:</strong> under the Noise Pollution Rules,
            loudspeakers outdoors are not allowed between 10 PM and 6 AM.{" "}
            <ExtLink href="https://www.indiatvnews.com/delhi/delhi-police-tightens-loudspeaker-rules-prior-permission-mandatory-fines-up-to-rs-1-lakh-for-violations-check-full-details-2025-04-17-985918">
              India TV&apos;s April 2025 report
            </ExtLink>{" "}
            says Delhi Police also need prior permission for loudspeakers, and
            Haryana districts have issued their own orders, such as{" "}
            <ExtLink href="https://www.patrika.com/national-news/ban-on-playing-dj-after-10-pm-at-weddings-and-other-functions-in-haryana-8559089/">
              Sirsa&apos;s October 2023 ban on DJs from 10 PM to 6 AM
            </ExtLink>{" "}
            at wedding venues.
          </li>
          <li>
            <strong>No celebratory firing:</strong> firing in the air at a
            baraat is a criminal offence under the Arms Act, and it has killed
            guests, including the Charkhi Dadri case above. Tell both families
            and the farmhouse manager that no weapons are allowed at the venue.
          </li>
          <li>
            <strong>No firecrackers:</strong> the Supreme Court{" "}
            <ExtLink href="https://www.scconline.com/blog/post/2026/11/04/supreme-court-green-crackers-delhi-ncr-diwali-2026/">
              restored the firecracker ban in Delhi-NCR from 9 November 2026
            </ExtLink>
            , which covers Gurgaon, Faridabad and Sonipat too.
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
            <strong>Gifts, not dowry:</strong> bhaat and other gifts should be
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
            Is the gate and driveway wide enough for a mare, a band and the dwar
            rokai crowd?
          </li>
          <li>
            Is a havan fire allowed in the mandap, and is the mandap covered for
            a foggy night?
          </li>
          <li>
            Are outside halwais allowed, and is there a kitchen or cooking space
            for a desi menu and pangat service?
          </li>
          <li>
            Is there an indoor hall where women can sing after 10 PM without
            disturbing neighbours?
          </li>
          <li>
            Does the owner have a written no-weapons, no-firing rule, and who
            handles security at the gate?
          </li>
          <li>
            How many heated rooms are there, and can both families stay
            overnight?
          </li>
          <li>
            Is there an overtime charge if the pheras run past midnight, and
            what is the checkout time after the vidaai?
          </li>
        </ol>

        {/* =====================================================
            CHECKLIST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Haryanvi Wedding Checklist for a Farmhouse
        </h2>

        <ol className="list-decimal pl-8 space-y-3 mb-10">
          <li>
            <strong>8–10 weeks before:</strong> fix the date with your pandit,
            agree guest numbers and any community rules (DJ, bar, day pheras)
            with the other family, and book the farmhouse.
          </li>
          <li>
            <strong>6–8 weeks before:</strong> book the caterer with a tasting,
            dhol and band, the mare, décor, photographer and mehendi artist.
          </li>
          <li>
            <strong>4 weeks before:</strong> sagai if not done; send
            invitations; book rooms for village relatives.
          </li>
          <li>
            <strong>About 10 days before:</strong> bhaat nyotna to the maternal
            uncle&apos;s family.
          </li>
          <li>
            <strong>About 5 days before:</strong> bann begins at home with tael
            chadhana; plan which relatives host each dinner.
          </li>
          <li>
            <strong>2 weeks to 1 week before:</strong> confirm the menu per
            function, loudspeaker permission, any bar permit and the no-firing
            rule with security.
          </li>
          <li>
            <strong>After:</strong> griha pravesh and munh dikhai at the
            groom&apos;s home, then register the marriage.
          </li>
        </ol>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery
          company that helps families book farmhouses, villas and venues for
          weddings and functions such as the bhaat, baraat and reception. Our{" "}
          <Link
            href="/blogs/baraat-at-farmhouse-wedding-delhi-ncr"
            className={linkClass}
          >
            baraat at a farmhouse guide
          </Link>{" "}
          helps with band timing, the mare and the route, and our{" "}
          <Link
            href="/blogs/farmhouse-in-bahadurgarh-for-party"
            className={linkClass}
          >
            Bahadurgarh farmhouse guide
          </Link>{" "}
          compares venues on the Rohtak Road side for families from Jhajjar and
          Rohtak.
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
            Find a Farmhouse for Your Haryanvi Wedding
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Share your date, muhurat, guest count and functions. Effortless
            Events can shortlist farmhouses across Delhi NCR with a wide gate
            for the baraat, a covered mandap, a kitchen for your halwai and
            rooms for both families.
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
