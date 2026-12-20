import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Airbnb for Large Groups Near Delhi: 10–20 People Guide",

  description:
    "Booking an Airbnb for 10–20 people near Delhi? See the 16-guest limit, bed maths, per-person costs, payment rules and what to ask a host before paying.",

  keywords: [
    "Airbnb for large group near Delhi",
    "villa for 15 people near Delhi",
    "Airbnb for 20 people Delhi NCR",
    "group stay villa in Gurgaon",
    "Airbnb more than 16 guests",
    "how to split Airbnb payment in India",
    "big group weekend stay near Delhi",
  ],

  alternates: { canonical: "/blogs/airbnb-for-large-group-near-delhi" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Airbnb for Large Groups Near Delhi: 10–20 People Guide",

    description:
      "How to book one Airbnb for 10–20 friends or family near Delhi: the 16-guest cap, beds per bedroom, per-person cost estimates, paying in India and host checks.",

    images: ["/farm-59.webp"],
  },
};

const faqs = [
  {
    q: "Can you book an Airbnb for more than 16 guests?",
    a: "Yes, but not through the guest counter alone. Airbnb's search and listing guest field stops at 16+, so hosts of bigger homes write the real capacity in the description. Book with 16 on the request, message the host with the exact headcount, and get the extra guests approved in the Airbnb chat before you pay.",
  },
  {
    q: "How much does an Airbnb villa for 15–20 people near Delhi cost?",
    a: "As a rough estimate, a 5–7 bedroom villa or farm stay near Delhi costs ₹25,000–₹70,000 a night on a winter weekend, before Airbnb fees and taxes. Split 15 ways, that is about ₹1,700–₹4,700 per person per night. Long weekends such as Republic Day and Holi cost more.",
  },
  {
    q: "How do you split an Airbnb payment with friends in India?",
    a: "Airbnb's India payments page says guests living in India are charged the full cost when the trip request is sent, and the payment method cannot be changed later. In practice, one organiser pays and collects shares by UPI. Collect deposits from the group before you book, and agree in writing who pays if someone drops out.",
  },
  {
    q: "Can a large group have a party at an Airbnb near Delhi?",
    a: "Not a party in the usual sense. Airbnb bans disruptive gatherings and open-invite events regardless of group size. A group of 15 people staying together, eating and playing games quietly is a stay; adding outside guests, a DJ or loud music late at night is not. For a real party, book an event farmhouse instead.",
  },
  {
    q: "Where are the best large group Airbnbs near Delhi?",
    a: "Most homes with 5+ bedrooms sit on the city's edges: the Chhatarpur and Sainik Farm belt in South Delhi, the Aravalli side and Sohna Road in Gurgaon, Manesar, Noida Sector 135 and the Yamuna Expressway farm belt. Large flats for 10–12 people are found in South Delhi and DLF Phases in Gurgaon.",
  },
  {
    q: "Is one big villa or two smaller Airbnbs better for a group?",
    a: "One villa keeps everyone together and is usually cheaper per bed, but big homes are rare and fill first. Two neighbouring flats give more bathrooms and privacy, and less risk if one booking falls through. For 10–12 people a large flat or small villa works; for 15–20, a villa or farm stay is usually easier.",
  },
  {
    q: "How early should you book a group Airbnb near Delhi?",
    a: "For 10–20 people, start 6–8 weeks ahead, and earlier for long weekends. The Republic Day weekend (23–26 January 2027) and Holi in late March are the next peaks, and February is a heavy wedding month in Delhi NCR, so large villas near wedding belts go early.",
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
  ["Guest limit on Airbnb", "The guest field stops at 16+; bigger homes state real capacity in the description"],
  ["Bedrooms you need", "About one bedroom per 2–3 people: 4–5 for 10–12 people, 6–8 for 15–20"],
  ["Where big homes are", "Chhatarpur/Sainik Farm, Gurgaon Aravallis and Sohna Road, Manesar, Noida Sector 135, Yamuna Expressway"],
  ["Rough winter-weekend night rate (estimate)", "₹12,000–₹30,000 for 10–12 people; ₹20,000–₹80,000 for 13–20, before fees"],
  ["Per person (estimate)", "Often ₹1,000–₹4,700 a night once split"],
  ["Paying from India", "Full amount charged when you send the request; one organiser usually pays"],
  ["Next peak dates", "Republic Day weekend 23–26 Jan 2027; Valentine's weekend 12–14 Feb; Holi late March"],
  ["Three checks before paying", "Exact headcount approved; real beds, not mattresses; visitor and music rules"],
];

const sizeRows = [
  ["8–10 people", "Large 3–4 BHK flat, or a small villa", "3–4 bedrooms, 3+ bathrooms", "South Delhi, DLF Phases, Golf Course Road, Noida sectors"],
  ["10–12 people", "4–5 bedroom villa or two neighbouring flats", "4–5 bedrooms, 4+ bathrooms", "Sainik Farm, Sushant Lok, Sohna Road, Noida Sector 135"],
  ["13–16 people", "5–6 bedroom villa or farm stay", "5–6 bedrooms, 5+ bathrooms, a big dining space", "Chhatarpur belt, Gurgaon Aravallis, Manesar"],
  ["17–20+ people", "7+ bedroom farm stay, a villa plus a cottage, or two villas", "7+ bedrooms; ask how many real beds", "Farm belts on city edges and weekend spots 2–3 hours out"],
];

const costRows = [
  ["10–12 people", "4–5 bedroom villa or large flat", "₹12,000–₹30,000", "₹1,000–₹3,000"],
  ["13–16 people", "5–6 bedroom villa or farm stay", "₹20,000–₹50,000", "₹1,250–₹3,850"],
  ["17–20 people", "7+ bedroom farm stay or two villas", "₹30,000–₹80,000", "₹1,500–₹4,700"],
  ["Extras for the group", "Cook or caretaker meals, pool heating, extra mattresses", "₹3,000–₹15,000 a day", "Add ₹200–₹1,000"],
];

const oneVsTwoRows = [
  ["Cost per bed", "Usually lower", "Can be higher, but more choice"],
  ["Availability", "Few homes sleep 15+; they fill first", "Many 2–3 BHK flats and small villas"],
  ["Togetherness", "Everyone under one roof, one dining table", "Split across two places; plan a common space"],
  ["Bathrooms", "Often fewer bathrooms per person", "More bathrooms in total"],
  ["Risk if a host cancels", "Whole trip affected", "Only half the group moves"],
  ["House rules", "One set of rules to follow", "Two hosts, two sets of rules"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="airbnb-for-large-group-near-delhi"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-20"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/farm-59.webp"
          width={1600}
          height={1066}
          fetchPriority="high"
          decoding="async"
          alt="Airbnb for large group near Delhi: a two-storey farm villa with a balcony, a wide lawn and a gazebo with outdoor seating"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Airbnb for a Large Group Near Delhi: How to Book One Stay for 10–20 People
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          Finding an Airbnb for a large group near Delhi is harder than it looks. Most listings sleep two to six people, the homes that sleep 15 or more are few and fill early, and Airbnb&apos;s own guest counter stops at 16. This guide explains how to size a group stay, where big villas and farm stays sit around Delhi NCR, what they cost per person, how payment works from India and what to confirm before anyone pays.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For 10–20 people near Delhi, book one entire villa or farm stay
            with about one bedroom per 2–3 guests, usually in the Chhatarpur
            belt, Gurgaon&apos;s Aravalli side, Sohna Road, Manesar or Noida
            Sector 135. Book 6–8 weeks ahead, state the exact headcount in the
            Airbnb chat (the guest field stops at 16+) and confirm real beds and
            visitor rules.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Large Group Airbnb Near Delhi at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Night rates and per-person figures marked as estimates are rough planning numbers for winter 2026–27, not quotes. Airbnb rules are linked to Airbnb&apos;s Help Centre, newsroom or Community, and market figures are linked to the pages they come from.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Can You Book an Airbnb for More Than 16 Guests?
        </h2>

        <p className="mb-6">
          Yes, but the app will not show it clearly. Airbnb&apos;s guest field for search and listings tops out at &quot;16+&quot;. Hosts in a <a href="https://community.withairbnb.com/t5/Support-with-your-bookings/Why-does-Airbnb-still-only-allow-people-to-list-search-for-a-max/m-p/2072941" target="_blank" rel="noopener noreferrer" className="underline">March 2025 Airbnb Community thread</a> said they can only enter 16+ and write the real capacity in the description, and guests in the same thread worried that their booking showed only 16 people.
        </p>

        <p className="mb-6">
          That gap matters because Airbnb&apos;s <a href="https://www.airbnb.com/help/article/3512" target="_blank" rel="noopener noreferrer" className="underline">guest limits article</a> asks guests to be truthful about how many people are coming and to stay within the approved number. It also says some hosts charge an extra-guest fee and add people through a trip change, while others keep a strict cap. So for a group above 16:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Search with 16+ and filter by bedrooms, then read each description for the real maximum.</li>
          <li>Before booking, message the host with the exact number of adults and children.</li>
          <li>Get the approval and any extra-guest fee written in the Airbnb chat, not on WhatsApp.</li>
          <li>Never hide extra people. Turning up with more guests than approved can mean being refused at the gate or a claim later.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Many Bedrooms Does a Group of 10, 15 or 20 Need?
        </h2>

        <p className="mb-6">
          Plan for about one bedroom per two to three people, and count bathrooms as carefully as beds. A listing that &quot;sleeps 20&quot; may mean eight people on extra mattresses in a hall. Use this as a starting point:
        </p>

        <Table
          headers={["Group size", "What usually works", "Look for", "Where to search"]}
          rows={sizeRows}
        />

        <p className="mb-8">
          Ask the host for a bed list room by room (for example: &quot;Room 1 king, Room 2 two singles, hall two sofa-cum-beds&quot;). Count only real beds for adults; extra mattresses are fine for cousins and kids, not for parents. One bathroom for every three to four people keeps mornings sane. Large homes are rarer than you might expect: <a href="https://homes-and-villas.marriott.com/en/vacation-rentals/india/new-delhi/large-group" target="_blank" rel="noopener noreferrer" className="underline">Homes &amp; Villas by Marriott&apos;s New Delhi large-group page</a> showed just 15 homes in December 2026, with 2–10 bedrooms and space for 4–26 guests, most of them in Gurgaon and South Delhi.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Where Are the Large Group Airbnbs Around Delhi NCR?
        </h2>

        <p className="mb-6">
          Big homes sit where plots are big. City flats rarely sleep more than eight to ten, so groups of 12+ usually end up on the farm belts at the edges of Delhi, Gurgaon and Noida.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-6">
          <li><strong>Chhatarpur, Sainik Farm and the South Delhi farm belt:</strong> farm villas with lawns, close to the city. Good when part of the group is coming from the airport or Delhi homes.</li>
          <li><strong>Gurgaon&apos;s Aravalli side and Sohna Road:</strong> villas with pools and lawns, often 5+ bedrooms. Popular for weekends with friends.</li>
          <li><strong>Manesar and the NH-48 belt:</strong> larger farm stays, quieter and often cheaper per bed; a longer drive.</li>
          <li><strong>Noida Sector 135 and the Yamuna Expressway:</strong> farm villas for groups coming from Noida, Ghaziabad and east Delhi.</li>
          <li><strong>South Delhi and DLF Phases in Gurgaon:</strong> large 3–4 BHK flats or independent floors for 8–10 people who want to be in the city.</li>
        </ul>

        <p className="mb-8">
          Airbnb&apos;s <a href="https://www.airbnb.com/delhi-india/stays/villas" target="_blank" rel="noopener noreferrer" className="underline">Delhi villas page</a> listed about 80 villa rentals in late 2026, with locations such as Sainik Farm, Greater Kailash, DLF Phase 5, Sushant Lok and Noida and Gurugram sectors. Gurugram is a much bigger market: its <a href="https://www.airbnb.com/gurugram-india/stays/fireplace" target="_blank" rel="noopener noreferrer" className="underline">Airbnb page</a> showed about 6,960 rentals in December 2026, around 1,170 with a pool and about 2,060 tagged family-friendly. For a family group with grandparents and kids, our guide to a <Link href="/blogs/family-staycation-villa-near-delhi" className="underline">family staycation villa near Delhi</Link> covers safety and comfort checks in more detail.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does an Airbnb for 10–20 People Near Delhi Cost?
        </h2>

        <p className="mb-6">
          Split across the group, a big villa often costs less per person than hotel rooms. Airbnb&apos;s Delhi villas page showed monthly averages of about US$89 a night for December, US$81 for January and US$77 for February in late 2026, against about US$55 in June, but those figures mix small and large homes. The estimates below are for entire homes on a winter weekend, before Airbnb fees and taxes.
        </p>

        <Table
          headers={["Group", "Typical stay", "Night rate (estimate)", "Per person per night (estimate)"]}
          rows={costRows}
        />

        <p className="mb-6">
          <strong>Sample budget (estimate):</strong> 15 friends, two nights in a 6-bedroom Sohna Road villa at ₹38,000 a night is ₹76,000. Add about ₹12,000 for fees and taxes and ₹15,000 for a cook and groceries, and the total is roughly ₹1,03,000, or about ₹6,900 each for the weekend.
        </p>

        <p className="mb-8">
          Long weekends push rates up. Republic Day 2027 is a Tuesday, so many groups will take Monday off for a 23–26 January break; our <Link href="/blogs/republic-day-long-weekend-farmhouse-near-delhi" className="underline">Republic Day long weekend farmhouse guide</Link> covers that weekend&apos;s dates and rules. For a side-by-side of total costs, see our <Link href="/blogs/airbnb-vs-hotel-delhi" className="underline">Airbnb vs hotel guide for Delhi</Link>.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do You Pay and Split the Cost From India?
        </h2>

        <p className="mb-6">
          Plan for one organiser to pay the full amount. Airbnb&apos;s <a href="https://www.airbnb.com/help/article/3044" target="_blank" rel="noopener noreferrer" className="underline">India payments article</a> says guests living in India are charged the full cost of the reservation when they send the trip request, and the payment method cannot be changed after booking. Airbnb did <a href="https://news.airbnb.com/airbnb-makes-group-travel-easy-with-global-launch-of-split-payments/" target="_blank" rel="noopener noreferrer" className="underline">launch split payments in 2017</a>, giving a group 72 hours to pay their shares, but do not count on seeing that option at checkout in India.
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-6">
          <li>Fix the headcount and a per-person budget before shortlisting.</li>
          <li>Collect a deposit from everyone by UPI before the organiser books.</li>
          <li>Agree in the group chat what happens if someone drops out after booking (usually their share is not refunded unless someone replaces them).</li>
          <li>Book a listing whose cancellation policy the whole group can live with.</li>
          <li>Pay only on Airbnb and share the booking confirmation with the group.</li>
        </ol>

        <p className="mb-8">
          The same article warns that sending several trip requests for the same dates can leave you double-booked if more than one host accepts, so send one request at a time. Group bookings on long weekends are often Firm or Strict; our <Link href="/blogs/airbnb-cancellation-policy-india" className="underline">Airbnb cancellation policy guide for India</Link> shows how refunds work under each policy.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Is a Big Group Stay a Party Under Airbnb&apos;s Rules?
        </h2>

        <p className="mb-6">
          A group staying together is not a party, but a group stay can turn into one. Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/2704/" target="_blank" rel="noopener noreferrer" className="underline">party and events rules</a> ban disruptive gatherings and open-invite events regardless of size. Keep it within these lines:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-6">
          <li><strong>Only booked guests stay.</strong> Friends dropping in for dinner are visitors; Airbnb&apos;s guidance on <a href="https://www.airbnb.co.in/help/article/1515" target="_blank" rel="noopener noreferrer" className="underline">extra guests</a> says to agree them with the host first.</li>
          <li><strong>House rules are fixed at booking.</strong> Under Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/4168" target="_blank" rel="noopener noreferrer" className="underline">house rules and fees policy</a>, rules on quiet hours, music and visitors must be in the listing before you book.</li>
          <li><strong>Optional extras paid outside Airbnb must be optional.</strong> A cook, bonfire wood or pool heating can be paid separately, as Airbnb&apos;s <a href="https://www.airbnb.com/help/article/199/paying-outside-airbnb" target="_blank" rel="noopener noreferrer" className="underline">rules on paying outside Airbnb</a> allow; the stay itself should not be.</li>
          <li><strong>Music low after 10 PM.</strong> Farm belts sound quiet, but neighbours and caretakers do complain.</li>
        </ul>

        <p className="mb-8">
          If the plan includes a DJ, outside guests or a celebration for 30+ people, book an event-friendly farmhouse instead. Our guide to <Link href="/blogs/party-at-airbnb-delhi-ncr" className="underline">having a party at an Airbnb in Delhi NCR</Link> explains where the line sits and what to do instead.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          One Big Villa or Two Smaller Airbnbs?
        </h2>

        <Table headers={["What matters", "One big villa", "Two flats or villas nearby"]} rows={oneVsTwoRows} />

        <p className="mb-8">
          For 10–12 people, one 4–5 bedroom home is usually easy to find. For 15–20, start with one villa or farm stay, and fall back to two neighbouring flats or a villa plus a cottage on the same farm if nothing fits.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          10 Questions to Ask the Host Before Booking for a Group
        </h2>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li>Is the maximum in the description the real number of people, and is our exact headcount approved?</li>
          <li>Is there an extra-guest fee, and how is it added on Airbnb?</li>
          <li>What is the bed list room by room, and how many are extra mattresses?</li>
          <li>How many bathrooms are there, and is hot water enough for 15 showers in a morning?</li>
          <li>Is the whole property ours, with no other guests on the farm?</li>
          <li>Are visitors allowed in the day, and until what time?</li>
          <li>Are there quiet hours, music limits or a speaker ban?</li>
          <li>Is there a caretaker or cook, and what do meals cost per person?</li>
          <li>Is there power backup, room heaters and enough parking for our cars?</li>
          <li>Which cancellation policy applies to these dates?</li>
        </ol>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Large Group Airbnb Booking Checklist
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Headcount fixed and deposits collected before booking</li>
          <li>About one bedroom per 2–3 people and one bathroom per 3–4</li>
          <li>Exact headcount and any extra-guest fee approved in the Airbnb chat</li>
          <li>Bed list and parking confirmed</li>
          <li>Visitor, music and quiet-hour rules read in the listing</li>
          <li>Cancellation policy and refund cut-off shared with the group</li>
          <li>All payments on Airbnb; no WhatsApp or UPI payments to unknown &quot;hosts&quot; (see our guide to <Link href="/blogs/fake-airbnb-listing-scams-delhi-ncr" className="underline">fake Airbnb listing scams</Link>)</li>
          <li>Meals plan: cook, caterer or self-catering</li>
          <li>Heaters, blankets and hot water confirmed for a winter stay</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Booking a Group Stay With Help
        </h2>

        <p className="mb-8">
          For a group of eight in a city flat, booking on Airbnb is usually simple. For 15–20 people, it helps to have someone confirm beds, bathrooms, visitor rules and meals with the owner before anyone pays. Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book apartments, villas, farmhouses and venues for stays, private celebrations, weddings and corporate events. We can shortlist homes that really fit your group and check the details for you. For more on why groups choose a home over hotel rooms, see <Link href="/blogs/why-booking-an-airbnb-is-the-smart-choice" className="underline">why an Airbnb suits group stays</Link>.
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
            Planning a Stay for a Big Group?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your dates, headcount and budget. Effortless Events can
            help you find an apartment, villa or farmhouse across Delhi NCR
            that sleeps your whole group, and confirm beds, rules and meals
            with the owner before you book.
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
