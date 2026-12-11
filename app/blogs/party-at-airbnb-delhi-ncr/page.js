import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Party at an Airbnb in Delhi NCR: Rules, NYE & What to Ask",

  description:
    "Can you throw a party at an Airbnb in Delhi NCR? What Airbnb's rules allow, New Year's Eve checks, extra guests, fines and damage claims, and what to ask.",

  keywords: [
    "party at an Airbnb in Delhi NCR",
    "can you throw a party at an Airbnb",
    "does Airbnb allow parties in India",
    "Airbnb party rules",
    "Airbnb New Year's Eve party ban",
    "can I bring extra guests to an Airbnb",
    "party friendly Airbnb Gurgaon",
    "what happens if you throw a party at an Airbnb",
  ],

  alternates: { canonical: "/blogs/party-at-airbnb-delhi-ncr" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Party at an Airbnb in Delhi NCR: Rules, NYE & What to Ask",

    description:
      "What Airbnb's party rules really allow, whether New Year's Eve bookings get checked, how extra guests work, what an unauthorised party can cost you and the questions to ask a host first.",

    images: ["/farmhouse05.webp"],
  },
};

const faqs = [
  {
    q: "Does Airbnb allow parties in India?",
    a: "Not disruptive or open-invite ones. Airbnb's Community Disturbance Policy applies worldwide, including India, and bans disruptive gatherings regardless of size and any party advertised publicly or on social media. A small, quiet get-together that the host agrees to in writing, within the guest limit, is a different thing.",
  },
  {
    q: "Can I have a small birthday get-together at an Airbnb?",
    a: "Often yes, if the host agrees in writing and everyone fits within the listing's guest limit. Airbnb's guest-limit rules say you should message the host and get agreement before inviting anyone who is not on the booking. Keep music low, end on time and do not post an open invite.",
  },
  {
    q: "Does Airbnb block New Year's Eve bookings?",
    a: "In some countries, yes. Airbnb has announced New Year's Eve screening that blocks or redirects higher-risk one- to three-night entire-home bookings in the US, Canada, the UK, France, Spain and Australia, among others. India was not named in its 2024 or 2025 announcements, but the global party ban still applies to New Year's Eve stays here.",
  },
  {
    q: "What happens if you throw a party at an Airbnb?",
    a: "Airbnb says it can warn, suspend or remove guests who break its disturbance rules, and it suspended over 6,600 guests in 2021 for trying to break the party ban. The host can also ask you to pay for damage through Airbnb's Resolution Center, usually within 14 days of check-out, and neighbours can call the police over noise.",
  },
  {
    q: "Can I bring extra guests to an Airbnb for a few hours?",
    a: "Only if the host agrees first. Airbnb asks guests to be honest about how many people are coming and to message the host before inviting anyone not on the booking. Some hosts charge an extra-guest fee and some refuse visitors completely, so ask before you invite anyone.",
  },
  {
    q: "Is a party-friendly Airbnb in Gurgaon legal?",
    a: "Airbnb's policy does not let hosts advertise a listing as party friendly, so treat that label with care. Even where a host allows a gathering, Indian rules still apply: music limits at night, police permission for loudspeakers in Delhi, a liquor licence for serving alcohol at an event, and your housing society's own rules.",
  },
  {
    q: "What is better for a New Year's Eve party: an Airbnb or a farmhouse?",
    a: "For a quiet dinner with the people staying over, an Airbnb villa or apartment works. For a DJ, a bigger guest list or day visitors, book a farmhouse that openly rents for events, with the guest count, music timing and liquor arrangement agreed in a written contract.",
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
  ["Can you party at an Airbnb?", "Not a disruptive or open-invite party. A small, quiet gathering the host agrees to in writing, within the guest limit, is usually fine"],
  ["Airbnb's rule", "Community Disturbance Policy: disruptive gatherings banned \"regardless of size\"; open-invite parties banned; hosts may not advertise \"party friendly\""],
  ["New Year's Eve", "Screening of 1–3 night entire-home bookings announced for the US, Canada, UK, France, Spain, Australia and others; India not named, but the ban still applies"],
  ["Extra day visitors", "Only with the host's agreement before they arrive; some hosts charge an extra-guest fee"],
  ["If it goes wrong", "Warning, suspension or removal from Airbnb; damage claims via the Resolution Center (usually within 14 days); police over noise"],
  ["Indian rules on top", "Night-time noise limits, police permission for loudspeakers in Delhi, a liquor licence for events, society/RWA rules"],
  ["Better for a real party", "A farmhouse that openly rents for events, with guest count, music and liquor terms in a written contract"],
];

const gatheringRows = [
  ["Dinner, cake and games with only the people booked to stay", "Usually fine", "Keep music low; follow house rules on quiet hours"],
  ["A few extra friends for the evening, no DJ", "Only with written host approval", "Ask for the visitor limit, the fee and the time visitors must leave"],
  ["Birthday or anniversary set-up with décor", "Ask first", "Check whether balloons, candles, confetti and tape on walls are allowed"],
  ["DJ, speakers outdoors, 25+ guests", "Treat as a party: usually not allowed", "Book an event-friendly farmhouse instead"],
  ["Invite posted on Instagram or WhatsApp groups, tickets or entry fee", "Banned on Airbnb", "Open-invite gatherings are prohibited under the policy"],
];

const stayRows = [
  ["Airbnb apartment in a society (Gurgaon, Noida, South Delhi)", "4–8 people staying; quiet dinner", "Strict society rules on visitors, noise and parking; neighbours on every side"],
  ["Airbnb villa or independent floor", "6–12 people staying; small celebration", "Neighbours close by; ask about visitors and the music cut-off"],
  ["Airbnb farmstay or pool villa on the city edge", "8–16 people staying; pool, bonfire, low music", "More space, but the platform ban still applies; ask about day visitors"],
  ["Farmhouse that rents for events", "25–150+ guests; DJ, catering, bar", "Separate party and overnight guest limits; liquor licence; 10 PM outdoor music"],
];

const costRows = [
  ["2–3 BHK Airbnb apartment, Gurgaon or Noida, ordinary night", "About ₹5,000–₹12,000 a night (estimate)"],
  ["4–5 bedroom Airbnb villa or pool farmstay near Delhi, ordinary night", "About ₹15,000–₹40,000 a night (estimate)"],
  ["Same stay on 31 December", "Often 1.5–2.5x the ordinary rate, with a 2-night minimum common (estimate)"],
  ["Extra-guest fee, where the host allows visitors", "Commonly ₹500–₹1,500 per person (estimate)"],
  ["Cleaning or décor clean-up charge after a celebration", "Commonly ₹1,000–₹5,000 (estimate)"],
  ["Event-friendly farmhouse for 25–40 guests on New Year's Eve, with overnight rooms", "About ₹40,000–₹1,50,000 rent alone (estimate)"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="party-at-airbnb-delhi-ncr"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-05"
      />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/farmhouse05.webp"
          width={1536}
          height={1024}
          fetchPriority="high"
          decoding="async"
          alt="Party at an Airbnb in Delhi NCR: a private pool villa lit up at night, with sun loungers on the lawn and apartment towers behind"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Party at an Airbnb in Delhi NCR: What&apos;s Allowed, New
          Year&apos;s Eve Checks and What to Ask
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      {/* =====================================================
          ARTICLE
      ===================================================== */}

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          Planning a party at an Airbnb in Delhi NCR? December is when the
          question comes up most: friends want a villa in Gurgaon or a pool
          farmstay near Delhi for Christmas or New Year&apos;s Eve, and
          someone asks whether the host will mind ten more people turning up
          after dinner.
        </p>

        <p className="mb-8">
          The short version is that Airbnb&apos;s own rules are stricter than
          many listing titles suggest, and Indian noise and liquor rules
          apply on top. This guide explains what the policy actually says,
          whether New Year&apos;s Eve bookings are screened in India, how
          extra guests work, what an unauthorised party can cost you, and
          when a farmhouse that rents for events is the better booking.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            You cannot throw a disruptive or open-invite party at an Airbnb
            in Delhi NCR: Airbnb bans those everywhere, regardless of group
            size. A small, quiet gathering within the guest limit is usually
            fine if the host agrees in writing. For a DJ, a bigger guest list
            or a New Year&apos;s Eve bash, book a farmhouse that openly rents
            for events.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Party at an Airbnb: The Rules at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        {/* =====================================================
            POLICY
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Does Airbnb Allow Parties in India?
        </h2>

        <p className="mb-8">
          No, not parties in the usual sense. Airbnb&apos;s{" "}
          <a
            href="https://www.airbnb.com/help/article/3345"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Community Disturbance Policy
          </a>{" "}
          in its Help Centre applies to stays worldwide, and it covers three
          things that matter for a celebration:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>
            <strong>Disruptive gatherings are banned whatever their size.</strong>{" "}
            The signs Airbnb lists include excessive noise, rubbish,
            trespassing, smoking or parking nuisance, vandalism and reckless
            behaviour.
          </li>
          <li>
            <strong>Open-invite gatherings are banned,</strong> for example a
            party advertised publicly or on social media.
          </li>
          <li>
            <strong>Hosts may not advertise a listing as &quot;party
            friendly&quot;.</strong> If you see a listing near Delhi using
            the word party in its title, that does not override the
            platform rule, so get the host&apos;s exact terms in writing.
          </li>
        </ul>

        <p className="mb-8">
          This did not start recently. Airbnb brought in a temporary global
          ban on parties and events in August 2020 and made it permanent in
          June 2022, according to its{" "}
          <a
            href="https://news.airbnb.com/official-codification-of-party-ban/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            newsroom announcement
          </a>
          . The same announcement said it was removing the 16-person
          occupancy cap so large homes could still host big family groups,
          reported a 44% year-on-year drop in party reports, and said over
          6,600 guests were suspended in 2021 for trying to break the ban.
        </p>

        <p className="mb-8">
          So the line Airbnb draws is not really about headcount. A
          16-person family staying in a large villa is fine; eight people
          blasting music on a society terrace at 1 AM is not.
        </p>

        {/* =====================================================
            NYE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Does Airbnb Block New Year&apos;s Eve Bookings in India?
        </h2>

        <p className="mb-8">
          Not under the named country programme, as far as Airbnb&apos;s
          public announcements go, but the party ban applies on 31 December
          just as on any other night. Here is what Airbnb has said:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>
            In{" "}
            <a
              href="https://news.airbnb.com/anti-party-crackdown-over-new-years-eve/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              December 2024
            </a>
            , it described screening higher-risk one-, two- and three-night
            entire-home bookings over New Year&apos;s Eve in the US, Puerto
            Rico, Canada, the UK, France, Spain, Australia and New Zealand.
            Signals included trip length, listing type, distance from the
            guest&apos;s location and when the booking was made. Guests
            had to confirm they understood the party rules, and Airbnb said
            nearly 74,000 people were blocked from booking an entire home
            the previous New Year&apos;s Eve.
          </li>
          <li>
            In{" "}
            <a
              href="https://news.airbnb.com/airbnb-anti-party-technology-for-nye/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              December 2025
            </a>
            , it said its system weighs &quot;hundreds of signals&quot; and
            that flagged bookings are blocked or redirected to options such
            as a private room or hotel room. That announcement covered the
            US, Canada, the UK, France, Spain and Australia.
          </li>
        </ul>

        <p className="mb-8">
          India was not named in either announcement. That does not make
          a New Year&apos;s Eve party at an Airbnb in Gurgaon or Noida
          acceptable; the disturbance policy still says Airbnb may block
          reservations it considers higher risk, and hosts here are often
          extra cautious on 31 December. Expect a two-night minimum, an ID
          check for every guest and pointed questions about your plans.
          Answer honestly; a host who later finds 30 people at a booking for
          six can cancel the stay or keep the deposit.
        </p>

        {/* =====================================================
            GATHERING VS PARTY
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Gathering or Party: Where Is the Line?
        </h2>

        <p className="mb-8">
          The safest test is simple: if it would bother the neighbours, or
          you would need to invite people who are not staying, ask the host
          first or book an event venue. This table is a practical guide, not
          Airbnb wording:
        </p>

        <Table
          headers={["What you are planning", "At an Airbnb?", "What to do"]}
          rows={gatheringRows}
        />

        {/* =====================================================
            EXTRA GUESTS
        ===================================================== */}

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Can I bring extra guests to an Airbnb for a few hours?
        </h3>

        <p className="mb-8">
          Only if the host agrees before they arrive. Airbnb&apos;s{" "}
          <a
            href="https://www.airbnb.com/help/article/3512"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            guest-limit guidance
          </a>{" "}
          asks guests to be honest about how many people are coming, stay
          within the overnight maximum and message the host before inviting
          anyone who is not on the booking. Some hosts charge an extra-guest
          fee, which may mean sending a trip change request; others refuse
          visitors completely. In gated societies, the security desk may
          also log or turn away visitors who are not on the host&apos;s
          list.
        </p>

        {/* =====================================================
            CONSEQUENCES
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Happens If You Throw a Party at an Airbnb?
        </h2>

        <p className="mb-8">
          Three separate things can go wrong, and they can all happen at
          once:
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li>
            <strong>Your Airbnb account.</strong> The disturbance policy says
            Airbnb may warn, suspend or remove guests, with repeated or
            serious cases leading to suspension or removal.
          </li>
          <li>
            <strong>Your money.</strong> A host can request payment for
            damage through Airbnb&apos;s{" "}
            <a
              href="https://www.airbnb.com/help/article/3591"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Resolution Center
            </a>
            ; damage claims are generally due within 14 days of check-out.
            Hosts who take a separate refundable deposit can also deduct
            from it (see our guide to the{" "}
            <Link href="/blogs/airbnb-security-deposit-india" className="underline">
              Airbnb security deposit in India
            </Link>
            ). In May 2026 a Gurgaon host&apos;s video of a
            post-party clean-up, with a broken Wi-Fi unit, knife-scratched
            chairs and a ruined sofa, went viral, as{" "}
            <a
              href="https://www.asianetnews.com/video-cafe-magazine/gurgaon-airbnb-host-shocked-party-guests-damaged-property-viral-video-articleshow-fy3cbt0"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Asianet News reported
            </a>
            . Hosts remember stories like that when they read your booking
            request.
          </li>
          <li>
            <strong>The police and your neighbours.</strong> Delhi Police now
            require prior permission to use loudspeakers, with a ₹10,000
            fine and seizure of equipment for misuse and a 45 dB night-time
            limit in residential areas, according to{" "}
            <a
              href="https://www.indiatvnews.com/delhi/delhi-police-tightens-loudspeaker-rules-prior-permission-mandatory-fines-up-to-rs-1-lakh-for-violations-check-full-details-2025-04-17-985918"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              India TV (April 2025)
            </a>
            . A noise complaint from a neighbouring flat is the most common
            way a house party ends early.
          </li>
        </ol>

        {/* =====================================================
            INDIAN RULES
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Which Indian Rules Apply Even If the Host Says Yes?
        </h2>

        <p className="mb-8">
          A host&apos;s approval covers the host&apos;s rules, not the
          law. Before you plan a celebration at any short-term rental in
          Delhi NCR, check:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>
            <strong>Music after 10 PM:</strong> outdoor amplified music
            generally has to stop at 10 PM; move inside and keep it low.
          </li>
          <li>
            <strong>Alcohol:</strong> drinking at a private stay is not the
            same as serving at an event. A party with a bar usually needs an
            event liquor licence: P-10 in Delhi, and separate permits in
            Haryana and UP. Our{" "}
            <Link
              href="/blogs/how-much-alcohol-for-party-delhi-ncr"
              className="underline"
            >
              guide to alcohol for a party in Delhi NCR
            </Link>{" "}
            covers the licences and drinking-age rules.
          </li>
          <li>
            <strong>Society and RWA rules:</strong> many Gurgaon and Noida
            societies restrict visitors, terrace use, parking and late
            noise, whatever the Airbnb listing says. Our guide to{" "}
            <Link
              href="/blogs/airbnb-rules-delhi-ncr-hosts"
              className="underline"
            >
              Airbnb rules for hosts in Delhi NCR
            </Link>{" "}
            explains why.
          </li>
          <li>
            <strong>Firecrackers and bonfires:</strong> check the current
            GRAP stage and the firecracker rules before planning anything
            outdoors in winter.
          </li>
        </ul>

        <p className="mb-8 text-base text-gray-500">
          This section is general information, not legal advice. Effortless
          Events is not a law firm, and Airbnb policies can change; check
          the linked Help Centre pages before you book.
        </p>

        {/* =====================================================
            WHICH STAY
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Airbnb or Farmhouse: Which Stay Suits Your Celebration?
        </h2>

        <p className="mb-8">
          Match the property to the kind of night you want, not the other way
          round:
        </p>

        <Table
          headers={["Stay type", "Works for", "Watch out for"]}
          rows={stayRows}
        />

        <p className="mb-8">
          If you want a proper party with music and more guests than beds,
          an Airbnb is the wrong tool. Our guide to{" "}
          <Link
            href="/blogs/best-airbnb-farmhouse-for-private-party-delhi-ncr"
            className="underline"
          >
            Airbnb farmhouses for private parties in Delhi NCR
          </Link>{" "}
          explains what makes a good party property, and the{" "}
          <Link
            href="/blogs/new-years-eve-party-farmhouse-delhi-ncr"
            className="underline"
          >
            New Year&apos;s Eve farmhouse party guide
          </Link>{" "}
          has a full 31 December run-of-show.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          What does a celebration stay cost in December?
        </h3>

        <p className="mb-8">
          Prices vary widely by area, size and date. These are rough
          estimates from typical December rates, not quotes:
        </p>

        <Table headers={["Item", "Typical range"]} rows={costRows} />

        {/* =====================================================
            QUESTIONS
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Ask an Airbnb Host Before a Celebration?
        </h2>

        <p className="mb-8">
          Send these through Airbnb messages so the answers stay on record.
          Be upfront about the occasion; it protects you if anything is
          disputed later. For a quieter one- or two-night birthday stay, see
          our{" "}
          <Link href="/blogs/birthday-staycation-airbnb-near-delhi" className="underline">
            birthday staycation near Delhi guide
          </Link>
          .
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li>We are celebrating a birthday/New Year with [number] people staying. Is a quiet dinner and cake okay?</li>
          <li>Can any friends visit for the evening? How many, until what time, and is there a fee?</li>
          <li>What time is quiet hours, and can we play music indoors after 10 PM at low volume?</li>
          <li>Are speakers, a bonfire or a barbecue allowed outdoors?</li>
          <li>Is alcohol allowed for the guests staying, and is there any rule on glass by the pool?</li>
          <li>Are balloons, candles, confetti or wall décor allowed? What is the clean-up charge?</li>
          <li>Does the society or RWA have visitor, parking or terrace rules we must follow?</li>
          <li>Which IDs do you need, for whom, and when?</li>
          <li>Is there a separate security deposit, and what can be deducted from it?</li>
          <li>What is the cancellation policy, and what happens if a GRAP order or fog changes our plans?</li>
        </ol>

        <p className="mb-8">
          Never move payment or the deposit off Airbnb because a host asks
          you to; our{" "}
          <Link
            href="/blogs/how-to-book-farmhouse-safely-delhi-ncr"
            className="underline"
          >
            guide to booking a farmhouse safely
          </Link>{" "}
          lists the warning signs of a fake listing, and our guide to{" "}
          <Link
            href="/blogs/fake-airbnb-listing-scams-delhi-ncr"
            className="underline"
          >
            fake Airbnb listing scams
          </Link>{" "}
          explains the &quot;pay by UPI for a discount&quot; trick.
        </p>

        {/* =====================================================
            CHECKLIST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          New Year&apos;s Eve Stay Checklist for a Group
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-10">
          <li>
            <strong>3–4 weeks out:</strong> decide whether you want a quiet
            stay (Airbnb) or a party (event-friendly farmhouse); count who
            stays and who only visits.
          </li>
          <li>
            <strong>Before booking:</strong> send the host questions above;
            book for everyone staying; check the minimum nights and
            cancellation policy.
          </li>
          <li>
            <strong>1 week out:</strong> confirm visitor numbers and timings
            in writing; plan cabs home for anyone not staying; check the
            GRAP stage.
          </li>
          <li>
            <strong>On arrival:</strong> photograph every room and any
            existing damage; note the check-out time on 1 January.
          </li>
          <li>
            <strong>On the night:</strong> move inside and turn music down at
            10 PM; keep visitors to the agreed number; no open invites.
          </li>
          <li>
            <strong>Check-out:</strong> leave the place as you found it,
            photograph it again and message the host that you have left.
          </li>
        </ul>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Effortless Events Can Help
        </h2>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery
          company that helps people book farmhouses, villas, apartments and
          venues for stays, private celebrations, weddings and corporate
          events. If your plan is a quiet stay, we can help you find an
          apartment or villa that suits your group. If it is really a party,
          we can point you to farmhouses that rent for events and confirm the
          guest limit, music timing and liquor arrangement with the owner
          before you pay.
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
            Quiet Stay or Real Party? Book the Right Place
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Share your dates, group size and plans. Effortless Events can help
            you find an apartment or villa for a relaxed stay, or a farmhouse
            where a celebration is actually allowed.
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
              Find a Party Farmhouse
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
