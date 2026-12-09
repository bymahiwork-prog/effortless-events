import BlogSchema from "../../components/BlogSchema";
import Link from "next/link";

export const metadata = {
  title: "Airbnb Security Deposit in India: Can Hosts Ask for Cash?",

  description:
    "Airbnb security deposit in India: when a host can ask for one, why cash or UPI deposits break the rules, how damage claims work and how to get money back.",

  keywords: [
    "Airbnb security deposit India",
    "Airbnb host asking for security deposit",
    "Airbnb refundable deposit cash",
    "Airbnb damage claim guest India",
    "Airbnb Resolution Center damage charge",
    "security deposit for villa booking Delhi NCR",
  ],

  alternates: { canonical: "/blogs/airbnb-security-deposit-india" },

  openGraph: {
    type: "article",
    siteName: "Effortless Events",
    locale: "en_IN",
    title: "Airbnb Security Deposit in India: Can Hosts Ask for Cash?",

    description:
      "Most Airbnb hosts cannot take a deposit at all. What is allowed, what to say to a host asking for cash, how damage claims work and how to get money back.",

    images: ["/farmhouse04.webp"],
  },
};

const faqs = [
  {
    q: "Does Airbnb charge a security deposit in India?",
    a: "Usually not. Airbnb's payment policy says most hosts are not allowed to charge a security deposit or a card hold. The exceptions are select hosts who use connected software and show the deposit in the price before you book, and hotels that disclose a card hold or deposit before booking.",
  },
  {
    q: "Can an Airbnb host ask for a cash security deposit at check-in?",
    a: "Not on a normal Airbnb booking. Deposits are generally not allowed, and mandatory charges must be paid on Airbnb. A deposit that was never shown before you booked is also a new rule added after booking, which Airbnb does not allow. Decline politely in the Airbnb chat and contact Airbnb if the host insists.",
  },
  {
    q: "How long does an Airbnb host have to return a security deposit?",
    a: "Where a deposit is allowed, Airbnb says the host must refund it, or release the card hold, in full within 7 days of check-out if there is no damage or incidental charge. Hotels get 14 days. A host who keeps part of it should be ready to explain why in writing, with evidence.",
  },
  {
    q: "What happens if an Airbnb host says I damaged something?",
    a: "The host sends a reimbursement request through Airbnb's Resolution Center, generally within 14 days of check-out. You get 24 hours to pay, offer a different amount or decline, and then Airbnb can step in to decide whether you are responsible and whether the amount is reasonable.",
  },
  {
    q: "Can Airbnb charge my card for damage after an India stay?",
    a: "Airbnb's guest damage page says the step where it charges your payment method after an unsuccessful appeal does not apply to stays in India, China or Japan. That does not mean damage is ignored: the host can still ask you through the Resolution Center and Airbnb can mediate, so answer any request with evidence.",
  },
  {
    q: "Is a security deposit normal when booking a farmhouse or villa directly?",
    a: "Yes. Outside Airbnb, Delhi NCR farmhouse and villa owners commonly ask for a refundable deposit, especially for groups and parties. Get the amount, what can be deducted and the refund date in writing, pay to an account in the owner's or company's name, and keep the receipt.",
  },
  {
    q: "What if the host does not return my deposit?",
    a: "On Airbnb, send a request for the money through the Resolution Center and ask Airbnb to step in. For a direct booking, send a written demand, then use the National Consumer Helpline (1915) and, if needed, the consumer commission. If you were tricked into paying, report it on 1930 or cybercrime.gov.in.",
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
  ["Can most Airbnb hosts take a deposit?", "No. Most hosts are not allowed to charge a deposit or card hold"],
  ["Who can?", "Select hosts using connected software, and hotels, if it is shown before you book"],
  ["Cash or UPI deposit at the door?", "Not on a normal Airbnb booking. Mandatory payments stay on Airbnb"],
  ["Refund deadline (where allowed)", "In full within 7 days of check-out; 14 days for hotels"],
  ["How hosts claim damage instead", "A Resolution Center request, generally within 14 days of check-out"],
  ["Your time to respond to a claim", "24 hours, then Airbnb can step in"],
  ["Booked a farmhouse directly?", "Deposits are common. Agree amount, deductions and refund date in writing"],
];

const messageRows = [
  [
    "“Please pay ₹10,000 refundable deposit by UPI before check-in”",
    "Not allowed unless it was in the price breakdown before you booked",
    "Decline in the Airbnb chat and point to the price you were shown",
  ],
  [
    "“Cash deposit at the gate, returned at check-out”",
    "Not allowed on a normal Airbnb booking",
    "Offer to follow the house rules instead; contact Airbnb if the host insists",
  ],
  [
    "A deposit line appears in the price breakdown before you pay",
    "Allowed for select software-connected hosts",
    "Read what it covers and the refund date before you book",
  ],
  [
    "Hotel on Airbnb asks for a card hold at the desk",
    "Allowed if disclosed before booking",
    "Check the listing; the hold should be released within 14 days",
  ],
  [
    "“Pool heating is ₹3,000 extra, pay on arrival”",
    "Allowed: optional extras can be paid offline if you agree",
    "Agree the price in the Airbnb chat first and get a receipt",
  ],
  [
    "“Cancel and pay me directly, I'll waive the deposit”",
    "Never allowed",
    "Refuse. Off-platform rebooking is a common scam pattern",
  ],
];

const directRows = [
  ["Couple or family stay, 1 night", "₹2,000–₹10,000", "Breakage, extra cleaning, lost keys"],
  ["Group villa or farmhouse stay, 8–15 guests", "₹5,000–₹25,000", "Breakage, extra guests, late check-out"],
  ["Party or event at a farmhouse", "₹10,000–₹50,000 or more", "Décor damage, music or time-limit breaches, extra cleaning"],
];

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      <BlogSchema
        slug="airbnb-security-deposit-india"
        metadata={metadata}
        faqs={faqs}
        datePublished="2026-12-09"
      />

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-10">
        <img
          src="/farmhouse04.webp"
          width={1600}
          height={1066}
          fetchPriority="high"
          decoding="async"
          alt="Airbnb security deposit in India: a farmhouse villa pool with loungers and umbrellas, the kind of group stay where hosts often ask for a deposit"
          className="w-full rounded-xl mb-10"
        />

        <h1 className="text-black text-5xl md:text-6xl font-bold leading-tight mb-4">
          Airbnb Security Deposit in India: Can a Host Ask You for Cash?
        </h1>

        <p className="text-gray-500">
          By Effortless Events • Stays • Last updated: December 2026
        </p>
      </section>

      <article className="max-w-6xl mx-auto px-6 pb-20 text-xl leading-9 text-gray-800">
        <p className="mb-8">
          You book a pool villa near Gurgaon for New Year, and two days before check-in the host writes: “₹15,000 refundable security deposit by UPI, please.” It sounds reasonable, and many farmhouses in Delhi NCR do ask for one. But an Airbnb security deposit in India works very differently from a deposit on a direct booking, and paying it the wrong way can cost you both the money and Airbnb&apos;s protection.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-10">
          <p className="text-black font-semibold mb-3">Quick answer</p>
          <p>
            Most Airbnb hosts are not allowed to charge a security deposit at
            all. Only select hosts using connected software, and hotels, can
            take one, and only if it was shown before you booked. A cash or UPI
            deposit demanded later breaks Airbnb&apos;s rules. Hosts claim
            damage through Airbnb&apos;s Resolution Center instead.
          </p>
        </div>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Airbnb Security Deposits in India at a Glance
        </h2>

        <Table headers={["Question", "Short answer"]} rows={glanceRows} />

        <p className="mb-8 text-base text-gray-500">
          Based on Airbnb Help Centre pages checked in December 2026 and linked below. This is general information, not legal advice; Airbnb decides individual cases.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Does Airbnb Charge a Security Deposit in India?
        </h2>

        <p className="mb-8">
          Usually not. Airbnb&apos;s{" "}
          <a href="https://www.airbnb.com/help/article/2526/" target="_blank" rel="noopener noreferrer" className="underline">
            pricing and payment transparency policy
          </a>{" "}
          says plainly that most hosts are not allowed to charge a security deposit or a credit card hold for incidentals. The same policy, also shown on{" "}
          <a href="https://www.airbnb.co.in/help/article/199" target="_blank" rel="noopener noreferrer" className="underline">
            Airbnb India&apos;s Help Centre
          </a>
          , makes two exceptions:
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>
            <strong>Select software-connected hosts</strong> (usually property managers running many listings through connected software) may collect a deposit off the platform, but only if it appears in the fee field, so you see it before you book.
          </li>
          <li>
            <strong>Hotels</strong> listed on Airbnb may ask for a card hold or deposit at check-in, again only if it is disclosed before booking.
          </li>
        </ul>

        <p className="mb-8">
          Where a deposit is allowed, the host must refund it or release the hold in full within 7 days of check-out if there is no damage or incidental charge (14 days for hotels). If a host keeps any part of it, Airbnb says they should be ready to give you a written explanation and evidence.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Why is the old “security deposit” on Airbnb gone?
        </h3>

        <p className="mb-8">
          Airbnb replaced most deposits with two things: AirCover for Hosts, which{" "}
          <a href="https://www.airbnb.co.in/help/article/3733" target="_blank" rel="noopener noreferrer" className="underline">
            Airbnb India lists
          </a>{" "}
          as including up to US$3 million in host damage protection (it is not insurance, and not every kind of damage is covered), and the Resolution Center, where a host asks a guest to pay for damage after the stay. So on a normal Airbnb booking, the host&apos;s safety net is Airbnb, not your money held in advance.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Can an Airbnb Host Ask for a Cash or UPI Deposit at Check-in?
        </h2>

        <p className="mb-8">
          Not on a normal booking. Three Airbnb rules stack up against it. Most hosts cannot charge a deposit at all; mandatory charges must be paid on Airbnb, not off-platform; and Airbnb says hosts{" "}
          <a href="https://www.airbnb.com/help/article/4168" target="_blank" rel="noopener noreferrer" className="underline">
            cannot add new rules after booking
          </a>
          , whether by message, by a sign in the home or at the door. A deposit you first hear about on WhatsApp, two days before arrival, fails all three tests. An{" "}
          <a href="https://community.withairbnb.com/t5/Support-with-your-bookings/Host-asking-for-cash/m-p/333059" target="_blank" rel="noopener noreferrer" className="underline">
            Airbnb Community thread
          </a>{" "}
          on a host asking for a cash damage deposit got the same advice from experienced members: say no politely and keep payments on Airbnb.
        </p>

        <p className="mb-8">
          Use this table to judge the message in front of you.
        </p>

        <Table headers={["What the host says", "Allowed on Airbnb?", "What to do"]} rows={messageRows} />

        <p className="mb-8 text-base text-gray-500">
          Our reading of the Airbnb policy pages linked in this article. Amounts in the examples are illustrative.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          What should you reply to a host asking for a deposit?
        </h3>

        <p className="mb-8">
          Keep it friendly; most hosts asking are worried about damage, not trying to cheat you. Something like this, sent in the Airbnb chat, works:
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 mb-8 text-lg">
          “Hi, thanks for the details. The deposit wasn&apos;t in the price I saw when booking, and Airbnb asks guests to keep payments on the platform, so I&apos;d prefer not to pay one separately. We&apos;ll follow every house rule, and if anything is damaged we&apos;ll settle it through the Resolution Center. Happy to share our ID at check-in as per the listing.”
        </div>

        <p className="mb-8">
          If the host replies that you cannot check in without paying, contact Airbnb from the reservation before you travel, not at the gate on the night. Keeping the conversation in the Airbnb chat is what lets Airbnb see it later. Our guide to{" "}
          <Link href="/blogs/airbnb-id-proof-delhi-ncr" className="underline">
            Airbnb ID proof in Delhi NCR
          </Link>{" "}
          covers the related question of what a host can ask to see at the door.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          When is a deposit request a red flag for a scam?
        </h3>

        <p className="mb-8">
          Be very careful if the host offers to waive the deposit or give a discount for paying outside Airbnb, sends a payment link that is not on airbnb.co.in, or asks you to cancel and rebook directly. Airbnb&apos;s policy bans off-platform discounts and rebooking, and paying outside the platform can leave you without AirCover for guests. Our guide to{" "}
          <Link href="/blogs/fake-airbnb-listing-scams-delhi-ncr" className="underline">
            fake Airbnb listing scams in Delhi NCR
          </Link>{" "}
          shows the common patterns.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How Do Airbnb Damage Claims Work for Guests?
        </h2>

        <p className="mb-8">
          Instead of keeping a deposit, the host asks you for money after the stay. The steps, from Airbnb&apos;s own pages:
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li>
            <strong>The host files a request.</strong> Damage requests must be sent through the Resolution Center{" "}
            <a href="https://airbnb.com/help/article/3591" target="_blank" rel="noopener noreferrer" className="underline">
              within 14 days of check-out
            </a>
            ; other money requests can be sent up to 60 days after.
          </li>
          <li>
            <strong>You get 24 hours to respond.</strong> Airbnb&apos;s{" "}
            <a href="https://www.airbnb.co.in/help/article/4291" target="_blank" rel="noopener noreferrer" className="underline">
              Resolution Centre page
            </a>{" "}
            says you can pay in full, offer a different amount or decline. Either side can ask Airbnb to step in at any time.
          </li>
          <li>
            <strong>Airbnb reviews it.</strong> If you decline, pay part or do not reply, the host can involve Airbnb. According to Airbnb&apos;s{" "}
            <a href="https://www.airbnb.co.in/help/article/1415" target="_blank" rel="noopener noreferrer" className="underline">
              page for guests charged for damage
            </a>
            , its Community Support team looks at the host&apos;s evidence and your response to decide whether you are responsible and whether the amount is reasonable.
          </li>
          <li>
            <strong>Appeal.</strong> The same page gives guests 60 days to appeal a charge and says you will not be charged without notice and a chance to appeal.
          </li>
        </ol>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          Can Airbnb charge your card for damage after a stay in India?
        </h3>

        <p className="mb-8">
          Here India is different. Airbnb&apos;s guest damage page says the step where your payment method is charged after an unpaid claim or a failed appeal does not apply to stays in China, Japan or India. We could not find an Airbnb page that explains what replaces it for India stays. In practice, that means the Resolution Center request, Airbnb&apos;s review and the host&apos;s AirCover claim still matter, so do not ignore a request: reply within 24 hours, with your photos and your side of the story.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Why Do Delhi NCR Hosts Ask for Deposits in Winter?
        </h2>

        <p className="mb-8">
          December to January is when groups book villas and farmhouses for Christmas, New Year&apos;s Eve, Lohri and the Republic Day long weekend, and hosts worry most about damage. In May 2026,{" "}
          <a href="https://www.asianetnews.com/video-cafe-magazine/gurgaon-airbnb-host-shocked-party-guests-damaged-property-viral-video-articleshow-fy3cbt0" target="_blank" rel="noopener noreferrer" className="underline">
            Asianet News reported
          </a>{" "}
          a Gurgaon host&apos;s post about guests who left a smashed Wi-Fi unit, knife-scratched chairs and a ruined sofa, which shut the property for two days. In April 2026 a{" "}
          <a href="https://www.freepressjournal.in/viral/cleaning-charges-paid-natak-kyu-airbnb-host-left-shocked-after-guests-trash-rental-home-internet-debates-video" target="_blank" rel="noopener noreferrer" className="underline">
            video of a trashed Airbnb went viral
          </a>
          , with the guests reportedly arguing that the cleaning fee meant they did not need to tidy up. Stories like these are why hosts push for deposits, and why Airbnb&apos;s{" "}
          <Link href="/blogs/party-at-airbnb-delhi-ncr" className="underline">
            party rules for Airbnbs in Delhi NCR
          </Link>{" "}
          are strict around New Year.
        </p>

        <p className="mb-8">
          The timing matters for you too: a stay on 31 December means any damage request can arrive until mid-January, so keep your check-out photos until then.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          Is a Security Deposit Normal for a Direct Farmhouse or Villa Booking?
        </h2>

        <p className="mb-8">
          Yes. When you book a farmhouse, villa or apartment directly with an owner or a company, Airbnb&apos;s rules do not apply, and a refundable deposit is a normal part of the deal, especially for groups and parties. The question is not whether to pay one, but on what terms.
        </p>

        <Table headers={["Type of booking", "Typical deposit (estimate)", "What it usually covers"]} rows={directRows} />

        <p className="mb-8 text-base text-gray-500">
          Rough estimates for Delhi NCR in winter 2026–27, not quotes. Amounts vary with the property, group size and whether there is an event. Always confirm in writing.
        </p>

        <h3 className="text-black text-2xl font-bold mt-10 mb-4">
          What should you agree in writing before paying a deposit?
        </h3>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>The exact amount, and that it is refundable.</li>
          <li>What can be deducted: breakage, extra cleaning, extra guests, late check-out, music or time-limit breaches.</li>
          <li>How damage will be priced (repair bill, fixed rate list or replacement cost).</li>
          <li>The refund date, for example within 2–7 days of check-out, and the method.</li>
          <li>Who does the check-in and check-out walk-through, and that both sides will take photos.</li>
          <li>The payee: an account in the owner&apos;s or company&apos;s name, never a random personal UPI ID, and a receipt.</li>
        </ul>

        <p className="mb-8">
          Our guide to{" "}
          <Link href="/blogs/how-to-book-farmhouse-safely-delhi-ncr" className="underline">
            booking a farmhouse safely in Delhi NCR
          </Link>{" "}
          has more checks to run before you send any money.
        </p>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          How to Protect Yourself From Damage Charges: A Checklist
        </h2>

        <p className="mb-8">
          Whether you booked on Airbnb or directly, these steps make any dispute short:
        </p>

        <ol className="list-decimal pl-8 space-y-3 mb-8">
          <li><strong>Before booking:</strong> read the price breakdown and house rules for any deposit, damage or cleaning terms.</li>
          <li><strong>On arrival:</strong> take a slow video of every room, the pool area, furniture and appliances before unpacking.</li>
          <li><strong>Within an hour:</strong> message the host in the Airbnb chat about anything already broken or stained, with photos.</li>
          <li><strong>During the stay:</strong> tell the host straight away if something breaks. Airbnb asks guests to do this.</li>
          <li><strong>Group stays:</strong> agree in advance who pays if a guest breaks something, so one person is not left with the bill.</li>
          <li><strong>At check-out:</strong> take a second video, leave the keys as instructed and send a short “checked out” message.</li>
          <li><strong>For two weeks after:</strong> watch your email and the Airbnb app for a Resolution Center request and reply within 24 hours.</li>
        </ol>

        <h2 className="text-black text-3xl font-bold mt-12 mb-6">
          What If a Host Does Not Return Your Deposit?
        </h2>

        <p className="mb-8">
          Start with the platform you paid through, then move to consumer routes.
        </p>

        <ul className="list-disc pl-8 space-y-3 mb-8">
          <li>
            <strong>Paid through Airbnb:</strong> send a money request through the Resolution Center (allowed up to 60 days after check-out) and ask Airbnb to step in if the host does not answer.
          </li>
          <li>
            <strong>Paid off-platform to an Airbnb host:</strong> still report it to Airbnb from the reservation, with screenshots of the chat and payment. Airbnb may not be able to recover money paid outside the platform.
          </li>
          <li>
            <strong>Booked directly:</strong> send a written demand by email or WhatsApp with your receipt and check-out video, then contact the National Consumer Helpline on 1915 or consumerhelpline.gov.in. A{" "}
            <a href="https://righttoinformation.wiki/airbnb-private-stay-refund-dispute-india" target="_blank" rel="noopener noreferrer" className="underline">
              November 2026 consumer guide
            </a>{" "}
            lists the e-Jagriti portal for filing with the District Commission as the next step.
          </li>
          <li>
            <strong>If it was a fake listing:</strong> call 1930 or report at cybercrime.gov.in as soon as possible, and tell your bank.
          </li>
        </ul>

        <p className="mb-8">
          Effortless Events is a Delhi NCR event planning and venue discovery company that helps people book farmhouses, villas, apartments and venues for stays, private celebrations, weddings and corporate events. When we help you book, we ask the owner about deposits, deductions and refund dates before you pay, so there are no surprises at the gate.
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
            Want a Stay With the Deposit Terms Clear Up Front?
          </h2>

          <p className="text-white/80 mb-8 max-w-3xl mx-auto">
            Tell us your dates, group size and plans. Effortless Events can
            help you find an apartment, villa or farmhouse in Delhi NCR and
            confirm the deposit, deductions and refund date before you pay.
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
