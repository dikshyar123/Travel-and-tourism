import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-purple-900 text-white py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8">
        
        {/* About */}
        <div className="md:w-1/3">
          <h3 className="text-xl font-semibold mb-4 text-amber-600">TravelCo</h3>
          <p className="">
            Your trusted partner in exploring the world. Discover amazing destinations, exclusive deals, and unforgettable experiences with us.
          </p>
        </div>

        {/* Quick Links */}
        <div className="md:w-1/3">
          <h4 className="text-lg font-semibold mb-4 text-amber-600">Quick Links</h4>
          <ul>
            <li className="mb-2 hover:text-amber-500 cursor-pointer">Home</li>
            <li className="mb-2 hover:text-amber-500 cursor-pointer">Destinations</li>
            <li className="mb-2 hover:text-amber-500 cursor-pointer">Services</li>
            <li className="mb-2 hover:text-amber-500 cursor-pointer">About Us</li>
            <li className="mb-2 hover:text-amber-500 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="md:w-1/3">
          <h4 className="text-lg font-semibold mb-4 text-amber-600">Contact Us</h4>
          <p>Email: support@travelco.com</p>
          <p>Phone: +1 (555) 123-4567</p>
          <p>Address: 123 Travel Street, Wanderlust City, Country</p>

          {/* Social Media */}
          <div className="flex space-x-4 mt-4">
            <a href="#" aria-label="Facebook" className="hover:text-amber-500">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M22 12.07C22 6.48 17.52 2 12 2S2 6.48 2 12.07c0 5 3.66 9.13 8.44 9.95v-7.04H7.9v-2.9h2.53V9.89c0-2.5 1.5-3.89 3.79-3.89 1.1 0 2.25.2 2.25.2v2.47h-1.26c-1.24 0-1.62.77-1.62 1.56v1.87h2.78l-.44 2.9h-2.34v7.04C18.34 21.2 22 17.05 22 12.07z"/></svg>
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-amber-500">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.24 4.24 0 001.85-2.34 8.48 8.48 0 01-2.7 1.03 4.22 4.22 0 00-7.18 3.85A12 12 0 013 4.9a4.21 4.21 0 001.3 5.63 4.18 4.18 0 01-1.91-.53v.05a4.22 4.22 0 003.38 4.13 4.2 4.2 0 01-1.9.07 4.22 4.22 0 003.94 2.92 8.46 8.46 0 01-5.24 1.81c-.34 0-.67-.02-1-.06a12 12 0 006.5 1.9c7.8 0 12.07-6.46 12.07-12.07 0-.18-.01-.37-.02-.55A8.6 8.6 0 0022.46 6z"/></svg>
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-amber-500">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 3a1 1 0 110 2 1 1 0 010-2zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z"/></svg>
            </a>
          </div>
        </div>
      </div>

      <div className="text-center text-white mt-10 text-sm">
        &copy; {new Date().getFullYear()} TravelCo. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
