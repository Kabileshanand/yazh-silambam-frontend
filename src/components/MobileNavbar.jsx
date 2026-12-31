import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AlignJustify, X, Home, CalendarDays, Trophy, GraduationCap, MessageCircle, LogIn } from 'lucide-react';
import { PORTAL_LOGIN_URL } from '../constants';

const navItems = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Events', path: '/events', icon: CalendarDays },
  { label: 'Achievements', path: '/achievements', icon: Trophy },
  { label: 'Courses', path: '/courses', icon: GraduationCap },
  { label: 'Contact', path: '/contact', icon: MessageCircle },
  { label: 'Portal Login', path: PORTAL_LOGIN_URL, icon: LogIn },
];

export default function MobileNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNav = (path) => {
    if (path.startsWith('http')) {
      window.open(path, '_blank', 'noopener,noreferrer');
    } else {
      navigate(path);
    }
    setIsOpen(false);
  };

  const isActive = (path) => path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 w-full bg-transparent px-4">
      <nav className="flex items-center justify-between p-3 glass-panel relative z-10 mt-3">
        {/* Brand */}
        <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center">
          <img src="/logo.png" alt="Logo" className="h-9 w-auto mr-2" />
          <span className="font-tamil text-lg font-semibold">
            <span className="text-gold">Yazh</span> <span>Silambam</span>
          </span>
        </Link>

        {/* Toggle Button */}
        <motion.button
          className="p-2 rounded-full bg-gray-800/50 backdrop-blur-sm"
          onClick={() => setIsOpen(!isOpen)}
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.25 }}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={20} className="text-white" /> : <AlignJustify size={20} className="text-white" />}
        </motion.button>
      </nav>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute left-0 right-0 mt-2 bg-black bg-opacity-80 backdrop-blur-lg rounded-b-lg shadow-lg py-2"
            initial={{ opacity: 0, y: -10, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -10, scaleY: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
          >
            {navItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.button
                  key={item.path}
                  className={`flex items-center w-full px-4 py-2 text-left text-white hover:bg-white/10 transition ${isActive(item.path) ? 'bg-white/10' : ''}`}
                  onClick={() => handleNav(item.path)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Icon size={18} className="mr-2" />
                  <span>{item.label}</span>
                  {isActive(item.path) && (
                    <motion.div
                      className="ml-auto w-2 h-2 bg-gold rounded-full"
                      layoutId="mobile-active-dot"
                    />
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
