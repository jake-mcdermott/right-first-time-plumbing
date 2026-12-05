// ─── Business ────────────────────────────────────────────────────────────────
export const SITE_URL      = "https://www.rightfirsttimeplumbing.com";
export const BUSINESS_NAME = "Right First Time Plumbing";
export const OWNER_NAME    = "Owen McDermott";
export const LICENSE       = "NC Plumbing License #38563";

// ─── Contact ─────────────────────────────────────────────────────────────────
export const PHONE_TEL     = "tel:+19194512283";
export const PHONE_RAW     = "+1-919-451-2283";
export const PHONE_DISPLAY = "(919) 451-2283";

export const EMAIL         = "info@rightfirsttimeplumbing.com";
export const EMAIL_QUOTE_HREF =
  `mailto:${EMAIL}?subject=Free%20Plumbing%20Quote%20Request` +
  `&body=Hi%20team%2C%0D%0A%0D%0AI%20need%20help%20with%3A%20%5Bdescribe%20your%20plumbing%20issue%5D`;

// ─── Service areas ────────────────────────────────────────────────────────────
export const SERVICE_AREAS = ["Carrboro", "Chapel Hill", "Hillsborough"] as const;

// ─── Google reviews ──────────────────────────────────────────────────────────
// Update GOOGLE_REVIEW_COUNT as new reviews come in.
export const GOOGLE_RATING        = 5.0;
export const GOOGLE_REVIEW_COUNT  = 39;
// Opens the Google Business Profile (where people can read all reviews).
export const GOOGLE_REVIEWS_URL   = "https://www.google.com/search?kgmid=/g/11y_zmcqbk";
// Direct "write a review" link. Get it from Google Business Profile →
// "Ask for reviews" (looks like https://g.page/r/XXXX/review). Leave empty to hide the button.
export const GOOGLE_WRITE_REVIEW_URL = "https://g.page/r/CTio0RlRB6eREAE/review";

export type Review = {
  name: string;   // Reviewer's name as shown on Google (e.g. "Sarah M.")
  text: string;   // Copy the review text exactly as written on Google
  date?: string;  // Optional, e.g. "October 2026"
};

// Real Google reviews, copied as written. Add new ones to the list below.
export const REVIEWS: Review[] = [
  {
    name: "David Carpenter",
    text: "The name says it all. I had a highly reputable local plumbing company come out 3 times for a stopped toilet and never could fix it. Owen took care of it in 30 minutes. Needless to say I have a new plumber. I highly recommend.",
  },
  {
    name: "Brandon Wagner",
    text: "Haven't had a better experience since moving here 14 years ago. Very prompt, fairly priced, and fixed to the gas company's standards, the first time.",
  },
  {
    name: "Zhen Huang",
    text: "Owen and Christian did an outstanding job installing our new tankless water heater. Their work quality is top-notch, and their pricing was competitive compared to other options we considered. Throughout the entire process, they were professional, punctual, and respectful of our home. I highly recommend Owen and Christian to anyone looking for reliable, high-quality plumbing work!",
  },
  {
    name: "Joanna C.",
    text: "I will always choose Right First Time Plumbing for all my Plumbing needs. Owen was efficient, kind and trustworthy. He did an amazing job on my bathroom, and my water heater.",
  },
  {
    name: "Tracy Latz",
    text: "Owen was truly exceptional. He responded quickly when I reached out for assistance with a plumbing issue that I discovered my 90 year old mother had in her home. He was professional, courteous, compassionate and knowledgeable. He quickly diagnosed the problem and explained the issue. Then he found a solution that was cost-effective and worked immediately. I will certainly reach out to him in the future for any plumbing issues in my mother’s home. I recommend him without reservation to anyone in the Chapel Hill, Carrboro area. If I could clone him so he could also handle plumbing issues in my own home I certainly would. Thanks again for your assistance, Owen!",
  },
  {
    name: "Matthew Starr",
    text: "Owen is a pleasure to work with, he’s professional, responsive and he genuinely cares about the quality of his work. Highly recommend calling Right First Time for plumbing services!",
  },
  {
    name: "Thomas White",
    text: "Owen was a very stand-up gentleman very knowledgeable of the trade and seemed like an overall handyman beyond just plumbing, but he definitely solved all of our issues in our home with our dishwasher and our toilet. If you’re looking for anything plumbing related, I highly highly recommend this company good service good price honest and will work with you and that’s rare these days highly highly recommend",
  },
  {
    name: "Bret Harris",
    text: "Called for a clogged drain and they were able to come the next morning. It was not straightforward - old house - but was fixed fairly quickly. I was told what to expect every step of the way. I appreciated the promptness and professionalism and would recommend them to anyone.",
  },
  {
    name: "Patricia Deverka",
    text: "Owen provided excellent service. He installed a whole home filtration system and a reverse osmosis system for me. The original system components didn’t work in my particular setup, so he returned the next day to rectify the situation. He explained all of the issues very thoroughly and gave a balanced assessment of potential solutions. I wouldn’t hesitate to recommend him for any plumbing issues.",
  },
  {
    name: "Lissa Morris Stahl",
    text: "Owen has done a few jobs for us since we bought our house 6 months ago. We absolutely love his work ethic and his honesty. He is a great plumber who really cares about doing a good job and making sure that his customers are happy.",
  },
  {
    name: "Jenifer Poteat",
    text: "Owen was professional from the first moment I met him. Extremely knowledgeable and offers great service. He is a perfectionist when performing the job and will give advice if asked. I have never had such a wonderful experience with an honest company like this before!!!! Highly recommend!!!",
  },
];

