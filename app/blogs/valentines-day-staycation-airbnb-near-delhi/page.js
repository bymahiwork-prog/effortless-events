import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Valentine's Day Staycation Near Delhi: Airbnb Guide 2027",

  description:
    "Planning a Valentine's Day staycation near Delhi? Compare Airbnb stay types, 2027 dates and costs, décor rules and cancellation cut-offs before you book.",

  keywords: [
    "Valentine's Day staycation near Delhi",
    "Valentine's Day Airbnb Delhi",
    "Valentine's weekend getaway near Delhi",
    "romantic Airbnb in Gurgaon for couples",
    "Valentine's Day stay for couples Delhi NCR",
    "can you decorate an Airbnb for Valentine's Day",
    "Airbnb or hotel for Valentine's Day Delhi",
  ],

  alternates: { canonical: "/blogs/valentines-day-staycation-airbnb-near-delhi" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Valentine's Day Staycation Near Delhi: Airbnb Guide 2027",

    description:
      "Valentine's Day 2027 falls on a Sunday. Which Airbnb suits your plan, what a night costs, the décor and cancellation rules and when to book in Delhi NCR.",

    images: ["/farm-58.webp"],
  },
};

const faqs = [
  {
    q: "When is Valentine's Day 2027, and which night is hardest to book?",
    a: "Valentine's Day 2027 falls on Sunday 14 February, so Saturday 13 February is the hardest night to book near Delhi, followed by Friday 12 February. Sunday night is often easier and cheaper because most couples check out on Sunday or work on Monday.",
  },
  {
    q: "What are the best Airbnb options near Delhi for Valentine's Day?",
    a: "It depends on the plan. A South Delhi or Gurgaon studio suits a city date night, a jacuzzi suite or home theatre flat suits a night in, and a farm stay or private pool villa on Sohna Road, the Aravalli side, Chhatarpur or Noida Sector 135 suits couples who want privacy and a lawn. Weekend spots such as Neemrana are 2–3 hours away.",
  },
  {
    q: "How much does a Valentine's Day staycation near Delhi cost?",
    a: "As a rough estimate, a city studio on Valentine's weekend costs ₹4,000–₹10,000 a night, a jacuzzi suite ₹7,000–₹15,000 and a private pool villa ₹18,000–₹50,000, before Airbnb fees and taxes. Room décor usually adds ₹2,000–₹8,000. Prices are often higher on Saturday 13 February.",
  },
  {
    q: "Can you decorate an Airbnb for Valentine's Day?",
    a: "Usually yes, if the host agrees. Ask before booking, avoid tape on walls, real flames near curtains, confetti and loose glitter, and agree any decorator visit and cleaning charge in the Airbnb chat. House rules shown at booking apply, and stains or damage can lead to a claim.",
  },
  {
    q: "Can unmarried couples book an Airbnb near Delhi for Valentine's Day?",
    a: "Generally yes. No law in India bars unmarried adult couples from staying together, but each host sets ID rules, and some refuse local IDs. Book an entire place, read the house rules and ask about ID in the Airbnb chat before you pay.",
  },
  {
    q: "Is an Airbnb or a hotel better for Valentine's Day near Delhi?",
    a: "An Airbnb gives more privacy, a whole space and freedom to decorate or cook, which suits a surprise or a quiet night in. A hotel gives a restaurant, room service, a spa and staff on call, and its Valentine's packages often bundle dinner. Pick an Airbnb for privacy and a hotel for service.",
  },
  {
    q: "How early should you book a Valentine's Day Airbnb near Delhi?",
    a: "Aim for three to six weeks ahead, so by mid-January 2027 for Saturday 13 February. February is also a busy wedding month in Delhi NCR, and Thursday 11 February is Basant Panchami, so villas and farm stays near wedding venues fill early.",
  },
];

const cell = "border border-gray-300 p-4";

