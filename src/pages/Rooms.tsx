import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { WifiIcon, CoffeeIcon, UsersIcon, MaximizeIcon, MountainIcon, CheckIcon, XIcon, SearchIcon } from 'lucide-react';
export const Rooms = () => {
  const [priceRange, setPriceRange] = useState([100, 500]);
  const [occupancy, setOccupancy] = useState('any');
  const [view, setView] = useState('any');
  const [showModal, setShowModal] = useState(false);
  type Room = typeof roomsData[number];
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const roomsData = [{
    id: 1,
    name: 'Deluxe King Suite',
    image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=1920&auto=format&fit=crop',
    description: 'Indulge in luxury with our spacious Deluxe King Suite featuring panoramic ocean views, a plush king-size bed, and elegant furnishings.',
    size: '500 sq ft',
    bed: 'King',
    view: 'Ocean',
    maxGuests: 2,
    inclusions: ['Breakfast', 'Wi-Fi', 'Mini Bar', 'Room Service'],
    price: 299,
    amenities: ['Smart TV', 'Air Conditioning', 'Safe', 'Coffee Machine', 'Premium Toiletries', 'Bathrobe & Slippers']
  }, {
    id: 2,
    name: 'Premium Double Room',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1920&auto=format&fit=crop',
    description: 'Perfect for families or groups, our Premium Double Room offers two queen beds, modern amenities, and a comfortable sitting area.',
    size: '450 sq ft',
    bed: 'Two Queens',
    view: 'City',
    maxGuests: 4,
    inclusions: ['Wi-Fi', 'Coffee & Tea'],
    price: 249,
    amenities: ['Smart TV', 'Air Conditioning', 'Safe', 'Coffee Machine', 'Workspace']
  }, {
    id: 3,
    name: 'Executive Suite',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1920&auto=format&fit=crop',
    description: 'Experience the height of luxury in our Executive Suite with a separate living area, premium features, and personalized service.',
    size: '650 sq ft',
    bed: 'King',
    view: 'Mountain',
    maxGuests: 2,
    inclusions: ['Breakfast', 'Wi-Fi', 'Mini Bar', 'Room Service', 'Airport Transfer'],
    price: 399,
    amenities: ['Smart TV', 'Air Conditioning', 'Safe', 'Coffee Machine', 'Premium Toiletries', 'Bathrobe & Slippers', 'Separate Living Area']
  }, {
    id: 4,
    name: 'Family Suite',
    image: 'https://images.unsplash.com/photo-1598928636135-d146006ff4be?q=80&w=1920&auto=format&fit=crop',
    description: 'Designed for family comfort, this spacious suite features a master bedroom and a separate room with two twin beds for the children.',
    size: '700 sq ft',
    bed: 'King + Two Twins',
    view: 'Garden',
    maxGuests: 4,
    inclusions: ['Breakfast', 'Wi-Fi', 'Kids Welcome Pack'],
    price: 349,
    amenities: ['Smart TV', 'Air Conditioning', 'Safe', 'Coffee Machine', 'Kid-friendly Amenities']
  }, {
    id: 5,
    name: 'Standard Queen Room',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1920&auto=format&fit=crop',
    description: 'Our cozy Standard Queen Room offers excellent value without compromising on comfort or style.',
    size: '350 sq ft',
    bed: 'Queen',
    view: 'City',
    maxGuests: 2,
    inclusions: ['Wi-Fi'],
    price: 179,
    amenities: ['TV', 'Air Conditioning', 'Safe', 'Coffee Machine']
  }, {
    id: 6,
    name: 'Penthouse Suite',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1920&auto=format&fit=crop',
    description: 'Our most exclusive accommodation, the Penthouse Suite offers unparalleled luxury with stunning views from your private terrace.',
    size: '1200 sq ft',
    bed: 'King',
    view: 'Panoramic',
    maxGuests: 2,
    inclusions: ['Breakfast', 'Wi-Fi', 'Mini Bar', 'Room Service', 'Airport Transfer', 'Personal Butler'],
    price: 699,
    amenities: ['Smart TV', 'Air Conditioning', 'Safe', 'Coffee Machine', 'Premium Toiletries', 'Bathrobe & Slippers', 'Private Terrace', 'Jacuzzi']
  }];
  const filteredRooms = roomsData.filter(room => {
    const matchesPrice = room.price >= priceRange[0] && room.price <= priceRange[1];
    const matchesOccupancy = occupancy === 'any' || room.maxGuests >= parseInt(occupancy);
    const matchesView = view === 'any' || room.view.toLowerCase() === view.toLowerCase();
    return matchesPrice && matchesOccupancy && matchesView;
  });
  const handleViewDetails = (room: typeof roomsData[number]) => {
    setSelectedRoom(room);
    setShowModal(true);
  };
  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    const isMin = e.target.id === 'min-price';
    if (isMin) {
      setPriceRange([value, priceRange[1]]);
    } else {
      setPriceRange([priceRange[0], value]);
    }
  };
  return <div className="min-h-screen bg-white">
      <Header />
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 bg-navy-800">
        <div className="container mx-auto px-4 pt-16 pb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">
            Rooms & Rates
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover our luxurious accommodations designed for your comfort and
            relaxation.
          </p>
        </div>
      </section>
      {/* Filters Section */}
      <section className="py-8 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price Range
                </label>
                <div className="flex items-center space-x-4">
                  <div>
                    <label htmlFor="min-price" className="sr-only">
                      Minimum Price
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-500">$</span>
                      </div>
                      <input type="number" id="min-price" value={priceRange[0]} onChange={handlePriceChange} className="block w-full pl-7 pr-3 py-2 border border-gray-300 rounded-md focus:ring-navy-500 focus:border-navy-500" placeholder="Min" />
                    </div>
                  </div>
                  <span className="text-gray-500">to</span>
                  <div>
                    <label htmlFor="max-price" className="sr-only">
                      Maximum Price
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-500">$</span>
                      </div>
                      <input type="number" id="max-price" value={priceRange[1]} onChange={handlePriceChange} className="block w-full pl-7 pr-3 py-2 border border-gray-300 rounded-md focus:ring-navy-500 focus:border-navy-500" placeholder="Max" />
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <label htmlFor="occupancy" className="block text-sm font-medium text-gray-700 mb-2">
                  Occupancy
                </label>
                <select id="occupancy" value={occupancy} onChange={e => setOccupancy(e.target.value)} className="block w-full py-2 px-3 border border-gray-300 rounded-md focus:ring-navy-500 focus:border-navy-500">
                  <option value="any">Any</option>
                  <option value="1">1 Person</option>
                  <option value="2">2 People</option>
                  <option value="4">4+ People</option>
                </select>
              </div>
              <div>
                <label htmlFor="view" className="block text-sm font-medium text-gray-700 mb-2">
                  View
                </label>
                <select id="view" value={view} onChange={e => setView(e.target.value)} className="block w-full py-2 px-3 border border-gray-300 rounded-md focus:ring-navy-500 focus:border-navy-500">
                  <option value="any">Any</option>
                  <option value="ocean">Ocean</option>
                  <option value="city">City</option>
                  <option value="mountain">Mountain</option>
                  <option value="garden">Garden</option>
                  <option value="panoramic">Panoramic</option>
                </select>
              </div>
              <div className="flex items-end">
                <button className="bg-navy-800 hover:bg-navy-900 text-white py-2 px-4 rounded-md transition-colors w-full flex items-center justify-center">
                  <SearchIcon size={18} className="mr-2" />
                  Search Rooms
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Rooms Listing Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredRooms.map(room => <div key={room.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                <div className="md:flex">
                  <div className="md:w-2/5">
                    <img src={room.image} alt={room.name} className="w-full h-64 md:h-full object-cover" />
                  </div>
                  <div className="md:w-3/5 p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-serif text-navy-800">
                        {room.name}
                      </h3>
                      <p className="text-navy-800 font-medium">
                        <span className="text-xl">${room.price}</span> / night
                      </p>
                    </div>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {room.description}
                    </p>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-700">
                        <MaximizeIcon size={16} className="mr-2 text-navy-600" />
                        {room.size}
                      </div>
                      <div className="flex items-center text-sm text-gray-700">
                        <UsersIcon size={16} className="mr-2 text-navy-600" />
                        Up to {room.maxGuests} guests
                      </div>
                      <div className="flex items-center text-sm text-gray-700">
                        <MountainIcon size={16} className="mr-2 text-navy-600" />
                        {room.view} view
                      </div>
                    </div>
                    <div className="mb-4">
                      <p className="text-sm font-medium text-gray-700 mb-2">
                        Includes:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {room.inclusions.map((inclusion, idx) => <span key={idx} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-navy-100 text-navy-800">
                            {inclusion === 'Breakfast' && <CoffeeIcon size={12} className="mr-1" />}
                            {inclusion === 'Wi-Fi' && <WifiIcon size={12} className="mr-1" />}
                            {inclusion}
                          </span>)}
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button onClick={() => handleViewDetails(room)} className="bg-white hover:bg-gray-50 text-navy-800 border border-navy-800 py-2 px-4 rounded-md transition-colors text-sm">
                        View Details
                      </button>
                      <button className="bg-navy-800 hover:bg-navy-900 text-white py-2 px-4 rounded-md transition-colors text-sm">
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>)}
          </div>
        </div>
      </section>
      {/* Room Comparison */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-navy-800 mb-4">
              Compare Our Top Rooms
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Find the perfect accommodation that meets your needs and
              preferences.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-navy-800 text-white">
                  <th className="p-4 text-left">Room Type</th>
                  <th className="p-4 text-center">Size</th>
                  <th className="p-4 text-center">Bed Type</th>
                  <th className="p-4 text-center">Max Guests</th>
                  <th className="p-4 text-center">View</th>
                  <th className="p-4 text-center">Breakfast</th>
                  <th className="p-4 text-center">Price/Night</th>
                </tr>
              </thead>
              <tbody>
                {roomsData.slice(0, 3).map((room, index) => <tr key={room.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-sand-50`}>
                    <td className="p-4 font-medium">{room.name}</td>
                    <td className="p-4 text-center">{room.size}</td>
                    <td className="p-4 text-center">{room.bed}</td>
                    <td className="p-4 text-center">{room.maxGuests}</td>
                    <td className="p-4 text-center">{room.view}</td>
                    <td className="p-4 text-center">
                      {room.inclusions.includes('Breakfast') ? <CheckIcon size={20} className="mx-auto text-green-500" /> : <XIcon size={20} className="mx-auto text-red-500" />}
                    </td>
                    <td className="p-4 text-center font-medium">
                      ${room.price}
                    </td>
                  </tr>)}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      {/* Room Detail Modal */}
      {showModal && selectedRoom && <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setShowModal(false)}></div>
          <div className="relative bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <button onClick={() => setShowModal(false)} className="absolute right-4 top-4 text-gray-500 hover:text-gray-700 z-10">
              <XIcon size={24} />
            </button>
            <div className="p-6">
              <div className="mb-6">
                <img src={selectedRoom.image} alt={selectedRoom.name} className="w-full h-72 object-cover rounded-lg" />
              </div>
              <h3 className="text-2xl font-serif text-navy-800 mb-2">
                {selectedRoom.name}
              </h3>
              <p className="text-gray-600 mb-6">{selectedRoom.description}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="font-medium text-navy-800 mb-3">
                    Room Details
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-700">
                      <MaximizeIcon size={18} className="mr-2 text-navy-600" />
                      Size: {selectedRoom.size}
                    </li>
                    <li className="flex items-center text-gray-700">
                      <UsersIcon size={18} className="mr-2 text-navy-600" />
                      Max Occupancy: {selectedRoom.maxGuests} guests
                    </li>
                    <li className="flex items-center text-gray-700">
                      <MountainIcon size={18} className="mr-2 text-navy-600" />
                      View: {selectedRoom.view}
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-navy-800 mb-3">Amenities</h4>
                  <ul className="grid grid-cols-2 gap-y-2">
                    {selectedRoom.amenities.map((amenity, idx) => <li key={idx} className="flex items-center text-gray-700">
                        <CheckIcon size={16} className="mr-2 text-green-500" />
                        {amenity}
                      </li>)}
                  </ul>
                </div>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                <div>
                  <p className="text-gray-600">Price per night</p>
                  <p className="text-2xl font-medium text-navy-800">
                    ${selectedRoom.price}
                  </p>
                </div>
                <button className="bg-navy-800 hover:bg-navy-900 text-white py-2 px-6 rounded-md transition-colors">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>}
      <Footer />
    </div>;
};