

import { Home, User, Code, Briefcase, Mail, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { icon: Home, text: 'Home', href: '/' ? '#hero' : '/#hero' },
    { icon: User, text: 'About', href: location.pathname === '/' ? '#about' : '/#about' },
    { icon: Code, text: 'Skills', href: location.pathname === '/' ? '#skills' : '/#skills' },
    { icon: Briefcase, text: 'Projects', href: location.pathname === '/' ? '#projects' : '/#projects' },
    { icon: Mail, text: 'Contact', href: location.pathname === '/' ? '#contact' : '/#contact' },
  ];

  const handleClick = (href) => {
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-md fixed w-full z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-gray-900 cursor-pointer">
          Subash Khulal
        </Link>
        
        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          {navItems.map((item, index) => (
            <li key={index} className="flex items-center">
              <item.icon className="w-5 h-5 mr-1 text-gray-600" />
              {item.href.startsWith('#') ? (
                <a
                  href={item.href}
                  onClick={() => handleClick(item.href)}
                  className="text-gray-600 hover:text-gray-900 text-sm lg:text-base"
                >
                  {item.text}
                </a>
              ) : (
                <Link
                  to={item.href}
                  onClick={() => handleClick(item.href)}
                  className="text-gray-600 hover:text-gray-900 text-sm lg:text-base"
                >
                  {item.text}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-600"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-16 left-0 right-0 bg-white shadow-lg md:hidden">
            <ul className="flex flex-col space-y-4 p-6">
              {navItems.map((item, index) => (
                <li key={index} className="flex items-center">
                  <item.icon className="w-5 h-5 mr-3 text-gray-600" />
                  {item.href.startsWith('#') ? (
                    <a
                      href={item.href}
                      onClick={() => handleClick(item.href)}
                      className="text-gray-600 hover:text-gray-900 text-base"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <Link
                      to={item.href}
                      onClick={() => handleClick(item.href)}
                      className="text-gray-600 hover:text-gray-900 text-base"
                    >
                      {item.text}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}