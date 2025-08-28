import React, { useState } from 'react';
import image2 from '../assets/images/image2.png';

const AgricultureServices = () => {
  const [expandedSection, setExpandedSection] = useState('02');

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="agriculture-container">
    
      <header className="header">
      <div className="header-content">
        <div className="main-title">
        <h1 className="main-title">
          Transforming Agriculture, One Solution at a Time
        </h1>
        </div>
        <p className="subtitle">
          We provide innovative agriculture solutions tailored to your unique needs. With a focus on 
          sustainability and efficiency, our services range from smart irrigation systems to soil health 
          monitoring, ensuring that you achieve exceptional results season after season.
        </p>
        </div>
      </header>

      <div className="services-list">
        <div className="service-item">
          <div 
            className="service-header"
            onClick={() => toggleSection('01')}
          >
            <span className="service-number">01</span>
            <span className="service-title">Precision Farming Solutions</span>
            <span className="toggle-icon">
              {expandedSection === '01' ? '−' : '+'}
            </span>
          </div>
          {expandedSection === '01' && (
            <div className="service-content">
              <p>
                Our precision farming solutions utilize GPS technology, sensors, and data analytics 
                to optimize crop yields while minimizing resource waste. We provide advanced mapping, 
                variable rate application systems, and automated machinery guidance to help you make 
                data-driven decisions for maximum efficiency.
              </p>
              <br></br>
              <div className="service-image">
                <img 
                  src={image2}
                  alt="Smart irrigation system in agricultural field"
                />
              </div>
            </div>
          )}
        </div>

        <div className="service-item expanded">
          <div 
            className="service-header"
            onClick={() => toggleSection('02')}
          >
            <span className="service-number">02</span>
            <span className="service-title">Smart Irrigation Systems</span>
            <span className="toggle-icon">
              {expandedSection === '02' ? '−' : '+'}
            </span>
          </div>
          {expandedSection === '02' && (
            <div className="service-content">
              <p className="service-description">
                Water is a precious resource, and our smart irrigation systems ensure that every drop counts. Using 
                cutting-edge IoT devices, moisture sensors, and automated water delivery systems, we provide real-time 
                monitoring of soil hydration levels. These systems help you apply water exactly where and when it's 
                needed, avoiding overwatering or underwatering.
              </p><br></br>
              <div className="service-image">
                <img 
                  src={image2}
                  alt="Smart irrigation system in agricultural field"
                />
              </div>
            </div>
          )}
        </div>

        <div className="service-item">
          <div 
            className="service-header"
            onClick={() => toggleSection('03')}
          >
            <span className="service-number">03</span>
            <span className="service-title">Crop Monitoring & Management</span>
            <span className="toggle-icon">
              {expandedSection === '03' ? '−' : '+'}
            </span>
          </div>
          {expandedSection === '03' && (
            <div className="service-content">
              <p>
                Monitor your crops' health and growth patterns with our advanced drone technology and 
                satellite imagery. We provide detailed analysis of plant health, pest detection, and 
                yield predictions to help you take proactive measures and optimize your harvest timing.
              </p><br></br>
              <div className="service-image">
                <img 
                  src={image2}
                  alt="Smart irrigation system in agricultural field"
                />
              </div>
            </div>
          )}
        </div>

        <div className="service-item">
          <div 
            className="service-header"
            onClick={() => toggleSection('04')}
          >
            <span className="service-number">04</span>
            <span className="service-title">Soil Health Analysis</span>
            <span className="toggle-icon">
              {expandedSection === '04' ? '−' : '+'}
            </span>
          </div>
          {expandedSection === '04' && (
            <div className="service-content">
              <p>
                Understanding your soil composition is crucial for successful farming. Our comprehensive 
                soil analysis services test for pH levels, nutrient content, organic matter, and soil 
                structure. We provide detailed reports with recommendations for soil improvement and 
                optimal fertilization strategies.
              </p><br></br>
              <div className="service-image">
                <img 
                  src={image2}
                  alt="Smart irrigation system in agricultural field"
                />
              </div>
            </div>
          )}
        </div>

        <div className="service-item">
          <div 
            className="service-header"
            onClick={() => toggleSection('05')}
          >
            <span className="service-number">05</span>
            <span className="service-title">Agricultural Training & Consultancy</span>
            <span className="toggle-icon">
              {expandedSection === '05' ? '−' : '+'}
            </span>
          </div>
          {expandedSection === '05' && (
            <div className="service-content">
              <p>
                Empower your team with the knowledge and skills needed for modern agriculture. We offer 
                comprehensive training programs, workshops, and ongoing consultancy services to help you 
                implement best practices, adopt new technologies, and stay ahead of industry trends.
              </p><br></br>
              <div className="service-image">
                <img 
                  src={image2}
                  alt="Smart irrigation system in agricultural field"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <section className="trusted-by">
        <h3 className="trusted-title">Trusted By Industry</h3>
        <div className="logos-container">
          <div className="logo">The Washington Post</div>
          <div className="logo">TechCrunch</div>
          <div className="logo">Bloomberg</div>
          <div className="logo">GIZMODO</div>
          <div className="logo">Forbes</div>
        </div>
      </section>

      <style jsx>{`
        .agriculture-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 40px 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          background-color: white;
          min-height: 100vh;
          animation: fadeInUp 0.8s ease-out;
        }

        .header {
          margin-bottom: 60px;
          text-align: right;
          animation: slideInRight 1s ease-out 0.2s both;
        }

        .service-label {
          font-size: 14px;
          color: #666666ff;
          font-weight: 400;
          padding-right:1310px;
          margin-bottom: 16px;
        }

        .main-title {
          font-size: 52px;
          font-weight: 600;
          line-height: 1.2;
          color: #1a1a1a;
          margin-bottom: 24px;
          letter-spacing: -0.02em;
          animation: fadeInScale 1.2s ease-out 0.4s both;
        }
        .header{
         display: flex;
         justify-content: flex-end;
        }
        .header-content {
        max-width: 630px;

        }
        .subtitle {
          text-align: justify;
          font-size: 16px;
          line-height: 1.6;
          color: #666;
          margin-left: auto;
          animation: fadeIn 1s ease-out 0.6s both;
        }

        .services-list {
          display: flex;
          flex-direction: column;
          gap: 0;
          animation: slideInUp 0.8s ease-out 0.8s both;
        }

        .service-item {
          background-color: white;
          border-bottom: 1px solid #f0f0f0;
          transition: all 0.3s ease;
          transform: translateY(0);
        }

        .service-item:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }

        .service-header {
          display: flex;
          align-items: center;
          padding: 24px 32px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .service-header::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
          transition: left 0.5s ease;
        }

        .service-header:hover::before {
          left: 100%;
        }

        .service-header:hover {
          background-color: #f8f8f8;
          transform: translateX(8px);
        }

        .service-number {
          font-size: 18px;
          font-weight: 600;
          color: #666;
          margin-right: 70px;
          min-width: 32px;
          transition: all 0.3s ease;
        }

        .service-header:hover .service-number {
          color: #2d5a3d;
          transform: scale(1.1);
        }

        .service-title {
          flex: 1;
          font-size: 20px;
          font-weight: 600;
          color: #1a1a1a;
          transition: color 0.3s ease;
        }

        .service-header:hover .service-title {
          color: #2d5a3d;
        }

        .toggle-icon {
          font-size: 24px;
          color: #666;
          font-weight: 300;
          width: 24px;
          text-align: center;
          transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }

        .service-header:hover .toggle-icon {
          color: #2d5a3d;
          transform: scale(1.2) rotate(90deg);
        }

        .service-content {
          padding: 0 32px 32px 130px;
          animation: expandContent 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
        }

        .service-description {
          font-size: 16px;
          line-height: 1.6;
          color: #666;
          margin-bottom: 24px;
          animation: fadeInText 0.6s ease-out 0.2s both;
        }

        .service-content p {
          animation: fadeInText 0.6s ease-out 0.2s both;
        }

        .service-image {
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
          transition: all 0.4s ease;
          animation: slideInImage 0.8s ease-out 0.4s both;
        }

        .service-image:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.15);
        }

        .service-image img {
          width: 100%;
          height: 300px;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }

        .service-image:hover img {
          transform: scale(1.1);
        }

        .trusted-by {
          background-color: #2d5a3d;
          padding: 60px 40px;
          margin: 80px -200px 0px -200px;
          text-align: center;
          animation: slideInUp 0.8s ease-out 1.2s both;
          position: relative;
          overflow: hidden;
        }

        .trusted-by::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
          animation: shimmer 3s ease-in-out infinite;
        }

        .trusted-title {
          color: white;
          font-size: 28px;
          font-weight: 500;
          margin-bottom: 40px;
          letter-spacing: 0.5px;
          animation: fadeInUp 0.8s ease-out 1.4s both;
        }

        .logos-container {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 60px;
          flex-wrap: wrap;
        }

        .logo {
          color: white;
          font-size: 38px;
          font-weight: 400;
          opacity: 0.9;
          font-family: serif;
          transition: all 0.3s ease;
          animation: fadeInLogo 0.6s ease-out both;
        }

        .logo:nth-child(1) {
          font-family: 'Old English Text MT', serif;
          font-weight: bold;
          animation-delay: 1.6s;
        }

        .logo:nth-child(2) {
          font-family: -apple-system, BlinkMacSystemFont, sans-serif;
          font-weight: 600;
          animation-delay: 1.7s;
        }

        .logo:nth-child(3) {
          font-family: Arial, sans-serif;
          font-weight: 600;
          animation-delay: 1.8s;
        }

        .logo:nth-child(4) {
          font-family: -apple-system, BlinkMacSystemFont, sans-serif;
          font-weight: 700;
          letter-spacing: 1px;
          animation-delay: 1.9s;
        }

        .logo:nth-child(5) {
          font-family: serif;
          font-style: italic;
          font-weight: bold;
          animation-delay: 2s;
        }

        .logo:hover {
          opacity: 1;
          transform: translateY(-4px) scale(1.1);
          text-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
        }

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
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes expandContent {
          from {
            opacity: 0;
            max-height: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            max-height: 1000px;
            transform: translateY(0);
          }
        }

        @keyframes fadeInText {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInImage {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes fadeInLogo {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.8);
          }
          to {
            opacity: 0.9;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes shimmer {
          0% {
            left: -100%;
          }
          100% {
            left: 100%;
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Large tablets and small desktops */
        @media (max-width: 1200px) {
          .agriculture-container {
            max-width: 95%;
            padding: 30px 15px;
          }

          .main-title {
            font-size: 46px;
            
          }

          .service-number {
            margin-right: 50px;
          }

          .service-content {
            padding: 0 32px 32px 100px;
          }
        }

        /* Medium devices (tablets) */
        @media (max-width: 1024px) {
          .agriculture-container {
            padding: 25px 20px;
          }

          .header {
            text-align: center;
          }

          .main-title {
            font-size: 40px;
          }

          .subtitle {
            text-align: center;
            margin: 0 auto;
          }

          .service-number {
            margin-right: 40px;
          }

          .service-content {
            padding: 0 32px 32px 80px;
          }

          .service-image img {
            height: 250px;
          }

          .logos-container {
            gap: 40px;
          }

          .logo {
            font-size: 16px;
          }
        }

        /* Small-medium devices */
        @media (max-width: 768px) {
          .agriculture-container {
            padding: 20px 16px;
          }

          .header {
            text-align: left;
            margin-bottom: 40px;
          }

          .main-title {
            font-size: 32px;
            line-height: 1.1;
          }

          .subtitle {
            text-align: left;
            font-size: 15px;
            line-height: 1.5;
          }

          .service-header {
            padding: 20px 24px;
          }

          .service-number {
            margin-right: 20px;
            font-size: 16px;
          }

          .service-title {
            font-size: 18px;
            line-height: 1.3;
          }

          .service-content {
            padding: 0 24px 24px 60px;
          }

          .service-image img {
            height: 200px;
          }

          .trusted-by {
            margin: 60px -16px 0 -16px;
            padding: 40px 20px;
          }

          .logos-container {
            gap: 30px;
            flex-direction: row;
          }

          .logo {
            font-size: 14px;
          }

          .toggle-icon {
            font-size: 20px;
          }
        }

        /* Small devices (phones) */
        @media (max-width: 480px) {
          .agriculture-container {
            padding: 15px 12px;
          }

          .main-title {
            font-size: 26px;
            line-height: 1.1;
          }

          .subtitle {
            font-size: 14px;
          }

          .header {
            margin-bottom: 30px;
          }

          .service-header {
            padding: 16px 20px;
            flex-wrap: nowrap;
          }

          .service-number {
            margin-right: 15px;
            min-width: 20px;
            font-size: 14px;
          }

          .service-title {
            font-size: 16px;
            line-height: 1.2;
            word-break: break-word;
          }

          .service-content {
            padding: 0 20px 20px 20px;
          }

          .service-description, .service-content p {
            font-size: 14px;
            line-height: 1.5;
          }

          .service-image img {
            height: 180px;
          }

          .trusted-by {
            margin: 40px -12px 0 -12px;
            padding: 30px 15px;
          }

          .trusted-title {
            font-size: 16px;
            margin-bottom: 30px;
          }

          .logos-container {
            gap: 20px;
            flex-direction: column;
          }

          .logo {
            font-size: 13px;
          }

          .toggle-icon {
            font-size: 18px;
            width: 20px;
          }
        }

        /* Extra small devices */
        @media (max-width: 360px) {
          .agriculture-container {
            padding: 10px 8px;
          }

          .main-title {
            font-size: 22px;
          }

          .service-header {
            padding: 14px 16px;
          }

          .service-number {
            margin-right: 10px;
          }

          .service-title {
            font-size: 15px;
          }

          .service-content {
            padding: 0 16px 16px 16px;
          }

          .service-image img {
            height: 150px;
          }

          .service-description, .service-content p {
            font-size: 13px;
          }

          .trusted-by {
            margin: 30px -8px 0 -8px;
            padding: 25px 10px;
          }

          .trusted-title {
            font-size: 15px;
          }

          .logo {
            font-size: 12px;
          }
        }
      `}</style>
    </div>
  );
};

export default AgricultureServices;