import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AlignJustify, X } from 'lucide-react';
import MotionButton from './MotionButton';
import MobileMenu from './MobileMenu';
import { PORTAL_LOGIN_URL } from '../constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleBrandClick = (e) => {
    e.preventDefault();
    if (location.pathname === '/') {
      const element = document.getElementById('who-we-are');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById('who-we-are');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Events', path: '/events' },
    { name: 'Achievements', path: '/achievements' },
    { name: 'Courses', path: '/courses' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <nav className="navbar-root">
      <div className="navbar-inner">
        {/* Brand */}
        <Link
          to="/"
          onClick={handleBrandClick}
          className="navbar-brand"
        >
          <img
            src="/logo.png"
            alt="Yazh Silambam Academy"
            className="navbar-logo"
          />
          <span className="navbar-brand-text">
            <span style={{ color: '#ba0f16' }}>Yazh</span>{' '}
            <span style={{ color: '#ffffff' }}>Silambam Academy</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="navbar-links">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`navbar-link ${isActive(link.path) ? 'navbar-link--active' : ''}`}
            >
              {link.name}
              {isActive(link.path) && (
                <motion.div
                  layoutId="nav-indicator"
                  className="navbar-link-indicator"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Portal login — desktop */}
        <div className="navbar-actions">
          <MotionButton
            label="Portal Login"
            to={PORTAL_LOGIN_URL}
            className="hidden md:flex flex-shrink-0"
          />
        </div>

        {/* Mobile toggle */}
        <button
          className="navbar-mobile-toggle md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen
            ? <X size={20} className="text-white" />
            : <AlignJustify size={20} className="text-white" />
          }
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="navbar-mobile-menu md:hidden glass-panel"
          >
            <MobileMenu />
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
