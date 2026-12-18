import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Airbnb with Jacuzzi in Delhi NCR: Costs & What to Check",

  description:
    "Want an Airbnb with a jacuzzi in Delhi, Gurgaon or Noida? See which tubs are real hot tubs, winter and Valentine's costs and the hygiene checks to make.",

  keywords: [
    "Airbnb with jacuzzi in Delhi",
    "Airbnb with private jacuzzi Gurgaon",
    "hot tub Airbnb Delhi NCR",
    "jacuzzi villa near Delhi for couples",
    "bathtub stay in Delhi for couples",
    "Valentine's Day staycation with jacuzzi Delhi",
  ],

  alternates: { canonical: "/blogs/airbnb-with-jacuzzi-delhi" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Airbnb with Jacuzzi in Delhi NCR: Costs & What to Check",

    description:
      "Jacuzzi bathtub, terrace hot tub or villa spa pool? How to tell them apart on Airbnb in Delhi NCR, what a night costs this winter and what to check before you pay.",

    images: ["/hp-3.webp"],
  },
};

const faqs = [
  {
    q: "Are there Airbnbs with a jacuzzi in Delhi?",
    a: "Yes. In December 2026, Airbnb's Delhi hot tub page listed about 260 rentals with more than 5,920 reviews, and its Gurugram hot tub page showed about 400 in late 2026. Most are studios or 1BHKs with a jacuzzi bathtub; outdoor hot tubs on terraces and villa spa pools are far fewer.",
  },
  {
    q: "How much does an Airbnb with a jacuzzi cost in Delhi NCR?",
    a: "Airbnb's Delhi hot tub page showed average prices of about ₹5,700–₹6,100 a night for January and February 2027. As a rough estimate, a studio with a jacuzzi bathtub costs ₹3,500–₹8,000, a suite with a private terrace hot tub ₹6,000–₹14,000 and a villa with a pool and jacuzzi ₹15,000–₹45,000, before fees and taxes.",
  },
  {
    q: "What is the difference between a jacuzzi, a hot tub and a bathtub on Airbnb?",
    a: "A jacuzzi bathtub is an indoor tub with jets that you fill and drain for each use. A hot tub is a larger tub, often outdoors, that holds treated water and is kept heated. A plain bathtub has no jets. Airbnb's hot tub filter relies on what hosts tick, so check the photos and ask which one you are getting.",
  },
  {
    q: "Is an Airbnb jacuzzi hygienic?",
    a: "It can be, if the host cleans and treats it properly. A jacuzzi bathtub should be cleaned and drained between guests, and a shared-water hot tub needs regular chemical testing. The US CDC advises checking with test strips, avoiding water that smells strongly of chemicals or has slimy tiles, and showering before you get in.",
  },
  {
    q: "Can you use an outdoor hot tub in Delhi in winter?",
    a: "Yes, if it is heated and you plan around the cold. Airbnb's Delhi page puts the average January temperature at about 14°C, so an unheated terrace tub is too cold. Ask the host how long the tub takes to heat, whether heating costs extra and the hours it can be used.",
  },
  {
    q: "Can unmarried couples book an Airbnb with a jacuzzi in Delhi NCR?",
    a: "Generally yes. No law in India bars unmarried adult couples from staying together, but each host sets their own ID and house rules. Book an entire place, read the house rules for local-ID or couple rules, and ask in the Airbnb chat before you pay.",
  },
  {
    q: "What if the jacuzzi in my Airbnb is not working?",
    a: "Tell the host in the Airbnb chat straight away, with photos. Airbnb's AirCover for guests covers a missing major advertised amenity, and guests must report problems within 72 hours of discovering them. Airbnb may rebook you or give a full or partial refund if the host cannot fix it.",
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
  ["How many listings?", "About 260 on Airbnb's Delhi hot tub page (Dec 2026); about 400 on its Gurugram hot tub page (late 2026)"],
  ["Most common type", "Studio or 1BHK with an indoor jacuzzi bathtub"],
  ["Rarer types", "Private terrace or garden hot tub; villa with a pool and a spa pool"],
  ["Average night price", "About ₹5,700 (Jan) to ₹6,100 (Feb) on Airbnb's Delhi hot tub page"],
  ["Rough night rate (estimate)", "₹3,500–₹8,000 jacuzzi bathtub; ₹6,000–₹14,000 terrace hot tub; ₹15,000–₹45,000 villa"],
  ["Busiest dates", "Christmas, New Year's Eve, Valentine's weekend (Sat 13–Sun 14 Feb 2027)"],
  ["Three checks before paying", "Which tub it really is; heating time and charges; how it is cleaned between guests"],
];

const typeRows = [
  [
    "Jacuzzi bathtub (indoor, with jets)",
    "Couples, one-night escape, winter",
    "Filled fresh for you; drained after; warm bathroom",
    "Hot water supply and geyser size; jets working; bathroom heater",
  ],
  [
    "Plain bathtub",
    "Couples who just want a long soak",
    "Cheapest; often listed as a 'bathtub' or 'spa' stay",
    "No jets; check it is not tagged as a hot tub",
  ],
  [
    "Private outdoor hot tub (terrace or garden)",
    "Couples, small groups of 2–4",
    "Kept heated with treated water; open-air view",
    "Heating time and charge; privacy from neighbours; cleaning and water tests",
  ],
  [
    "Villa or farm stay with pool plus jacuzzi or spa pool",
    "Groups of 6–15, birthdays, weekends",
    "Space, lawn, pool and tub in one place",
    "Which part is heated; tub hours; guest cap; caretaker",
  ],
];

const costRows = [
  ["Studio or 1BHK with a jacuzzi bathtub", "₹3,500–₹8,000", "₹6,000–₹12,000"],
  ["Suite or penthouse with a private terrace hot tub", "₹6,000–₹14,000", "₹10,000–₹22,000"],
  ["Villa or farm stay with a pool and jacuzzi", "₹15,000–₹45,000", "₹25,000–₹70,000"],
  ["Tub or pool heating (if charged separately)", "₹0–₹3,000", "₹0–₹5,000"],
  ["Room décor (balloons, petals, candles)", "₹1,500–₹6,000", "₹3,000–₹10,000"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="airbnb-with-jacuzzi-delhi"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-16"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/hp-3.webp"
          width={1024}
          height={682}
          fetchPriority="high"
          decoding="async"
          alt="Airbnb with jacuzzi in Delhi NCR: a private rooftop terrace at sunset with daybeds, cushions and paper lanterns"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Airbnb with Jacuzzi in Delhi NCR: Which Tub You Really Get, What It Costs and What to Check
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          An Airbnb with a jacuzzi in Delhi, Gurgaon or Noida is one of the most searched winter treats for couples: a warm soak on a cold night, a birthday surprise or a Valentine&apos;s weekend without flying anywhere. But &quot;jacuzzi&quot; on a listing can mean a bathtub with jets, a heated hot tub on a terrace or a spa pool at a farm villa, and the difference shows up only after you arrive. This guide explains the types, what they cost this winter, the hygiene and heating checks, and the questions to ask the host before you pay.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            Delhi NCR has a few hundred Airbnbs with a jacuzzi or hot tub,
            mostly studios and 1BHKs in South Delhi, Gurgaon and Noida with an
            indoor jacuzzi bathtub. Private terrace hot tubs and villa spa
            pools are rarer and dearer. Before booking, confirm which tub it
            is, whether it is heated, any heating charge and how it is cleaned
            between guests.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Airbnb with Jacuzzi in Delhi NCR at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Night rates marked as estimates are rough planning figures for winter 2026–27, not quotes. Airbnb counts and averages come from Airbnb&apos;s own Delhi and Gurugram hot tub pages, Airbnb rules are linked to its Help Centre, and health and travel figures are linked to the sources they come from.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Many Airbnbs in Delhi NCR Have a Jacuzzi?
        </h2>

        <p className="mb-6">
          More than most people expect, though far fewer than the city&apos;s ordinary flats. In December 2026, Airbnb&apos;s <a href="https://www.airbnb.co.in/delhi-india/stays/hot-tub" target="_blank" rel="noopener noreferrer" className="underline">Delhi hot tub page</a> listed about 260 rentals with more than 5,920 reviews and an average rating of 4.5. Only about 30 of them also had a pool, which tells you most are flats rather than villas. The listings it named ran from Defence Colony, Greater Kailash, Hauz Khas, Malviya Nagar and Vasant Kunj to Punjabi Bagh, Rohini, DLF Phases and Sushant Lok in Gurgaon and Noida sectors such as 45, 100 and 104.
        </p>

        <p className="mb-6">
          Airbnb&apos;s <a href="https://www.airbnb.co.in/gurugram-india/stays/hot-tub" target="_blank" rel="noopener noreferrer" className="underline">Gurugram hot tub page</a>, as seen in late 2026, showed about 400 rentals with more than 10,810 reviews and a 4.6 rating, about 170 of them with a pool. Gurgaon&apos;s list mixes Golf Course Road and DLF high-rises with farm stays towards Sainik Farm, the Aravalli side and Manesar. Hotels are a thinner alternative: Trip.com&apos;s <a href="https://uk.trip.com/hotels/jacuzzi/city/in/gurgaon.html" target="_blank" rel="noopener noreferrer" className="underline">Gurugram jacuzzi hotel page</a> showed only about 11 properties in December 2026.
        </p>

        <p className="mb-8">
          One caution about those numbers. Airbnb&apos;s hot tub filter counts what hosts tick in their amenity list, so the same filter can return a jets bathtub, an outdoor hot tub or a villa spa pool. Read the photos and description before you assume which one you are getting.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Jacuzzi, Hot Tub or Bathtub: Which One Is the Listing Offering?
        </h2>

        <p className="mb-6">
          The word &quot;jacuzzi&quot; is used loosely in Indian listings. There are four common set-ups, and each suits a different trip.
        </p>

        <Table
          headers={["What the listing has", "Best for", "How it works", "Check before booking"]}
          rows={typeRows}
        />

        <p className="mb-8">
          For most couples in winter, an indoor jacuzzi bathtub is the most practical choice: it is filled fresh for you, it is in a warm room, and it is the cheapest. An outdoor hot tub feels more special but depends on heating and privacy. If you want a heated pool for a group rather than a tub for two, our guide to a <Link href="/blogs/farmhouse-with-heated-pool-near-delhi" className="underline">farmhouse with a heated pool near Delhi</Link> covers pool heating, costs and safe swim hours. For a night in with a big screen instead, see our guide to an <Link href="/blogs/airbnb-with-home-theatre-delhi" className="underline">Airbnb with a home theatre in Delhi NCR</Link>.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does an Airbnb with a Jacuzzi Cost in Delhi NCR?
        </h2>

        <p className="mb-6">
          Airbnb&apos;s Delhi hot tub page showed average night prices of about ₹5,705 for January, ₹6,073 for February and ₹5,797 for December, with the low point around ₹4,969 in September. Its Gurugram hot tub page, as seen in late 2026, ran lower at about ₹3,700 for January and peaked at about ₹4,460 in February. These averages mix studios with villas, so treat them as a middle, not a quote.
        </p>

        <Table
          headers={["Cost line (estimate)", "Ordinary winter night", "Christmas, NYE or Valentine's weekend"]}
          rows={costRows}
        />

        <p className="mb-6">
          The pressure dates this season are Christmas (Friday 25 December 2026), New Year&apos;s Eve (Thursday 31 December) and Valentine&apos;s Day, which falls on Sunday 14 February 2027, making Saturday 13 February the hardest night to book. Demand for that weekend is real: <a href="https://indiantelevision.com/mam/agra-up-2000-jaisalmer-1400-valentines-weekend-hotel-bookings-jump-175-per-cent/" target="_blank" rel="noopener noreferrer" className="underline">Adara data reported on 7 February 2026</a> showed Valentine&apos;s weekend hotel bookings up 58% year on year, with many couples turning it into a short staycation, and <a href="https://curlytales.com/india/trending/v-day-short-trips-steal-spotlight-with-flight-surge-rise-in-hotel-bookings/" target="_blank" rel="noopener noreferrer" className="underline">Scapia data in Curly Tales</a> put hotel bookings up 68%, with Delhi among couples&apos; destinations.
        </p>

        <p className="mb-8">
          To save, book a Sunday-to-Thursday night, or the Friday before Valentine&apos;s weekend; our <Link href="/blogs/valentines-day-staycation-airbnb-near-delhi" className="underline">Valentine&apos;s Day staycation guide</Link> covers that weekend&apos;s cut-offs and décor rules. If you are planning a celebration around the stay, our guide to a <Link href="/blogs/birthday-staycation-airbnb-near-delhi" className="underline">birthday staycation at an Airbnb near Delhi</Link> covers décor costs and surprise set-ups.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Is an Airbnb Jacuzzi Hygienic and Safe?
        </h2>

        <p className="mb-6">
          It can be, but you are relying on the host&apos;s cleaning, so check rather than assume. A jacuzzi bathtub is drained after each use, so the risk is a dirty tub or jets; ask how it is cleaned between guests and look at recent reviews. A hot tub that keeps its water between guests needs chemical treatment. The US CDC&apos;s <a href="https://cdc.gov/healthy-swimming/safety/what-you-can-do-to-stay-healthy-in-hot-tubs.html" target="_blank" rel="noopener noreferrer" className="underline">hot tub advice</a> says:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-6">
          <li>Keep the water at no more than 40°C (104°F).</li>
          <li>Test the water with strips: free chlorine of at least 3 ppm (or bromine of 4–8 ppm) and a pH of 7.0–7.8.</li>
          <li>Avoid a tub with slimy or sticky tiles or a strong chemical smell.</li>
          <li>Shower before getting in, do not swallow the water and stay out if you have diarrhoea.</li>
          <li>Do not drink alcohol before or while using a hot tub.</li>
          <li>Keep children under 5 out, and if you are pregnant, talk to your doctor first.</li>
        </ul>

        <p className="mb-6">
          Airbnb puts the duty on hosts too. Its <a href="https://www.airbnb.co.in/help/article/2904" target="_blank" rel="noopener noreferrer" className="underline">safety requirements for homes</a> say hosts must disclose hazards such as a pool, provide instructions for features like hot tubs that could cause injury if misused, and fix known hazards, including a poorly maintained hot tub, before accepting bookings. Hosts who do not can face warnings, suspension or removal.
        </p>

        <p className="mb-8">
          Two more checks matter in a bathroom-centred stay. Airbnb&apos;s <a href="https://news.airbnb.com/an-update-on-our-policy-on-security-cameras" target="_blank" rel="noopener noreferrer" className="underline">security camera policy</a> bans indoor cameras in listings, so any camera you see inside should be reported. And a wet marble floor is slippery, so look for a bath mat and a grab rail if an older guest is coming. Our <Link href="/blogs/airbnb-safety-women-delhi-ncr" className="underline">Airbnb safety checklist for women in Delhi NCR</Link> explains how to sweep a room for hidden devices.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Can You Use a Jacuzzi or Hot Tub in Delhi&apos;s Winter?
        </h2>

        <p className="mb-6">
          Yes, and winter is when most people want one, but heating and hot water decide whether it works. Airbnb&apos;s Delhi page puts the average temperature at about 16°C in December and 14°C in January, and nights on the farm belts outside the city are colder. An unheated terrace tub is not usable at those temperatures.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Jacuzzi bathtub:</strong> ask the geyser size. A small geyser may fill the tub only lukewarm; a large or central water heater is better. Ask for a room heater in the bathroom.</li>
          <li><strong>Outdoor hot tub:</strong> ask how long it takes to heat (often several hours), whether you need to request it in advance and whether heating is charged. Airbnb&apos;s <a href="https://www.airbnb.com/help/article/199/paying-outside-airbnb" target="_blank" rel="noopener noreferrer" className="underline">rules on paying outside Airbnb</a> allow optional extras such as heating to be paid separately, so agree the price in the chat.</li>
          <li><strong>Power cuts and backup:</strong> jets and heaters need power. Ask whether the tub runs on inverter or generator backup.</li>
          <li><strong>Hours:</strong> villas and societies often limit outdoor tub use late at night because of noise. Ask the hours before you plan a midnight soak.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Where Are Jacuzzi Airbnbs in Delhi NCR?
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>South Delhi (Greater Kailash, Defence Colony, Hauz Khas, Malviya Nagar):</strong> studios and suites with jacuzzi bathtubs, close to restaurants. Good for a city date night without a car.</li>
          <li><strong>Gurgaon high-rises and DLF Phases:</strong> serviced studios and penthouses, some with terrace hot tubs. Our guide to an <Link href="/blogs/airbnb-in-gurgaon" className="underline">Airbnb in Gurgaon</Link> compares the areas and the legality check.</li>
          <li><strong>Noida sectors:</strong> fewer listings, mostly jacuzzi-bathtub flats in societies, so check gate and visitor rules.</li>
          <li><strong>Farm belts (Chhatarpur and Sainik Farm, Sohna Road, the Aravalli side, Manesar):</strong> villas with a pool and a jacuzzi or spa pool, best for groups with cars.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Can Couples Book an Airbnb with a Jacuzzi in Delhi NCR?
        </h2>

        <p className="mb-6">
          Generally yes. Most jacuzzi listings are marketed to couples, and Indian law does not bar unmarried adult couples from staying together. What varies is the host&apos;s own rules: some ask for ID at the door or do not accept local IDs. Under Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/4168" target="_blank" rel="noopener noreferrer" className="underline">house rules and fees policy</a>, rules must be in the listing at booking and cannot be added later, so read them before you pay.
        </p>

        <p className="mb-8">
          Our guide to a <Link href="/blogs/couple-friendly-farmhouse-near-delhi" className="underline">couple-friendly farmhouse near Delhi</Link> covers the legal position, ID rules and privacy checks in detail. A jacuzzi stay is also not a party venue: Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/2704/" target="_blank" rel="noopener noreferrer" className="underline">party and events rules</a> ban disruptive gatherings regardless of size, and only the people on the booking should use the tub.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What If the Jacuzzi Is Not Working When You Arrive?
        </h2>

        <p className="mb-6">
          Tell the host in the Airbnb chat at once, with photos or a short video. Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/3218" target="_blank" rel="noopener noreferrer" className="underline">AirCover for guests</a> covers a missing major advertised amenity and a heating failure in winter, and asks guests to notify the host within 72 hours of discovering the problem. If the host cannot fix it, Airbnb may rebook you at a comparable place or give a full or partial refund, including service fees.
        </p>

        <p className="mb-8">
          This protection only applies to bookings made and paid on Airbnb. Jacuzzi listings are popular on Instagram and WhatsApp, where copied photos and advance-payment scams are common; our guide to <Link href="/blogs/fake-airbnb-listing-scams-delhi-ncr" className="underline">fake Airbnb listing scams in Delhi NCR</Link> lists the red flags.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          10 Questions to Ask the Host Before Booking
        </h2>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li>Is it a jacuzzi bathtub with jets, a plain bathtub or an outdoor hot tub?</li>
          <li>Is it inside the room we book, or shared with other guests or the host?</li>
          <li>How is it cleaned between guests, and is the hot tub water tested and treated?</li>
          <li>How hot can the water get, and how long does it take to fill or heat?</li>
          <li>Is heating included, or is there a charge? How much?</li>
          <li>Does it run on power backup during a cut?</li>
          <li>What hours can we use it, especially an outdoor tub?</li>
          <li>Is an outdoor tub screened from neighbours and other buildings?</li>
          <li>Is the bathroom heated, with a non-slip mat?</li>
          <li>What ID do you need at check-in, and are there any couple or local-ID rules?</li>
        </ol>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Jacuzzi Airbnb Booking Checklist
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Tub type confirmed from photos and the host&apos;s answer, not just the &quot;hot tub&quot; filter</li>
          <li>Entire place, with recent reviews that mention the jacuzzi working and clean</li>
          <li>Heating time, charge and usage hours agreed in the Airbnb chat</li>
          <li>Room and bathroom heaters, geyser size and power backup confirmed</li>
          <li>House rules, ID rules and cancellation cut-off read and saved</li>
          <li>All payments on Airbnb; optional extras (heating, décor) agreed in writing</li>
          <li>Valentine&apos;s or New Year dates booked early, or a weeknight chosen to save</li>
          <li>On arrival: tub, jets, water temperature and cleanliness checked before you unpack</li>
          <li>Any problem reported in the chat with photos within 72 hours</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Booking a Jacuzzi Stay With Help
        </h2>

        <p className="mb-8">
          For a simple night for two, a well-reviewed studio with a jacuzzi bathtub booked on Airbnb is usually enough. For a villa with a pool and a spa tub for a birthday, an anniversary or Valentine&apos;s weekend with friends, it helps to have someone confirm heating, hours and cleaning with the owner first. Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book apartments, villas, farmhouses and venues for stays, private celebrations, weddings and corporate events. We can check the tub, heating and house rules with the owner before you pay.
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
            Want a Stay with a Jacuzzi or Pool?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your dates, the occasion and how many people are coming.
            Effortless Events can help you find an apartment, villa or
            farmhouse across Delhi NCR and confirm the tub, heating and house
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
