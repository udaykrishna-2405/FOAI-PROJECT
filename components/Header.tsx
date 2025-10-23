import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { BrainCircuitIcon, MenuIcon, XIcon, ChevronDownIcon } from './icons';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Brand Voice', path: '/brand-voice' },
    { name: 'Draft Generator', path: '/draft-generator' },
    { name: 'Smart Planner', path: '/smart-planner' },
    { name: 'Trend Miner', path: '/trend-miner' },
    { name: 'Analytics', path: '/analytics-learner' },
    { name: 'Repurpose', path: '/repurpose-studio' },
    { name: 'Predict', path: '/analyze-predict' },
  ];

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
      isActive
        ? 'bg-primary-dark text-white'
        : 'text-gray-700 hover:bg-primary/20 hover:text-gray-900'
    }`;

  return (
    <header className="bg-white/80 backdrop-blur-sm shadow-md sticky top-0 z-50">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
             <NavLink to="/dashboard" className="flex-shrink-0 flex items-center gap-2">
              <BrainCircuitIcon className="h-8 w-8 text-primary" />
              <span className="text-2xl font-extrabold text-gray-800 hidden sm:block">ContentBrain</span>
            </NavLink>
            {/* Workspace Selector */}
            <div className="ml-4 hidden lg:block">
              <div className="relative">
                <select className="appearance-none bg-gray-100 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg focus:ring-primary focus:border-primary block w-full pl-3 pr-8 py-2">
                  <option>Primary Workspace</option>
                  <option>Side Projects</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <ChevronDownIcon className="h-4 w-4" />
                </div>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex lg:items-center lg:space-x-4">
            {navLinks.map((link) => (
              <NavLink key={link.name} to={link.path} className={linkClass}>
                {link.name}
              </NavLink>
            ))}
          </div>
          
          <div className="flex items-center">
             {/* User Profile */}
             <div className="hidden sm:block ml-4">
                <div className="text-right">
                    <p className="text-sm font-semibold text-gray-800">Jane Doe</p>
                    <span className="text-xs font-medium bg-highlight/20 text-green-800 px-2 py-0.5 rounded-full">Pro Plan</span>
                </div>
            </div>
            <div className="-mr-2 flex lg:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-white hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
              >
                <span className="sr-only">Open main menu</span>
                {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
              </button>
            </div>
          </div>

        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium ${
                    isActive ? 'bg-primary text-white' : 'text-gray-700 hover:bg-primary/20'
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
