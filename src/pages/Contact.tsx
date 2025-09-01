import React, { useState, lazy } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon, CarIcon, BusIcon, PlaneIcon } from 'lucide-react';
export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real application, you would send the form data to a server
    console.log('Form submitted:', formData);
    setFormSubmitted(true);
    // Reset form after submission
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
    // Reset submission message after 5 seconds
    setTimeout(() => {
      setFormSubmitted(false);
    }, 5000);
  };
  return <div className="min-h-screen bg-white">
      <Header />
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 bg-navy-800">
        <div className="container mx-auto px-4 pt-16 pb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">
            Contact Us
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            We're here to answer your questions and help you plan your perfect
            stay.
          </p>
        </div>
      </section>
      {/* Contact Information & Form Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl md:text-3xl font-serif text-navy-800 mb-6">
                Send Us a Message
              </h2>
              {formSubmitted && <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md mb-6">
                  Thank you for your message! Our team will get back to you
                  shortly.
                </div>}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-navy-500 focus:border-navy-500" placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-navy-500 focus:border-navy-500" placeholder="Your email" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-navy-500 focus:border-navy-500" placeholder="Your phone number (optional)" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={5} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-navy-500 focus:border-navy-500" placeholder="How can we help you?"></textarea>
                </div>
                <div>
                  <button type="submit" className="bg-navy-800 hover:bg-navy-900 text-white font-medium py-2 px-6 rounded-md transition-colors">
                    Send Message
                  </button>
                </div>
              </form>
            </div>
            {/* Contact Information */}
            <div>
              <h2 className="text-2xl md:text-3xl font-serif text-navy-800 mb-6">
                Contact Information
              </h2>
              <div className="space-y-6 mb-10">
                <div className="flex items-start">
                  <div className="bg-navy-50 rounded-full p-3 mr-4">
                    <MapPinIcon size={24} className="text-navy-800" />
                  </div>
                  <div>
                    <h3 className="font-medium text-navy-800 mb-1">Address</h3>
                    <p className="text-gray-600">
                      123 Serenity Drive
                      <br />
                      Luxury Bay, CA 94123
                      <br />
                      United States
                    </p>
                    <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-navy-600 hover:text-navy-800 text-sm mt-1 inline-block">
                      Open in Google Maps
                    </a>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-navy-50 rounded-full p-3 mr-4">
                    <PhoneIcon size={24} className="text-navy-800" />
                  </div>
                  <div>
                    <h3 className="font-medium text-navy-800 mb-1">Phone</h3>
                    <p className="text-gray-600">
                      Reservations:{' '}
                      <a href="tel:+15551234567" className="hover:text-navy-800">
                        (555) 123-4567
                      </a>
                      <br />
                      Front Desk:{' '}
                      <a href="tel:+15551234568" className="hover:text-navy-800">
                        (555) 123-4568
                      </a>
                      <br />
                      Concierge:{' '}
                      <a href="tel:+15551234569" className="hover:text-navy-800">
                        (555) 123-4569
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-navy-50 rounded-full p-3 mr-4">
                    <MailIcon size={24} className="text-navy-800" />
                  </div>
                  <div>
                    <h3 className="font-medium text-navy-800 mb-1">Email</h3>
                    <p className="text-gray-600">
                      Reservations:{' '}
                      <a href="mailto:reservations@serenityhaven.com" className="hover:text-navy-800">
                        reservations@serenityhaven.com
                      </a>
                      <br />
                      Information:{' '}
                      <a href="mailto:info@serenityhaven.com" className="hover:text-navy-800">
                        info@serenityhaven.com
                      </a>
                      <br />
                      Customer Service:{' '}
                      <a href="mailto:support@serenityhaven.com" className="hover:text-navy-800">
                        support@serenityhaven.com
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-navy-50 rounded-full p-3 mr-4">
                    <ClockIcon size={24} className="text-navy-800" />
                  </div>
                  <div>
                    <h3 className="font-medium text-navy-800 mb-1">
                      Business Hours
                    </h3>
                    <div className="text-gray-600">
                      <div className="grid grid-cols-2 gap-2">
                        <span>Front Desk:</span>
                        <span>24 hours</span>
                        <span>Reservations:</span>
                        <span>8:00 AM - 10:00 PM</span>
                        <span>Concierge:</span>
                        <span>7:00 AM - 11:00 PM</span>
                        <span>Restaurant:</span>
                        <span>7:00 AM - 11:00 PM</span>
                        <span>Spa:</span>
                        <span>9:00 AM - 8:00 PM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Map Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-navy-800 mb-4">
              Location & Directions
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Find your way to Serenity Haven with ease. We're conveniently
              located in the heart of Luxury Bay.
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm mb-10">
            {/* Fix aspect ratio for iframe */}
            <div className="relative w-full h-0" style={{
            paddingBottom: '56.25%'
          }}>
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100940.14245968247!2d-122.43759999999999!3d37.75769999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1635187272273!5m2!1sen!2sus" width="100%" height="100%" style={{
                border: 0,
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%'
              }} allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Hotel Location" className="rounded-md"></iframe>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center mb-4">
                <div className="bg-navy-50 rounded-full p-3 mr-3">
                  <CarIcon size={24} className="text-navy-800" />
                </div>
                <h3 className="text-xl font-serif text-navy-800">By Car</h3>
              </div>
              <ul className="text-gray-600 space-y-2">
                <li>From Highway 101 North: Exit at Market Street</li>
                <li>From Highway 101 South: Exit at Van Ness Avenue</li>
                <li>Valet parking available ($45/day)</li>
                <li>Self-parking available in adjacent garage ($35/day)</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center mb-4">
                <div className="bg-navy-50 rounded-full p-3 mr-3">
                  <BusIcon size={24} className="text-navy-800" />
                </div>
                <h3 className="text-xl font-serif text-navy-800">
                  Public Transit
                </h3>
              </div>
              <ul className="text-gray-600 space-y-2">
                <li>Bus lines 5, 21, and 38 stop within one block</li>
                <li>BART Powell Street Station is a 10-minute walk</li>
                <li>Muni Metro stations within 5-minute walk</li>
                <li>Cable car stop located 2 blocks north</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center mb-4">
                <div className="bg-navy-50 rounded-full p-3 mr-3">
                  <PlaneIcon size={24} className="text-navy-800" />
                </div>
                <h3 className="text-xl font-serif text-navy-800">
                  From Airport
                </h3>
              </div>
              <ul className="text-gray-600 space-y-2">
                <li>SFO Airport: 25 minutes by car (16 miles)</li>
                <li>Oakland Airport: 35 minutes by car (20 miles)</li>
                <li>
                  Airport shuttle service available (reservation required)
                </li>
                <li>Taxi and rideshare services readily available</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>;
};