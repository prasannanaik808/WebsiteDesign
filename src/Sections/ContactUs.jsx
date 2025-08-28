import React, { useState, useEffect } from 'react';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    interest: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  // Load EmailJS script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
    script.onload = () => {
      window.emailjs.init('YOUR_PUBLIC_KEY'); // Replace with your EmailJS public key
    };
    document.head.appendChild(script);
    
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedFormData = localStorage.getItem('contactFormData');
    if (savedFormData) {
      setFormData(JSON.parse(savedFormData));
    }
  }, []);

  // Save data to localStorage whenever formData changes
  useEffect(() => {
    localStorage.setItem('contactFormData', JSON.stringify(formData));
  }, [formData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async () => {
    console.log('Form submitted:', formData);
    
    try {
      // Send email using EmailJS
      if (window.emailjs) {
        const templateParams = {
          to_email: 'prasannanaik7777@gmail.com',
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          message: formData.interest,
          timestamp: new Date().toLocaleString()
        };
        
        await window.emailjs.send(
          'YOUR_SERVICE_ID',    // Replace with your EmailJS service ID
          'YOUR_TEMPLATE_ID',   // Replace with your EmailJS template ID
          templateParams
        );
      }
    } catch (error) {
      console.error('Email sending failed:', error);
    }
    
    // Save submitted data to localStorage (backup)
    const existingSubmissions = JSON.parse(localStorage.getItem('submittedFormData')) || [];
    const newSubmission = {
      ...formData,
      timestamp: new Date().toISOString(),
      id: Date.now()
    };
    existingSubmissions.push(newSubmission);
    localStorage.setItem('submittedFormData', JSON.stringify(existingSubmissions));
    
    // Show success message
    setIsSubmitted(true);
    
    // Clear form fields
    setFormData({
      name: '',
      phone: '',
      email: '',
      interest: ''
    });
    
    // Clear form localStorage after successful submission
    localStorage.removeItem('contactFormData');
    
    // Hide success message after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <div className="contact-container">
      <div className="contact-content">
        <h1 className="contact-title">Contact Us</h1>
        
        <div className="contact-wrapper">
          <div className="contact-left">
            <h2 className="project-title">Ready to Start Your Project?</h2>
            <p className="project-description">
              Let's make your vision a reality. Contact us today and let's discuss how we can help you innovate and grow.
            </p>
            
            <div className="contact-info">
              <h3 className="info-title">Contact Info</h3>
              <div className="info-item">
                <span className="info-icon">📧</span>
                <span className="info-text">orabix10@gmail.com</span>
              </div>
              <div className="info-item">
                <span className="info-icon">📞</span>
                <span className="info-text">+201061162399</span>
              </div>
              <div className="info-item">
                <span className="info-icon">📍</span>
                <span className="info-text">Egypt, Giza</span>
              </div>
            </div>
          </div>
          
          <div className="contact-right">
            <div className="form-container">
              <h3 className="form-title">Become a Partner</h3>
              <p className="form-subtitle">Break the ice! Let us help you out</p>
              
              <div className="contact-form">
                <div className="form-group">
                  <div className="form-label">What's your name?*</div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-input"
                    
                  />
                </div>
                
                <div className="form-group">
                  <div className="form-label">What's your phone number?*</div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Please enter a valid phone number."
                  />
                </div>
                
                <div className="form-group">
                  <div className="form-label">What's your email?*</div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                </div>
                
                <div className="form-group">
                  <div className="form-label">Describe your interest</div>
                  <textarea
                    name="interest"
                    value={formData.interest}
                    onChange={handleInputChange}
                    className="form-textarea"
                    rows="4"
                  />
                </div>
                
                {isSubmitted && (
                  <div className="success-message">
                    Submitted Successfully...!
                  </div>
                )}
                
                <button onClick={handleSubmit} className="submit-button">
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .contact-container {
          background-color: #1a1a1a;
          min-height: 100vh;
          padding: 60px 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
          position: relative;
          overflow: hidden;
          animation: fadeIn 1s ease-out;
        }

        .contact-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at 20% 80%, rgba(45, 90, 61, 0.1) 0%, transparent 50%),
                      radial-gradient(circle at 80% 20%, rgba(168, 211, 95, 0.1) 0%, transparent 50%);
          animation: backgroundFloat 8s ease-in-out infinite;
        }

        .contact-content {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
          animation: slideInUp 0.8s ease-out 0.2s both;
        }

        .contact-title {
          color: white;
          font-size: 3.5rem;
          font-weight: 700;
          text-align: center;
          margin-bottom: 60px;
          letter-spacing: -0.02em;
          animation: titleAnimation 1.2s ease-out 0.4s both;
          position: relative;
        }

        .contact-title::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 4px;
          background: linear-gradient(90deg, #a8d35f, #8bc34a);
          animation: expandLine 1.5s ease-out 1.2s both;
        }

        .contact-wrapper {
          background: linear-gradient(135deg, #2d5a3d 0%, #4a7c59 100%);
          border-radius: 24px;
          padding: 60px;
          display: flex;
          gap: 60px;
          align-items: flex-start;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: containerSlideIn 0.8s ease-out 0.6s both;
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .contact-wrapper::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
          animation: shimmer 4s ease-in-out infinite;
        }

        .contact-wrapper:hover {
          transform: translateY(-5px);
          box-shadow: 0 25px 80px rgba(0, 0, 0, 0.4);
        }

        .contact-left {
          flex: 1;
          color: white;
          animation: slideInLeft 0.8s ease-out 0.8s both;
        }

        .project-title {
          font-size: 2.5rem;
          font-weight: 600;
          margin-bottom: 20px;
          line-height: 1.2;
          animation: fadeInScale 0.8s ease-out 1s both;
        }

        .project-description {
          font-size: 1.1rem;
          line-height: 1.6;
          margin-bottom: 50px;
          opacity: 0.9;
          animation: fadeIn 0.8s ease-out 1.2s both;
        }

        .contact-info {
          margin-top: 50px;
          animation: fadeInUp 0.8s ease-out 1.4s both;
        }

        .info-title {
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 25px;
          animation: fadeIn 0.6s ease-out 1.6s both;
        }

        .info-item {
          display: flex;
          align-items: center;
          margin-bottom: 15px;
          font-size: 1rem;
          transition: all 0.3s ease;
          animation: fadeInStagger 0.6s ease-out both;
          cursor: pointer;
        }

        .info-item:nth-child(2) { animation-delay: 1.8s; }
        .info-item:nth-child(3) { animation-delay: 2s; }
        .info-item:nth-child(4) { animation-delay: 2.2s; }

        .info-item:hover {
          transform: translateX(10px);
          color: #a8d35f;
        }

        .info-icon {
          margin-right: 15px;
          font-size: 1.2rem;
          transition: all 0.3s ease;
        }

        .info-item:hover .info-icon {
          transform: scale(1.2) rotate(10deg);
        }

        .info-text {
          opacity: 0.9;
          transition: opacity 0.3s ease;
        }

        .info-item:hover .info-text {
          opacity: 1;
        }

        .contact-right {
          flex: 1;
          max-width: 450px;
          animation: slideInRight 0.8s ease-out 0.9s both;
        }

        .form-container {
          background: white;
          border-radius: 20px;
          padding: 40px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          animation: formFloat 6s ease-in-out infinite;
        }

        .form-container:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 15px 50px rgba(0, 0, 0, 0.15);
        }

        .form-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 8px;
          animation: fadeIn 0.6s ease-out 1.2s both;
        }

        .form-subtitle {
          color: #666;
          font-size: 0.95rem;
          margin-bottom: 30px;
          animation: fadeIn 0.6s ease-out 1.4s both;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
        }

        .form-group {
          margin-bottom: 20px;
          animation: formGroupSlide 0.6s ease-out both;
        }

        .form-group:nth-child(1) { animation-delay: 1.6s; }
        .form-group:nth-child(2) { animation-delay: 1.8s; }
        .form-group:nth-child(3) { animation-delay: 2s; }
        .form-group:nth-child(4) { animation-delay: 2.2s; }

        .form-label {
          display: block;
          font-size: 0.9rem;
          font-weight: 500;
          color: #333;
          margin-bottom: 8px;
          transition: color 0.3s ease;
        }

        .form-input {
          width: 100%;
          padding: 12px 16px;
          border: 2px solid #e1e5e9;
          border-radius: 8px;
          font-size: 0.95rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          background-color: #f8f9fa;
          position: relative;
        }

        .form-input:focus {
          outline: none;
          border-color: #4a7c59;
          background-color: white;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(74, 124, 89, 0.15);
        }

        .form-input:hover:not(:focus) {
          border-color: #c4c9ce;
          transform: translateY(-1px);
        }

        .form-input::placeholder {
          color: #999;
          font-size: 0.85rem;
          transition: opacity 0.3s ease;
        }

        .form-input:focus::placeholder {
          opacity: 0.7;
        }

        .form-textarea {
          width: 100%;
          padding: 12px 16px;
          border: 2px solid #e1e5e9;
          border-radius: 8px;
          font-size: 0.95rem;
          font-family: inherit;
          resize: vertical;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          background-color: #f8f9fa;
          min-height: 100px;
        }

        .form-textarea:focus {
          outline: none;
          border-color: #4a7c59;
          background-color: white;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(74, 124, 89, 0.15);
        }

        .form-textarea:hover:not(:focus) {
          border-color: #c4c9ce;
          transform: translateY(-1px);
        }

        .submit-button {
          background: linear-gradient(135deg, #a8d35f 0%, #8bc34a 100%);
          color: #1a1a1a;
          font-weight: 600;
          font-size: 1rem;
          padding: 14px 32px;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          margin-top: 10px;
          animation: buttonSlideIn 0.8s ease-out 2.4s both;
          position: relative;
          overflow: hidden;
        }

        .submit-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
          transition: left 0.6s ease;
        }

        .submit-button:hover::before {
          left: 100%;
        }

        .submit-button:hover {
          transform: translateY(-4px) scale(1.05);
          box-shadow: 0 15px 35px rgba(168, 211, 95, 0.4);
        }

        .submit-button:active {
          transform: translateY(-2px) scale(1.03);
          transition: all 0.1s ease;
        }

        .success-message {
          color: #4a7c59;
          font-weight: 600;
          font-size: 0.95rem;
          text-align: center;
          margin: 15px 0 10px 0;
          padding: 12px;
          background: rgba(168, 211, 95, 0.1);
          border-radius: 8px;
          border: 1px solid rgba(168, 211, 95, 0.3);
          animation: successSlideIn 0.5s ease-out;
        }

        @keyframes successSlideIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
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

        @keyframes titleAnimation {
          from {
            opacity: 0;
            transform: scale(0.8) translateY(30px);
          }
          60% {
            transform: scale(1.05) translateY(-5px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        @keyframes expandLine {
          from { width: 0; }
          to { width: 100px; }
        }

        @keyframes containerSlideIn {
          from {
            opacity: 0;
            transform: translateY(50px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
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

        @keyframes fadeInStagger {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes formGroupSlide {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes buttonSlideIn {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.8);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes backgroundFloat {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(2deg);
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%) translateY(-100%) rotate(45deg);
          }
          100% {
            transform: translateX(100%) translateY(100%) rotate(45deg);
          }
        }

        @keyframes formFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        @media (max-width: 768px) {
          .contact-title {
            font-size: 2.5rem;
          }

          .contact-wrapper {
            flex-direction: column;
            padding: 40px 30px;
            gap: 40px;
          }

          .project-title {
            font-size: 2rem;
          }

          .form-container {
            padding: 30px 25px;
          }
        }

        @media (max-width: 480px) {
          .contact-container {
            padding: 40px 15px;
          }

          .contact-title {
            font-size: 2rem;
          }

          .contact-wrapper {
            padding: 30px 20px;
          }

          .project-title {
            font-size: 1.75rem;
          }

          .form-container {
            padding: 25px 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default ContactUs;