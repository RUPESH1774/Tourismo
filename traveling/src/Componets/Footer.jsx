import React, { useState } from "react";
import { Link } from "react-router-dom";
import footerBg from "../assets/Footer/footer-img.webp";
import logo from "../assets/logos.png";

const mainLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Booking", to: "/mybooking" },
  { label: "Contact", to: "/contact" },
  { label: "Help", to: "/help" },
];

const tourLinks = ["Family", "Solo", "Friends", "Honeymoon", "Adventure"];

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative bg-primary text-white overflow-hidden">
      {/* Subtle background image + gradient overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none"
        style={{ backgroundImage: `url(${footerBg})` }}
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Description */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <img
                src={logo}
                alt="Tourismo"
                className="h-14 w-auto object-contain rounded-lg"
              />
            </Link>
            <p className="text-sm text-gray-200 leading-relaxed">
              Explore the world with us. Discover amazing places, book curated
              trips, and create unforgettable memories.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-1">
              {[
                {
                  name: "Facebook",
                  href: "#",
                  path: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z",
                },
                {
                  name: "Instagram",
                  href: "#",
                  path: "M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M7.5 3h9A4.5 4.5 0 0121 7.5v9a4.5 4.5 0 01-4.5 4.5h-9A4.5 4.5 0 013 16.5v-9A4.5 4.5 0 017.5 3z",
                },
                {
                  name: "X",
                  href: "#",
                  path: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
                },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center
                    hover:bg-secondary hover:text-text hover:-translate-y-0.5 transition-all duration-300"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-secondary tracking-wide uppercase">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {mainLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="inline-block text-gray-200 transition-all duration-200 hover:text-secondary hover:translate-x-1.5 font-semibold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tour Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-secondary tracking-wide uppercase">
              Tours
            </h3>
            <ul className="space-y-2.5 text-sm">
              {tourLinks.map((category) => (
                <li key={category}>
                  <Link
                    to={`/trips/${encodeURIComponent(category)}`}
                    className="inline-block text-gray-200 transition-all duration-200 hover:text-secondary/40 hover:translate-x-1.5 font-semibold"
                  >
                    {category} Trips
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-secondary tracking-wide uppercase">
              Newsletter
            </h3>
            <p className="text-sm text-gray-200 mb-4 leading-relaxed">
              Get the latest travel deals, curated guides, and seasonal offers.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Enter your email"
                className="w-full px-3.5 py-2.5 rounded-lg bg-white/95 text-gray-900 text-sm placeholder:text-gray-500
                  outline-none focus:ring-2 focus:ring-secondary transition"
              />
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-lg bg-red-600 hover:bg-secondary text-white hover:text-text
                  text-sm font-semibold uppercase tracking-wider transition-colors duration-300 cursor-pointer"
              >
                Subscribe
              </button>
            </form>

            {subscribed && (
              <p className="mt-2 text-xs text-secondary font-medium">
                Thanks for subscribing!
              </p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/15 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-300">
          <p>© {new Date().getFullYear()} Tourismo. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              to="/privacy"
              className="hover:text-secondary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="hover:text-secondary transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
