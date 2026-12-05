import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import {
  PHONE_TEL,
  PHONE_DISPLAY,
  EMAIL,
  LICENSE,
  SERVICE_AREAS,
  BUSINESS_NAME,
  SITE_URL,
} from "@/constants";

const SHARE_URL  = encodeURIComponent(SITE_URL);
const SHARE_TEXT = encodeURIComponent(
  `${BUSINESS_NAME}: a trusted local plumber in Carrboro & Chapel Hill`
);

// Plain share links (no third-party scripts, so no tracking or slowdown).
const SHARE_LINKS = [
  {
    label: "Facebook",
    href: `https://www.facebook.com/sharer/sharer.php?u=${SHARE_URL}`,
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.56-.14-2.86-.14C11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4z" /></svg>,
  },
  {
    label: "WhatsApp",
    href: `https://wa.me/?text=${SHARE_TEXT}%20${SHARE_URL}`,
    icon: <MessageCircle size={18} aria-hidden="true" />,
  },
  {
    label: "X",
    href: `https://twitter.com/intent/tweet?text=${SHARE_TEXT}&url=${SHARE_URL}`,
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.6l5.24 6.93zM17.61 20.64h2.04L6.49 3.24H4.3z" /></svg>,
  },
  {
    label: "email",
    href: `mailto:?subject=${encodeURIComponent(`Plumber recommendation: ${BUSINESS_NAME}`)}&body=${SHARE_TEXT}%20${SHARE_URL}`,
    icon: <Mail size={18} aria-hidden="true" />,
  },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 py-12 lg:py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Quick Links */}
          <div>
            <p className="text-lg font-semibold text-white mb-5">Quick Links</p>
            <ul className="space-y-3 text-sm">
              <li><a href="/#reviews"  className="hover:text-brand transition-colors">Customer Reviews</a></li>
              <li><a href="/#team"     className="hover:text-brand transition-colors">Meet Owen &amp; Christian</a></li>
              <li><a href="/#services" className="hover:text-brand transition-colors">Our Plumbing Services</a></li>
              <li><a href="/#why-us"   className="hover:text-brand transition-colors">Why Choose Us</a></li>
              <li><a href="/#faq"      className="hover:text-brand transition-colors">Plumbing FAQs</a></li>
              <li><a href="/#contact"  className="hover:text-brand transition-colors">Request a Quote</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-lg font-semibold text-white mb-5">Services</p>
            <ul className="space-y-3 text-sm">
              <li><a href="/#services" className="hover:text-brand transition-colors">Leak Detection & Repair</a></li>
              <li><a href="/#services" className="hover:text-brand transition-colors">Shower & Tub Work</a></li>
              <li><a href="/#services" className="hover:text-brand transition-colors">Toilet Repair & Replacement</a></li>
              <li><a href="/#services" className="hover:text-brand transition-colors">Whole-Home Repiping</a></li>
              <li><a href="/#services" className="hover:text-brand transition-colors">Water Heater Services</a></li>
              <li><a href="/#services" className="hover:text-brand transition-colors">Emergency Plumbing</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-lg font-semibold text-white mb-5">Contact</p>

            <div className="space-y-4 text-sm">

              <div className="flex items-start gap-3">
                <Phone size={20} className="text-brand mt-1" />
                <div>
                  <a href={PHONE_TEL} className="hover:text-brand transition-colors font-medium">
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={20} className="text-brand mt-1" />
                <a href={`mailto:${EMAIL}`} className="hover:text-brand transition-colors">
                  {EMAIL}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-brand mt-1" />
                <span>{SERVICE_AREAS.join(" • ")}</span>
              </div>
            </div>

            <p className="mt-6 text-sm text-gray-500">
              {LICENSE}
            </p>
          </div>
        </div>

        {/* Share */}
        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <p className="text-sm font-semibold text-white">Know someone who needs a plumber? Share us:</p>
          <ul className="flex gap-3">
            {SHARE_LINKS.map(({ label, href, icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Share on ${label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-gray-300 transition-colors hover:bg-brand hover:text-white"
                >
                  {icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
        <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.
            {' • '}
            Made by{' '}
            <a
            href="https://jake.ie"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-gray-200 transition-colors"
            >
            Jake.ie
            </a>
        </p>
        </div>
      </div>
    </footer>
  );
}
