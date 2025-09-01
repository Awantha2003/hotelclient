import React from 'react';
import { Link } from 'react-router-dom';
import { FacebookIcon, InstagramIcon, TwitterIcon, PhoneIcon, MailIcon, MapPinIcon, ArrowRightIcon } from 'lucide-react';
export const Footer = () => {
  return <footer className="bg-navy-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Hotel Info */}
          <div>
            <h3 className="text-2xl font-serif mb-6">Serenity Haven</h3>
            <p className="text-gray-300 mb-4">
              Experience the perfect blend of luxury, comfort, and exceptional
              service in our premier hotel destination.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-sand-300 transition-colors">
                <FacebookIcon size={20} />
              </a>
              <a href="#" className="text-white hover:text-sand-300 transition-colors">
                <InstagramIcon size={20} />
              </a>
              <a href="#" className="text-white hover:text-sand-300 transition-colors">
                <TwitterIcon size={20} />
              </a>
            </div>
          </div>
          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-serif mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/rooms" className="text-gray-300 hover:text-white transition-colors">
                  Rooms & Rates
                </Link>
              </li>
              <li>
                <Link to="/amenities" className="text-gray-300 hover:text-white transition-colors">
                  Amenities
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-serif mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPinIcon size={20} className="mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-300">
                  123 Serenity Drive, Luxury Bay, CA 94123
                </span>
              </li>
              <li className="flex items-center">
                <PhoneIcon size={20} className="mr-3 flex-shrink-0" />
                <span className="text-gray-300">(555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <MailIcon size={20} className="mr-3 flex-shrink-0" />
                <span className="text-gray-300">info@serenityhaven.com</span>
              </li>
            </ul>
          </div>
          {/* Newsletter */}
          <div>
            <h4 className="text-xl font-serif mb-6">Newsletter</h4>
            <p className="text-gray-300 mb-4">
              Subscribe to our newsletter for special offers and updates.
            </p>
            <form className="flex">
              <input type="email" placeholder="Your email" className="bg-navy-800 text-white px-4 py-2 rounded-l-md focus:outline-none w-full" required />
              <button type="submit" className="bg-sand-400 hover:bg-sand-500 text-navy-900 px-4 py-2 rounded-r-md transition-colors" aria-label="Subscribe">
                <ArrowRightIcon size={20} />
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-navy-700 mt-12 pt-8 text-center text-gray-400">
          <p>
            © {new Date().getFullYear()} Serenity Haven. All rights reserved.
          </p>
        </div>
      </div>
    </footer>;
};