import React from 'react';
import Union from '../assets/icons/Union.png';
const EcoHarvestFooter = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-left">
            <div className="logo-section">
              <div className="logo">
                
              </div>
              <p className="company-description">
              <div classname="logo">
                <img src={Union} />
              </div>
                We are dedicated to transforming the future of agriculture through technology, sustainability, and innovation.
              </p>
            </div>
          </div>
          
          <div className="footer-right">
            <div className="footer-columns">
              <div className="footer-column">
                <h3 className="column-title">Company</h3>
                <ul className="footer-links">
                  <li><a href="#features">Features</a></li>
                  <li><a href="#pricing">Pricing</a></li>
                  <li><a href="#about">About Us</a></li>
                  <li><a href="#contact">Contact</a></li>
                  <li><a href="#pricing">Pricing</a></li>
                </ul>
              </div>
              
              <div className="footer-column">
                <h3 className="column-title">Resource</h3>
                <ul className="footer-links">
                  <li><a href="#blog">Blog</a></li>
                  <li><a href="#customer-stories">Customer Stories</a></li>
                  <li><a href="#information">Information</a></li>
                  <li><a href="#legal">Legal</a></li>
                  <li><a href="#payments">Payments</a></li>
                </ul>
              </div>
              
              <div className="footer-column">
                <h3 className="column-title">Help</h3>
                <ul className="footer-links">
                  <li><a href="#faq">FAQ</a></li>
                  <li><a href="#help-center">Help Center</a></li>
                  <li><a href="#support">Support</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-divider"></div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <p className="copyright">© Copyright 2024, EcoHarvest All Rights Reserved</p>
          </div>
          <div className="footer-bottom-right">
            <a href="#faq" className="footer-bottom-link">FAQ</a>
            <a href="#terms" className="footer-bottom-link">Term of Service</a>
            <a href="#privacy" className="footer-bottom-link">Privacy Policy</a>
          </div>
        </div>
      </div>
      
      <div className="brand-text-container">
        <h1 className="ecoharvest-text">ECOHARVEST</h1>
      </div>
      
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .footer {
          background-color: #0D1615;
          color: white;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
          padding: 60px 0 0 0;
          position: relative;
        }

        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          position: relative;
          z-index: 2;
        }

        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 40px;
        }

        .footer-left {
          flex: 1;
          max-width: 400px;
        }

        .logo-section {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .logo {
          margin-bottom: 20px;
        }

        .logo-icon {
          width: 50px;
          height: 50px;
          background-color: #4a7c59;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          font-weight: bold;
          color: white;
        }

        .company-description {
          font-size: 16px;
          line-height: 1.6;
          color: #b8c0b8;
          max-width: 350px;
        }

        .footer-right {
          flex: 1;
          display: flex;
          justify-content: flex-end;
        }

        .footer-columns {
          display: flex;
          gap: 60px;
        }

        .footer-column {
          display: flex;
          flex-direction: column;
        }

        .column-title {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 20px;
          color: white;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-links li a {
          color: #b8c0b8;
          text-decoration: none;
          font-size: 15px;
          transition: color 0.2s ease;
        }

        .footer-links li a:hover {
          color: #4a7c59;
        }

        .footer-divider {
          height: 1px;
          background-color: #2a2f2a;
          margin: 40px 0;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
        }

        .copyright {
          font-size: 14px;
          color: #b8c0b8;
        }

        .footer-bottom-right {
          display: flex;
          gap: 30px;
        }

        .footer-bottom-link {
          color: #b8c0b8;
          text-decoration: none;
          font-size: 14px;
          transition: color 0.2s ease;
        }

        .footer-bottom-link:hover {
          color: #4a7c59;
        }

        .brand-text-container {
          background-color: #0D1615;
          padding: 20px 0 40px 0;
          overflow: hidden;
        }

        .ecoharvest-text {
        background-color: #0D1615;
          font-size: 8rem;
          font-weight: 900;
          color: white;
          text-align: left;
          letter-spacing: 0.16em;
          line-height: 0.8;
          margin: 0;
          padding-left: 190px;
          white-space: nowrap;
          overflow-wrap: break-word;
        }

        @media (max-width: 1024px) {
          .footer-columns {
            gap: 40px;
          }
          
          .ecoharvest-text {
            font-size: 6rem;
            padding-left: 20px;
          }
        }

        @media (max-width: 768px) {
          .footer-container {
            padding: 0 20px;
          }

          .footer-content {
            flex-direction: column;
            gap: 40px;
          }

          .footer-right {
            justify-content: flex-start;
          }

          .footer-columns {
            gap: 30px;
            flex-wrap: wrap;
          }

          .footer-bottom {
            flex-direction: column;
            gap: 20px;
            text-align: center;
          }

          .footer-bottom-right {
            gap: 20px;
          }

          .ecoharvest-text {
            font-size: 4rem;
            padding-left: 20px;
          }
        }

        @media (max-width: 480px) {
          .footer {
            padding: 40px 0 0 0;
          }

          .footer-columns {
            flex-direction: column;
            gap: 30px;
          }

          .ecoharvest-text {
            font-size: 2.5rem;
            padding-left: 15px;
          }

          .company-description {
            font-size: 14px;
          }
        }
      `}</style>
    </footer>
  );
};

export default EcoHarvestFooter;