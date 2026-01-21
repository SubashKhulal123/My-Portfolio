

import {
  Home,
  User,
  Code,
  Briefcase,
  Mail,
  Github,
  Linkedin,
  Twitter,
  GitBranch,
  ArrowUp,
  Server,
  Database,
  Layout,
  CreditCard,
} from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <footer className="bg-gradient-to-b from-gray-800 to-gray-900 text-white pt-8 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {/* Column 1: About */}
          <div>
            <h3 className="text-base md:text-lg font-semibold text-gray-100 mb-3 flex items-center">
              <User className="w-4 h-4 md:w-5 md:h-5 mr-2 text-indigo-400" />
              About Me
            </h3>
            <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
              Subash Khulal, a Node.js backend developer crafting scalable APIs with Express.js, MongoDB, and payment integrations.
            </p>
          </div>
          
          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-base md:text-lg font-semibold text-gray-100 mb-3 flex items-center">
              <Briefcase className="w-4 h-4 md:w-5 md:h-5 mr-2 text-indigo-400" />
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs md:text-sm text-gray-300">
              {[
                { icon: Home, text: 'Home', href: '#hero' },
                { icon: User, text: 'About', href: '#about' },
                { icon: Code, text: 'Skills', href: '#skills' },
                { icon: Briefcase, text: 'Projects', href: '#projects' },
                { icon: Mail, text: 'Contact', href: '#contact' },
              ].map((item, idx) => (
                <li key={idx} className="flex items-center">
                  <item.icon className="w-4 h-4 md:w-5 md:h-5 mr-2 text-indigo-400" />
                  <a href={item.href} className="hover:text-indigo-400 transition-colors duration-200">
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Column 3: Tech Stack */}
          <div>
            <h3 className="text-base md:text-lg font-semibold text-gray-100 mb-3 flex items-center">
              <Code className="w-4 h-4 md:w-5 md:h-5 mr-2 text-indigo-400" />
              Tech Stack
            </h3>
            <ul className="space-y-2 text-xs md:text-sm text-gray-300">
              <li className="flex items-center">
                <Server className="w-4 h-4 md:w-5 md:h-5 mr-2 text-indigo-400" />
                Node.js & Express.js
              </li>
              <li className="flex items-center">
                <Database className="w-4 h-4 md:w-5 md:h-5 mr-2 text-indigo-400" />
                MongoDB
              </li>
              <li className="flex items-center">
                <Layout className="w-4 h-4 md:w-5 md:h-5 mr-2 text-indigo-400" />
                React & Tailwind CSS
              </li>
              <li className="flex items-center">
                <CreditCard className="w-4 h-4 md:w-5 md:h-5 mr-2 text-indigo-400" />
                Khalti, eSewa, Stripe
              </li>
            </ul>
          </div>
        </div>
        
        {/* Social Media and Copyright */}
        <div className="border-t border-gray-700 pt-4 flex flex-col items-center">
          <div
            className="text-base md:text-lg font-bold text-gray-100 mb-3 cursor-pointer hover:text-indigo-400 transition-colors duration-200"
            onClick={scrollToTop}
          >
            Subash Khulal
          </div>
          
          <div className="flex space-x-4 md:space-x-6 mb-3">
            <a
              href="https://github.com/SubashKhulal123"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-indigo-400 transition-all duration-200 hover:scale-110"
            >
              <Github className="w-5 h-5 md:w-6 md:h-6" />
            </a>
            <a
              href="https://linkedin.com/in/subash-khulal"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-indigo-400 transition-all duration-200 hover:scale-110"
            >
              <Linkedin className="w-5 h-5 md:w-6 md:h-6" />
            </a>
            <a
              href="https://twitter.com/subashkhulal"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-indigo-400 transition-all duration-200 hover:scale-110"
            >
              <Twitter className="w-5 h-5 md:w-6 md:h-6" />
            </a>
          </div>
          
          <p className="text-xs md:text-sm text-gray-400 text-center">
            &copy; {new Date().getFullYear()} Subash Khulal. All rights reserved.
          </p>
        </div>
        
        {/* Back to Top Button */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-4 right-4 bg-indigo-600 text-white p-2 md:p-3 rounded-full shadow-lg hover:bg-indigo-700 transition-all duration-200 hover:scale-105 z-50"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        )}
      </div>
    </footer>
  );
}