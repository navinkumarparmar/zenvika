import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import Button from './UI/Button';
import { FiSun, FiMoon, FiMenu, FiX, FiShield, FiChevronDown } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on path transition
  useEffect(() => {
    setIsOpen(false);
    setSolutionsOpen(false);
  }, [location]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
  ];

  const solutionsLinks = [
    { name: 'Cybersecurity', path: '/solutions/cybersecurity' },
    { name: 'Cloud Services', path: '/solutions/cloud' },
    { name: 'Software Development', path: '/solutions/software' },
  ];

  return (
    <nav
      className={`glass-panel`}
      style={{
        position: 'sticky',
        top: 0,
        width: '100%',
        zIndex: 1000,
        height: '80px',
        display: 'flex',
        alignItems: 'center',
        borderBottom: scrolled ? '1px solid var(--border-color)' : '1px solid transparent',
        background: scrolled ? 'var(--glass-bg)' : 'transparent',
        boxShadow: scrolled ? '0 10px 30px var(--glass-shadow)' : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '100%',
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            fontFamily: 'var(--font-heading)',
            fontWeight: 800,
            fontSize: '1.6rem',
            color: 'var(--text-primary)',
          }}
        >
          <FiShield style={{ color: 'var(--accent)' }} size={28} />
          <span className="text-gradient" style={{ fontWeight: 800 }}>
            Zenvika
          </span>
        </Link>

        {/* Desktop Menu */}
        <div
          style={{
            display: 'none',
            alignItems: 'center',
            gap: '30px',
          }}
          className="desktop-menu-items"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              style={{
                textDecoration: 'none',
                color: location.pathname === link.path ? 'var(--accent)' : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.95rem',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => (e.target.style.color = 'var(--accent)')}
              onMouseLeave={(e) =>
                (e.target.style.color = location.pathname === link.path ? 'var(--accent)' : 'var(--text-secondary)')
              }
            >
              {link.name}
            </Link>
          ))}

          {/* Solutions Dropdown Menu */}
          <div
            style={{ position: 'relative' }}
            onMouseEnter={() => setSolutionsOpen(true)}
            onMouseLeave={() => setSolutionsOpen(false)}
          >
            <button
              style={{
                background: 'none',
                border: 'none',
                color: location.pathname.startsWith('/solutions') ? 'var(--accent)' : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.95rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                padding: '10px 0',
              }}
            >
              Solutions <FiChevronDown size={14} />
            </button>
            <AnimatePresence>
              {solutionsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="glass-panel"
                  style={{
                    position: 'absolute',
                    top: '40px',
                    left: '-20px',
                    width: '240px',
                    borderRadius: 'var(--border-radius-sm)',
                    padding: '10px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    zIndex: 1010,
                  }}
                >
                  {solutionsLinks.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      style={{
                        padding: '10px 14px',
                        textDecoration: 'none',
                        color: location.pathname === item.path ? 'var(--accent)' : 'var(--text-primary)',
                        borderRadius: '6px',
                        fontSize: '0.9rem',
                        fontWeight: 500,
                        transition: 'background 0.2s',
                      }}
                      onMouseEnter={(e) => (e.target.style.background = 'var(--accent-light)')}
                      onMouseLeave={(e) => (e.target.style.background = 'transparent')}
                    >
                      {item.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/contact"
            style={{
              textDecoration: 'none',
              color: location.pathname === '/contact' ? 'var(--accent)' : 'var(--text-secondary)',
              fontWeight: 600,
              fontSize: '0.95rem',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={(e) => (e.target.style.color = 'var(--accent)')}
            onMouseLeave={(e) =>
              (e.target.style.color = location.pathname === '/contact' ? 'var(--accent)' : 'var(--text-secondary)')
            }
          >
            Contact
          </Link>
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* Theme Switcher Button */}
          <button
            onClick={toggleTheme}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: 'var(--accent-light)',
              transition: 'background-color 0.2s',
            }}
          >
            {theme === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>

          {/* Consultation Button */}
          <div className="desktop-cta-btn" style={{ display: 'none' }}>
            <Button to="/contact" variant="primary">
              Get Consultation
            </Button>
          </div>

          {/* Hamburger Menu Toggle */}
          <button
            onClick={toggleMenu}
            className="mobile-menu-toggle"
            style={{
              display: 'flex',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-primary)',
              zIndex: 1100,
            }}
          >
            {isOpen ? <FiX size={26} /> : <FiMenu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Side Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="glass-panel"
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              width: '300px',
              height: '100vh',
              zIndex: 1050,
              padding: '100px 30px 40px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '-10px 0 30px rgba(0, 0, 0, 0.4)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  style={{
                    textDecoration: 'none',
                    color: location.pathname === link.path ? 'var(--accent)' : 'var(--text-primary)',
                    fontWeight: 600,
                    fontSize: '1.2rem',
                  }}
                >
                  {link.name}
                </Link>
              ))}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <span
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.85rem',
                    textTransform: 'uppercase',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                  }}
                >
                  Solutions
                </span>
                {solutionsLinks.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    style={{
                      textDecoration: 'none',
                      color: location.pathname === item.path ? 'var(--accent)' : 'var(--text-primary)',
                      paddingLeft: '14px',
                      fontSize: '1.05rem',
                      fontWeight: 500,
                      borderLeft: '2px solid var(--border-color)',
                    }}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              <Link
                to="/contact"
                style={{
                  textDecoration: 'none',
                  color: location.pathname === '/contact' ? 'var(--accent)' : 'var(--text-primary)',
                  fontWeight: 600,
                  fontSize: '1.2rem',
                }}
              >
                Contact
              </Link>
            </div>

            <div>
              <Button to="/contact" variant="primary" className="w-full" style={{ width: '100%' }}>
                Get Consultation
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Small Inline CSS to make Navbar fully responsive and handle custom flex layouts */}
      <style>{`
        @media (min-width: 769px) {
          .desktop-menu-items {
            display: flex !important;
          }
          .desktop-cta-btn {
            display: block !important;
          }
          .mobile-menu-toggle {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
}
