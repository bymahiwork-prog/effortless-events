import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Airbnb with Home Theatre in Delhi NCR: Costs & Checks",

  description:
    "Want an Airbnb with a home theatre or projector in Delhi, Gurgaon or Noida? Compare it with a private theatre, see winter costs and what to check first.",

  keywords: [
    "Airbnb with home theatre in Delhi",
    "Airbnb with home theater Delhi",
    "Airbnb with projector Delhi",
    "private theatre Airbnb Gurgaon",
    "home theatre villa near Delhi",
    "movie night staycation Delhi NCR",
    "Airbnb vs private theatre for couples Delhi",
  ],

  alternates: { canonical: "/blogs/airbnb-with-home-theatre-delhi" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Airbnb with Home Theatre in Delhi NCR: Costs & Checks",

    description:
      "Projector room, big-screen lounge or a villa with a cinema? How to tell them apart on Airbnb in Delhi NCR, what a winter movie-night stay costs and what to check.",

    images: ["/farm-39.webp"],
  },
};

const faqs = [
  {
    q: "Are there Airbnbs with a home theatre in Delhi?",
    a: "Yes. Airbnb runs separate home theater category pages for Delhi, New Delhi, Gurugram and areas such as Vasant Kunj and South West Delhi. Most listings are flats with a projector or a large TV and a sound bar; dedicated cinema rooms with recliners are rarer and usually in villas or farm stays.",
  },
  {
    q: "How much does an Airbnb with a home theatre cost in Delhi NCR?",
    a: "As a rough estimate for winter 2026–27, a studio or 1BHK with a projector costs about ₹3,000–₹7,000 a night, a 2–3BHK with a theatre room ₹7,000–₹16,000 and a villa with a cinema room ₹15,000–₹45,000, before fees and taxes. Christmas, New Year's Eve and Valentine's weekend cost more.",
  },
  {
    q: "Is a private theatre cheaper than an Airbnb with a projector?",
    a: "For a single movie, yes. A CherishX private movie date in Pitampura was listed at ₹2,149 per couple for three hours in December 2026. An Airbnb costs more but includes the night, a kitchen and no time limit, so it suits a birthday, an anniversary or a full evening rather than one film.",
  },
  {
    q: "Can I use my own Netflix account on an Airbnb TV?",
    a: "Usually yes. Netflix's help pages say you can sign in on a TV at a hotel or holiday rental. Sign out from the TV's Netflix settings before you leave, and check whether the TV is a smart TV or needs your phone or a laptop with an HDMI cable.",
  },
  {
    q: "Can we watch a movie with friends at an Airbnb in Delhi?",
    a: "Yes, if everyone is on the booking. Airbnb's rules ban disruptive parties and open-invite gatherings regardless of size, and extra visitors need the host's agreement. Keep the volume down late at night, especially in a society flat.",
  },
  {
    q: "What if the projector or sound system at my Airbnb is not working?",
    a: "Message the host in the Airbnb chat at once, with photos or a short video. Airbnb's AirCover for guests covers missing major advertised amenities and asks guests to tell the host within 72 hours of discovering a problem. If it cannot be fixed, Airbnb may rebook you or give a full or partial refund.",
  },
  {
    q: "Is a projector or a big TV better for a movie night stay?",
    a: "A projector gives a bigger picture but needs a dark room and works best after sunset. A large TV is brighter, works in daylight and usually has apps built in. For a winter evening in Delhi, either works; ask for the screen size and a photo of the room at night.",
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
  ["Are there any?", "Yes: Airbnb has home theater category pages for Delhi, New Delhi, Gurugram, Vasant Kunj and South West Delhi (Dec 2026)"],
  ["Most common set-up", "Flat with a ceiling projector or a 65–85 inch TV plus a sound bar"],
  ["Rarer set-up", "Dedicated cinema room with recliners, or a villa lounge with a big screen"],
  ["Rough night rate (estimate)", "₹3,000–₹7,000 flat; ₹7,000–₹16,000 theatre-room flat; ₹15,000–₹45,000 villa"],
  ["Cheaper alternative", "Private theatre room: ₹2,149 per couple for 3 hours (CherishX, Pitampura, Dec 2026)"],
  ["Busiest dates", "Christmas (Fri 25 Dec), New Year's Eve (Thu 31 Dec), Valentine's weekend (Sat 13–Sun 14 Feb 2027)"],
  ["Three checks before paying", "Screen type and size; streaming apps and logins; room darkness and sound limits"],
];

const typeRows = [
  [
    "Projector in a living room",
    "Couples, a night in",
    "Big picture for the price; often a pull-down or wall screen",
    "Blackout curtains; projector brightness; where the sound comes from",
  ],
  [
    "Large smart TV with a sound bar",
    "Families, daytime viewing, sport",
    "Bright in daylight; apps built in; simple to use",
    "Screen size in inches; which apps; whether the sound bar works",
  ],
  [
    "Dedicated theatre room (recliners, acoustic walls)",
    "Birthdays, anniversaries, small groups of 4–8",
    "Feels like a private cinema; sound kept inside the room",
    "Seat count; air conditioning or heater in the room; any hourly limits",
  ],
  [
    "Villa or farm stay lounge with a big screen",
    "Groups of 8–15 with cars",
    "Space, lawn, kitchen and screen in one place",
    "Guest cap; outdoor screening rules; power backup; caretaker hours",
  ],
];

const costRows = [
  ["Studio or 1BHK with a projector or large TV", "₹3,000–₹7,000", "₹5,000–₹11,000"],
  ["2–3BHK flat with a theatre room", "₹7,000–₹16,000", "₹12,000–₹25,000"],
  ["Villa or farm stay with a cinema room or lounge screen", "₹15,000–₹45,000", "₹25,000–₹70,000"],
  ["Room décor (balloons, fairy lights, cake table)", "₹1,500–₹6,000", "₹3,000–₹10,000"],
  ["Food delivery or snacks for the movie", "₹800–₹3,000", "₹1,500–₹5,000"],
];

const compareRows = [
  ["Listed price", "₹2,149 per couple for 3 hours (CherishX, Dec 2026)", "Estimate ₹3,000–₹16,000 a night for most flats"],
  ["Time limit", "Fixed slot; overtime is charged or not allowed", "Whole evening and night; check-out next morning"],
  ["Screen and sound", "Often 150-inch screen and surround sound", "Varies a lot: ask for size and photos"],
  ["Food", "Usually ordered from the venue or not included", "Kitchen, delivery or your own snacks"],
  ["Privacy", "Private room in a commercial space", "Entire place to yourselves"],
  ["Best for", "One film, a quick surprise, a short date", "A birthday, an anniversary, a full night in"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="airbnb-with-home-theatre-delhi"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-18"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/farm-39.webp"
          width={1600}
          height={1066}
          fetchPriority="high"
          decoding="async"
          alt="Airbnb with home theatre in Delhi: a villa lounge with a recliner, sofas, a bean bag and a large wall TV, set up for a movie night"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Airbnb with Home Theatre in Delhi NCR: What You Really Get, What It Costs and What to Check
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          An Airbnb with a home theatre in Delhi, Gurgaon or Noida has become a popular winter plan: a movie night on a big screen when it is too cold or hazy to go out, a birthday surprise, or a Valentine&apos;s evening without a crowded cinema. But &quot;home theatre&quot; on a listing can mean anything from a small projector on a shelf to a soundproofed room with recliners, and the difference only shows when you arrive. This guide explains the set-ups, what they cost this winter, how they compare with a private theatre room, and what to ask the host before you pay.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            Delhi NCR has Airbnbs with a home theatre in South Delhi, Gurgaon
            and Noida, mostly flats with a projector or a large TV and a sound
            bar. Dedicated cinema rooms are rarer and usually in villas. Before
            booking, confirm the screen type and size, the streaming apps, how
            dark the room gets and any sound limits at night.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Airbnb with Home Theatre in Delhi NCR at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Night rates marked as estimates are rough planning figures for winter 2026–27, not quotes. Airbnb rules are linked to its Help Centre, and the private theatre price is linked to the listing it comes from.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Are There Airbnbs with a Home Theatre in Delhi NCR?
        </h2>

        <p className="mb-6">
          Yes. Airbnb runs separate home theater category pages for <a href="https://www.airbnb.com/delhi-india/stays/home-theater" target="_blank" rel="noopener noreferrer" className="underline">Delhi</a>, New Delhi, <a href="https://airbnb.com/gurugram-india/stays/home-theater" target="_blank" rel="noopener noreferrer" className="underline">Gurugram</a> and smaller areas such as Vasant Kunj, South West Delhi and South East Delhi, which is a good sign that people search for them. Listings on those pages, as seen in December 2026, include South Delhi flats sold on a &quot;2BHK plus home theatre&quot; idea and Gurgaon homes advertising a private cinema experience or a screen of more than 100 inches.
        </p>

        <p className="mb-8">
          One caution. Those category pages do not say how many listings actually have a home theatre; the headline figures on them are for the whole city. Airbnb&apos;s amenity filter also relies on what hosts tick, so the same filter can return a projector in a bedroom or a full cinema room. Read the photos and the description before you assume which one you are getting.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Does &quot;Home Theatre&quot; Mean on an Airbnb Listing?
        </h2>

        <p className="mb-6">
          In Delhi NCR listings, the term covers four quite different set-ups. Each suits a different kind of evening.
        </p>

        <Table
          headers={["What the listing has", "Best for", "Why people pick it", "Check before booking"]}
          rows={typeRows}
        />

        <p className="mb-8">
          For a couple on a winter night, a flat with a good projector and blackout curtains is usually the best value. For a birthday with friends, a dedicated theatre room or a villa lounge works better because there is space to sit everyone and the sound stays inside. If you want a warm soak as well as a film, our guide to an <Link href="/blogs/airbnb-with-jacuzzi-delhi" className="underline">Airbnb with a jacuzzi in Delhi NCR</Link> explains which tubs are which.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Much Does an Airbnb with a Home Theatre Cost in Delhi NCR?
        </h2>

        <p className="mb-6">
          There is no published average for home theatre stays alone, so use the city figures as a guide. Airbnb&apos;s Delhi page showed average night prices of about US$34 in December, US$32 in January and US$33 in February, compared with about US$28 in May and June. Its Gurugram page showed about US$28 for January and US$30 for February. Those averages include every kind of rental, and a listing with a theatre room usually sits above them.
        </p>

        <Table
          headers={["Cost line (estimate)", "Ordinary winter night", "Christmas, NYE or Valentine's weekend"]}
          rows={costRows}
        />

        <p className="mb-8">
          The pressure dates this season are Christmas (Friday 25 December 2026), New Year&apos;s Eve (Thursday 31 December), the Republic Day long weekend (Saturday 23 to Tuesday 26 January 2027) and Valentine&apos;s Day, which falls on Sunday 14 February 2027, making Saturday 13 February the hardest night to book. To save, choose a Sunday-to-Thursday night. Our guide to a <Link href="/blogs/birthday-staycation-airbnb-near-delhi" className="underline">birthday staycation at an Airbnb near Delhi</Link> covers décor costs and how to set up a surprise.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Airbnb with a Projector or a Private Theatre: Which Is Better?
        </h2>

        <p className="mb-6">
          It depends on whether you want one film or a whole night. Private theatre rooms have spread across Delhi NCR for couples and small celebrations. A <a href="https://cherishx.com/experience/5927/delhi-ncr/private-movie-date-for-couple" target="_blank" rel="noopener noreferrer" className="underline">CherishX private movie date</a> in Pitampura was listed at ₹2,149 per couple for a three-hour screening in December 2026, with a 150-inch screen, surround sound, recliners and balloon décor, but no meal or pick-up. Chains such as The Binge Town also rent private screening rooms by the hour; a <a href="https://theprint.in/ani-press-releases/the-binge-town-elevates-celebration-experience-across-india/1935758" target="_blank" rel="noopener noreferrer" className="underline">January 2024 press release</a> gave a minimum booking of 1.5 hours from ₹1,300 and named a Janakpuri branch.
        </p>

        <Table
          headers={["", "Private theatre room", "Airbnb with home theatre"]}
          rows={compareRows}
        />

        <p className="mb-8">
          In short, a private theatre is cheaper and has a better screen for one film. An Airbnb costs more but gives you the whole evening, a kitchen, a bed and no clock, which is why people book one for an anniversary, a proposal or a birthday rather than a single movie.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Can You Use Netflix and Other Apps on an Airbnb TV?
        </h2>

        <p className="mb-6">
          Usually yes, but plan it. Netflix&apos;s <a href="https://help.netflix.com/en/node/24853" target="_blank" rel="noopener noreferrer" className="underline">help page on using Netflix outside your home</a> says you can sign in on a TV at a hotel or holiday rental, and its <a href="https://help.netflix.com/en/node/25814" target="_blank" rel="noopener noreferrer" className="underline">hotel TV guide</a> recommends signing out from the app&apos;s settings before you leave so your account is cleared. Apply the same habit to any app you log in to.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>Ask which apps are installed:</strong> some hosts leave their own subscriptions logged in; others expect you to bring yours.</li>
          <li><strong>Check the connection:</strong> ask for the Wi-Fi speed, or a speed-test screenshot. A slow line makes 4K streaming buffer.</li>
          <li><strong>Bring a backup:</strong> an HDMI cable for a laptop and a downloaded film on your phone or laptop, in case the Wi-Fi drops.</li>
          <li><strong>Projector inputs:</strong> ask whether the projector has a streaming stick or needs a device plugged in, and whether there is a sound bar or only the projector&apos;s small speaker.</li>
          <li><strong>Before you leave:</strong> sign out of every app and remove your phone from any paired Bluetooth speaker.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Where Are Home Theatre Airbnbs in Delhi NCR?
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li><strong>South Delhi (Greater Kailash, Defence Colony, Hauz Khas, Vasant Kunj):</strong> flats and builder floors with projectors or theatre rooms, close to restaurants and the metro. Good for a date night without a car.</li>
          <li><strong>Gurgaon (Golf Course Road, DLF Phases, Sushant Lok, Sectors 40s–50s):</strong> high-rise flats and bigger homes, some with large-screen lounges. Our guide to an <Link href="/blogs/airbnb-in-gurgaon" className="underline">Airbnb in Gurgaon</Link> compares the areas.</li>
          <li><strong>Noida sectors:</strong> fewer listings, mostly flats in gated societies, so check visitor and noise rules.</li>
          <li><strong>Farm belts (Chhatarpur and Sainik Farm, Sohna Road, the Aravalli side, Manesar):</strong> villas with a lounge screen or a cinema room, sometimes with an outdoor projector on the lawn. Best for groups with cars.</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Can You Host a Movie Night with Friends at an Airbnb?
        </h2>

        <p className="mb-6">
          Yes, with limits. A movie night for the people on the booking is a normal use of a home theatre. What Airbnb does not allow is a party: its <a href="https://www.airbnb.co.in/help/article/2704/" target="_blank" rel="noopener noreferrer" className="underline">party and events rules</a> ban disruptive gatherings and open-invite events regardless of size. If friends who are not staying want to join, ask the host first; Airbnb&apos;s <a href="https://www.airbnb.com/help/article/1515/what-should-i-do-if-my-guest-wants-to-bring-extra-people" target="_blank" rel="noopener noreferrer" className="underline">guidance on extra guests</a> says the host must agree and the trip should be changed to add them.
        </p>

        <p className="mb-6">
          Sound is the other limit. A sound bar at full volume at midnight carries through the walls of a society flat. Under Airbnb&apos;s <a href="https://www.airbnb.co.in/help/article/4168" target="_blank" rel="noopener noreferrer" className="underline">house rules and fees policy</a>, rules such as quiet hours must be in the listing when you book and cannot be added afterwards, so read them first. Outdoor screenings on a villa lawn are different again: Delhi Police&apos;s <a href="https://www.indiatvnews.com/delhi/delhi-police-tightens-loudspeaker-rules-prior-permission-mandatory-fines-up-to-rs-1-lakh-for-violations-check-full-details-2025-04-17-985918" target="_blank" rel="noopener noreferrer" className="underline">loudspeaker rules</a> require prior permission for loudspeakers and stop them after 10 PM, so keep any outdoor film early and quiet.
        </p>

        <p className="mb-8">
          If what you really want is a bigger celebration with music, our guide on <Link href="/blogs/party-at-airbnb-delhi-ncr" className="underline">whether you can throw a party at an Airbnb in Delhi NCR</Link> explains the rules and when a farmhouse is the better choice.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Is a Home Theatre Airbnb Safe and Private?
        </h2>

        <p className="mb-6">
          A darkened room with a screen and speakers is exactly where people worry about hidden devices, so do a quick check. Airbnb&apos;s <a href="https://news.airbnb.com/an-update-on-our-policy-on-security-cameras" target="_blank" rel="noopener noreferrer" className="underline">security camera policy</a> bans indoor cameras in listings, whatever their purpose. Smart TVs and some projectors have built-in cameras or microphones; cover or unplug anything you are unsure of, and report any camera you find inside.
        </p>

        <p className="mb-8">
          Couples should also read the ID rules. Indian law does not bar unmarried adult couples from staying together, but each host sets its own ID requirements. Our guide to a <Link href="/blogs/couple-friendly-farmhouse-near-delhi" className="underline">couple-friendly farmhouse near Delhi</Link> covers the legal position and privacy checks in detail.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What If the Projector or Sound System Is Not Working?
        </h2>

        <p className="mb-6">
          Tell the host in the Airbnb chat straight away, with a photo or short video. Airbnb&apos;s <a href="https://airbnb.com/help/article/3218" target="_blank" rel="noopener noreferrer" className="underline">AirCover for guests</a> covers a missing major advertised amenity and asks guests to notify the host within 72 hours of discovering the problem. Airbnb&apos;s own examples of major amenities are a pool or a kitchen, and it does not cover minor problems, so a home theatre that the listing is built around is a stronger case than a remote with flat batteries. If the host cannot fix it, Airbnb may rebook you at a comparable place or give a full or partial refund.
        </p>

        <p className="mb-8">
          That protection only applies to bookings made and paid on Airbnb. &quot;Private theatre villas&quot; are heavily promoted on Instagram and WhatsApp, where copied photos and advance-payment scams are common. Airbnb&apos;s <a href="https://www.airbnb.com/help/article/199/paying-outside-airbnb" target="_blank" rel="noopener noreferrer" className="underline">rules on paying outside Airbnb</a> explain what may be paid separately, and our guide to <Link href="/blogs/fake-airbnb-listing-scams-delhi-ncr" className="underline">fake Airbnb listing scams in Delhi NCR</Link> lists the red flags.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          10 Questions to Ask the Host Before Booking
        </h2>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li>Is it a projector, a TV or a dedicated theatre room, and what is the screen size?</li>
          <li>Can you send a photo of the room at night with the screen on?</li>
          <li>Does the room have blackout curtains?</li>
          <li>Is there a sound bar or surround system, and is it working?</li>
          <li>Which streaming apps are installed, and do we use our own logins?</li>
          <li>What is the Wi-Fi speed, and is there an HDMI cable for a laptop?</li>
          <li>Are there quiet hours, or a volume limit after a certain time?</li>
          <li>Is the theatre room heated or air-conditioned, and is there power backup?</li>
          <li>Is the theatre room inside the part we book, or shared with other guests?</li>
          <li>What ID do you need at check-in, and how many guests are allowed?</li>
        </ol>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Home Theatre Airbnb Booking Checklist
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>Set-up confirmed from photos and the host&apos;s answer, not just the amenity filter</li>
          <li>Entire place, with recent reviews that mention the screen and sound</li>
          <li>Apps, Wi-Fi speed and cables confirmed; a film downloaded as a backup</li>
          <li>Quiet hours, guest count and ID rules read and saved</li>
          <li>Room heater, blankets and power backup checked for a winter night</li>
          <li>All payments on Airbnb; optional extras such as décor agreed in writing in the chat</li>
          <li>Christmas, New Year or Valentine&apos;s dates booked early, or a weeknight chosen to save</li>
          <li>On arrival: screen, sound and apps tested before the evening starts</li>
          <li>Any problem reported in the chat with photos within 72 hours</li>
          <li>Signed out of every app before check-out</li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Booking a Movie-Night Stay With Help
        </h2>

        <p className="mb-8">
          For a simple night for two, a well-reviewed flat with a projector booked on Airbnb is usually enough. For a villa with a cinema room for a birthday, an anniversary or Valentine&apos;s weekend with friends, it helps to have someone confirm the screen, sound, guest count and house rules with the owner first. Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book apartments, villas, farmhouses and venues for stays, private celebrations, weddings and corporate events. We can check the set-up and the rules with the owner before you pay.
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
            Want a Stay with a Big Screen?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your dates, the occasion and how many people are coming.
            Effortless Events can help you find an apartment, villa or
            farmhouse across Delhi NCR and confirm the screen, sound and house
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
