import React from "react";
import {
  FaInstagram,
  FaTwitter,
  FaFacebookF
} from "react-icons/fa";


const Footer = () => {
  return (
    <footer className="bg-[#2b2b2b] text-gray-300 py-12 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1 - Logo + Description */}
        <div>
          <h2 className="text-white text-2xl font-semibold mb-4">
            Matrimony
          </h2>
          <p className="text-sm leading-relaxed text-gray-300">
            Welcome to India's most trusted matrimonial platform dedicated to
            helping people find their perfect life partner. With thousands of
            verified profiles and personalized matchmaking, we make your journey
            to marriage simple, secure, and successful.
          </p>
        </div>

        {/* Column 2 - Quick Links */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">
            QUICK LINKS
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-orange-400 transition">
                • Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-400 transition">
                • About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-400 transition">
                • Success Stories
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-400 transition">
                • Membership Plans
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-400 transition">
                • Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-400 transition">
                • Terms & Conditions
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-400 transition">
                • Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-400 transition">
                • FAQs
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3 - Explore By Community */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">
            EXPLORE BY COMMUNITY
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-orange-400 transition">
                • Hindu Matrimony
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-400 transition">
                • Christian Matrimony
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-400 transition">
                • Muslim Matrimony
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-400 transition">
                • Sikh Matrimony
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-400 transition">
                • Jain Matrimony
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-400 transition">
                • Buddhist Matrimony
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4 - Follow Us */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">FOLLOW US</h3>
          <p className="text-sm mb-4">
            Stay connected with us on social media for updates, wedding tips,
            and success stories.
          </p>
          <div className="flex space-x-4">
            <a
              href="#"
              className="bg-orange-500 text-white p-3 rounded-md hover:bg-orange-600 transition"
            >
              <FaInstagram size={18} />
            </a>
            <a
              href="#"
              className="bg-orange-500 text-white p-3 rounded-md hover:bg-orange-600 transition"
            >
              <FaTwitter size={18} />
            </a>
            <a
              href="#"
              className="bg-orange-500 text-white p-3 rounded-md hover:bg-orange-600 transition"
            >
              <FaFacebookF size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center">
        <p className="text-sm text-gray-400">
          Copyright © 2025 Matrimony. All rights reserved.
        </p>
        <p className="text-sm text-gray-400 mt-1">
          Your trusted partner in finding love and lifelong happiness.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
