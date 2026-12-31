// Updated MobileMenu component using Tailwind CSS utilities
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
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

export default function MobileMenu() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    if (path.startsWith('http')) {
      window.open(path, '_blank', 'noopener,noreferrer');
    } else {
      navigate(path);
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <motion.div
      className="flex flex-col space-y-2 p-4"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      {navItems.map((item, i) => {
        const Icon = item.icon;
        return (
          <motion.button
            key={item.path}
            className={`flex items-center w-full px-4 py-2 text-left text-white hover:bg-white/10 transition ${isActive(item.path) ? 'bg-white/10' : ''}`}
            onClick={() => handleNavigate(item.path)}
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
  );
}