// ─── Navigation ──────────────────────────────────────────────────────────────
export const NAV_ITEMS = [
  { id: "reviews",  label: "Reviews"       },
  { id: "team",     label: "Meet the Team" },
  { id: "services", label: "Services"      },
  { id: "faq",      label: "FAQ"           },
  { id: "contact",  label: "Contact"       },
] as const;

// ─── FAQ ─────────────────────────────────────────────────────────────────────
export const FAQ_ITEMS = [
  {
    question: "Do you offer emergency plumbing?",
    answer:
      `Yes, emergency plumbing is available in Carrboro, Chapel Hill, Hillsborough and surrounding areas. Call ${PHONE_DISPLAY} and we'll get to you as quickly as we can.`,
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve Carrboro, Chapel Hill, Hillsborough, and the wider Orange County and Durham County areas in North Carolina. Not sure if we cover your address? Give us a call and we'll let you know.",
  },
  {
    question: "Are you licensed and insured in North Carolina?",
    answer:
      `Yes. ${BUSINESS_NAME} holds ${LICENSE} and is fully insured. You're protected on every job.`,
  },
  {
    question: "Do you offer free estimates?",
    answer:
      `Phone quotes are completely free. Just call or email to describe your job and we'll give you a clear, upfront price. If we need to call out to assess the work in person, a callout fee applies. Call us at ${PHONE_DISPLAY} and we can advise which applies to your situation.`,
  },
  {
    question: "How quickly can you respond to a plumbing emergency?",
    answer:
      "We aim to respond same-day for most emergencies in our service area. Owen handles all jobs personally, so you speak directly with the plumber, no call centers or subcontractors.",
  },
  {
    question: "Do you repair and install water heaters?",
    answer:
      "Yes. We install and repair both tank and tankless water heaters from all major brands. Whether you need a like-for-like replacement or want to upgrade to a more efficient unit, we can advise and install.",
  },
  {
    question: "What should I do if I have a burst pipe?",
    answer:
      `First, turn off your main water shut-off valve to stop the flow. Then call us immediately at ${PHONE_DISPLAY}. We'll walk you through any immediate steps over the phone and get to you as quickly as possible.`,
  },
] as const;
