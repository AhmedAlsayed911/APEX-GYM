import { Dumbbell, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Dumbbell className="w-8 h-8 text-red-600" />
            <span className="text-2xl font-bold">APEX GYM</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="hover:text-red-600 transition-colors">Home</a>
            <a href="#" className="hover:text-red-600 transition-colors">Programs</a>
            <a href="#" className="hover:text-red-600 transition-colors">Classes</a>
            <a href="#" className="hover:text-red-600 transition-colors">Pricing</a>
            <a href="#" className="hover:text-red-600 transition-colors">Contact</a>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
              Join Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <div className="flex flex-col gap-4">
              <a href="#" className="hover:text-red-600 transition-colors">Home</a>
              <a href="#" className="hover:text-red-600 transition-colors">Programs</a>
              <a href="#" className="hover:text-red-600 transition-colors">Classes</a>
              <a href="#" className="hover:text-red-600 transition-colors">Pricing</a>
              <a href="#" className="hover:text-red-600 transition-colors">Contact</a>
              <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
                Join Now
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
