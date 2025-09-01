import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { WifiIcon, DumbbellIcon, UtensilsIcon, CarIcon, SparklesIcon, PlaneIcon, CalendarIcon, ClockIcon, GlassesIcon, CoffeeIcon, BedDoubleIcon, DropletIcon } from 'lucide-react';
export const Amenities = () => {
  const amenities = [{
    id: 1,
    name: 'Swimming Pool',
    description: 'Relax in our heated outdoor pool with panoramic views',
    icon: <DropletIcon size={32} />, // Use DropletIcon for Swimming Pool
    hours: '6:00 AM - 10:00 PM'
  }, {
    id: 2,
    name: 'Luxury Spa',
    description: 'Indulge in rejuvenating treatments and massages',
    icon: <SparklesIcon size={32} />,
    hours: '9:00 AM - 8:00 PM'
  }, {
    id: 3,
    name: 'Fitness Center',
    description: 'State-of-the-art equipment and personal training services',
    icon: <DumbbellIcon size={32} />,
    hours: '24 hours'
  }, {
    id: 4,
    name: 'Fine Dining Restaurant',
    description: 'Exquisite culinary experiences with local and international cuisine',
    icon: <UtensilsIcon size={32} />,
    hours: '7:00 AM - 11:00 PM'
  }, {
    id: 5,
    name: 'Complimentary Wi-Fi',
    description: 'High-speed internet throughout the property',
    icon: <WifiIcon size={32} />,
    hours: '24 hours'
  }, {
    id: 6,
    name: 'Free Parking',
    description: 'Secure on-site parking for hotel guests',
    icon: <CarIcon size={32} />,
    hours: '24 hours'
  }, {
    id: 7,
    name: 'Airport Shuttle',
    description: 'Convenient transportation to and from the airport',
    icon: <PlaneIcon size={32} />,
    hours: 'By reservation'
  }, {
    id: 8,
    name: 'Conference Rooms',
    description: 'Modern meeting spaces for business gatherings',
    icon: <CalendarIcon size={32} />,
    hours: '8:00 AM - 6:00 PM'
  }];
  const spaServices = [{
    id: 1,
    name: 'Swedish Massage',
    duration: '60 min',
    price: 120
  }, {
    id: 2,
    name: 'Deep Tissue Massage',
    duration: '60 min',
    price: 140
  }, {
    id: 3,
    name: 'Aromatherapy',
    duration: '90 min',
    price: 160
  }, {
    id: 4,
    name: 'Hot Stone Therapy',
    duration: '90 min',
    price: 180
  }, {
    id: 5,
    name: 'Facial Treatment',
    duration: '60 min',
    price: 130
  }, {
    id: 6,
    name: 'Body Scrub & Wrap',
    duration: '120 min',
    price: 200
  }];
  const restaurantMenu = [{
    id: 1,
    name: 'Signature Seafood Platter',
    description: 'Fresh selection of local seafood with house-made sauces',
    price: 45
  }, {
    id: 2,
    name: 'Aged Prime Ribeye',
    description: '28-day dry-aged beef with truffle butter and seasonal vegetables',
    price: 52
  }, {
    id: 3,
    name: 'Wild Mushroom Risotto',
    description: 'Creamy arborio rice with assorted wild mushrooms and parmesan',
    price: 32
  }, {
    id: 4,
    name: 'Pan-Seared Scallops',
    description: 'Diver scallops with cauliflower puree and citrus beurre blanc',
    price: 38
  }];
  return <div className="min-h-screen bg-white">
      <Header />
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 bg-navy-800">
        <div className="container mx-auto px-4 pt-16 pb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">
            Hotel Amenities
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover the exceptional facilities and services that make your stay
            unforgettable.
          </p>
        </div>
      </section>
      {/* Main Amenities Grid */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-navy-800 mb-4">
              Our Facilities
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Enjoy our wide range of premium amenities designed to enhance your
              stay and provide maximum comfort.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {amenities.map(amenity => <div key={amenity.id} className="bg-gray-50 p-6 rounded-lg shadow-sm">
                <div className="text-navy-800 mb-4">{amenity.icon}</div>
                <h3 className="text-xl font-serif text-navy-800 mb-2">
                  {amenity.name}
                </h3>
                <p className="text-gray-600 mb-3">{amenity.description}</p>
                <div className="flex items-center text-sm text-gray-500">
                  <ClockIcon size={16} className="mr-2" />
                  <span>{amenity.hours}</span>
                </div>
              </div>)}
          </div>
        </div>
      </section>
      {/* Spa Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-navy-800 mb-4">
                Serenity Spa
              </h2>
              <p className="text-gray-600 mb-6">
                Indulge in a world of relaxation and rejuvenation at our luxury
                spa. Our skilled therapists provide a range of treatments
                designed to soothe your body and mind, using premium products
                and ancient techniques.
              </p>
              <p className="text-gray-600 mb-6">
                From revitalizing facials to deep tissue massages, each
                treatment is personalized to meet your specific needs, ensuring
                a truly transformative experience.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {spaServices.map(service => <div key={service.id} className="flex justify-between p-3 border-b border-gray-200">
                    <div>
                      <p className="font-medium text-navy-800">
                        {service.name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {service.duration}
                      </p>
                    </div>
                    <p className="font-medium">${service.price}</p>
                  </div>)}
              </div>
              <button className="bg-navy-800 hover:bg-navy-900 text-white py-2 px-6 rounded-md transition-colors">
                Book a Treatment
              </button>
            </div>
            <div>
              <img src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=1920&auto=format&fit=crop" alt="Luxury spa treatment" className="w-full h-full object-cover rounded-lg" />
            </div>
          </div>
        </div>
      </section>
      {/* Restaurant Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1920&auto=format&fit=crop" alt="Fine dining restaurant" className="w-full h-full object-cover rounded-lg" />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-serif text-navy-800 mb-4">
                Azure Restaurant
              </h2>
              <p className="text-gray-600 mb-6">
                Experience exceptional dining at our signature restaurant, where
                our award-winning chef creates culinary masterpieces using the
                freshest local ingredients and international techniques.
              </p>
              <p className="text-gray-600 mb-6">
                With an extensive wine list and attentive service, Azure
                Restaurant offers an unforgettable dining experience in an
                elegant atmosphere.
              </p>
              <div className="mb-6">
                <h3 className="text-xl font-serif text-navy-800 mb-4">
                  Featured Menu Items
                </h3>
                <div className="space-y-4">
                  {restaurantMenu.map(item => <div key={item.id} className="flex justify-between p-3 border-b border-gray-200">
                      <div>
                        <p className="font-medium text-navy-800">{item.name}</p>
                        <p className="text-sm text-gray-500">
                          {item.description}
                        </p>
                      </div>
                      <p className="font-medium">${item.price}</p>
                    </div>)}
                </div>
              </div>
              <button className="bg-navy-800 hover:bg-navy-900 text-white py-2 px-6 rounded-md transition-colors">
                Reserve a Table
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* Additional Services */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-navy-800 mb-4">
              Additional Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Enhancing your stay with premium services tailored to your needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-navy-50 text-navy-800 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <BedDoubleIcon size={28} />
              </div>
              <h3 className="text-xl font-serif text-navy-800 mb-3">
                Turndown Service
              </h3>
              <p className="text-gray-600">
                Enjoy a nightly turndown service that prepares your room for a
                restful sleep with premium linens and special touches.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-navy-50 text-navy-800 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <CoffeeIcon size={28} />
              </div>
              <h3 className="text-xl font-serif text-navy-800 mb-3">
                In-Room Dining
              </h3>
              <p className="text-gray-600">
                Our 24-hour room service brings the restaurant experience to
                your room with a full menu of delicious options.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-navy-50 text-navy-800 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <GlassesIcon size={28} />
              </div>
              <h3 className="text-xl font-serif text-navy-800 mb-3">
                Concierge Service
              </h3>
              <p className="text-gray-600">
                Our knowledgeable concierge team is available to assist with
                reservations, recommendations, and special requests.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>;
};