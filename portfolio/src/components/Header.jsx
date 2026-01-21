
import { Home, User, Code, Briefcase, Mail, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md fixed w-full z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="text-xl font-bold text-gray-900 cursor-pointer">Subash Khulal</div>
        
        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          {[
            { icon: Home, text: 'Home', href: '#hero' },
            { icon: User, text: 'About', href: '#about' },
            { icon: Code, text: 'Skills', href: '#skills' },
            { icon: Briefcase, text: 'Projects', href: '#projects' },
            { icon: Mail, text: 'Contact', href: '#contact' },
          ].map((item, index) => (
            <li key={index} className="flex items-center">
              <item.icon className="w-5 h-5 mr-1 text-gray-600" />
              <a href={item.href} className="text-gray-600 hover:text-gray-900 text-sm lg:text-base">
                {item.text}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-600"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-16 left-0 right-0 bg-white shadow-lg md:hidden">
            <ul className="flex flex-col space-y-4 p-6">
              {[
                { icon: Home, text: 'Home', href: '#hero' },
                { icon: User, text: 'About', href: '#about' },
                { icon: Code, text: 'Skills', href: '#skills' },
                { icon: Briefcase, text: 'Projects', href: '#projects' },
                { icon: Mail, text: 'Contact', href: '#contact' },
              ].map((item, index) => (
                <li key={index} className="flex items-center">
                  <item.icon className="w-5 h-5 mr-3 text-gray-600" />
                  <a 
                    href={item.href} 
                    className="text-gray-600 hover:text-gray-900 text-base"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}