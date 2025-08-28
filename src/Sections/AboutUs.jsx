import React from 'react';
import image from '../assets/images/image.png';
import image2 from '../assets/images/image1.png'; 

const SustainableFarmingPage = () => {
  const [isHovered, setIsHovered] = React.useState(false);
  const [isVisible, setIsVisible] = React.useState(false);
  const [statsVisible, setStatsVisible] = React.useState(false);
  const [counters, setCounters] = React.useState({
    years: 0,
    farmers: 0,
    countries: 0,
    partners: 0
  });

  // Animation trigger on component mount
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Intersection Observer for stats animation
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !statsVisible) {
          setStatsVisible(true);
          animateCounters();
        }
      },
      { threshold: 0.3 }
    );

    const statsElement = document.querySelector('.stats-section');
    if (statsElement) {
      observer.observe(statsElement);
    }

    return () => observer.disconnect();
  }, [statsVisible]);

  // Counter animation function
  const animateCounters = () => {
    const targets = { years: 12, farmers: 5000, countries: 25, partners: 500 };
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepDuration = duration / steps;

    let step = 0;
    const interval = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCounters({
        years: Math.floor(targets.years * easeOut),
        farmers: Math.floor(targets.farmers * easeOut),
        countries: Math.floor(targets.countries * easeOut),
        partners: Math.floor(targets.partners * easeOut)
      });

      if (step >= steps) {
        clearInterval(interval);
        setCounters(targets);
      }
    }, stepDuration);
  };

  const styles = {
    container: {
      backgroundColor: '#f9fafb',
      margin: '0',
      padding: '0'
    },
    headerSection: {
      backgroundColor: 'white',
      padding: '40px 16px',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'all 1s ease-out'
    },
    maxWidth: {
      maxWidth: '1200px',
      margin: '0 auto'
    },
    connectText: {
      fontSize: '14px',
      color: '#6b7280',
      marginBottom: '32px',
      fontWeight: '400',
      letterSpacing: '0.5px'
    },
    mainGrid: {
      display: 'flex',
      flexDirection: 'column',
      gap: '48px',
      gridTemplateColumns: '1fr'
    },
    ContentParent: {
      display: 'flex',
      justifyContent: 'end',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateX(0)' : 'translateX(-50px)',
      transition: 'all 1.2s ease-out 0.3s'
    },
    textContent: {
      maxWidth: '700px',
      Float: 'right'
    },
    title: {
      fontSize: '28px',
      fontWeight: '700',
      color: '#111827',
      lineHeight: '1.2',
      marginBottom: '8px',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 1s ease-out 0.5s'
    },
    description: {
      color: '#6b7280',
      fontSize: '16px',
      lineHeight: '1.6',
      marginBottom: '8px',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 1s ease-out 0.7s'
    },
    button: {
      backgroundColor: '#4ade80',
      color: '#111827',
      padding: '12px 24px',
      borderRadius: '9999px',
      fontWeight: '600',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      alignSelf: 'flex-start',
      fontSize: '14px',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.9)',
      transitionDelay: '0.9s'
    },
    iconContainer: {
      width: '20px',
      height: '20px',
      backgroundColor: '#111827',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'transform 0.3s ease'
    },
    imagesGrid: {
      display: 'flex',
      gap: '20px',
      flexWrap: 'nowrap',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
      transition: 'all 1.3s ease-out 0.6s'
    },
    image1: {
      width: '38%',
      height: '100%',
      transition: 'transform 0.5s ease, box-shadow 0.3s ease',
      borderRadius: '8px',
      cursor: 'pointer'
    },
    image2: {
      width: '62%',
      height: '100%',
      transition: 'transform 0.5s ease, box-shadow 0.3s ease',
      borderRadius: '8px',
      cursor: 'pointer'
    },
    statsSection: {
      backgroundColor: '#166534',
      color: 'white',
      padding: '48px 16px',
      opacity: statsVisible ? 1 : 0,
      transform: statsVisible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'all 1s ease-out'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '32px',
      textAlign: 'center'
    },
    statItem: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      transition: 'transform 0.3s ease',
      cursor: 'pointer'
    },
    statNumber: {
      fontSize: '32px',
      fontWeight: '700',
      color: 'white',
      transition: 'color 0.3s ease'
    },
    statPlus: {
      color: '#4ade80',
      transition: 'color 0.3s ease'
    },
    statLabel: {
      fontSize: '14px',
      color: '#dcfce7',
      fontWeight: '400',
      transition: 'color 0.3s ease'
    }
  };

  const mediaQueries = `
    <style>
      .button-hover:hover {
        background-color: #22c55e !important;
        transform: translateY(-2px) scale(1.02) !important;
        box-shadow: 0 8px 25px rgba(34, 197, 94, 0.3) !important;
      }
      
      .button-hover:hover .icon-container {
        transform: translateX(3px) !important;
      }
      
      .image1:hover, .image2:hover {
        transform: scale(1.03) !important;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15) !important;
      }
      
      .stat-item:hover {
        transform: translateY(-5px) !important;
      }
      
      .stat-item:hover .stat-number {
        color: #4ade80 !important;
      }
      
      .stat-item:hover .stat-plus {
        color: #ffffff !important;
      }
      
      .stat-item:hover .stat-label {
        color: #ffffff !important;
      }

      @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
      }
      
      .pulse-animation {
        animation: pulse 2s infinite;
      }
      
      @keyframes slideInFromLeft {
        0% { transform: translateX(-100px); opacity: 0; }
        100% { transform: translateX(0); opacity: 1; }
      }
      
      @keyframes slideInFromRight {
        0% { transform: translateX(100px); opacity: 0; }
        100% { transform: translateX(0); opacity: 1; }
      }
      
      @keyframes fadeInUp {
        0% { transform: translateY(30px); opacity: 0; }
        100% { transform: translateY(0); opacity: 1; }
      }
      
      /* Small devices adjustments */
      @media (max-width: 767px) {
        .title {
          font-size: 24px !important;
        }
        
        .description {
          font-size: 15px !important;
        }
        
        .button {
          width: 100% !important;
          justify-content: center !important;
          max-width: 200px !important;
        }
        
        .images-grid {
          flex-wrap: wrap !important;
          gap: 16px !important;
        }
        
        .image1, .image2 {
          width: 100% !important;
        }
        
        .stats-section {
          padding: 40px 16px !important;
        }
      }
      
      /* Medium devices (768px to 1023px) */
      @media (min-width: 768px) and (max-width: 1023px) {
        .header-section {
          padding: 60px 32px !important;
        }
        
        .main-grid {
          gap: 60px !important;
        }
        
        .text-content {
          order: 1 !important;
        }
        
        .images-grid {
          flex-wrap: wrap !important;
          gap: 24px !important;
        }
        
        .image1, .image2 {
          width: 100% !important;
        }
        
        .title {
          font-size: 36px !important;
        }
        
        .description {
          font-size: 18px !important;
        }
        
        .stats-grid {
          grid-template-columns: repeat(4, 1fr) !important;
        }
        
        .stat-number {
          font-size: 40px !important;
        }
        
        .stat-label {
          font-size: 16px !important;
        }
      }
      
      /* Large devices (1024px and up) */
      @media (min-width: 1024px) {
        .header-section {
          padding: 80px 0 !important;
        }
        
        .main-grid {
          gap: 80px !important;
        }
        
        .text-content {
          order: 1 !important;
        }
        
        .images-grid {
          flex-wrap: nowrap !important;
        }
         
        .title {
          font-size: 48px !important;
          line-height: 1.1 !important;
        }
      
        .stat-number {
          font-size: 48px !important;
        }
        
        .stats-grid {
          grid-template-columns: repeat(4, 1fr) !important;
        }
        
        .stat-label {
          font-size: 16px !important;
        }
      }
    </style>
  `;

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: mediaQueries }} />
      <div style={styles.container}>
        {/* Header Section */}
        <div style={styles.headerSection} className="header-section">
          <div style={styles.maxWidth}>
            {/* Main Content */}
            <div style={styles.mainGrid} className="main-grid">
              <div>
                {/* Text content */}
                <div style={styles.ContentParent}>
                  <div style={styles.textContent} className="text-content">
                    <h1 style={styles.title} className="title">
                      Pioneers Of Sustainable Farming Solutions
                    </h1>
                    
                    <p style={styles.description} className="description">
                      Our journey began with a vision to transform the way we produce food by integrating modern technology with traditional farming values. Today, we are proud to empower farmers and agribusinesses worldwide with innovative tools, data-driven...
                    </p>
                    
                    <button 
                      style={{
                        ...styles.button,
                        backgroundColor: isHovered ? '#22c55e' : '#4ade80'
                      }}
                      className="button button-hover"
                      onMouseEnter={() => setIsHovered(true)}
                      onMouseLeave={() => setIsHovered(false)}
                    >
                      Read More
                      <div style={styles.iconContainer} className="icon-container">
                        <svg 
                          style={{ width: '10px', height: '10px', color: 'white' }}
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth={2.5} 
                            d="M9 5l7 7-7 7" 
                          />
                        </svg>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Images */}
              <div style={styles.imagesGrid} className="images-grid">
                <img 
                  src={image} 
                  alt="Sustainable farming equipment in field"
                  style={styles.image1}
                  className="image1"
                />
                <img 
                  src={image2} 
                  alt="Combine harvester in grain field"
                  style={styles.image2}
                  className="image2"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Statistics Section */}
        <div style={styles.statsSection} className="stats-section">
          <div style={styles.maxWidth}>
            <div style={styles.statsGrid} className="stats-grid">
              {/* Years Experience */}
              <div style={styles.statItem} className="stat-item">
                <div style={styles.statNumber} className="stat-number">
                  {counters.years}<span style={styles.statPlus} className="stat-plus">+</span>
                </div>
                <div style={styles.statLabel} className="stat-label">
                  Years Experience
                </div>
              </div>
              
              {/* Farmers Empowered */}
              <div style={styles.statItem} className="stat-item">
                <div style={styles.statNumber} className="stat-number">
                  {counters.farmers.toLocaleString()}<span style={styles.statPlus} className="stat-plus">+</span>
                </div>
                <div style={styles.statLabel} className="stat-label">
                  Farmers Empowered
                </div>
              </div>
              
              {/* Countries Reached */}
              <div style={styles.statItem} className="stat-item">
                <div style={styles.statNumber} className="stat-number">
                  {counters.countries}<span style={styles.statPlus} className="stat-plus">+</span>
                </div>
                <div style={styles.statLabel} className="stat-label">
                  Countries Reached
                </div>
              </div>
              
              {/* Satisfied Partners */}
              <div style={styles.statItem} className="stat-item">
                <div style={styles.statNumber} className="stat-number">
                  {counters.partners}<span style={styles.statPlus} className="stat-plus">+</span>
                </div>
                <div style={styles.statLabel} className="stat-label">
                  Satisfied Partners
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SustainableFarmingPage;