function Table({ headers, rows }) {
  return (
    <div className="overflow-x-auto mb-8">
      <table className="w-full border-collapse border border-gray-300 text-base md:text-lg">
        <thead>
          <tr className="bg-gray-100">
            {headers.map((h) => (
              <th key={h} className={`${cell} text-left`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((c, i) => (
                <td
                  key={i}
                  className={i === 0 ? `${cell} font-semibold text-black` : cell}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const glanceRows = [
  ["Valentine's Day 2027", "Sunday 14 February; Saturday 13 February is the peak night"],
  ["Easier nights", "Friday 12 February or Sunday 14 February; any weeknight before"],
  ["Stay types", "City studio, jacuzzi suite, home theatre flat, farm stay or pool villa, weekend spot 2–3 hours away"],
  ["Rough Valentine's-weekend night rate (estimate)", "₹4,000–₹10,000 studio; ₹7,000–₹15,000 jacuzzi suite; ₹18,000–₹50,000 pool villa"],
  ["Book by", "Mid-January 2027 for the Saturday; earlier for villas"],
  ["Cancellation cut-off to know", "Firm policy: full refund only until 14 January for a 13 February check-in"],
  ["Three checks before paying", "Décor allowed and cleaning charge; ID and couple rules; heating and hot water"],
];

const typeRows = [
  [
    "City studio or 1BHK (South Delhi, Gurgaon, Noida)",
    "Dinner out, then a quiet night",
    "No driving after dinner; near restaurants",
    "Society gate rules; noise; décor allowed",
  ],
  [
    "Jacuzzi or bathtub suite",
    "A night in with a long soak",
    "Warm, private, feels special in February",
    "Which tub it is; geyser; cleaning between guests",
  ],
  [
    "Home theatre or projector flat",
    "Movie night, food delivery",
    "Cheaper than a villa; easy to decorate",
    "Screen and sound working; streaming logins",
  ],
  [
    "Farm stay or private pool villa (Sohna Road, Aravallis, Chhatarpur, Noida Sector 135)",
    "Privacy, lawn, bonfire-style dinner, surprise set-up",
    "Whole property to yourselves",
    "Caretaker; heating; pool heated or not; guest cap",
  ],
  [
    "Weekend spot 2–3 hours away (Neemrana, Alwar side, Murthal)",
    "Two nights away from the city",
    "Feels like a trip without flying",
    "Drive time in fog; food options; check-in hours",
  ],
];

const costRows = [
  ["Studio or 1BHK in South Delhi, Gurgaon or Noida", "₹2,500–₹6,000", "₹4,000–₹10,000"],
  ["Suite with a jacuzzi or bathtub", "₹4,000–₹9,000", "₹7,000–₹15,000"],
  ["Flat with a home theatre or projector", "₹3,500–₹8,000", "₹6,000–₹12,000"],
  ["Small farm stay (1–2 bedrooms)", "₹6,000–₹15,000", "₹10,000–₹25,000"],
  ["Private pool villa (pool may be unheated)", "₹12,000–₹35,000", "₹18,000–₹50,000"],
  ["Room décor (balloons, petals, LED candles, lights)", "₹1,500–₹5,000", "₹2,000–₹8,000"],
  ["Private chef or home-cooked dinner for two", "₹2,500–₹7,000", "₹3,500–₹10,000"],
];

const compareRows = [
  ["Privacy", "Whole flat or villa to yourselves", "Shared corridors, lobby and restaurant"],
  ["Décor and surprises", "Possible with host approval; you or a decorator set up", "Hotel often sells a package and sets up for you"],
  ["Food", "Kitchen, delivery or a private cook", "Restaurant and room service"],
  ["Staff on call", "Host or caretaker by phone", "Front desk all night"],
  ["Valentine's extras", "Pool, lawn, jacuzzi, projector depending on listing", "Spa, set dinner, cake, late checkout in packages"],
  ["Couple and ID rules", "Set by each host; read before booking", "Set by each hotel; many ask for non-local ID"],
  ["Refund rules", "The listing's Airbnb cancellation policy", "The rate you book (flexible or non-refundable)"],
];

const cutoffRows = [
  ["Flexible", "Until 24 hours before check-in (Friday 12 Feb)", "After that, the first night is not refunded"],
  ["Moderate", "Until Monday 8 February", "After that, one night plus half of the remaining nights are kept"],
  ["Limited", "Until Saturday 30 January", "50% refund until Saturday 6 February; none after"],
  ["Firm", "Until Thursday 14 January", "50% refund until Saturday 6 February; none after"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="valentines-day-staycation-airbnb-near-delhi"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-18"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/farm-58.webp"
          width={750}
          height={500}
          fetchPriority="high"
          decoding="async"
          alt="Valentine's Day staycation near Delhi: a modern two-storey villa with a private pool, wooden deck and glass balconies lit up at dusk"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Valentine&apos;s Day Staycation Near Delhi: How to Book the Right Airbnb for 2027
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          A Valentine&apos;s Day staycation near Delhi is how many couples now celebrate: one or two nights in a private flat, a jacuzzi suite or a pool villa, without flights or a long drive. Valentine&apos;s Day 2027 falls on a Sunday, which squeezes demand into one weekend. This guide compares the Airbnb stay types around Delhi NCR, what a night costs, the décor and ID rules, the cancellation cut-offs for that weekend and a simple plan.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For Valentine&apos;s Day 2027 (Sunday 14 February), book an entire
            Airbnb near Delhi by mid-January: a South Delhi or Gurgaon studio
            for a date night, a jacuzzi or home theatre flat for a night in,
            or a farm stay or pool villa for privacy. Saturday 13 February is
            the peak night. Confirm décor, ID rules, heating and the
            cancellation cut-off.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Valentine&apos;s Day Staycation Near Delhi at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Night rates marked as estimates are rough planning figures for February 2027, not quotes. Airbnb rules are linked to Airbnb&apos;s Help Centre or newsroom, and demand and price figures are linked to the reports they come from.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Is Valentine&apos;s Day 2027, and Which Nights Fill First?
        </h2>

        <p className="mb-6">
          Valentine&apos;s Day 2027 is on Sunday 14 February. Most couples want the Saturday night (13 February), so that is the night that sells out and costs most. Friday 12 February is the next choice, and Sunday night is usually the easiest because many people work on Monday.
        </p>

        <p className="mb-6">
          Demand for that weekend has grown in recent years. Airbnb said in <a href="https://news.airbnb.com/en-in/indian-solo-travelers-take-the-spotlight-this-valentines-day-weekend/" target="_blank" rel="noopener noreferrer" className="underline">February 2025</a> that searches by Indian guests travelling as a pair for the Valentine&apos;s weekend were up more than 60% on the year before. For 2026, <a href="https://indiantelevision.com/mam/agra-up-2000-jaisalmer-1400-valentines-weekend-hotel-bookings-jump-175-per-cent/" target="_blank" rel="noopener noreferrer" className="underline">Adara data reported on 7 February 2026</a> put Valentine&apos;s weekend hotel bookings up 58% year on year, with couples stretching the weekend into short staycations, and <a href="https://curlytales.com/india/trending/v-day-short-trips-steal-spotlight-with-flight-surge-rise-in-hotel-bookings/" target="_blank" rel="noopener noreferrer" className="underline">Scapia data in Curly Tales</a> showed hotel bookings up 68%, with Delhi among couples&apos; destinations.
        </p>

        <p className="mb-8">
          Delhi NCR has an extra squeeze: February is wedding season. Thursday 11 February 2027 is Basant Panchami, a popular wedding date, and hotels told <a href="https://www.siasat.com/hotels-see-strong-wedding-demand-bookings-extend-into-2027-3552072/" target="_blank" rel="noopener noreferrer" className="underline">PTI in October 2026</a> that February was already almost blocked for weddings. Farm stays and villas near wedding belts can be taken by wedding guests the same weekend, so book early.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Kind of Airbnb Suits Your Valentine&apos;s Plan?
        </h2>

        <p className="mb-6">
          Start with what you want to do, not the photos. Five stay types cover most couples&apos; plans around Delhi:
        </p>

        <Table
          headers={["Stay type", "Best for", "Why it works", "Check before booking"]}
          rows={typeRows}
        />

        <p className="mb-8">
          If a warm soak is the point, our guide to an <Link href="/blogs/airbnb-with-jacuzzi-delhi" className="underline">Airbnb with a jacuzzi in Delhi NCR</Link> explains the difference between a jets bathtub and a real hot tub. For a film and food night, see our guide to an <Link href="/blogs/airbnb-with-home-theatre-delhi" className="underline">Airbnb with a home theatre in Delhi NCR</Link>. In mid-February, most outdoor pools are cold in the evening unless heated, so treat a pool villa as a lawn-and-privacy choice rather than a swimming one.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does a Valentine&apos;s Day Staycation Near Delhi Cost?
        </h2>

        <p className="mb-6">
          Expect to pay noticeably more for the Saturday than for an ordinary February night. Airbnb&apos;s <a href="https://www.airbnb.com/delhi-india/stays" target="_blank" rel="noopener noreferrer" className="underline">Delhi page</a> showed an average of about US$33 a night for February in late 2026, but that mixes private rooms with whole homes, so it is a floor, not a guide to a romantic stay. The estimates below are for entire places, before Airbnb fees and taxes.
        </p>

        <Table
          headers={["Cost line (estimate)", "Ordinary February night", "Valentine's weekend (12–14 Feb)"]}
          rows={costRows}
        />

        <p className="mb-6">
          For comparison, an <a href="https://www.outlookindia.com/brand-studio/best-romantic-staycations-near-delhi-for-valentines-day" target="_blank" rel="noopener noreferrer" className="underline">Outlook brand-studio list from January 2025</a> priced romantic hotel stays within about 150 km of Delhi from roughly ₹8,000 to ₹46,000 a night, and the 2026 Adara report put standard rooms on Valentine&apos;s weekend at about ₹15,000–₹18,000 a night across India. Neither is a quote for 2027, but both show that a well-chosen Airbnb can cost less than a hotel package for the same privacy.
        </p>

        <p className="mb-8">
          <strong>Sample budget (estimate):</strong> a Saturday night in a Gurgaon jacuzzi suite at ₹11,000, fees and taxes of about ₹2,000, décor at ₹3,500 and dinner delivered for ₹3,000 comes to roughly ₹19,500 for two. The same plan in a pool villa would usually be ₹30,000–₹60,000.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Airbnb or Hotel for Valentine&apos;s Day Near Delhi?
        </h2>

        <Table headers={["What matters", "Airbnb (entire place)", "Hotel"]} rows={compareRows} />

        <p className="mb-8">
          Choose an Airbnb if privacy, space or a surprise set-up matters most. Choose a hotel if you want a restaurant downstairs, a spa and someone to call at midnight. Our <Link href="/blogs/airbnb-vs-hotel-delhi" className="underline">Airbnb vs hotel guide for Delhi</Link> compares total costs and fees in more detail.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Can You Decorate an Airbnb for Valentine&apos;s Day?
        </h2>

        <p className="mb-6">
          Usually yes, but only with the host&apos;s agreement, and you are responsible for any mess or damage. Ask before you book, not on arrival. These Airbnb rules matter:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-6">
          <li><strong>House rules are fixed at booking.</strong> Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/4168" target="_blank" rel="noopener noreferrer" className="underline">house rules and fees policy</a> says rules must be shown in the listing before you book and cannot be added afterwards. If the listing says &quot;no decorations&quot;, that holds.</li>
          <li><strong>Decorators and extra visitors need approval.</strong> A decorator or friend arriving to set up is a visitor; Airbnb&apos;s guidance on <a href="https://www.airbnb.co.in/help/article/1515" target="_blank" rel="noopener noreferrer" className="underline">extra guests</a> says to get the host&apos;s OK first.</li>
          <li><strong>Extras paid outside Airbnb must be optional.</strong> Airbnb&apos;s <a href="https://www.airbnb.com/help/article/199/paying-outside-airbnb" target="_blank" rel="noopener noreferrer" className="underline">rules on paying outside Airbnb</a> allow optional add-ons to be paid separately, so agree any décor or cleaning charge in the chat.</li>
          <li><strong>It is not a party.</strong> Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/2704/" target="_blank" rel="noopener noreferrer" className="underline">party and events rules</a> ban disruptive gatherings regardless of size, so keep a Valentine&apos;s dinner to the people on the booking.</li>
        </ul>

        <p className="mb-8">
          Practical décor tips: use LED candles instead of real flames near curtains, removable hooks instead of tape, and fresh rose petals on a sheet rather than on white linen, since petal dye can stain. Skip confetti and loose glitter; hosts have charged guests extra to clean them, as one <a href="https://community.withairbnb.com/t5/Support-with-your-bookings/Confetti-surcharge/m-p/1473564" target="_blank" rel="noopener noreferrer" className="underline">Airbnb Community thread</a> shows. Our <Link href="/blogs/birthday-staycation-airbnb-near-delhi" className="underline">birthday staycation guide</Link> has a step-by-step surprise set-up that works for Valentine&apos;s too, and if you plan to propose, see our guide to a <Link href="/blogs/proposal-at-farmhouse-delhi-ncr" className="underline">proposal at a farmhouse in Delhi NCR</Link>.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Are the Cancellation Cut-Offs for Valentine&apos;s Weekend?
        </h2>

        <p className="mb-6">
          Plans change, so check the policy before you pay. Under Airbnb&apos;s <a href="https://www.airbnb.com/help/article/475" target="_blank" rel="noopener noreferrer" className="underline">standard cancellation policies</a>, every stay under 28 nights also gets a 24-hour free cancellation window if you book at least 7 days before check-in. For a Saturday 13 February 2027 check-in, the main cut-offs work out as:
        </p>

        <Table headers={["Policy", "Full refund until", "After that"]} rows={cutoffRows} />

        <p className="mb-8">
          Peak-weekend villas often use Firm, which means a full refund only if you cancel a month ahead. Our <Link href="/blogs/airbnb-cancellation-policy-india" className="underline">Airbnb cancellation policy guide for India</Link> explains refunds, service fees and how long the money takes to come back.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Can Couples Stay Together in an Airbnb Near Delhi?
        </h2>

        <p className="mb-8">
          Generally yes. Indian law does not stop unmarried adult couples from staying together, but each host sets their own ID rules, and some do not accept IDs with a local address. Read the house rules, book an entire place, and ask in the Airbnb chat which ID you need at the door. Our guide to a <Link href="/blogs/couple-friendly-farmhouse-near-delhi" className="underline">couple-friendly farmhouse near Delhi</Link> covers the legal position, ID rules and privacy checks in detail.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Check for a February Stay?
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Heating and hot water:</strong> mid-February nights near Delhi are still cool, more so on the farm belts. Ask for room heaters and a working geyser.</li>
          <li><strong>Pool heating:</strong> ask whether the pool is heated, at what charge and how long it takes. Most are not.</li>
          <li><strong>Arrival time:</strong> plan to reach a farm stay before dark so you can find the gate and meet the caretaker.</li>
          <li><strong>Privacy:</strong> check that the pool and lawn are not overlooked and that no one else stays on the property. Airbnb&apos;s <a href="https://news.airbnb.com/an-update-on-our-policy-on-security-cameras" target="_blank" rel="noopener noreferrer" className="underline">security camera policy</a> bans indoor cameras.</li>
          <li><strong>Scams:</strong> Valentine&apos;s villas are heavily promoted on Instagram and WhatsApp. Pay only on Airbnb; our guide to <Link href="/blogs/fake-airbnb-listing-scams-delhi-ncr" className="underline">fake Airbnb listing scams in Delhi NCR</Link> lists the red flags.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          A Simple Valentine&apos;s Weekend Plan (Saturday 13–Sunday 14 February)
        </h2>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li><strong>Mid-January:</strong> book the stay, confirm décor, heating and ID rules in the chat and note the cancellation cut-off.</li>
          <li><strong>Early February:</strong> book a decorator or buy supplies, order the cake and confirm dinner (delivery, a private cook or a restaurant nearby).</li>
          <li><strong>Saturday, 1–3 PM:</strong> check in, test heaters, hot water and the jacuzzi or screen, and photograph the room before setting up.</li>
          <li><strong>Saturday, 4–6 PM:</strong> set up décor (or let the approved decorator in), then head out or get ready.</li>
          <li><strong>Saturday evening:</strong> dinner, cake and a quiet night; keep music low after 10 PM.</li>
          <li><strong>Sunday morning:</strong> slow breakfast, pack the décor, bin the petals and check out on time, or ask for a late checkout.</li>
        </ol>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          10 Questions to Ask the Host Before Booking
        </h2>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li>Is it the entire place, with no other guests or family on the property?</li>
          <li>Can we decorate, and is there a cleaning charge for décor?</li>
          <li>Can a decorator or a cake delivery come in before we arrive?</li>
          <li>What ID do you need at check-in, and do you accept local IDs?</li>
          <li>Are room heaters, hot water and power backup available?</li>
          <li>Is the pool or tub heated, and is there a charge?</li>
          <li>What time is check-in and checkout, and is late checkout possible on Sunday?</li>
          <li>Is the kitchen usable, or can a cook be arranged?</li>
          <li>Are there quiet hours or music limits?</li>
          <li>Which cancellation policy applies to these dates?</li>
        </ol>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Valentine&apos;s Staycation Booking Checklist
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Saturday 13 February booked by mid-January, or Friday/Sunday chosen to save</li>
          <li>Entire place with recent reviews from couples</li>
          <li>Décor, decorator visit and cleaning charge agreed in the Airbnb chat</li>
          <li>ID rules read; IDs that match the booking carried</li>
          <li>Heaters, hot water and any pool or tub heating confirmed</li>
          <li>Cancellation policy and cut-off date noted</li>
          <li>All payments made on Airbnb</li>
          <li>Dinner plan fixed: delivery, cook or restaurant</li>
          <li>LED candles, removable hooks and a bin bag for petals packed</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Booking a Valentine&apos;s Stay With Help
        </h2>

        <p className="mb-8">
          For a simple night in a city studio, booking directly on Airbnb is usually enough. For a villa or farm stay with décor, a cook and a surprise, it helps to have someone confirm the details with the owner first. Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book apartments, villas, farmhouses and venues for stays, private celebrations, weddings and corporate events. We can check privacy, heating, décor permission and house rules before you pay.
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
            Planning a Valentine&apos;s Staycation?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your dates, budget and the kind of evening you have in
            mind. Effortless Events can help you find an apartment, villa or
            farmhouse across Delhi NCR and confirm privacy, heating and décor
            rules with the owner before you book.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/apartments"
              className="inline-block bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition"
            >
              Explore Apartments &amp; Stays
            </Link>

            <Link
              href="/farmhouses"
              className="inline-block border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition"
            >
              Browse Farmhouses &amp; Villas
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
