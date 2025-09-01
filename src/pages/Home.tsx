import React, { useEffect, useState, memo } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { WifiIcon, DumbbellIcon, UtensilsIcon, CarIcon, SparklesIcon, MapPinIcon, BedDoubleIcon, CoffeeIcon, ChevronRightIcon, ChevronLeftIcon, StarIcon } from 'lucide-react';
export const Home = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const heroImages = ["/image.png", 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1920&auto=format&fit=crop', 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1920&auto=format&fit=crop'];
  const roomsData = [{
    id: 1,
    name: 'Deluxe King Suite',
    image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=1920&auto=format&fit=crop',
    description: 'Spacious suite with king-size bed and panoramic ocean views',
    price: 299
  }, {
    id: 2,
    name: 'Premium Double Room',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1920&auto=format&fit=crop',
    description: 'Elegant room with two queen beds and modern amenities',
    price: 249
  }, {
    id: 3,
    name: 'Executive Suite',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1920&auto=format&fit=crop',
    description: 'Luxurious suite with separate living area and premium features',
    price: 399
  }];
  const testimonials = [{
    id: 1,
    name: 'Sarah Johnson',
    role: 'Business Traveler',
    comment: "The attention to detail and exceptional service made my business trip feel like a luxury vacation. I'll definitely be returning on my next visit to the city.",
    rating: 5
  }, {
    id: 2,
    name: 'Michael & Lisa Chen',
    role: 'Couple',
    comment: 'Our anniversary weekend was absolutely perfect. The romantic package exceeded our expectations and the staff went above and beyond to make our stay special.',
    rating: 5
  }, {
    id: 3,
    name: 'James Wilson',
    role: 'Family Vacation',
    comment: "From the kid-friendly amenities to the spacious family suite, everything was designed with families in mind. Our children didn't want to leave!",
    rating: 4
  }];
  const galleryImages = ['https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=1920&auto=format&fit=crop', 'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1920&auto=format&fit=crop', 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1920&auto=format&fit=crop', 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1920&auto=format&fit=crop', 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1920&auto=format&fit=crop', 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1920&auto=format&fit=crop'];
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage(prevImage => (prevImage + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);
  const nextTestimonial = () => {
    setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
  };
  const prevTestimonial = () => {
    setCurrentTestimonial(prev => (prev - 1 + testimonials.length) % testimonials.length);
  };
  return <div className="min-h-screen bg-white">
      <Header />
      {/* Hero Section */}
      <section className="relative h-screen">
        {heroImages.map((img, index) => <div key={index} className={`absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ${currentImage === index ? 'opacity-100' : 'opacity-0'}`} style={{
        backgroundImage: `url(${img})`
      }}></div>)}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-4">
            Experience Luxury & Comfort
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 max-w-3xl">
            Welcome to Serenity Haven, where exceptional service meets
            unparalleled comfort in a breathtaking setting.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/rooms" className="bg-sand-400 hover:bg-sand-500 text-navy-900 font-medium py-3 px-8 rounded-md transition-colors text-lg">
              Book Now
            </Link>
            <Link to="/rooms" className="bg-transparent hover:bg-white/10 text-white border border-white font-medium py-3 px-8 rounded-md transition-colors text-lg">
              View Rooms
            </Link>
          </div>
        </div>
      </section>
      {/* Highlights Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg shadow-sm text-center">
              <div className="bg-navy-800 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <MapPinIcon size={28} />
              </div>
              <h3 className="text-2xl font-serif text-navy-800 mb-3">
                Prime Location
              </h3>
              <p className="text-gray-600">
                Nestled in the heart of the city with easy access to major
                attractions, shopping, and dining.
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg shadow-sm text-center">
              <div className="bg-navy-800 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <BedDoubleIcon size={28} />
              </div>
              <h3 className="text-2xl font-serif text-navy-800 mb-3">
                Ultimate Comfort
              </h3>
              <p className="text-gray-600">
                Luxurious bedding, premium amenities, and thoughtfully designed
                spaces for your relaxation.
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg shadow-sm text-center">
              <div className="bg-navy-800 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <SparklesIcon size={28} />
              </div>
              <h3 className="text-2xl font-serif text-navy-800 mb-3">
                Exceptional Service
              </h3>
              <p className="text-gray-600">
                Our dedicated staff is committed to providing personalized
                service that exceeds expectations.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Featured Rooms Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-navy-800 mb-4">
              Featured Accommodations
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our selection of luxurious rooms and suites designed for
              your comfort and relaxation.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {roomsData.map(room => <div key={room.id} className="bg-white rounded-lg overflow-hidden shadow-md">
                <img src={room.image} alt={room.name} className="w-full h-64 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-serif text-navy-800 mb-2">
                    {room.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{room.description}</p>
                  <div className="flex justify-between items-center">
                    <p className="text-navy-800 font-medium">
                      <span className="text-xl">${room.price}</span> / night
                    </p>
                    <Link to="/rooms" className="bg-navy-800 hover:bg-navy-900 text-white py-2 px-4 rounded-md transition-colors">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>)}
          </div>
          <div className="text-center mt-10">
            <Link to="/rooms" className="inline-flex items-center text-navy-800 hover:text-navy-900 font-medium transition-colors">
              View All Rooms <ChevronRightIcon size={20} className="ml-1" />
            </Link>
          </div>
        </div>
      </section>
      {/* Amenities Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-navy-800 mb-4">
              Hotel Amenities
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Enjoy our wide range of premium facilities designed to make your
              stay comfortable and memorable.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            <div className="p-6">
              <div className="bg-navy-50 text-navy-800 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <WifiIcon size={28} />
              </div>
              <h3 className="font-medium text-navy-800">Free Wi-Fi</h3>
            </div>
            <div className="p-6">
              <div className="bg-navy-50 text-navy-800 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                {/* Replace with a suitable pool icon */}
                <SparklesIcon size={28} />
              </div>
              <h3 className="font-medium text-navy-800">Swimming Pool</h3>
            </div>
            <div className="p-6">
              <div className="bg-navy-50 text-navy-800 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <SparklesIcon size={28} />
              </div>
              <h3 className="font-medium text-navy-800">Spa Services</h3>
            </div>
            <div className="p-6">
              <div className="bg-navy-50 text-navy-800 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <DumbbellIcon size={28} />
              </div>
              <h3 className="font-medium text-navy-800">Fitness Center</h3>
            </div>
            <div className="p-6">
              <div className="bg-navy-50 text-navy-800 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <UtensilsIcon size={28} />
              </div>
              <h3 className="font-medium text-navy-800">Restaurant</h3>
            </div>
            <div className="p-6">
              <div className="bg-navy-50 text-navy-800 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <CarIcon size={28} />
              </div>
              <h3 className="font-medium text-navy-800">Free Parking</h3>
            </div>
          </div>
          <div className="text-center mt-10">
            <Link to="/amenities" className="inline-flex items-center text-navy-800 hover:text-navy-900 font-medium transition-colors">
              View All Amenities <ChevronRightIcon size={20} className="ml-1" />
            </Link>
          </div>
        </div>
      </section>
      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-navy-800 text-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif mb-4">
              Guest Experiences
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Hear what our guests have to say about their stay at Serenity
              Haven.
            </p>
          </div>
          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden">
              <div className="transition-transform duration-500 ease-in-out" style={{
              transform: `translateX(-${currentTestimonial * 100}%)`
            }}>
                <div className="flex">
                  {testimonials.map(testimonial => <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                      <div className="bg-navy-700 p-8 rounded-lg">
                        <div className="flex mb-4">
                          {[...Array(5)].map((_, i) => <StarIcon key={i} size={20} className={i < testimonial.rating ? 'text-yellow-400' : 'text-gray-400'} fill={i < testimonial.rating ? 'currentColor' : 'none'} />)}
                        </div>
                        <p className="text-gray-200 italic mb-6">
                          "{testimonial.comment}"
                        </p>
                        <div>
                          <p className="font-medium">{testimonial.name}</p>
                          <p className="text-gray-400 text-sm">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                    </div>)}
                </div>
              </div>
            </div>
            <button onClick={prevTestimonial} className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 bg-white text-navy-800 rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors" aria-label="Previous testimonial">
              <ChevronLeftIcon size={24} />
            </button>
            <button onClick={nextTestimonial} className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 bg-white text-navy-800 rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors" aria-label="Next testimonial">
              <ChevronRightIcon size={24} />
            </button>
          </div>
        </div>
      </section>
      {/* Gallery Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-navy-800 mb-4">
              Photo Gallery
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Take a visual tour of our hotel's elegant spaces and stunning
              surroundings.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((image, index) => <div key={index} className="overflow-hidden rounded-lg h-64">
                <img src={image} alt={`Hotel gallery image ${index + 1}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>)}
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-navy-800 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Find quick answers to common questions about your stay with us.
            </p>
          </div>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-medium text-navy-800 mb-2">
                What time is check-in and check-out?
              </h3>
              <p className="text-gray-600">
                Check-in time is 3:00 PM and check-out time is 11:00 AM. Early
                check-in and late check-out may be available upon request,
                subject to availability.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-medium text-navy-800 mb-2">
                Is breakfast included with my stay?
              </h3>
              <p className="text-gray-600">
                Breakfast is included with select room rates. Please check your
                reservation details or contact us to confirm if breakfast is
                included with your booking.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-medium text-navy-800 mb-2">
                Do you offer airport transportation?
              </h3>
              <p className="text-gray-600">
                Yes, we offer airport shuttle service for an additional fee.
                Please contact our concierge at least 24 hours in advance to
                arrange transportation.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-medium text-navy-800 mb-2">
                Is there a cancellation fee?
              </h3>
              <p className="text-gray-600">
                Cancellations made 48 hours or more before check-in date are
                free of charge. Cancellations made within 48 hours of check-in
                may be subject to a one-night room charge.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>;
};