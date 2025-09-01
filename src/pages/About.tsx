import React, { memo } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CheckIcon } from 'lucide-react';
export const About = () => {
  const timeline = [{
    year: '1985',
    title: 'Grand Opening',
    description: 'Serenity Haven opened its doors with 50 rooms and a vision for luxury hospitality.'
  }, {
    year: '1998',
    title: 'First Expansion',
    description: 'Added the North Wing with 30 additional rooms and our signature restaurant.'
  }, {
    year: '2005',
    title: 'Luxury Spa Launch',
    description: 'Introduced our award-winning spa and wellness center.'
  }, {
    year: '2012',
    title: 'Major Renovation',
    description: 'Complete redesign of all rooms and public spaces to enhance guest experience.'
  }, {
    year: '2018',
    title: 'Sustainability Initiative',
    description: 'Implemented comprehensive eco-friendly practices throughout the property.'
  }, {
    year: '2023',
    title: 'Executive Suite Tower',
    description: 'Opened our new tower featuring 20 luxury executive suites with panoramic views.'
  }];
  const teamMembers = [{
    name: 'Elizabeth Chen',
    role: 'General Manager',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=500&auto=format&fit=crop'
  }, {
    name: 'James Wilson',
    role: 'Executive Chef',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=500&auto=format&fit=crop'
  }, {
    name: 'Sarah Johnson',
    role: 'Spa Director',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=500&auto=format&fit=crop'
  }, {
    name: 'Michael Rodriguez',
    role: 'Head of Guest Services',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=500&auto=format&fit=crop'
  }];
  const awards = ['Five-Star Excellence Award 2023', 'Best Luxury Hotel Experience', 'Top 10 Hotel Spas Worldwide', 'Sustainable Hospitality Leadership Award', 'Culinary Excellence Recognition'];
  const reasons = ['Unparalleled luxury and comfort in every room', 'Prime location with easy access to major attractions', 'Award-winning dining experiences', 'Exceptional personalized service', 'State-of-the-art wellness facilities', 'Commitment to sustainable practices', 'Seamless blend of modern amenities and timeless elegance'];
  return <div className="min-h-screen bg-white">
      <Header />
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 bg-navy-800">
        <div className="container mx-auto px-4 pt-16 pb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">
            About Serenity Haven
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Our story of luxury, commitment, and exceptional hospitality.
          </p>
        </div>
      </section>
      {/* Our Story Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-navy-800 mb-6">
                Our Story
              </h2>
              <p className="text-gray-600 mb-4">
                Founded in 1985, Serenity Haven began with a simple yet
                ambitious vision: to create a sanctuary where travelers could
                experience the perfect blend of luxury, comfort, and exceptional
                service.
              </p>
              <p className="text-gray-600 mb-4">
                What started as a boutique hotel with 50 rooms has evolved into
                a premier destination that has welcomed guests from around the
                world, including celebrities, business leaders, and discerning
                travelers seeking an extraordinary hospitality experience.
              </p>
              <p className="text-gray-600">
                Throughout our journey, we have remained committed to our
                founding principles while continuously evolving to meet and
                exceed the expectations of our guests. Every detail, from the
                architecture to the amenities, has been thoughtfully designed to
                create memorable experiences.
              </p>
            </div>
            <div>
              <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1920&auto=format&fit=crop" alt="Serenity Haven Hotel" className="w-full h-full object-cover rounded-lg shadow-md" />
            </div>
          </div>
        </div>
      </section>
      {/* Our Mission Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif text-navy-800 mb-6">
              Our Mission & Values
            </h2>
            <p className="text-gray-600 mb-8">
              At Serenity Haven, we are guided by our commitment to creating
              exceptional experiences that transcend traditional hospitality.
              Our mission is to provide a sanctuary where luxury meets
              authenticity, and where every guest feels valued, respected, and
              inspired.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif text-navy-800 mb-3">
                  Excellence
                </h3>
                <p className="text-gray-600">
                  We are committed to delivering exceptional quality in every
                  aspect of our service, continuously raising the bar for luxury
                  hospitality.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif text-navy-800 mb-3">
                  Personalization
                </h3>
                <p className="text-gray-600">
                  We believe that true luxury lies in attention to detail and
                  understanding the unique preferences of each guest.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-serif text-navy-800 mb-3">
                  Sustainability
                </h3>
                <p className="text-gray-600">
                  We are dedicated to responsible practices that respect our
                  environment and contribute positively to our community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Sustainability Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img src="https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?q=80&w=1920&auto=format&fit=crop" alt="Sustainability initiatives" className="w-full h-full object-cover rounded-lg shadow-md" />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-serif text-navy-800 mb-6">
                Our Commitment to Sustainability
              </h2>
              <p className="text-gray-600 mb-4">
                At Serenity Haven, we believe that luxury and environmental
                responsibility can go hand in hand. Our comprehensive
                sustainability program touches every aspect of our operations.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <CheckIcon size={20} className="mr-2 text-green-500 flex-shrink-0 mt-1" />
                  <span>Energy-efficient systems throughout the property</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon size={20} className="mr-2 text-green-500 flex-shrink-0 mt-1" />
                  <span>
                    Water conservation initiatives reducing consumption by 30%
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckIcon size={20} className="mr-2 text-green-500 flex-shrink-0 mt-1" />
                  <span>Locally sourced ingredients in our restaurants</span>
                </li>
                <li className="flex items-start">
                  <CheckIcon size={20} className="mr-2 text-green-500 flex-shrink-0 mt-1" />
                  <span>
                    Plastic-free initiatives and comprehensive recycling program
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckIcon size={20} className="mr-2 text-green-500 flex-shrink-0 mt-1" />
                  <span>
                    Community engagement and support for local environmental
                    projects
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* Timeline Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-navy-800 mb-4">
              Our Journey
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore the key milestones that have shaped Serenity Haven into
              the luxury destination it is today.
            </p>
          </div>
          <div className="relative max-w-4xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-navy-200"></div>
            {/* Timeline items */}
            <div className="space-y-12">
              {timeline.map((item, index) => <div key={index} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-4 w-8 h-8 rounded-full bg-navy-800 border-4 border-white z-10 flex items-center justify-center text-white text-xs font-bold">
                    {item.year.slice(2)}
                  </div>
                  {/* Timeline content */}
                  <div className={`flex ${index % 2 === 0 ? 'flex-row-reverse' : ''} items-center`}>
                    <div className="w-5/12"></div>
                    <div className="w-5/12 bg-white p-6 rounded-lg shadow-sm">
                      <span className="text-sm text-navy-600 font-medium">
                        {item.year}
                      </span>
                      <h3 className="text-lg font-serif text-navy-800 mt-1 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                </div>)}
            </div>
          </div>
        </div>
      </section>
      {/* Team Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-navy-800 mb-4">
              Our Leadership Team
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Meet the dedicated professionals who work tirelessly to ensure
              your stay exceeds expectations.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => <div key={index} className="text-center">
                <div className="mb-4 relative">
                  <img src={member.image} alt={member.name} className="w-40 h-40 object-cover rounded-full mx-auto" />
                </div>
                <h3 className="text-xl font-serif text-navy-800 mb-1">
                  {member.name}
                </h3>
                <p className="text-gray-600">{member.role}</p>
              </div>)}
          </div>
        </div>
      </section>
      {/* Awards Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-navy-800 mb-4">
              Awards & Recognition
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We are honored to be recognized for our commitment to excellence
              in hospitality.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            {awards.map((award, index) => <div key={index} className="bg-white px-6 py-4 rounded-full shadow-sm">
                <span className="text-navy-800 font-medium">{award}</span>
              </div>)}
          </div>
        </div>
      </section>
      {/* Why Stay With Us */}
      <section className="py-16 px-4 bg-navy-800 text-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif mb-4">
              Why Stay With Us
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Discover what sets Serenity Haven apart and why our guests return
              time after time.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {reasons.map((reason, index) => <div key={index} className="flex items-start">
                <CheckIcon size={24} className="mr-3 text-sand-400 flex-shrink-0 mt-1" />
                <p>{reason}</p>
              </div>)}
          </div>
        </div>
      </section>
      <Footer />
    </div>;
};