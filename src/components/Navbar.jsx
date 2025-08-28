import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from '../assets/icons/Logo.png';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navItems = ['Home', 'About Us', 'Services', 'Blog'];

  // Function to get the href for each nav item
  const getNavLink = (item) => {
    switch(item) {
      case 'Home': return '#hero';
      case 'About Us': return '#about';
      case 'Services': return '#services';
      case 'Blog': return '#news';
      default: return '#';
    }
  };

  const styles = {
    navbar: {
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '0 1rem'
    },
    navContent: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      height: '4rem'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      flexShrink: 0
    },
    
    logoImage: {
      width: '100%',
      height: '100%',
      objectFit: 'contain'
    },
    brandName: {
      color: 'white',
      fontSize: '1.25rem',
      fontWeight: '600',
      textDecoration: 'none'
    },
    desktopNav: {
      display: 'none',
      alignItems: 'baseline',
      gap: '2rem',
      marginLeft: '2.5rem'
    },
    navLink: {
      color: 'white',
      textDecoration: 'none',
      padding: '0.5rem 0.75rem',
      fontSize: '0.875rem',
      fontWeight: '500',
      transition: 'color 0.2s ease',
      cursor: 'pointer'
    },
    contactButton: {
      display: 'none',
      backgroundColor: 'transparent',
      border: '2px solid white',
      color: 'white',
      padding: '0.5rem 1.5rem',
      borderRadius: '9999px',
      fontSize: '0.875rem',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s ease'
    },
    mobileMenuButton: {
      display: 'block',
      background: 'none',
      border: 'none',
      color: 'white',
      padding: '0.5rem',
      cursor: 'pointer',
      transition: 'color 0.2s ease'
    },
    mobileMenu: {
      display: isMenuOpen ? 'block' : 'none',
      padding: '0.5rem',
      paddingTop: '0.5rem',
      paddingBottom: '0.75rem',
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
      borderRadius: '0.5rem',
      marginTop: '0.5rem'
    },
    mobileNavLink: {
      color: 'white',
      textDecoration: 'none',
      display: 'block',
      padding: '0.5rem 0.75rem',
      fontSize: '1rem',
      fontWeight: '500',
      transition: 'color 0.2s ease',
      cursor: 'pointer'
    },
    mobileContactButton: {
      width: '100%',
      backgroundColor: 'transparent',
      border: '2px solid white',
      color: 'white',
      padding: '0.5rem 1.5rem',
      borderRadius: '9999px',
      fontSize: '0.875rem',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      marginTop: '0.5rem'
    }
  };

  // Media queries using CSS-in-JS approach
  const mediaQueries = `
    <style>
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
      
      body {
        margin: 0;
        padding: 0;
      }
      
      html {
        scroll-behavior: smooth;
      }
      
      .navbar-hover:hover {
        color: #cbd5e1 !important;
      }
      
      .contact-btn-hover:hover {
        background-color: white !important;
        color: #2563eb !important;
      }
      
      .mobile-menu-btn-hover:hover {
        color: #cbd5e1 !important;
      }
      
      @media (min-width: 768px) {
        .desktop-nav {
          display: flex !important;
        }
        
        .contact-button {
          display: block !important;
        }
        
        .mobile-menu-button {
          display: none !important;
        }
      }
    </style>
  `;

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: mediaQueries }} />
      <nav style={styles.navbar}>
        <div style={styles.container}>
          <div style={styles.navContent}>
            {/* Logo */}
            <div style={styles.logo}>
              
                <img 
                  src={Logo} 
                  alt="EcoHarvest Logo" 
                  style={styles.logoImage}
                />
              </div>
              
          

            {/* Desktop Navigation */}
            <div style={styles.desktopNav} className="desktop-nav">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={getNavLink(item)}
                  style={styles.navLink}
                  className="navbar-hover"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Contact Us Button - Desktop */}
            <button 
              style={styles.contactButton} 
              className="contact-button contact-btn-hover"
              onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}
            >
              Contact Us
            </button>

            {/* Mobile menu button */}
            <button
              onClick={toggleMenu}
              style={styles.mobileMenuButton}
              className="mobile-menu-button mobile-menu-btn-hover"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          <div style={styles.mobileMenu}>
            {navItems.map((item) => (
              <a
                key={item}
                href={getNavLink(item)}
                style={styles.mobileNavLink}
                className="navbar-hover"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button 
              style={styles.mobileContactButton}
              className="contact-btn-hover"
              onClick={() => {
                setIsMenuOpen(false);
                document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'});
              }}
            >
              Contact Us
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;