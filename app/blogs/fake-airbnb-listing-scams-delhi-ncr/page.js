import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Fake Airbnb Listing Scams in Delhi NCR: How to Spot Them",

  description:
    "Host asking for UPI on WhatsApp? Spot fake Airbnb listings, fake support numbers and lookalike links in Delhi NCR, and what to do if you have already paid.",

  keywords: [
    "fake Airbnb listing scam Delhi NCR",
    "how to spot a fake Airbnb listing",
    "Airbnb host asking to pay outside Airbnb",
    "Airbnb WhatsApp UPI payment scam",
    "fake Airbnb customer care number India",
    "Airbnb scam refund India",
    "is Airbnb safe in Delhi",
  ],

  alternates: { canonical: "/blogs/fake-airbnb-listing-scams-delhi-ncr" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Fake Airbnb Listing Scams in Delhi NCR: How to Spot Them",

    description:
      "The Airbnb scams Delhi NCR guests actually run into before Christmas, New Year and long weekends: off-platform UPI requests, fake support numbers, lookalike links and copied villa photos, plus what to do if you have paid.",

    images: ["/farm-59.webp"],
  },
};

const faqs = [
  {
    q: "How can you tell if an Airbnb listing is fake?",
    a: "The biggest sign is behaviour, not photos: a host who asks you to message on WhatsApp or pay by UPI or bank transfer before booking. Also check that the listing opens inside the Airbnb app, has a reviewed history, a consistent host profile and a price that is not far below similar stays nearby.",
  },
  {
    q: "Can an Airbnb host ask you to pay outside Airbnb?",
    a: "Not for the booking or any mandatory fee. Airbnb's off-platform fees policy says prices must be disclosed before booking and paid on the platform. Only optional extras you agree to, such as pool heating, can be paid offline, and some software-connected hosts may collect a deposit off-platform only if it is listed before you book.",
  },
  {
    q: "Is it safe to pay an Airbnb host by UPI or on WhatsApp?",
    a: "No, not for the stay itself. Airbnb's Help Centre says paying outside Airbnb means you lose AirCover protection and become more exposed to fraud. A host who offers a discount for a direct UPI transfer is either breaking Airbnb's rules or is not the real host.",
  },
  {
    q: "Does Airbnb have a customer care number in India?",
    a: "Do not search for one on Google and call whatever comes up; fake support numbers are a known trap. Open the Help section in the Airbnb app or website while logged in, and use the contact options shown there. Airbnb says it will never call you to ask for one-time codes, passwords or payment details.",
  },
  {
    q: "What should I do if I paid a fake Airbnb host?",
    a: "Act within hours. Call your bank to block or dispute the payment, report it on the national cybercrime helpline 1930 or at cybercrime.gov.in, report the listing or message to Airbnb, and keep screenshots of chats, payment IDs and the profile. Quick reporting gives the best chance of freezing the money.",
  },
  {
    q: "Will Airbnb refund me if the place is not what was advertised?",
    a: "If you booked and paid on Airbnb, AirCover for guests covers listings that are significantly different from the advert, such as fewer bedrooms or a missing major amenity. Tell the host within 72 hours of discovering the issue; if they cannot fix it, Airbnb helps you rebook or gives a full or partial refund.",
  },
  {
    q: "Is Airbnb safe to book in Delhi NCR?",
    a: "Generally yes, when you book, message and pay only inside the Airbnb app, read recent reviews and confirm the exact address and house rules before you go. Most problems people report start when the conversation or the payment moves off the platform.",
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
  ["Golden rule", "Book, message and pay only inside the Airbnb app or airbnb.co.in / airbnb.com"],
  ["Biggest red flag", "\"Message me on WhatsApp\" or \"pay by UPI for a discount\" before you have booked"],
  ["Fake support numbers", "Never call a number found on Google or social media; use Help inside the app"],
  ["Links", "Real Airbnb links start with airbnb.com or a country Airbnb domain such as airbnb.co.in"],
  ["Optional extras", "Pool heating, bonfire wood or a cook can be paid offline only if you agree; the stay itself cannot"],
  ["If the place is not as listed", "Tell the host within 72 hours of finding the problem, then contact Airbnb (AirCover for guests)"],
  ["If you already paid a scammer", "Bank first, then 1930 or cybercrime.gov.in, then Airbnb — same day"],
  ["Riskiest weeks", "Christmas, New Year's Eve, Republic Day and Holi weekends, when villas sell out and people rush"],
];

const scamRows = [
  [
    "\"Move to WhatsApp, pay by UPI\"",
    "A host (or someone posing as one) offers a cheaper rate if you message and pay outside Airbnb",
    "Off-platform payment for the booking breaks Airbnb's rules and removes AirCover",
  ],
  [
    "Fake Airbnb customer-care number",
    "You search \"Airbnb customer care India\", call a number, and are sent an app (APK) or link to \"verify\" your booking",
    "Airbnb never asks for OTPs, passwords or payment details by phone; never install an app a caller sends",
  ],
  [
    "Lookalike payment link",
    "A link in a chat or SMS opens a page that looks like Airbnb checkout but has a different web address",
    "Real Airbnb pages use airbnb.com or a country Airbnb domain; a misspelt name means fake",
  ],
  [
    "Copied villa photos on Instagram or Google",
    "Photos of a real Gurgaon or Sohna Road pool villa are reposted with a new phone number and a \"last date left for 31 Dec\" offer",
    "No Airbnb booking exists at all, so there is nothing for Airbnb to refund",
  ],
  [
    "Fake booking website with ads",
    "A website using a real property's name and photos is promoted on search ads; a \"manager\" calls and asks for an advance",
    "Check the property's own verified channels; pay only through a platform or a business you have verified",
  ],
  [
    "Bait-and-switch on arrival",
    "The listing is real, but on arrival you are moved to a different, worse property \"because of a problem\"",
    "Do not agree on the spot; report it in the app — AirCover covers listings significantly different from the advert",
  ],
];

const checklistRows = [
  ["Does the listing open inside the Airbnb app?", "If you only have a link or screenshots, search the title in the app yourself"],
  ["Has the host asked to chat or pay elsewhere?", "Any request before booking is a reason to walk away and report"],
  ["Are there recent, specific reviews?", "Look for reviews that mention the area, the caretaker, the pool or the drive; brand-new listings with no reviews need extra checks"],
  ["Is the price sensible for the area and date?", "A New Year's Eve pool villa far below similar listings nearby is a warning"],
  ["Do the photos match each other?", "Same tiles, windows and garden across pictures; a reverse image search can show the photos on another site"],
  ["Is the location shown in the app consistent with the photos?", "A \"Sohna Road farm\" with city-flat photos does not add up"],
  ["Are all fees in the price breakdown?", "Cleaning fee, extra-guest fee and any deposit should appear before you pay"],
  ["Are house rules and guest count clear?", "Overnight guest limit, visitors, music hours, pets and parking"],
  ["Is the cancellation policy shown?", "Flexible or Moderate is safer for winter dates that fog or GRAP orders can disrupt"],
];

const reportRows = [
  ["1. Your bank or UPI app", "Immediately", "Ask to block the card or account and raise a fraud dispute for the transaction"],
  ["2. Cybercrime helpline 1930", "Same day, ideally within the first hours", "Report the fraud and the receiving UPI ID or account so it can be flagged"],
  ["3. cybercrime.gov.in", "Same day", "File the complaint on the National Cyber Crime Reporting Portal and keep the acknowledgement number"],
  ["4. Airbnb", "Same day", "Report the listing, profile or message in the app; report fake websites through Airbnb's phishing page"],
  ["5. Local police", "If asked or for large amounts", "Take your 1930/portal reference, screenshots and bank statement"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="fake-airbnb-listing-scams-delhi-ncr"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-06"
      />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/farm-59.webp"
          width={1600}
          height={1066}
          fetchPriority="high"
          decoding="async"
          alt="Fake Airbnb listing scams in Delhi NCR: a two-storey villa with a lawn and gazebo, the kind of stay whose photos scammers copy and repost"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Fake Airbnb Listing Scams in Delhi NCR: How to Spot Them and What to
          Do If You Paid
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
          Fake Airbnb listing scams in Delhi NCR rarely look like a scam at
          first. They look like a pool villa in Gurgaon at a great price for
          New Year&apos;s Eve, a polite &quot;host&quot; who would rather
          chat on WhatsApp, or a helpful &quot;Airbnb customer care&quot;
          agent who just needs you to install one app. December is when these
          tricks work best: Christmas, New Year and the Republic Day long
          weekend are booked in a rush, good villas sell out, and people say
          yes faster than usual.
        </p>

        <p className="mb-8">
          This guide explains the scams Delhi NCR guests actually run into,
          what Airbnb&apos;s own rules say about paying outside the app, how
          to check a listing in ten minutes, and exactly who to call, in what
          order, if you have already paid.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            A fake Airbnb listing almost always tries to move you off the
            platform. If a host asks you to message on WhatsApp, pay by UPI or
            bank transfer, or call a &quot;support&quot; number you found on
            Google, stop. Book, chat and pay only inside the Airbnb app, check
            reviews and the price breakdown, and if you have paid a scammer,
            call your bank and 1930 the same day.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Airbnb Scam Safety at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        {/* =====================================================
            HOW SCAMS WORK
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do Fake Airbnb Scams Work in Delhi NCR?
        </h2>

        <p className="mb-8">
          Almost every Airbnb-related scam works by getting you outside
          Airbnb, where the platform cannot see the conversation, hold the
          money or refund you. Airbnb said as much in its newsroom post on{" "}
          <a
            href="https://news.airbnb.com/what-were-doing-to-prevent-fake-listing-scams/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            preventing fake listing scams
          </a>
          : scammers need you to communicate or pay off the platform, often by
          claiming the website has a problem or by sending you to a fake
          payment page. These are the six patterns to know.
        </p>

        <Table
          headers={["Scam", "How it plays out", "Why it fails you"]}
          rows={scamRows}
        />

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Real cases from 2026
        </h3>

        <ul className="list-disc pl-8 space-y-3 mb-10">
          <li>
            <strong>Fake Airbnb support, ₹9.77 lakh lost:</strong> in October
            2026 a 75-year-old in Ahmedabad trying to book an Airbnb stay
            called a number he believed was Airbnb support. The caller moved
            him to WhatsApp, sent APK files to install, and money left his
            bank accounts in 17 transactions over two days, according to{" "}
            <a
              href="https://english.gujaratsamachar.com/news/ahmedabad/ahmedabad-retired-man-75-loses-rs-977-lakh-in-alleged-airbnb-booking-scam-25402995743"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black underline font-semibold"
            >
              Gujarat Samachar (22 Oct 2026)
            </a>
            . He reported it on the 1930 helpline and the city cyber cell
            registered a case.
          </li>
          <li>
            <strong>126 fake stay websites:</strong> in August 2026 Gujarat
            Police&apos;s cyber unit arrested two men, one a Delhi-based web
            developer, accused of running more than 126 fake websites for
            hotels, ashrams and dharamshalas, promoted on Google search and
            ads, and collecting advances for rooms that were never provided;
            police linked more than 21,000 people to the complaints (
            <a
              href="https://www.socialnews.xyz/2026/08/13/two-held-for-running-126-fake-hotel-ashram-websites-nationwide-over-21000-cheated"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black underline font-semibold"
            >
              IANS via Social News XYZ, 13 Aug 2026
            </a>
            ).
          </li>
          <li>
            <strong>Fake numbers on Google listings:</strong> threat-research
            firm CloudSEK found scammers uploading images with their own phone
            numbers onto Google listings of Indian hotels and homestays, then
            asking callers for an advance to &quot;confirm&quot; the room (
            <a
              href="https://www.cloudsek.com/threatintelligence/scammers-target-indian-hotels-homestays-via-fake-contact-numbers"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black underline font-semibold"
            >
              CloudSEK, 2023
            </a>
            ).
          </li>
        </ul>

        <p className="mb-8">
          None of these needed a fake listing inside Airbnb. They worked
          because the victim trusted a phone number, a link or a website that
          sat outside it.
        </p>

        {/* =====================================================
            HOW TO SPOT
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Can You Tell If an Airbnb Listing Is Fake?
        </h2>

        <p className="mb-8">
          Judge the behaviour first and the photos second: a genuine host is
          happy for you to book, ask questions and pay in the app. Then run
          the nine checks below; together they take about ten minutes and
          catch most fakes.
        </p>

        <Table headers={["Check", "What to look for"]} rows={checklistRows} />

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Does a &quot;Verified&quot; badge mean the listing is safe?
        </h3>

        <p className="mb-8">
          It helps, but it is not a guarantee. Airbnb&apos;s Help Centre says{" "}
          <a
            href="https://www.airbnb.com/help/article/3033"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            every host, co-host and booking guest must be identity verified
          </a>
          , and in India Airbnb has been rolling out an extra{" "}
          <a
            href="https://www.airbnb.com/help/article/1289"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            host check with AuthBridge
          </a>{" "}
          covering PAN or passport and address proof. A separate{" "}
          <a
            href="https://www.airbnb.com/help/article/3542"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            Verified Location badge
          </a>{" "}
          only confirms that a listing is real and at an accurate location; it
          does not check amenities or quality, most listings are not required
          to have it, and Airbnb says it is not a guarantee that a listing is
          what the host claims. Guests are never asked to verify a host&apos;s
          location, so a request to do that is a red flag.
        </p>

        {/* =====================================================
            PAYING OUTSIDE
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Can an Airbnb Host Ask You to Pay Outside Airbnb?
        </h2>

        <p className="mb-8">
          Not for the booking or any compulsory charge. Airbnb&apos;s{" "}
          <a
            href="https://www.airbnb.com/help/article/199/paying-outside-airbnb"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            off-platform fees policy
          </a>{" "}
          says prices must be fully disclosed before booking and paid on the
          platform, and it bans moving the conversation off Airbnb before
          booking, off-platform discounts, rebooking or extending a stay off
          the platform, and collecting mandatory fees outside it. It also
          warns that a request to pay outside Airbnb &quot;may be
          fraudulent&quot;, including from someone claiming to represent
          Airbnb.
        </p>

        <p className="mb-6">There are a few narrow exceptions worth knowing in Delhi NCR:</p>

        <ul className="list-disc pl-8 space-y-3 mb-10">
          <li>
            <strong>Optional extras you agree to:</strong> the policy gives
            pool heating as an example. At a farmstay or villa near Delhi this
            might be heating the pool in December, bonfire wood or a cook for
            the evening. Paying the caretaker for these is fine if you chose
            them; paying for the stay itself is not.
          </li>
          <li>
            <strong>Some security deposits:</strong> select hosts who use
            connected property-management software may collect a deposit
            off-platform, but only if it is listed in the fee field so you see
            it before booking. A deposit that appears only in a WhatsApp
            message is not that. Our guide to the{" "}
            <Link href="/blogs/airbnb-security-deposit-india" className="underline">
              Airbnb security deposit in India
            </Link>{" "}
            explains what to say to a host who asks for one.
          </li>
          <li>
            <strong>Taxes:</strong> the policy does not allow taxes to be
            collected off-platform; they must be shown in the price.
          </li>
        </ul>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Is it safe to pay an Airbnb host by UPI?
        </h3>

        <p className="mb-8">
          No, not for the booking. Airbnb&apos;s guide to{" "}
          <a
            href="https://www.airbnb.com/help/article/209/paying-and-communicating-through-airbnb"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            paying and communicating through Airbnb
          </a>{" "}
          says that paying outside the platform means you lose AirCover, and
          that a wire or bank transfer request may point to a fraudulent
          reservation. A UPI payment is instant and hard to reverse, which is
          exactly why scammers ask for it. If a host says &quot;Airbnb
          charges too much commission, pay me directly and save 15%&quot;,
          report the message in the app.
        </p>

        {/* =====================================================
            FAKE SUPPORT
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Does Airbnb Have a Customer Care Number in India?
        </h2>

        <p className="mb-8">
          Do not look for one on Google. The safe route is to open the Help
          section inside the Airbnb app or website while logged in and use the
          contact options it shows for your booking. Airbnb&apos;s Help Centre
          article on{" "}
          <a
            href="https://www.airbnb.co.in/help/article/971"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            spotting fake emails, calls and websites
          </a>{" "}
          says Airbnb will never call to ask for one-time codes, passwords or
          payment details, that caller ID can be faked, and that if you are
          unsure about a site you should type the Airbnb address yourself
          rather than click a link. It also notes that pressure tactics, such
          as threats that a booking will be lost, are a warning sign.
        </p>

        <p className="mb-8">
          Three simple rules cover most of this: never install an app or APK
          file someone sends you to &quot;verify a booking&quot;, never share
          an OTP or screen, and never pay to a personal UPI ID because someone
          on the phone says your Airbnb payment failed.
        </p>

        {/* =====================================================
            ON ARRIVAL
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What If the Airbnb Is Not What Was Advertised?
        </h2>

        <p className="mb-8">
          If you booked and paid on Airbnb, you have a route.{" "}
          <a
            href="https://www.airbnb.com/help/article/3218"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            AirCover for guests
          </a>{" "}
          covers a host cancelling before check-in, a host you cannot reach,
          serious issues such as heating not working in winter, and a listing
          that is significantly different from the advert, for example fewer
          bedrooms, a missing major amenity or a private room instead of an
          entire home. Tell the host within 72 hours of discovering the
          problem; if they cannot fix it, Airbnb helps you find a comparable
          place or gives a full or partial refund, including service fees.
          Minor inconveniences are not covered.
        </p>

        <p className="mb-8">
          At a villa or farmstay near Delhi, take photos and a short video as
          soon as you arrive, especially of anything that differs from the
          listing: a pool that is empty or unheated when heating was promised,
          a missing bedroom, no power backup. Report it in the app the same
          evening rather than after checkout.
        </p>

        {/* =====================================================
            ALREADY PAID
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What Should You Do If You Already Paid a Fake Airbnb Host?
        </h2>

        <p className="mb-8">
          Move fast and in this order: bank, 1930, the cybercrime portal,
          then Airbnb. The earlier a fraudulent transfer is reported, the
          better the chance that the receiving account can be frozen before
          the money is moved on.
        </p>

        <Table headers={["Step", "When", "What to do"]} rows={reportRows} />

        <p className="mb-8">
          Keep everything: chat screenshots with the phone number visible, the
          listing link or Instagram post, the UPI transaction ID, and any
          website address. The national reporting portal is{" "}
          <a
            href="https://cybercrime.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline font-semibold"
          >
            cybercrime.gov.in
          </a>
          . If you shared card details or installed an app, also change your
          passwords and uninstall the app before anything else.
        </p>

        {/* =====================================================
            DELHI NCR TIMING
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          When Are Airbnb Scams Most Likely in Delhi NCR?
        </h2>

        <p className="mb-8">
          Scams follow demand. Around Delhi the riskiest booking windows are
          Christmas and New Year&apos;s Eve, the Republic Day long weekend
          (Tuesday 26 January 2027 makes a four-day break for many people),
          Holi, and summer pool-villa weekends. In those weeks the pattern is
          predictable: real villas in Gurgaon, Sohna Road, Noida Sector 135
          and Faridabad are booked out, and posts appear promising &quot;one
          last villa for 31st&quot; at a discount if you pay an advance
          today. The same pattern shows up around pilgrimages such as the
          2027 Haridwar Kumbh; our guide to{" "}
          <Link href="/blogs/where-to-stay-in-haridwar-for-kumbh" className="underline">
            where to stay in Haridwar for Kumbh 2027
          </Link>{" "}
          covers mela-specific booking checks.
        </p>

        <p className="mb-8">
          Urgency is the tool. If a deal only works if you pay right now, to
          a personal account, it is not a deal. For NYE group stays, also read
          our guide to{" "}
          <Link href="/blogs/party-at-airbnb-delhi-ncr" className="underline">
            what Airbnb allows for parties and New Year&apos;s Eve
          </Link>
          , because a host who promises &quot;party allowed, pay outside&quot;
          is breaking two Airbnb rules at once.
        </p>

        {/* =====================================================
            BOOKING DIRECT
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Booking a Villa Directly, Not on Airbnb: How to Stay Safe
        </h2>

        <p className="mb-8">
          Plenty of farmhouses and villas near Delhi are rented directly by
          owners, managers and local companies, not through Airbnb. That can
          be perfectly fine, but Airbnb&apos;s protections do not apply, so
          you have to do the checking yourself: a business name you can look
          up, a GST number on the invoice, a written booking confirmation with
          dates, guest count, rules and refund terms, a site visit or live
          video call from the property, and a token advance rather than the
          full amount. Our{" "}
          <Link
            href="/blogs/how-to-book-farmhouse-safely-delhi-ncr"
            className="underline"
          >
            guide to booking a farmhouse safely
          </Link>{" "}
          goes through those checks in detail. The one thing to avoid is the
          mix: a listing you found on Airbnb, with payment moved to WhatsApp.
          That gives you neither Airbnb&apos;s protection nor a business you
          can hold to account.
        </p>

        {/* =====================================================
            CHECKLIST
        ===================================================== */}

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Checklist Before You Pay for an Airbnb in Delhi NCR
        </h2>

        <ul className="list-disc pl-8 space-y-3 mb-10">
          <li>The listing opens in the Airbnb app, not just as a link or screenshot.</li>
          <li>All messages so far are inside Airbnb; no one has asked for WhatsApp before booking.</li>
          <li>You are paying on Airbnb checkout, at an airbnb.com or airbnb.co.in address.</li>
          <li>The price breakdown shows every compulsory fee and any deposit.</li>
          <li>Recent reviews mention real details of the property and area.</li>
          <li>The price is in line with similar stays nearby for the same date.</li>
          <li>Guest count, visitors, music hours, pets and parking are clear in the house rules.</li>
          <li>The cancellation policy suits winter fog and possible GRAP restrictions.</li>
          <li>You have not called any &quot;Airbnb&quot; number found outside the app.</li>
          <li>You have saved the host&apos;s profile and listing link for your records.</li>
        </ul>

        <p className="mb-8">
          Flying in for a wedding or a stopover? Our guide to an{" "}
          <Link href="/blogs/airbnb-near-delhi-airport" className="underline">
            Airbnb near Delhi airport
          </Link>{" "}
          covers areas, check-in times and fog-season refunds. Travelling
          alone? Read our{" "}
          <Link href="/blogs/airbnb-safety-women-delhi-ncr" className="underline">
            Airbnb safety checklist for women in Delhi NCR
          </Link>
          .
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Effortless Events Can Help
        </h2>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery
          company that helps people book farmhouses, villas, apartments and
          venues for stays, private celebrations, weddings and corporate
          events. If you are planning a winter weekend, a New Year&apos;s Eve
          stay or a group trip and want help finding a villa or apartment
          with clear terms, share your dates, area and group size and we will
          help you shortlist options.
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
            Looking for a Villa or Apartment With Clear Terms?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your dates, area and group size. Effortless Events can help
            you find an apartment or a farmhouse villa for a winter weekend,
            New Year&apos;s Eve or a family trip.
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
