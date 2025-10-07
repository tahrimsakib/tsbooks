import {
  BookOpen,
  Facebook,
  Film,
  Instagram,
  Mail,
  Twitter,
} from "lucide-react";
import React from "react";

export default function Footer() {
  return (
    <div>
      <footer className="footer sm:footer-horizontal bg-gradient-to-b from-amber-100 via-rose-50 to-pink-100 text-base-content p-10 rounded-t-2xl shadow-inner">
        <nav>
          <h6 className="footer-title text-amber-800 font-serif">
            ✨ Services
          </h6>
          <a className="link link-hover text-rose-700 hover:text-amber-600 transition">
            Book Design
          </a>
          <a className="link link-hover text-rose-700 hover:text-amber-600 transition">
            Cover Art
          </a>
          <a className="link link-hover text-rose-700 hover:text-amber-600 transition">
            Publishing Help
          </a>
          <a className="link link-hover text-rose-700 hover:text-amber-600 transition">
            Story Promotion
          </a>
        </nav>

        <nav>
          <h6 className="footer-title text-amber-800 font-serif">📖 Company</h6>
          <a className="link link-hover text-rose-700 hover:text-amber-600 transition">
            About Us
          </a>
          <a className="link link-hover text-rose-700 hover:text-amber-600 transition">
            Contact
          </a>
          <a className="link link-hover text-rose-700 hover:text-amber-600 transition">
            Our Team
          </a>
          <a className="link link-hover text-rose-700 hover:text-amber-600 transition">
            Press
          </a>
        </nav>

        <nav>
          <h6 className="footer-title text-amber-800 font-serif">🌸 Social</h6>
          <div className="flex gap-4 mt-2">
            <a href="#" className="hover:scale-110 transition">
              <Facebook className="w-6 h-6 text-rose-600 hover:text-amber-700" />
            </a>
            <a href="#" className="hover:scale-110 transition">
              <Instagram className="w-6 h-6 text-rose-600 hover:text-amber-700" />
            </a>
            <a
              href="mailto:example@email.com"
              className="hover:scale-110 transition"
            >
              <Mail className="w-6 h-6 text-rose-600 hover:text-amber-700" />
            </a>
            <a href="#" className="hover:scale-110 transition">
              <Twitter className="w-6 h-6 text-rose-600 hover:text-amber-700" />
            </a>
            <a href="#" className="hover:scale-110 transition">
              <BookOpen
                className="w-6 h-6 text-rose-600 hover:text-amber-700"
                title="Goodreads"
              />
            </a>
            <a href="#" className="hover:scale-110 transition">
              <Film
                className="w-6 h-6 text-rose-600 hover:text-amber-700"
                title="Letterboxd"
              />
            </a>
          </div>
        </nav>
      </footer>
    </div>
  );
}
