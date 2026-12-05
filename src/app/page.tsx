import {
  Phone,
  ShieldCheck,
  CheckCircle2,
  Droplet,
  ShowerHead,
  Toilet,
  Wrench,
  Truck,
  Mail,
  User,
  Flame,
  Star,
  MapPin,
} from "lucide-react";
import Image from "next/image";
import {
  PHONE_TEL,
  PHONE_DISPLAY,
  EMAIL,
  EMAIL_QUOTE_HREF,
  OWNER_NAME,
  FAQ_ITEMS,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_WRITE_REVIEW_URL,
} from "@/constants";
import Reviews from "@/components/Reviews";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950">
        {/* Carrboro backdrop: shaded behind the text, clear on the right */}
        <Image
          src="/hero-carrboro.webp"
          alt="Downtown Carrboro, North Carolina, served by Right First Time Plumbing"
          title="Plumber in Carrboro, NC"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-slate-950/65 lg:bg-transparent lg:bg-gradient-to-r lg:from-slate-950/85 lg:via-slate-950/55 lg:to-slate-950/10" />

        <div className="container relative z-10 mx-auto px-6 py-16 sm:py-20 lg:py-28">
          {/* Copy */}
          <div className="max-w-3xl text-white">
            <h1 className="mb-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Plumbing done right{" "}
              <br />
              <span className="text-brand">the first time.</span>
            </h1>

            <p className="mb-5 flex items-center gap-2 text-lg font-semibold text-white sm:text-xl">
              <MapPin size={22} className="shrink-0 text-brand" />
              Serving Carrboro, Chapel Hill &amp; Surrounding Areas
            </p>

            <p className="mb-8 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              {OWNER_NAME} brings over 30 years of experience to every job. No call
              centers, no subcontractors. You deal directly with the plumber doing the work.
            </p>

            <div className="mb-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={PHONE_TEL}
                className="inline-flex items-center justify-center gap-3 rounded-lg bg-brand px-8 py-4 text-lg font-bold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                <Phone size={22} />
                Call {PHONE_DISPLAY}
              </a>
              {GOOGLE_WRITE_REVIEW_URL && (
                <a
                  href={GOOGLE_WRITE_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 rounded-lg border-2 border-white/80 px-8 py-4 text-lg font-bold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-slate-900"
                >
                  <Star size={22} className="fill-amber-400 text-amber-400" />
                  Leave a Google Review
                </a>
              )}
            </div>

            {/* Trust strip */}
            <ul className="flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-slate-200 sm:flex-row sm:flex-wrap sm:gap-x-8">
              <li>
                <a href="#reviews" className="flex items-center gap-2 hover:text-white transition">
                  <span className="flex" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                    ))}
                  </span>
                  <span>
                    <strong className="text-white">{GOOGLE_RATING.toFixed(1)}</strong> from {GOOGLE_REVIEW_COUNT} Google reviews
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-brand" />
                NC licensed &amp; insured
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <Reviews />

      {/* Meet the Team */}
      <section id="team" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
            Meet the Team
          </h2>

          <div className="flex flex-col gap-16">

            {/* Owen */}
            <div className="flex flex-col md:flex-row gap-10 items-center">
              <div className="w-full md:w-1/2">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-gray-200">
                  <Image
                    src="/owen-van.webp"
                    alt="Owen McDermott standing next to his Right First Time Plumbing van"
                    title="Owen McDermott, owner and master plumber"
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <h3 className="text-3xl font-bold text-gray-900 mb-1">Owen McDermott</h3>
                <p className="text-brand font-semibold text-lg mb-4">Owner & Master Plumber</p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Owen has over 30 years of experience in residential and commercial plumbing. Originally from Ireland, he founded Right First Time Plumbing to provide reliable, straightforward service in Carrboro and Chapel Hill. Owen handles all jobs personally and focuses on doing the work properly the first time.
                </p>
              </div>
            </div>

            {/* Divider */}
            <hr className="border-gray-200" />

            {/* Christian */}
            <div className="flex flex-col md:flex-row-reverse gap-10 items-center">
              <div className="w-full md:w-1/2">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-gray-200">
                  <Image
                    src="/chris-van.webp"
                    alt="Christian McDermott, journeyman plumber at Right First Time Plumbing"
                    title="Christian McDermott, journeyman plumber"
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <h3 className="text-3xl font-bold text-gray-900 mb-1">Christian McDermott</h3>
                <p className="text-brand font-semibold text-lg mb-4">Journeyman Plumber</p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Christian is Owen&apos;s son and is learning the trade from the ground up. Working alongside his father, he&apos;s gaining hands-on experience across all aspects of residential and commercial plumbing.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-gray-900">
            Plumbing Services
          </h2>
          <p className="text-center text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            We get it right the first time, saving you time and money.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Droplet,    title: "Leak Detection & Repair",    desc: "Hidden leaks, slab leaks and burst pipes tracked down and repaired before they cause more damage to your home." },
              { icon: ShowerHead, title: "Shower & Tub Work",          desc: "New shower and tub installations, tub-to-shower conversions and bathroom plumbing upgrades." },
              { icon: Toilet,     title: "Toilet Repair & Replacement",desc: "Stubborn clogs and running toilets fixed, or old toilets swapped for efficient, water-saving models." },
              { icon: Wrench,     title: "Whole-Home Repiping",        desc: "Ageing or failing pipes replaced with PEX or copper for a reliable, long-lasting water supply." },
              { icon: Flame,      title: "Water Heater Services",      desc: "Tank and tankless water heaters installed, replaced and repaired, from all major brands." },
              { icon: Truck,      title: "Emergency Plumbing",         desc: "No hot water, overflows or a major leak? Call us and we aim to get to you the same day." },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-gray-50 p-8 rounded-xl shadow hover:shadow-md transition text-center"
              >
                <item.icon size={48} className="text-brand mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section id="why-us" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

            {/* Van photo + review */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-gray-200 shadow-xl">
                <Image
                  src="/van.webp"
                  alt="Right First Time Plumbing service van"
                  title="Right First Time Plumbing van, Carrboro &amp; Chapel Hill"
                  fill
                  sizes="(min-width: 1024px) 36rem, (min-width: 448px) 28rem, 100vw"
                  className="object-cover object-[60%_center]"
                />
              </div>

              <figure className="relative -mt-16 mx-4 rounded-2xl bg-white p-6 shadow-xl sm:mx-8 lg:absolute lg:-bottom-8 lg:-right-8 lg:mx-0 lg:mt-0 lg:max-w-xs">
                <div className="mb-2 flex" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <blockquote className="font-medium leading-snug text-gray-900">
                  &ldquo;Owen was super quick to respond and even quicker to diagnose the root cause of the
                  water dripping from the ceiling and resolve it. Highly recommended when in a jam like we
                  were.&rdquo;
                </blockquote>
                <figcaption className="mt-3 text-sm text-gray-500">Luz Bella, Google review</figcaption>
              </figure>
            </div>

            {/* Reasons */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-10 text-gray-900 text-center lg:text-left">
                Why Choose Us
              </h2>

              <ul className="space-y-8">
                {[
                  {
                    icon: ShieldCheck,
                    title: "Fully Licensed & Insured",
                    desc: "NC licensed, bonded, and fully insured. You're covered on every job, no exceptions.",
                  },
                  {
                    icon: CheckCircle2,
                    title: "Right First Time Guarantee",
                    desc: "No shortcuts, no return visits. Owen takes the time to do the job properly, once.",
                  },
                  {
                    icon: User,
                    title: "Keep It Local",
                    desc: "Independent and locally owned, we are not a franchise.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex gap-5">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand/10">
                      <item.icon size={30} className="text-brand" />
                    </span>
                    <p className="text-gray-700 leading-relaxed">
                      <strong className="block text-xl font-bold mb-1 text-gray-900">{item.title}</strong>
                      {item.desc}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">
            Frequently Asked Questions
          </h2>
          <p className="text-center text-xl text-gray-600 mb-12">
            Common questions about our plumbing services in Carrboro &amp; Chapel Hill.
          </p>

          <div className="space-y-4">
            {FAQ_ITEMS.map(({ question, answer }) => (
              <details
                key={question}
                className="group border border-gray-200 rounded-xl overflow-hidden bg-gray-50"
              >
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-semibold text-gray-900 hover:bg-white transition-colors">
                  <h3>{question}</h3>
                  <span className="shrink-0 text-brand text-xl transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="px-6 pb-5 pt-4 text-gray-700 leading-relaxed border-t border-gray-100 bg-white">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 md:py-24 bg-gradient-to-b from-brand-deep to-brand-mid text-white">
        <div className="container mx-auto px-6 text-center max-w-4xl">

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight tracking-tight">
            Need Plumbing Help Today?
          </h2>

          <p className="text-xl md:text-2xl mb-12 text-blue-100 font-medium">
            Emergency Service Available • Same-Day in Most Cases
          </p>

          <div className="flex flex-col lg:flex-row gap-6 md:gap-8 justify-center items-center mb-12 md:mb-16 max-w-4xl mx-auto">

            <a
              href={PHONE_TEL}
              className="w-full max-w-xl lg:max-w-none lg:flex-1 inline-flex items-center justify-center whitespace-nowrap bg-white text-blue-950 hover:bg-gray-100 font-black text-xl sm:text-2xl py-6 lg:py-8 px-6 lg:px-10 rounded-2xl shadow-2xl transition-all transform hover:-translate-y-2 hover:scale-105 duration-300 gap-4"
            >
              <Phone size={32} className="flex-shrink-0" />
              {PHONE_DISPLAY}
            </a>

            <a
              href={EMAIL_QUOTE_HREF}
              className="w-full max-w-xl lg:max-w-none lg:flex-1 inline-flex items-center justify-center whitespace-nowrap bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-950 font-black text-xl sm:text-2xl py-6 lg:py-8 px-6 lg:px-10 rounded-2xl shadow-2xl transition-all transform hover:-translate-y-2 hover:scale-105 duration-300 gap-4"
            >
              <Mail size={32} className="flex-shrink-0" />
              Email for a Quote
            </a>

          </div>

          <p className="text-blue-200 text-lg md:text-xl font-medium mb-4">
            Or reach us directly at{" "}
            <a href={`mailto:${EMAIL}`} className="underline hover:text-white transition-colors">
              {EMAIL}
            </a>
          </p>

          <p className="text-blue-200/80 text-base md:text-lg mt-2">
            Quotes over the phone are free. A callout fee applies if we need to visit to assess the work.
          </p>
        </div>
      </section>
    </div>
  );
}
