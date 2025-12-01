import React, { useState } from "react";
import Link from "next/link";
import { 
  FaSearch, 
  FaGlobe, 
  FaUserCircle, 
  FaBars,
  FaHome,
  FaTree,
  FaBuilding,
  FaSwimmingPool,
  FaUmbrellaBeach,
  FaCity,
  FaHeart,
  FaFilter,
  FaMapMarkerAlt,
  FaTractor  // Changed from MdFarm
} from "react-icons/fa";
import { MdApartment, MdCabin } from "react-icons/md";
import { GiCampingTent, GiTreehouse, GiBoatFishing } from "react-icons/gi";

const Header: React.FC = () => {
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");


  // ... rest of the component remains the same
  const userMenuItems = [
    { label: "Messages", href: "#messages" },
    { label: "Trips", href: "#trips" },
    { label: "Wishlists", href: "#wishlists" },
    { label: "Host your home", href: "#host" },
    { label: "Account settings", href: "#account" },
    { label: "Help", href: "#help" },
    { label: "Log out", href: "#logout" },
  ];

  const searchFilters = {
    location: "",
    checkIn: new Date(),
    checkOut: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    guests: 2,
  };

  return (
    <header className="w-full shadow-md bg-white sticky top-0 z-50 border-b">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="text-3xl text-red-500 transform group-hover:scale-110 transition-transform duration-200">
                <FaHome />
              </div>
              <span className="text-2xl font-bold text-red-500 hidden md:inline">
                airbnb
              </span>
            </Link>
          </div>


          {/*  Search Bar */}
          <div className="md:flex flex-1 mx-2">
            <button 
              className="w-full flex items-center justify-between border rounded-full px-4 py-2 hover:shadow-md transition-shadow"
              onClick={() => setIsSearchExpanded(!isSearchExpanded)}
            >
              <div className="flex items-center">
                <FaSearch className="text-gray-500 mr-2" />
                <span className="text-gray-600">Where to?</span>
              </div>
              <div className="p-1 border rounded-full">
                <FaFilter className="text-xs" />
              </div>
            </button>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            
            {/* Language Selector */}
            <button className="hidden lg:flex items-center space-x-1 px-3 py-2 rounded-full hover:bg-gray-100 transition-colors duration-200">
              <FaGlobe className="text-gray-700" />
              <span className="text-sm font-medium">EN</span>
            </button>

            {/* Become a Host */}
            <Link 
              href="/host"
              className="hidden md:block px-4 py-2 rounded-full hover:bg-gray-100 transition-colors duration-200 text-sm font-medium"
            >
              Become a Host
            </Link>

            {/* Wishlist */}
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200">
              <FaHeart className="text-xl text-gray-600" />
            </button>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-2 border rounded-full px-3 py-2 hover:shadow-md transition-shadow duration-200"
              >
                <FaBars className="text-gray-600" />
                <FaUserCircle className="text-2xl text-gray-500" />
              </button>

              {/* Dropdown Menu */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border py-2 z-50">
                  {userMenuItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block px-4 py-3 text-gray-700 hover:bg-gray-100 transition-colors duration-150"
                      onClick={() => setShowUserMenu(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div className="border-t pt-2 mt-2">
                    <div className="px-4 py-3 text-sm text-gray-500">
                      Signed in as <span className="font-semibold">guest@example.com</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Expanded Search */}
        {isSearchExpanded && (
          <div className="md:hidden mt-4 p-4 bg-white border rounded-xl shadow-lg">
            <div className="space-y-4">
              <div className="flex items-center border rounded-lg px-4 py-3">
                <FaMapMarkerAlt className="text-gray-400 mr-3" />
                <input
                  type="text"
                  placeholder="Where to?"
                  className="flex-1 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="border rounded-lg p-3">
                  <div className="text-sm text-gray-500">Check in</div>
                  <div className="font-medium">Add date</div>
                </div>
                <div className="border rounded-lg p-3">
                  <div className="text-sm text-gray-500">Check out</div>
                  <div className="font-medium">Add date</div>
                </div>
              </div>
              <div className="border rounded-lg p-3">
                <div className="text-sm text-gray-500">Guests</div>
                <div className="font-medium">Add guests</div>
              </div>
              <button className="w-full bg-red-500 text-white rounded-lg py-3 font-semibold hover:bg-red-600 transition-colors">
                Search
              </button>
            </div>
          </div>
        )}
      </div>
   

      {/* Bottom Filter Bar */}
      <div className="bg-white border-t py-3">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 overflow-x-auto">
              <button className="flex items-center space-x-2 px-4 py-2 border rounded-full text-sm font-medium hover:bg-gray-50 whitespace-nowrap">
                <span>Type of place</span>
                <FaFilter className="text-xs" />
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 border rounded-full text-sm font-medium hover:bg-gray-50 whitespace-nowrap">
                <span>Price</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 border rounded-full text-sm font-medium hover:bg-gray-50 whitespace-nowrap">
                <span>Instant Book</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 border rounded-full text-sm font-medium hover:bg-gray-50 whitespace-nowrap">
                <span>More filters</span>
                <FaFilter className="text-xs" />
              </button>
            </div>
            <button className="hidden md:flex items-center space-x-2 px-4 py-2 border rounded-full text-sm font-medium hover:bg-gray-50">
              <span>Display total price</span>
              <span className="text-xs bg-gray-200 px-2 py-1 rounded">Info</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;