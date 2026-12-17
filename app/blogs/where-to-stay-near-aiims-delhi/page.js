import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Where to Stay Near AIIMS Delhi: Airbnb & Rest House Guide",

  description:
    "Where to stay near AIIMS Delhi: rest houses and free night shelters, Airbnb flats in Green Park and Safdarjung Enclave, winter costs and what to check.",

  keywords: [
    "where to stay near AIIMS Delhi",
    "Airbnb near AIIMS Delhi",
    "AIIMS Delhi rest house for patients",
    "accommodation near AIIMS Delhi for patient attendants",
    "room near AIIMS Delhi per night",
    "night shelter near AIIMS Delhi",
    "stay near Safdarjung Hospital",
  ],

  alternates: { canonical: "/blogs/where-to-stay-near-aiims-delhi" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Where to Stay Near AIIMS Delhi: Airbnb & Rest House Guide",

    description:
      "AIIMS rest houses, free night shelters and Airbnb flats near AIIMS and Safdarjung Hospital: closest areas, costs, long-stay rules and a checklist for patient families.",

    images: ["/hp-13.webp"],
  },
};

const faqs = [
  {
    q: "Where can relatives of patients stay near AIIMS Delhi?",
    a: "There are three tiers. AIIMS runs low-cost rest houses and the free Ashray night shelter; in winter, government and CRPF shelters add free beds around AIIMS and Safdarjung Hospital. Paid options are guest houses in Green Park, Yusuf Sarai and Gautam Nagar, and Airbnb rooms or flats in Safdarjung Enclave, Green Park, Kidwai Nagar and South Extension.",
  },
  {
    q: "How much does a room near AIIMS Delhi cost per night?",
    a: "AIIMS rest-house beds have been reported at roughly ₹10–₹25 a day, with bigger rooms around ₹100–₹300. A budget hotel or guest house nearby is roughly ₹1,000–₹4,000 a night. As an estimate, an Airbnb private room costs about ₹1,500–₹3,000 a night and an entire flat about ₹2,500–₹8,000, before fees.",
  },
  {
    q: "Is there a dharamshala or rest house at AIIMS Delhi?",
    a: "Yes. AIIMS has rest houses (vishram sadan) for patients and attendants, with about 950–1,000 places across three houses reported in December 2025. Demand is high and there are waiting lists, so ask at the hospital's patient-services or enquiry counter as soon as you arrive, with the patient's OPD card or doctor's slip.",
  },
  {
    q: "Is an Airbnb a good idea for a long treatment at AIIMS?",
    a: "Often, yes, if you can afford it. An entire flat gives you a kitchen for the patient's diet, a washing machine and space for two or three attendants taking shifts. For stays of 28 nights or more in India, Airbnb charges the full amount at booking, so check the long-term cancellation terms first.",
  },
  {
    q: "Which metro station is nearest to AIIMS Delhi?",
    a: "AIIMS station on the Yellow Line is right by the hospital, across the road from Safdarjung Hospital. INA (Yellow and Pink lines) is one stop north and Green Park is one stop south, so stays near any of these three stations are easy for daily trips.",
  },
  {
    q: "Which area is best to stay near AIIMS: Green Park, Yusuf Sarai or Safdarjung Enclave?",
    a: "Yusuf Sarai, Gautam Nagar and Green Park are closest, with many budget guest houses. Safdarjung Enclave and Kidwai Nagar are quieter and better for a family flat. South Extension and Defence Colony are a short auto ride away with more Airbnb choice.",
  },
  {
    q: "Will Airbnb refund me if the AIIMS date or surgery changes?",
    a: "Not automatically. Airbnb's Major Disruptive Events Policy does not cover unexpected illness or injury, so your refund depends on the listing's cancellation policy and the host. If dates are uncertain, book a flexible policy or a shorter stay and extend it.",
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
  ["Closest areas", "Ansari Nagar side, Gautam Nagar, Yusuf Sarai, Green Park, Kidwai Nagar"],
  ["Quieter for a family flat", "Safdarjung Enclave, Arjun Nagar, Kidwai Nagar, Defence Colony"],
  ["Nearest metro", "AIIMS (Yellow Line); INA (Yellow + Pink) one stop north; Green Park one stop south"],
  ["Cheapest options", "AIIMS rest houses (reported ₹10–₹25 a day for a bed) and free winter night shelters"],
  ["Rough paid cost (estimate)", "₹1,000–₹4,000 a night (guest house); ₹2,500–₹8,000 a night (entire Airbnb flat)"],
  ["Best for 1–3 nights", "Rest house if a bed is free, or a guest house in Green Park or Yusuf Sarai"],
  ["Best for 2 weeks or more", "Entire 1–2 BHK flat with a kitchen, lift or ground floor and power backup"],
  ["If dates move", "Illness is not covered by Airbnb's disruptive-events policy; the cancellation policy decides"],
];

const lowCostRows = [
  [
    "AIIMS rest houses (vishram sadan)",
    "On and just outside the AIIMS campus",
    "Three houses with about 950–1,000 places, beds about ₹10–₹25 a day, renewable weekly, long waiting lists (Tribune, Dec 2025); ₹20 a day for a bed and two meals, ₹100 deposit, rooms ₹100–₹300 (Navbharat Live, Jan 2026)",
    "Ask at the AIIMS patient-services or enquiry counter with the OPD card or doctor's slip",
  ],
  [
    "Ashray night shelter (AIIMS with CRPF)",
    "Near AIIMS; shuttle from the gates",
    "Free food, blankets and toilets; tokens keep your place in the next morning's OPD queue; about 250 people at full use (News on AIR, Jan 2026)",
    "For patients waiting overnight for OPD; shuttles ran 9–11 PM last winter",
  ],
  [
    "CRPF tent camp",
    "In front of Gate No. 8, Safdarjung Hospital",
    "67 tents for about 700–800 people; free stay, food, water and toilets (Amar Ujala, 10 Dec 2026)",
    "For patients from far-off places and their attendants",
  ],
  [
    "DUSIB and NDMC winter shelters",
    "Outside AIIMS, RML and Lady Hardinge; NDMC halls such as Kidwai Nagar",
    "About 400 beds outside AIIMS after a Delhi High Court direction of 14 Jan 2026; NDMC halls opened until 15 March (ThePrint/PTI, Jan 2026)",
    "Winter only; check what is running this season",
  ],
];

const areaRows = [
  ["Ansari Nagar side, Gautam Nagar, Yusuf Sarai", "Walk or a short auto ride (estimate 5–15 min)", "AIIMS, Green Park", "Budget guest houses, rooms, a few flats; busy and noisy near main roads"],
  ["Green Park and Green Park Extension", "Short auto ride (estimate 10–15 min)", "Green Park (Yellow)", "Guest houses, small hotels, Airbnb rooms and flats; good markets"],
  ["Kidwai Nagar, Sarojini Nagar, INA", "Short auto ride (estimate 10–15 min)", "INA (Yellow + Pink)", "Fewer listings; calm government colonies; INA market for food"],
  ["Safdarjung Enclave, Arjun Nagar, Humayunpur", "Short auto ride (estimate 10–20 min)", "Green Park, Hauz Khas", "Airbnb flats and serviced apartments; quieter for a patient"],
  ["South Extension, Kotla Mubarakpur, Defence Colony", "Auto or cab (estimate 10–20 min)", "South Extension (Pink)", "More Airbnb choice; Kotla is cheaper but congested"],
  ["Hauz Khas, Malviya Nagar, Saket", "Metro or cab (estimate 15–30 min)", "Hauz Khas, Malviya Nagar, Saket (Yellow)", "Many flats; good for longer stays when closer areas are full"],
];

const stayRows = [
  ["AIIMS rest house bed", "About ₹10–₹300 a day (reported)", "Families on a tight budget; long OPD follow-ups", "Waiting list; shared facilities; rules on stay length"],
  ["Budget hotel or guest house", "₹1,000–₹4,000", "1–3 nights, one or two attendants", "Lift, hot water, heater, whether a second attendant is allowed"],
  ["Airbnb private room", "₹1,500–₹3,000", "A single attendant for a week or two", "Shared kitchen and bathroom; host's timing rules for late returns"],
  ["Entire 1 BHK (Airbnb or serviced apartment)", "₹2,500–₹5,000", "Patient plus 1–2 attendants, 1–4 weeks", "Kitchen, washing machine, lift or ground floor, power backup"],
  ["Entire 2 BHK", "₹3,500–₹8,000", "Family taking shifts; recovery after discharge", "Step-free bathroom, quiet bedroom, heater in every room"],
];

const checkRows = [
  ["Getting the patient in", "Ground floor or lift; no steep steps at the gate; wheelchair fits the door", "Many South Delhi builder floors have stairs only"],
  ["Bathroom", "Western toilet, anti-slip floor, space for a helper, geyser", "Falls happen here more than anywhere else"],
  ["Kitchen", "Working stove, fridge, RO water, utensils", "Hospital diets often need home-cooked food"],
  ["Power", "Inverter or building backup for lights, fans and Wi-Fi", "Nebulisers and phone charging cannot wait"],
  ["Winter comfort", "Room heater or AC with heat mode, warm bedding, geyser", "December and January nights are cold"],
  ["Night access", "Self check-in or a guard; easy auto or cab pick-up at night", "Admissions and emergencies happen at odd hours"],
  ["Distance by the real route", "Time the trip on a map at 7–8 AM, when OPD queues form", "Ring Road and Aurobindo Marg jam at peak hours"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="where-to-stay-near-aiims-delhi"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-17"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/hp-13.webp"
          width={384}
          height={512}
          fetchPriority="high"
          decoding="async"
          alt="Where to stay near AIIMS Delhi: the living room of a furnished Airbnb flat with a sofa, marble floor and a bedroom beyond, suited to a patient's family"
          className="w-full max-w-md mx-auto rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Where to Stay Near AIIMS Delhi: Rest Houses, Shelters and Airbnb Flats
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          Every winter, families who bring a patient to AIIMS New Delhi face the same question on the first night: where to stay near AIIMS Delhi without spending money the treatment needs. The answer depends on your budget and how long you will be here. This guide covers the hospital&apos;s own rest houses and free night shelters, the closest areas for a paid room or Airbnb flat, rough costs, Airbnb&apos;s rules for long stays, and the checks that matter when someone in the family is unwell.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            On a tight budget, ask at AIIMS for a rest-house bed (reported at
            about ₹10–₹25 a day) or use the free winter night shelters around
            AIIMS and Safdarjung Hospital. For a paid stay, Green Park, Yusuf
            Sarai and Gautam Nagar are closest. For two weeks or more, an entire
            Airbnb flat in Safdarjung Enclave, Kidwai Nagar or South Extension,
            roughly ₹2,500–₹8,000 a night, gives you a kitchen and space.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Where to Stay Near AIIMS Delhi at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Paid prices on this page are rough planning estimates for winter 2026–27, not quotes. Shelter and rest-house figures come from news reports linked below and may change from season to season, so confirm at the hospital. Airbnb policy points are linked to Airbnb&apos;s Help Centre.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Why Is It So Hard to Find a Stay Near AIIMS?
        </h2>

        <p className="mb-6">
          Demand is huge and close to the gates. AIIMS New Delhi sees about 15,000 OPD patients a day, and around 60% come from poorer states such as Bihar and Uttar Pradesh, according to a <a href="https://www.tribuneindia.com/news/delhi/why-hundreds-sleep-outside-aiims-at-night" target="_blank" rel="noopener noreferrer" className="underline">Tribune report from December 2025</a>. Many families cannot pay for a hotel every day, and some prefer to sleep near the gates because OPD queues form before dawn.
        </p>

        <p className="mb-8">
          Winter makes it worse. In January 2026, shelters near AIIMS were full and patients were sleeping in the metro subway, as <a href="https://www.newsgram.com/delhi/2026/01/29/aiims-delhi-patients-sleep-in-subways-as-shelter-homes-overflow" target="_blank" rel="noopener noreferrer" className="underline">NewsGram reported</a>. This December the CRPF has again set up a tent camp near the hospitals (details below). If you are planning a trip for treatment in the next few weeks, sort out the first nights before you travel.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Low-Cost and Free Options Does AIIMS Have?
        </h2>

        <p className="mb-6">
          AIIMS runs rest houses for patients and attendants, and in winter several free shelters open around the campus. They are the cheapest options by far, but beds are limited and rules differ. The table sums up what was reported over the last year.
        </p>

        <Table
          headers={["Option", "Where", "What was reported", "Who it is for / how to ask"]}
          rows={lowCostRows}
        />

        <p className="mb-6">
          Sources: <a href="https://navbharatlive.com/delhi/getting-treatment-at-delhi-aiims-has-become-easy-with-accommodation-and-a-full-meal-for-just-rs-20-1498473.html" target="_blank" rel="noopener noreferrer" className="underline">Navbharat Live (5 Jan 2026)</a>, <a href="https://www.newsonair.gov.in/aiims-new-delhi-operationalises-ashray-facility-for-patients-waiting-overnight-for-opd-services" target="_blank" rel="noopener noreferrer" className="underline">News on AIR (4 Jan 2026)</a>, <a href="https://www.amarujala.com/delhi/aiims-crpf-camp-becomes-a-lifeline-for-patients-during-the-cold-weather-ashram-news-c-340-1-del1011-166642-2026-12-10" target="_blank" rel="noopener noreferrer" className="underline">Amar Ujala (10 Dec 2026)</a>, <a href="https://theprint.in/india/dusibs-800-beds-offer-relief-to-patients-families-awaiting-treatment/2833093" target="_blank" rel="noopener noreferrer" className="underline">ThePrint/PTI on DUSIB beds (21 Jan 2026)</a> and <a href="https://theprint.in/india/ndmc-turns-community-halls-to-night-shelters-for-patients-kin-near-govt-hospitals-in-delhi/2835687" target="_blank" rel="noopener noreferrer" className="underline">ThePrint on NDMC halls (24 Jan 2026)</a>. The two reports on rest-house prices give slightly different figures, so treat them as a guide.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Go to the counter early.</strong> Rest-house places have long waiting lists. Carry the patient&apos;s OPD card or doctor&apos;s slip and ID for the attendant.</li>
          <li><strong>Call the main board if you are unsure where to go.</strong> AIIMS lists +91-11-26588500 and +91-11-26588700 on its <a href="https://aiims.edu/index.php/en/patient-welfare-services" target="_blank" rel="noopener noreferrer" className="underline">patient welfare page</a>.</li>
          <li><strong>Shelters are winter arrangements.</strong> What ran last season may run differently this year. A 3,000-bed Vishram Sadan has been proposed at Ansari Nagar West, but it is not open yet.</li>
          <li><strong>Keep a paid backup for the first night</strong> if you are arriving late with an elderly or very ill patient.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Area Is Best to Stay Near AIIMS?
        </h2>

        <p className="mb-6">
          The best area is the closest one that has the kind of stay you need. AIIMS sits at the AIIMS metro station on the Yellow Line, across the road from Safdarjung Hospital, with INA one stop north and Green Park one stop south. Travel times below are rough estimates outside rush hour.
        </p>

        <Table
          headers={["Area", "Travel to AIIMS (estimate)", "Nearest metro", "Typical stays"]}
          rows={areaRows}
        />

        <p className="mb-8">
          Pick by the daily routine. If an attendant must join the OPD queue before dawn, a room within walking distance in Gautam Nagar, Yusuf Sarai or Green Park is worth more than a nicer flat further out. If the patient is admitted and the family mostly visits, a calmer flat in Safdarjung Enclave or Kidwai Nagar is easier to live in. Our guide to the <Link href="/blogs/best-area-to-stay-in-delhi-airbnb" className="underline">best area to stay in Delhi on Airbnb</Link> describes Green Park, Hauz Khas and South Delhi in more detail.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does It Cost to Stay Near AIIMS Delhi?
        </h2>

        <p className="mb-6">
          A paid stay near AIIMS usually costs from about ₹1,000 a night for a basic guest house to ₹8,000 for a whole two-bedroom flat. Hotel sites show the range: a <a href="https://www.fabhotels.com/hotels-in-new-delhi/aiims-hospital" target="_blank" rel="noopener noreferrer" className="underline">FabHotels page for hotels near AIIMS</a> gave roughly ₹999–₹4,000 a night in December 2026, with listings in Green Park. On Airbnb, <a href="https://www.airbnb.com/delhi-india/stays" target="_blank" rel="noopener noreferrer" className="underline">its Delhi page</a> showed average nightly prices of about US$34 in December, US$32 in January and US$33 in February in late 2026, higher than the summer months.
        </p>

        <Table
          headers={["Stay type", "Rough price per night (estimate)", "Best for", "What to check"]}
          rows={stayRows}
        />

        <p className="mb-8">
          Weekly and monthly discounts can bring an entire flat close to the price of two guest-house rooms, so ask the host. Add the costs around the stay too: autos or cabs to the hospital, food or a tiffin service for a special diet, laundry and medicines. For a family staying a month, these often add ₹10,000–₹25,000 (estimate) on top of rent.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Is an Airbnb Better Than a Hotel for an AIIMS Stay?
        </h2>

        <p className="mb-6">
          For one to three nights, a guest house near the gate is simpler. For a week or more, an entire Airbnb flat usually works better because you can cook, wash clothes and fit two or three attendants who take turns at the hospital. Many listings around Green Park and Safdarjung Enclave already mention AIIMS in their titles, which shows how common this use is.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Long stays: the rules that catch families out
        </h3>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Full payment up front.</strong> Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/245" target="_blank" rel="noopener noreferrer" className="underline">monthly-stay payment page</a> says domestic stays of more than 28 nights in India are charged in full when the booking is confirmed.</li>
          <li><strong>Long-term cancellation terms.</strong> Stays of 28 nights or more follow a <a href="https://www.airbnb.co.in/help/article/3735" target="_blank" rel="noopener noreferrer" className="underline">long-term cancellation policy</a> (Firm or Strict). Under Firm, cancelling late can cost you the nights stayed plus 30 more.</li>
          <li><strong>Illness is not an emergency for refunds.</strong> The <a href="https://www.airbnb.co.in/help/article/1320" target="_blank" rel="noopener noreferrer" className="underline">Major Disruptive Events Policy</a> does not cover unexpected illness or injury, so a changed surgery date falls under the listing&apos;s normal <a href="https://www.airbnb.co.in/help/article/475" target="_blank" rel="noopener noreferrer" className="underline">cancellation policy</a>. Our guide to the <Link href="/blogs/airbnb-cancellation-policy-india" className="underline">Airbnb cancellation policy in India</Link> shows the refunds in rupees.</li>
          <li><strong>Every attendant counts as a guest.</strong> Add extra people to the booking through Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/1515" target="_blank" rel="noopener noreferrer" className="underline">guest-change process</a> rather than bringing them quietly.</li>
          <li><strong>Pay only inside Airbnb.</strong> Its <a href="https://www.airbnb.co.in/help/article/199" target="_blank" rel="noopener noreferrer" className="underline">off-platform payment rules</a> say the stay itself must be paid on Airbnb. A &quot;near AIIMS, pay on UPI&quot; offer on WhatsApp is a common scam pattern.</li>
        </ul>

        <p className="mb-8">
          When the dates are uncertain, a shorter booking with a flexible policy that you <a href="https://www.airbnb.co.in/help/article/913" target="_blank" rel="noopener noreferrer" className="underline">extend through the app</a> is usually safer than paying for a month in one go.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Makes a Flat Near AIIMS Patient-Friendly?
        </h2>

        <p className="mb-6">
          A patient-friendly flat has step-free access, a safe bathroom, a kitchen, power backup and warm rooms. Photos rarely show these, so ask the host to confirm each one in the Airbnb chat before you pay.
        </p>

        <Table headers={["Check", "What to look for", "Why it matters"]} rows={checkRows} />

        <p className="mb-8">
          Winter adds two more points. Delhi&apos;s air is often poor from November to January, so ask whether there is an air purifier, or bring one if the patient&apos;s doctor advises it. Fog also delays trains and flights in December and January, so keep a buffer day before an appointment if you are travelling from another state.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should Foreign Patients Know?
        </h2>

        <p className="mb-8">
          Foreign patients and attendants can stay in an Airbnb, but the host must report every foreign guest online within 24 hours of arrival, as Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/1641" target="_blank" rel="noopener noreferrer" className="underline">India host guidance</a> explains. Send passport and visa copies through the Airbnb chat and pick a host who confirms they file the form. Our <Link href="/blogs/airbnb-id-proof-delhi-ncr" className="underline">Airbnb ID proof guide for Delhi NCR</Link> covers what Indian and foreign guests can be asked for. If treatment is at Medanta, Fortis or Artemis instead, see our guide to an <Link href="/blogs/airbnb-near-medanta-gurgaon" className="underline">Airbnb near Medanta Gurgaon</Link>.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Questions to Ask the Host Before Booking
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>We are here for treatment at AIIMS. How long does it take to reach the main gate by auto at 7 AM?</li>
          <li>Which floor is the flat on? Is there a lift, and are there steps at the entrance?</li>
          <li>Is the bathroom step-free, with a western toilet and a geyser?</li>
          <li>Is there inverter backup, and which points does it run?</li>
          <li>Can we cook? Is there RO water, a fridge and utensils?</li>
          <li>Is there a heater in each bedroom?</li>
          <li>Can attendants come and go late at night or before dawn?</li>
          <li>If the treatment date moves, can we extend or shorten the stay?</li>
          <li>Do you offer a weekly or monthly discount?</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Checklist Before You Travel to AIIMS
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>OPD card, referral letter, old reports and ID for the patient and each attendant</li>
          <li>First night sorted: rest-house enquiry, a shelter you can reach, or a paid backup</li>
          <li>Paid stay checked on a map for the morning route to AIIMS</li>
          <li>Lift or ground floor, bathroom, heater and power backup confirmed in the chat</li>
          <li>Cancellation policy and refund cut-off saved; flexible policy if dates are unclear</li>
          <li>For 28+ nights: full payment and long-term cancellation terms understood</li>
          <li>All payments made inside Airbnb or to a verified owner with written terms</li>
          <li>Warm clothes and bedding packed for December–January nights</li>
          <li>Nearby pharmacy, food or tiffin service and an auto contact noted</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When to Book a Flat Directly Instead
        </h2>

        <p className="mb-8">
          Airbnb works well when you find a listing that passes the patient checks. For a long or uncertain treatment, a furnished flat booked directly with a verified owner can be easier to extend or shorten. Get the rent, deposit and notice period in writing before you pay. Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book apartments, villas, farmhouses and venues for stays, celebrations, weddings and corporate events. For a family staying near a hospital, we can check lift access, power backup, kitchen and flexible dates with the owner before you book.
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
            Need a Flat Near AIIMS for Your Family?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us the dates, how many people are coming and whether the
            patient will stay with you. Effortless Events can help you find an
            apartment in South Delhi and confirm lift access, power backup,
            kitchen and flexible dates with the owner before you book.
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
