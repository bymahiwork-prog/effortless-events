import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Airbnb Near Medanta Gurgaon: Stay Guide for Patient Families",

  description:
    "Need an Airbnb near Medanta Gurgaon? Closest sectors, Airbnb vs guest house, monthly costs, refund rules, patient-friendly checks and a checklist.",

  keywords: [
    "Airbnb near Medanta Gurgaon",
    "stay near Medanta hospital for patient family",
    "serviced apartment near Medanta Gurgaon",
    "monthly stay near Medanta Gurgaon",
    "Airbnb near Fortis Gurgaon",
    "where to stay near Artemis hospital Gurgaon",
    "Airbnb for medical stay in Gurgaon",
  ],

  alternates: { canonical: "/blogs/airbnb-near-medanta-gurgaon" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Airbnb Near Medanta Gurgaon: Stay Guide for Patient Families",

    description:
      "Where families of patients can stay near Medanta and other Gurgaon hospitals: best sectors, Airbnb vs hotel vs guest house, monthly stay rules and what to check.",

    images: ["/hp-11.webp"],
  },
};

const faqs = [
  {
    q: "Which area is best to stay near Medanta Gurgaon?",
    a: "Sectors 38, 39 and 40 around the Medicity campus are closest, often walking distance or a short auto ride. Sectors 46–47, Sohna Road and South City give more apartment choice within a short cab ride. Pick by how often you must reach the hospital, not by the lowest price.",
  },
  {
    q: "How much does it cost to stay near Medanta Hospital?",
    a: "As a rough estimate, a budget guest house room costs about ₹600–₹1,800 a night, an entire one-bedroom Airbnb or serviced apartment about ₹2,000–₹4,500 a night, and a two-bedroom flat about ₹3,500–₹7,000. Monthly stays usually work out cheaper per night. Check the total with fees before booking.",
  },
  {
    q: "Is an Airbnb better than a hotel for a long hospital stay?",
    a: "For stays of a week or more, an entire apartment is often easier because you get a kitchen for the patient's diet, a washing machine and room for two or three attendants. For one or two nights around a test or a check-up, a hotel or guest house close to the gate is simpler.",
  },
  {
    q: "How does Airbnb payment work for a monthly stay in India?",
    a: "Airbnb's Help Centre says that for domestic stays of more than 28 nights in India, the full amount is charged when the booking is confirmed, not month by month. Long stays also follow the host's long-term cancellation policy, so read it before paying for a month up front.",
  },
  {
    q: "Will Airbnb refund me if the surgery is postponed?",
    a: "Not automatically. Airbnb's Major Disruptive Events Policy lists unexpected injury or illness as not covered, so a refund depends on the listing's cancellation policy and the host's goodwill. When dates are uncertain, book a flexible policy or a shorter stay and extend it later.",
  },
  {
    q: "Can foreign patients stay in an Airbnb in Gurgaon?",
    a: "Yes. The host must report foreign guests to the immigration authorities online within 24 hours of arrival, so keep passport and visa copies ready for every foreign guest, including attendants. Book a host who confirms they file this form.",
  },
  {
    q: "What is the nearest metro station to Medanta?",
    a: "There is no metro station at the hospital gate. The Yellow Line's terminal station at HUDA City Centre (now Millennium City Centre Gurugram) is the usual one, followed by a cab or auto ride of roughly 15–20 minutes depending on traffic.",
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
  ["Closest pockets to Medanta", "Sectors 38, 39 and 40 around the Medicity campus"],
  ["More apartment choice, short cab ride", "Sectors 46–47, Sohna Road, South City I and II, Sector 31–32"],
  ["Best stay for 1–2 nights", "Guest house or hotel room near the hospital gate"],
  ["Best stay for 1 week or more", "Entire 1–2 BHK apartment with a kitchen, lift and power backup"],
  ["Rough cost (estimate)", "₹600–₹1,800 a night (guest house); ₹2,000–₹7,000 a night (entire flat)"],
  ["Monthly stays on Airbnb in India", "Full amount charged at booking for domestic stays over 28 nights"],
  ["If treatment dates move", "Illness is not covered by Airbnb's disruptive-events policy; the cancellation policy decides"],
  ["Foreign patients", "Host must file a C-Form within 24 hours; carry passport and visa copies"],
];

const areaRows = [
  ["Sectors 38, 39, 40 (Medicity side, Islampur)", "Medanta", "Walking distance or a short auto ride", "Guest houses, small hotels, serviced apartments, some Airbnb flats"],
  ["Sectors 46, 47 and Sohna Road start", "Medanta, Artemis", "Short cab ride (estimate 5–15 min outside rush hour)", "Builder floors and apartments; more 1–2 BHK choice"],
  ["South City I and II, Sectors 41–44", "Fortis (Sector 44), Medanta", "Short cab ride to both", "Apartments and builder floors; close to markets"],
  ["Sushant Lok, Sector 43", "Max Gurugram and Paras (both Sector 43)", "Short cab ride", "Builder floors, serviced apartments"],
  ["Sectors 50–51, Nirvana Country", "Artemis and CK Birla (both Sector 51)", "Short cab ride", "Quieter gated areas; independent floors"],
  ["Golf Course Road and Cyber City side", "Fortis, Max", "Longer in peak traffic", "Higher-end serviced apartments, more expensive"],
];

const stayRows = [
  ["Guest house or budget hotel room", "₹600–₹1,800", "1–3 nights, one attendant, tests or OPD visits", "Cleanliness, lift, hot water, whether a second attendant is allowed"],
  ["Private room in a shared flat", "₹1,200–₹2,500", "Single attendant on a budget for a week or two", "Shared kitchen and bathroom; check the host's visitor and timing rules"],
  ["Entire 1 BHK (Airbnb or serviced apartment)", "₹2,000–₹4,500", "Patient plus 1–2 attendants, 1–4 weeks", "Kitchen, washing machine, lift, inverter backup"],
  ["Entire 2 BHK", "₹3,500–₹7,000", "Family taking shifts, recovery stays, foreign patients with attendants", "Step-free bathroom, ground floor or lift, quiet bedroom for the patient"],
];

const monthRows = [
  ["Entire 1 BHK, monthly", "₹45,000–₹90,000"],
  ["Entire 2 BHK, monthly", "₹70,000–₹1,40,000"],
  ["Cook or tiffin for a special diet", "₹6,000–₹15,000 a month"],
  ["Cabs to and from the hospital", "₹3,000–₹12,000 a month, depending on trips"],
  ["Laundry, groceries, medicines delivery", "Varies; budget a buffer of ₹5,000–₹10,000"],
];

const checkRows = [
  ["Getting the patient in", "Lift or ground floor; no steps at the entrance; wheelchair fits the door", "Recovery after surgery is hard on stairs"],
  ["Bathroom", "Western toilet, space to stand beside the patient, anti-slip floor, grab bar if possible", "Most falls at home happen here"],
  ["Kitchen", "Working stove, fridge, utensils, RO water", "Hospital diets often need home-cooked food"],
  ["Power", "Inverter or building power backup for fans, lights and Wi-Fi", "Nebulisers and phone charging cannot wait"],
  ["Winter comfort", "Room heater or AC with heat mode, geyser, warm bedding", "December and January nights are cold"],
  ["Quiet", "Away from a main road, bar or construction", "Patients need daytime sleep"],
  ["Access at odd hours", "Self check-in or 24-hour guard; cab pick-up at night is easy", "Emergencies and discharges rarely run to schedule"],
  ["Washing machine", "In the flat or a laundry nearby", "Long stays create a lot of laundry"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="airbnb-near-medanta-gurgaon"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-12"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/hp-11.webp"
          width={750}
          height={500}
          fetchPriority="high"
          decoding="async"
          alt="Airbnb near Medanta Gurgaon: a clean serviced apartment living room with red armchairs and an air conditioner, suited to a family staying near hospital"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Airbnb Near Medanta Gurgaon: Where Patient Families Can Stay
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          When someone in the family is admitted to Medanta or another big Gurgaon hospital, the question of where everyone else will sleep comes up within hours. Looking for an Airbnb near Medanta Gurgaon is a different search from booking a holiday: the stay may run for weeks, dates can change overnight, and the flat has to work for a patient who has just been discharged. This guide covers the closest sectors, the kind of stay to book, rough costs, Airbnb&apos;s rules for long stays and the checks that matter for a patient.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            For a short visit, book a guest house or hotel room in Sectors 38–40
            near the Medanta campus. For a week or longer, book an entire 1–2 BHK
            apartment with a kitchen, lift and power backup in Sectors 38–47,
            Sohna Road or South City. Expect roughly ₹2,000–₹7,000 a night for
            a whole flat, and choose a flexible cancellation policy because
            treatment dates often move.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Airbnb Near Medanta Gurgaon at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          All prices on this page are rough planning estimates for Gurgaon in winter 2026–27, not quotes. Airbnb policy points are linked to Airbnb&apos;s Help Centre. Check your hospital&apos;s own attendant and visiting rules with its patient-services desk.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Why Do Families Need a Stay Near the Hospital?
        </h2>

        <p className="mb-6">
          Large hospitals usually let only a limited number of attendants stay with an admitted patient, so the rest of the family needs a base nearby. The stays are long. India received about 5.07 lakh foreign medical travellers in 2025, and they stayed an average of 23.4 days, far longer than holiday or business visitors, according to a <a href="https://theprint.in/economy/baghdad-to-nairobi-patients-are-choosing-indian-hospitals-medical-travellers-surged-2x-in-a-decade/3107671/" target="_blank" rel="noopener noreferrer" className="underline">ThePrint report from 26 November 2026</a>. The same report notes that patients usually travel with family, which adds accommodation, food and local transport costs. Families coming from other states face the same problem. If treatment is at AIIMS in Delhi instead, see our guide on <Link href="/blogs/where-to-stay-near-aiims-delhi" className="underline">where to stay near AIIMS Delhi</Link>.
        </p>

        <p className="mb-8">
          Medanta – The Medicity sits in Sector 38, Gurugram, on CH Baktawar Singh Road, and has 1,300+ beds, according to a <a href="https://housing.com/news/medanta-hospital-gurgaon" target="_blank" rel="noopener noreferrer" className="underline">Housing.com guide to the hospital</a>. Hotel booking sites already treat it as a landmark: an <a href="https://www.oyorooms.com/hotels-in-medanta-hospital-gurgaon/" target="_blank" rel="noopener noreferrer" className="underline">OYO page for hotels near Medanta</a> listed dozens of properties in December 2026, and many Airbnb flats in the area now put &quot;near Medanta&quot; in their titles. The choice is wide, but quality varies a lot.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Area Is Best to Stay Near Medanta and Other Gurgaon Hospitals?
        </h2>

        <p className="mb-6">
          The best area is the one closest to your hospital that still has the type of stay you need. Sectors 38, 39 and 40 are closest to Medanta, while Fortis, Max, Paras, Artemis and CK Birla sit a few sectors away (hospital sectors as listed by <a href="https://housing.com/news/hospitals-in-gurgaon" target="_blank" rel="noopener noreferrer" className="underline">Housing.com</a>). Travel times below are rough estimates outside rush hour.
        </p>

        <Table
          headers={["Area", "Hospitals nearby", "Travel to hospital (estimate)", "Typical stays"]}
          rows={areaRows}
        />

        <p className="mb-8">
          There is no metro station at Medanta&apos;s gate. Families using the Yellow Line usually get off at HUDA City Centre (now renamed Millennium City Centre Gurugram) and take a cab or auto for roughly 15–20 minutes, as a <a href="https://blog.travelkhana.com/rail-info/nearest-metro-station-medanta-medicity/" target="_blank" rel="noopener noreferrer" className="underline">TravelKhana guide from March 2026</a> describes. If someone has to make the trip twice a day, a flat within an auto ride of the hospital saves hours each week.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Airbnb, Hotel or Guest House: Which Should You Book?
        </h2>

        <p className="mb-6">
          For one to three nights, a clean guest house or hotel near the gate is simplest. For a week or more, an entire apartment usually wins because you can cook, wash clothes and fit two or three attendants. The table compares the options with rough nightly estimates.
        </p>

        <Table
          headers={["Stay type", "Rough price per night (estimate)", "Best for", "What to check"]}
          rows={stayRows}
        />

        <p className="mb-8">
          Budget rooms near Medanta are cheap: OYO&apos;s page showed prices from about ₹618 a night in December 2026. The trade-off is space and a kitchen. If the patient will spend recovery time with you after discharge, or needs a special diet, an entire flat with a kitchen matters more than the last few hundred rupees.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do Monthly Airbnb Stays Work in India?
        </h2>

        <p className="mb-6">
          A stay of 28 nights or more is a monthly stay on Airbnb, and two rules work differently from a normal booking.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          You may pay the whole month up front
        </h3>

        <p className="mb-6">
          In most countries Airbnb splits monthly stays into instalments, but its <a href="https://www.airbnb.co.in/help/article/245" target="_blank" rel="noopener noreferrer" className="underline">Help Centre page on paying for a monthly stay</a> says that for domestic stays of more than 28 nights in India, the full amount is charged when the reservation is confirmed. Plan your cash flow, and keep hospital deposits in mind.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          A long-term cancellation policy applies
        </h3>

        <p className="mb-6">
          Monthly stays follow the host&apos;s <a href="https://www.airbnb.co.in/help/article/3735" target="_blank" rel="noopener noreferrer" className="underline">long-term cancellation policy</a>, either Firm or Strict. Under Firm, cancelling at least 30 days before check-in gets a full refund. Later than that, the host keeps payment for the nights already stayed plus 30 more nights. Strict is tighter still. In practice, a monthly booking you have to cut short can cost you a month.
        </p>

        <p className="mb-6">
          Many hosts also set weekly or monthly discounts, so compare the total for 27 nights against 28 or more. Sometimes two shorter bookings with a flexible policy are safer than one long, locked-in one. Our guide to a <Link href="/blogs/monthly-airbnb-gurgaon" className="underline">monthly Airbnb in Gurgaon</Link> covers long stays in more detail.
        </p>

        <p className="mb-6 font-semibold text-black">
          Rough monthly budget for a family base near the hospital (estimates):
        </p>

        <Table headers={["Item", "Rough monthly cost (estimate)"]} rows={monthRows} />

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What If the Surgery or Discharge Date Changes?
        </h2>

        <p className="mb-6">
          Plan for dates to move, because Airbnb will not treat a change in treatment as an emergency. Its <a href="https://www.airbnb.co.in/help/article/1320" target="_blank" rel="noopener noreferrer" className="underline">Major Disruptive Events Policy</a> lists &quot;unexpected injury or illness&quot; as not covered. A refund then depends on the listing&apos;s <a href="https://www.airbnb.co.in/help/article/475" target="_blank" rel="noopener noreferrer" className="underline">cancellation policy</a> and on the host. Our guide to the <Link href="/blogs/airbnb-cancellation-policy-india" className="underline">Airbnb cancellation policy in India</Link> works through the refunds with rupee examples.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Book a flexible or moderate policy</strong> when the admission date is not fixed, even if it costs a little more.</li>
          <li><strong>Book a shorter stay and extend it.</strong> You can ask the host to <a href="https://www.airbnb.co.in/help/article/913" target="_blank" rel="noopener noreferrer" className="underline">change the reservation dates</a> through the app; extensions are easier when the host knows your situation early.</li>
          <li><strong>Tell the host the reason</strong> in the Airbnb chat. Many hosts near hospitals are used to discharge dates moving and will hold the flat for a day or two.</li>
          <li><strong>Ask about early check-in and late checkout</strong> for admission and discharge days, which rarely follow the standard 3 PM and 11 AM timings.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Makes a Stay Patient-Friendly?
        </h2>

        <p className="mb-6">
          A patient-friendly flat has step-free access, a safe bathroom, a kitchen, power backup and quiet rooms. Photos rarely show these clearly, so ask the host to confirm each one in the chat.
        </p>

        <Table headers={["Check", "What to look for", "Why it matters"]} rows={checkRows} />

        <p className="mb-8">
          Winter adds two things. Delhi NCR&apos;s air is often poor from November to January, so ask whether the flat has an air purifier, or bring one if the patient has a lung or heart condition and their doctor advises it. Fog can also delay flights; on one day in December 2025, 118 flights were cancelled at Delhi airport, as <a href="https://www.businesstoday.in/amp/india/story/fog-disruptions-118-flights-cancelled-many-redirected-at-delhi-airport-508619-2025-12-30" target="_blank" rel="noopener noreferrer" className="underline">Business Today reported</a>. Build a buffer day into arrival plans before an admission.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should Foreign Patients and Attendants Know?
        </h2>

        <p className="mb-6">
          Foreign patients can book an Airbnb in Gurgaon, but the host has paperwork to do. Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/1641" target="_blank" rel="noopener noreferrer" className="underline">India guidance for hosts</a> says hosts must report foreign guests online within 24 hours of arrival (the C-Form), with passport and visa details, and keep a guest register. Send copies of every foreign guest&apos;s passport and visa through the Airbnb chat, including attendants, and choose a host who confirms they file the form. Our <Link href="/blogs/airbnb-id-proof-delhi-ncr" className="underline">Airbnb ID proof guide for Delhi NCR</Link> explains what hosts can ask for.
        </p>

        <p className="mb-8">
          If you are flying into Delhi late at night before an admission, our guide to an <Link href="/blogs/airbnb-near-delhi-airport" className="underline">Airbnb near Delhi airport</Link> covers the first night. As a rough estimate, the drive from the airport to GurgaonGurgaon&apos;s hospital belt is usually reachable from the airport by road in well under an hour outside peak traffic, but plan around rush hour on NH-48.apos;s hospital belt takes 30–60 minutes depending on traffic, so avoid the NH-48 rush hours if you can.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Can Patient Families Avoid Booking Scams?
        </h2>

        <p className="mb-6">
          Families in a hurry are easy targets. Fake &quot;near hospital&quot; listings on social media, hosts asking for UPI payment outside the app and lookalike payment links all turn up. Keep the booking and every payment inside Airbnb, and never pay a &quot;security deposit&quot; by UPI to a stranger. Our guide to <Link href="/blogs/fake-airbnb-listing-scams-delhi-ncr" className="underline">fake Airbnb listing scams in Delhi NCR</Link> lists the red flags.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Questions to Ask the Host Before Booking
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>We are here for treatment at [hospital]. How long does it take to get there by cab or auto at night?</li>
          <li>Is the flat on the ground floor or served by a lift? Are there any steps at the entrance?</li>
          <li>Is the bathroom step-free, with a western toilet? Is there a grab bar?</li>
          <li>Is there inverter or building power backup? Which points does it run?</li>
          <li>Is the kitchen fully usable, with RO water and a fridge?</li>
          <li>Is there a room heater, geyser and a washing machine?</li>
          <li>Can attendants come and go at any hour, and can a visitor drop off food?</li>
          <li>If the discharge date moves, can we extend or shorten the stay?</li>
          <li>For foreign guests: do you file the C-Form, and what do you need from us?</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Checklist Before You Pay
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Distance to your hospital checked on a map at the hour you will travel</li>
          <li>Entire place booked if the patient will stay there after discharge</li>
          <li>Lift or ground floor, step-free bathroom and power backup confirmed in the chat</li>
          <li>Cancellation policy and refund cut-off date saved</li>
          <li>For 28+ nights: full payment up front and the long-term cancellation terms understood</li>
          <li>Early check-in or late checkout agreed for admission and discharge days</li>
          <li>ID for every adult; passport and visa copies for foreign guests</li>
          <li>All payments made inside Airbnb</li>
          <li>Nearby pharmacy, grocery delivery and a reliable cab or auto contact noted</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When to Book Directly Instead
        </h2>

        <p className="mb-8">
          Airbnb works well when you can find a listing that ticks the patient checks. For a long or uncertain stay, a furnished apartment booked directly with a verified owner can be easier to extend or shorten without platform penalties. Get the terms in writing before you pay. Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book apartments, villas, farmhouses and venues for stays, celebrations, weddings and corporate events. For a family staying near a hospital, we can check lift access, power backup, kitchen and flexible dates with the owner before you book.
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
            Need a Stay Near a Gurgaon Hospital?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us the hospital, the dates and how many people are coming.
            Effortless Events can help you find an apartment in Gurgaon and
            confirm lift access, power backup, kitchen and flexible dates with
            the owner before you book.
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
