import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MenuIcon, XIcon, PhoneIcon } from 'lucide-react';
export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <h1 className={`text-2xl md:text-3xl font-serif font-bold ${isScrolled ? 'text-navy-800' : 'text-white'}`}>
            Serenity Haven
          </h1>
        </Link>
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <NavLink to="/" className={({
          isActive
        }) => `font-sans text-base transition-colors ${isScrolled ? isActive ? 'text-navy-800 font-medium' : 'text-gray-700 hover:text-navy-800' : isActive ? 'text-white font-medium' : 'text-white/90 hover:text-white'}`}>
            Home
          </NavLink>
          <NavLink to="/rooms" className={({
          isActive
        }) => `font-sans text-base transition-colors ${isScrolled ? isActive ? 'text-navy-800 font-medium' : 'text-gray-700 hover:text-navy-800' : isActive ? 'text-white font-medium' : 'text-white/90 hover:text-white'}`}>
            Rooms & Rates
          </NavLink>
          <NavLink to="/amenities" className={({
          isActive
        }) => `font-sans text-base transition-colors ${isScrolled ? isActive ? 'text-navy-800 font-medium' : 'text-gray-700 hover:text-navy-800' : isActive ? 'text-white font-medium' : 'text-white/90 hover:text-white'}`}>
            Amenities
          </NavLink>
          <NavLink to="/about" className={({
          isActive
        }) => `font-sans text-base transition-colors ${isScrolled ? isActive ? 'text-navy-800 font-medium' : 'text-gray-700 hover:text-navy-800' : isActive ? 'text-white font-medium' : 'text-white/90 hover:text-white'}`}>
            About
          </NavLink>
          <NavLink to="/contact" className={({
          isActive
        }) => `font-sans text-base transition-colors ${isScrolled ? isActive ? 'text-navy-800 font-medium' : 'text-gray-700 hover:text-navy-800' : isActive ? 'text-white font-medium' : 'text-white/90 hover:text-white'}`}>
            Contact
          </NavLink>
          <Link to="/rooms" className="bg-navy-800 hover:bg-navy-900 text-white font-medium py-2 px-6 rounded-md transition-colors">
            Book Now
          </Link>
        </nav>
        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center">
          <button onClick={toggleMenu} className={`p-2 rounded-full ${isScrolled ? 'text-navy-800' : 'text-white'}`} aria-label="Toggle menu">
            {isMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMenuOpen && <div className="md:hidden bg-white shadow-lg">
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <NavLink to="/" className={({
          isActive
        }) => `font-sans text-lg py-2 ${isActive ? 'text-navy-800 font-medium' : 'text-gray-700'}`} onClick={() => setIsMenuOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/rooms" className={({
          isActive
        }) => `font-sans text-lg py-2 ${isActive ? 'text-navy-800 font-medium' : 'text-gray-700'}`} onClick={() => setIsMenuOpen(false)}>
              Rooms & Rates
            </NavLink>
            <NavLink to="/amenities" className={({
          isActive
        }) => `font-sans text-lg py-2 ${isActive ? 'text-navy-800 font-medium' : 'text-gray-700'}`} onClick={() => setIsMenuOpen(false)}>
              Amenities
            </NavLink>
            <NavLink to="/about" className={({
          isActive
        }) => `font-sans text-lg py-2 ${isActive ? 'text-navy-800 font-medium' : 'text-gray-700'}`} onClick={() => setIsMenuOpen(false)}>
              About
            </NavLink>
            <NavLink to="/contact" className={({
          isActive
        }) => `font-sans text-lg py-2 ${isActive ? 'text-navy-800 font-medium' : 'text-gray-700'}`} onClick={() => setIsMenuOpen(false)}>
              Contact
            </NavLink>
            <Link to="/rooms" className="bg-navy-800 hover:bg-navy-900 text-white font-medium py-3 px-6 rounded-md text-center" onClick={() => setIsMenuOpen(false)}>
              Book Now
            </Link>
          </div>
        </div>}
    </header>;
};