import React from 'react';
import { ArrowRight, DollarSign } from 'lucide-react';
import HeroBackground from '../assets/images/HeroBackground.png';
const HeroSection = () => {
  const styles = {
    hero: {
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      overflow: 'hidden',
      paddingTop: "4rem"
    },
    heroImage: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      zIndex: -1,
      animation: 'heroImageFloat 20s ease-in-out infinite'
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '0 1rem',
      width: '100%',
      position: 'relative',
      zIndex: 10
    },
    content: {
      maxWidth: '900px',
      color: 'white',
      paddingTop: '2rem',
      animation: 'fadeInUp 1.2s ease-out'
    },
    title: {
      fontSize: '75px',
      fontWeight: '600',
      lineHeight: '130%',
      marginBottom: '1.5rem',
      textShadow: '1px 1px 4px rgba(0, 0, 0, 0.5)',
      animation: 'titleReveal 1.5s ease-out 0.3s both'
    },
    description: {
      fontSize: '1.125rem',
      lineHeight: '1.9',
      marginBottom: '2rem',
      opacity: '0.9',
      textShadow: '1px 1px 2px rgba(0, 0, 0, 0.5)',
      maxWidth: '700px',
      animation: 'fadeInUp 1.2s ease-out 0.6s both'
    },
    ctaButton: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      backgroundColor: '#84cc16',
      color: '#000',
      padding: '0.875rem 1.5rem',
      borderRadius: '9999px',
      fontSize: '1rem',
      fontWeight: '600',
      textDecoration: 'none',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      marginBottom: '3rem',
      animation: 'buttonPulse 2s ease-in-out 1s infinite, fadeInUp 1.2s ease-out 0.9s both',
      boxShadow: '0 4px 15px rgba(132, 204, 22, 0.3)'
    },
    statsContainer: {
      position: 'absolute',
      top: '50%',
      right: '2rem',
      transform: 'translateY(-50%)',
      display: 'flex',
      flexDirection: 'column',
      gap: '2rem',
      zIndex: 10,
      animation: 'slideInRight 1.2s ease-out 0.8s both'
    },
    statBadge: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      backgroundColor: '#84cc16',
      color: '#000',
      padding: '0.75rem 1.25rem',
      borderRadius: '9999px',
      fontSize: '1.125rem',
      fontWeight: '700',
      whiteSpace: 'nowrap',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.3s ease',
      animation: 'statFloat 3s ease-in-out infinite',
      position: 'relative',
      overflow: 'visible'
    },
    tagsContainer: {
      position: 'absolute',
      bottom: '2rem',
      right: '2rem',
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.75rem',
      maxWidth: '350px',
      justifyContent: 'flex-end',
      animation: 'fadeInUp 1.2s ease-out 1.2s both'
    },
    tag: {
      backgroundColor: 'rgba(255, 255, 255, 0.15)',
      color: 'white',
      padding: '0.5rem 1rem',
      borderRadius: '1.9rem',
      fontSize: '0.875rem',
      fontWeight: '500',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      transition: 'all 0.3s ease',
      animation: 'tagFloat 4s ease-in-out infinite'
    },
    scrollIndicator: {
      position: 'absolute',
      bottom: '2rem',
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      color: 'white',
      fontSize: '0.875rem',
      fontWeight: '500',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      opacity: '0.8',
      animation: 'fadeInUp 1.2s ease-out 1.5s both'
    },
    scrollIcon: {
      width: '2rem',
      height: '3rem',
      border: '2px solid white',
      borderRadius: '1rem',
      marginTop: '0.5rem',
      position: 'relative',
      opacity: '0.6'
    },
    scrollDot: {
      width: '0.25rem',
      height: '0.25rem',
      backgroundColor: 'white',
      borderRadius: '50%',
      position: 'absolute',
      top: '0.5rem',
      left: '50%',
      transform: 'translateX(-50%)',
      animation: 'scroll-bounce 2s infinite'
    },
    userIcons: {
      display: 'flex',
      marginRight: '0.5rem'
    },
    userIcon: {
      width: '1.5rem',
      height: '1.5rem',
      borderRadius: '90%',
      backgroundColor: '#f59e0b',
      marginLeft: '-0.25rem',
      border: '2px solid #84cc16',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '0.75rem',
      fontWeight: '600',
      animation: 'userIconBounce 2s ease-in-out infinite'
    }
  };

  const mediaQueries = `
    <style>
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes slideInRight {
        from {
          opacity: 0;
          transform: translateY(-50%) translateX(50px);
        }
        to {
          opacity: 1;
          transform: translateY(-50%) translateX(0);
        }
      }
      
      @keyframes titleReveal {
        from {
          opacity: 0;
          transform: translateY(50px) scale(0.9);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }
      
      @keyframes buttonPulse {
        0%, 100% {
          box-shadow: 0 4px 15px rgba(132, 204, 22, 0.3);
        }
        50% {
          box-shadow: 0 4px 25px rgba(132, 204, 22, 0.6);
        }
      }
      
      @keyframes statFloat {
        0%, 100% {
          transform: translateY(0px);
        }
        50% {
          transform: translateY(-10px);
        }
      }
      
      @keyframes tagFloat {
        0%, 100% {
          transform: translateY(0px) rotate(0deg);
        }
        25% {
          transform: translateY(-5px) rotate(1deg);
        }
        75% {
          transform: translateY(-2px) rotate(-1deg);
        }
      }
      
      @keyframes userIconBounce {
        0%, 100% {
          transform: scale(1);
        }
        50% {
          transform: scale(1.1);
        }
      }
      
      @keyframes heroImageFloat {
        0%, 100% {
          transform: scale(1) translateY(0px);
        }
        50% {
          transform: scale(1.02) translateY(-10px);
        }
      }
      
      @keyframes scroll-bounce {
        0%, 20% {
          transform: translateX(-50%) translateY(0);
        }
        50% {
          transform: translateX(-50%) translateY(0.5rem);
        }
        80%, 100% {
          transform: translateX(-50%) translateY(0);
        }
      }
      
      @keyframes sprinkle {
        0% {
          opacity: 0;
          transform: translateY(0px) scale(0) rotate(0deg);
        }
        10% {
          opacity: 1;
          transform: translateY(-10px) scale(1) rotate(90deg);
        }
        90% {
          opacity: 1;
          transform: translateY(-40px) scale(1) rotate(270deg);
        }
        100% {
          opacity: 0;
          transform: translateY(-50px) scale(0) rotate(360deg);
        }
      }
      
      .stat-badge::before,
      .stat-badge::after {
        content: '';
        position: absolute;
        width: 4px;
        height: 4px;
        background: #fbbf24;
        border-radius: 50%;
        animation: sprinkle 2.5s ease-in-out infinite;
        pointer-events: none;
      }
      
      .stat-badge::before {
        top: -5px;
        left: 20%;
        animation-delay: 0s;
        background: #f59e0b;
      }
      
      .stat-badge::after {
        top: -8px;
        right: 25%;
        animation-delay: 1.2s;
        background: #fbbf24;
      }
      
      .stat-badge:nth-child(1)::before {
        animation-delay: 0.3s;
        left: 30%;
        background: #10b981;
      }
      
      .stat-badge:nth-child(1)::after {
        animation-delay: 1.8s;
        right: 20%;
        background: #84cc16;
      }
      
      .stat-badge:nth-child(2)::before {
        animation-delay: 0.8s;
        left: 15%;
        background: #3b82f6;
      }
      
      .stat-badge:nth-child(2)::after {
        animation-delay: 2.3s;
        right: 30%;
        background: #8b5cf6;
      }
      
      .cta-hover:hover {
        background-color: #65a30d !important;
        transform: translateY(-3px) scale(1.05);
        box-shadow: 0 8px 25px rgba(132, 204, 22, 0.4) !important;
      }
      
      .stat-badge:hover {
        transform: translateY(-5px) scale(1.05);
        box-shadow: 0 8px 20px rgba(132, 204, 22, 0.3);
      }
      
      .tag:hover {
        background-color: rgba(255, 255, 255, 0.25);
        transform: translateY(-3px) scale(1.05);
        border-color: rgba(255, 255, 255, 0.4);
      }
      
      .stat-badge:nth-child(1) {
        animation-delay: 0.5s;
      }
      
      .stat-badge:nth-child(2) {
        animation-delay: 1s;
      }
      
      .tag:nth-child(1) { animation-delay: 0.2s; }
      .tag:nth-child(2) { animation-delay: 0.4s; }
      .tag:nth-child(3) { animation-delay: 0.6s; }
      .tag:nth-child(4) { animation-delay: 0.8s; }
      .tag:nth-child(5) { animation-delay: 1s; }
      .tag:nth-child(6) { animation-delay: 1.2s; }
      
      .user-icon:nth-child(1) { animation-delay: 0s; }
      .user-icon:nth-child(2) { animation-delay: 0.3s; }
      .user-icon:nth-child(3) { animation-delay: 0.6s; }
      
      /* Medium devices (tablets) */
      @media (max-width: 1024px) {
        .hero-container {
          padding: 0 1.5rem !important;
        }
        
        .hero-content {
          max-width: 100% !important;
          text-align: center !important;
          padding-top: 1rem !important;
        }
        
        .hero-title {
          font-size: 3.5rem !important;
          margin-bottom: 1rem !important;
        }
        
        .hero-description {
          font-size: 1rem !important;
          max-width: 600px !important;
          margin: 0 auto 2rem auto !important;
        }
        
        .stats-container {
          position: static !important;
          transform: none !important;
          flex-direction: row !important;
          justify-content: center !important;
          margin-top: 2rem !important;
          gap: 1rem !important;
        }
        
        .stat-badge {
          font-size: 1rem !important;
          padding: 0.625rem 1rem !important;
        }
        
        .tags-container {
          position: static !important;
          justify-content: center !important;
          margin-top: 2rem !important;
          max-width: 100% !important;
        }
        
        .scroll-indicator {
          bottom: 1rem !important;
        }
      }
      
      /* Small devices (phones) */
      @media (max-width: 768px) {
        .hero {
          min-height: 100vh !important;
          padding-top: 3rem !important;
        }
        
        .hero-container {
          padding: 0 1rem !important;
        }
        
        .hero-content {
          padding-top: 0.5rem !important;
        }
        
        .hero-title {
          font-size: 2.5rem !important;
          line-height: 1.2 !important;
          margin-bottom: 1rem !important;
        }
        
        .hero-description {
          font-size: 0.95rem !important;
          line-height: 1.6 !important;
          margin-bottom: 1.5rem !important;
        }
        
        .cta-button {
          padding: 0.75rem 1.25rem !important;
          font-size: 0.9rem !important;
          margin-bottom: 2rem !important;
        }
        
        .stats-container {
          flex-direction: column !important;
          align-items: center !important;
          gap: 1rem !important;
          margin-top: 1.5rem !important;
        }
        
        .stat-badge {
          font-size: 0.95rem !important;
          padding: 0.6rem 1rem !important;
        }
        
        .tags-container {
          margin-top: 1.5rem !important;
          gap: 0.5rem !important;
        }
        
        .tag {
          font-size: 0.8rem !important;
          padding: 0.4rem 0.8rem !important;
        }
        
        .scroll-indicator {
          display: none !important;
        }
      }
      
      /* Extra small devices */
      @media (max-width: 480px) {
        .hero-title {
          font-size: 2rem !important;
        }
        
        .hero-description {
          font-size: 0.9rem !important;
        }
        
        .cta-button {
          width: 100% !important;
          justify-content: center !important;
          max-width: 280px !important;
        }
        
        .stats-container {
          width: 100% !important;
        }
        
        .stat-badge {
          flex: 1 !important;
          justify-content: center !important;
          min-width: 140px !important;
        }
        
        .tags-container {
          justify-content: center !important;
        }
      }
      
      /* Reduce motion for users who prefer it */
      @media (prefers-reduced-motion: reduce) {
        * {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }
      }
    </style>
  `;

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: mediaQueries }} />
      <section style={styles.hero} className="hero">
        {/* Background Image */}
        <img 
          src={HeroBackground}
          alt="Sustainable Agriculture Landscape" 
          style={styles.heroImage}
        />
        
        <div style={styles.container} className="hero-container">
          {/* Main Content */}
          <div style={styles.content} className="hero-content">
            <h1 style={styles.title} className="hero-title">
              Empowering<br />
              Sustainable Agriculture<br />
              for a Better Future
            </h1>
            
            <p style={styles.description} className="hero-description">
              Join us in revolutionizing agriculture through innovative technology and 
              sustainable practices. We are committed to enhancing crop yield, conserving 
               resources, and supporting farmers worldwide.
            </p>
            
            <button style={styles.ctaButton} className="cta-hover cta-button">
              Our Solutions
              <ArrowRight size={20} />
            </button>
          </div>
          
          {/* Stats Badges */}
          <div style={styles.statsContainer} className="stats-container">
            <div style={styles.statBadge} className="stat-badge">
              <DollarSign size={20} />
              12 Billion
            </div>
            
            <div style={styles.statBadge} className="stat-badge">
              <div style={styles.userIcons}>
                <div style={{...styles.userIcon, backgroundColor: '#f59e0b'}} className="user-icon">👤</div>
                <div style={{...styles.userIcon, backgroundColor: '#10b981'}} className="user-icon">👤</div>
                <div style={{...styles.userIcon, backgroundColor: '#3b82f6'}} className="user-icon">👤</div>
              </div>
              120,000+
            </div>
          </div>
          
          {/* Tags */}
          <div style={styles.tagsContainer} className="tags-container">
            <span style={styles.tag} className="tag">AgriTech</span>
            <span style={styles.tag} className="tag">Eco-Friendly</span>
            <span style={styles.tag} className="tag">Precision Farming</span>
            <span style={styles.tag} className="tag">Sustainable Farming</span>
            <span style={styles.tag} className="tag">Soil Health</span>
            <span style={styles.tag} className="tag">Natural Fertilizers</span>
          </div>
          
          {/* Scroll Indicator */}
          <div style={styles.scrollIndicator} className="scroll-indicator">
            <span>SCROLL DOWN</span>
            <div style={styles.scrollIcon}>
              <div style={styles.scrollDot}></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;