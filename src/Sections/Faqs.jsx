import React, { useState } from 'react';

const AgricultureFAQ = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(0); // First FAQ is expanded by default

  const toggleFAQ = (index) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  const faqData = [
    {
      question: "What is Precision Farming, and how can it help me?",
      answer: "Precision farming uses advanced technologies like sensors, GPS, and data analytics to optimize agriculture practices. By providing detailed insights about soil, water, and crop conditions, it helps you make smarter decisions, reduce waste, and increase yields."
    },
    {
      question: "How can I ensure my farm is sustainable?",
      answer: "Sustainable farming involves practices like crop rotation, organic fertilization, water conservation, integrated pest management, and soil health maintenance. We provide comprehensive consultancy services to help you implement these practices effectively while maintaining profitability."
    },
    {
      question: "What are the best practices for crop rotation?",
      answer: "Effective crop rotation involves alternating different crop types to improve soil health, reduce pest buildup, and maximize yields. Key practices include rotating between nitrogen-fixing and nitrogen-consuming crops, considering root depth variations, and planning seasonal rotations based on climate and soil conditions."
    },
    {
      question: "How can I minimize water usage in irrigation?",
      answer: "Water conservation can be achieved through drip irrigation systems, soil moisture monitoring, automated irrigation scheduling, mulching, and selecting drought-resistant crop varieties. Our smart irrigation systems help optimize water usage while maintaining optimal crop hydration levels."
    },
    {
      question: "What are effective ways to control pests organically?",
      answer: "Organic pest control methods include beneficial insect introduction, companion planting, natural pesticides, crop rotation, proper sanitation, and integrated pest management strategies. These methods help maintain ecological balance while protecting your crops from harmful pests."
    },
    {
      question: "What are the benefits of using cover crops?",
      answer: "Cover crops improve soil health by preventing erosion, adding organic matter, suppressing weeds, enhancing water retention, and providing nutrients. They also support biodiversity, reduce the need for synthetic fertilizers, and can serve as natural pest deterrents while improving overall farm sustainability."
    }
  ];

  return (
    <div className="faq-container">
      <div className="faq-content">
        <div className="faq-left">
          
          <h2 className="faq-title">
            Frequently Asked Questions
          </h2>
          <p className="faq-description">
            We offer a range of services tailored to support the needs of modern agriculture
          </p>
          <button className="read-more-btn">
            Read More
            <span className="arrow">→</span>
          </button>
        </div>

        <div className="faq-right">
          <div className="faq-list">
            {faqData.map((faq, index) => (
              <div key={index} className={`faq-item ${expandedFAQ === index ? 'expanded' : ''}`}>
                <div 
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                >
                  <span className="question-text">{faq.question}</span>
                  <span className="toggle-icon">
                    {expandedFAQ === index ? '−' : '+'}
                  </span>
                </div>
                {expandedFAQ === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .faq-container {
          background: linear-gradient(135deg, #2d5a3d 0%, #1e4027 100%);
          min-height: 100vh;
          padding: 80px 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          animation: fadeIn 1s ease-out;
        }

        .faq-container::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(200, 232, 95, 0.1) 0%, transparent 70%);
          animation: backgroundPulse 8s ease-in-out infinite;
        }

        .faq-content {
          max-width: 1400px;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 80px;
          align-items: start;
          animation: slideInUp 0.8s ease-out 0.3s both;
          position: relative;
          z-index: 1;
        }

        .faq-left {
          color: white;
          padding-right: 40px;
          animation: slideInLeft 0.8s ease-out 0.5s both;
        }

        .faq-label {
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 20px;
          opacity: 0.9;
          letter-spacing: 0.5px;
        }

        .faq-title {
          font-size: 48px;
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: 24px;
          letter-spacing: -0.02em;
          animation: fadeInScale 1s ease-out 0.7s both;
          position: relative;
        }

        .faq-title::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 0;
          width: 0;
          height: 3px;
          background: #c8e85f;
          animation: expandLine 1.2s ease-out 1.5s both;
        }

        .faq-description {
          font-size: 16px;
          line-height: 1.6;
          opacity: 0.9;
          margin-bottom: 40px;
          max-width: 400px;
          animation: fadeIn 0.8s ease-out 1s both;
        }

        .read-more-btn {
          background: #c8e85f;
          color: #1a1a1a;
          border: none;
          padding: 16px 32px;
          border-radius: 50px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 12px;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 16px rgba(200, 232, 95, 0.3);
          animation: bounceIn 0.8s ease-out 1.2s both;
          position: relative;
          overflow: hidden;
        }

        .read-more-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(252, 253, 252, 0.4), transparent);
          transition: left 0.6s ease;
        }

        .read-more-btn:hover::before {
          left: 100%;
        }

        .read-more-btn:hover {
          background: #b8d84f;
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 8px 25px rgba(200, 232, 95, 0.5);
        }

        .arrow {
          font-size: 18px;
          transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }

        .read-more-btn:hover .arrow {
          transform: translateX(8px) scale(1.2);
        }

        .faq-right {
          background: white;
          border-radius: 20px;
          padding: 40px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
          animation: slideInRight 0.8s ease-out 0.6s both;
          transition: all 0.3s ease;
        }

        .faq-right:hover {
          transform: translateY(-5px);
          box-shadow: 0 25px 80px rgba(0, 0, 0, 0.15);
        }

        .faq-list {
          display: flex;
          flex-direction: column;
        }

        .faq-item {
          border-bottom: 1px solid #f0f0f0;
          transition: all 0.3s ease;
          animation: fadeInStagger 0.6s ease-out both;
          transform: translateY(20px);
          opacity: 0;
        }

        .faq-item:nth-child(1) { animation-delay: 0.8s; }
        .faq-item:nth-child(2) { animation-delay: 1s; }
        .faq-item:nth-child(3) { animation-delay: 1.2s; }
        .faq-item:nth-child(4) { animation-delay: 1.4s; }
        .faq-item:nth-child(5) { animation-delay: 1.6s; }
        .faq-item:nth-child(6) { animation-delay: 1.8s; }

        .faq-item:last-child {
          border-bottom: none;
        }

        .faq-item:hover {
          background: linear-gradient(90deg, rgba(200, 232, 95, 0.05), transparent);
          transform: translateX(5px);
        }

        .faq-question {
          padding: 24px 0;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.3s ease;
          position: relative;
        }

        .faq-question::before {
          content: '';
          position: absolute;
          left: -40px;
          top: 50%;
          transform: translateY(-50%);
          width: 0;
          height: 2px;
          background: #c8e85f;
          transition: width 0.3s ease;
        }

        .faq-question:hover::before {
          width: 30px;
        }

        .faq-question:hover {
          color: #e7e9e4ff;
          padding-left: 10px;
        }

        .question-text {
          font-size: 18px;
          font-weight: 600;
          color: #1a1a1a;
          line-height: 1.4;
          flex: 1;
          margin-right: 20px;
          transition: all 0.3s ease;
        }

        .faq-question:hover .question-text {
          color: #e7e9e4ff;
        }

        .toggle-icon {
          font-size: 24px;
          color: #666;
          font-weight: 300;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #e7e9e4ff;
          border-radius: 50%;
          transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }

        .faq-question:hover .toggle-icon {
          background: #e7e9e4ff;
          color: #1a1a1a;
          transform: scale(1.1);
          box-shadow: 0 4px 12px rgba(200, 232, 95, 0.3);
        }

        .faq-item.expanded .toggle-icon {
          background: #e7e9e4ff;
          color: white;
          transform: rotate(180deg);
          box-shadow: 0 4px 16px rgba(45, 90, 61, 0.3);
        }

        .faq-answer {
          padding: 0 0 24px 0;
          animation: expandAnswer 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border-top: 1px solid #f0f0f0;
          margin-top: -1px;
          overflow: hidden;
        }

        .faq-answer p {
          font-size: 16px;
          line-height: 1.6;
          color: #666;
          margin: 20px 0 0 0;
          padding-right: 50px;
          animation: fadeInText 0.6s ease-out 0.2s both;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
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

        @keyframes bounceIn {
          from {
            opacity: 0;
            transform: scale(0.3) translateY(30px);
          }
          50% {
            transform: scale(1.05) translateY(-5px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        @keyframes fadeInStagger {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes expandLine {
          from {
            width: 0;
          }
          to {
            width: 60px;
          }
        }

        @keyframes backgroundPulse {
          0%, 100% {
            opacity: 0.1;
            transform: scale(1);
          }
          50% {
            opacity: 0.2;
            transform: scale(1.1);
          }
        }

        @keyframes expandAnswer {
          from {
            opacity: 0;
            max-height: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            max-height: 500px;
            transform: translateY(0);
          }
        }

        @keyframes fadeInText {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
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

        /* Tablet styles */
        @media (max-width: 1200px) {
          .faq-container {
            padding: 60px 30px;
          }

          .faq-content {
            gap: 60px;
          }

          .faq-title {
            font-size: 42px;
          }

          .faq-right {
            padding: 30px;
          }
        }

        @media (max-width: 1024px) {
          .faq-content {
            grid-template-columns: 1fr;
            gap: 50px;
            text-align: center;
          }

          .faq-left {
            padding-right: 0;
          }

          .faq-description {
            max-width: none;
            margin: 0 auto 40px auto;
          }

          .faq-title::after {
            left: 50%;
            transform: translateX(-50%);
          }
        }

        @media (max-width: 768px) {
          .faq-container {
            padding: 40px 20px;
          }

          .faq-title {
            font-size: 36px;
          }

          .faq-right {
            padding: 25px;
            border-radius: 15px;
          }

          .question-text {
            font-size: 16px;
          }

          .faq-answer p {
            font-size: 15px;
            padding-right: 20px;
          }

          .faq-question {
            padding: 20px 0;
          }

          .toggle-icon {
            width: 25px;
            height: 25px;
            font-size: 20px;
          }
        }

        @media (max-width: 480px) {
          .faq-container {
            padding: 30px 15px;
          }

          .faq-title {
            font-size: 28px;
          }

          .faq-description {
            font-size: 15px;
          }

          .faq-right {
            padding: 20px;
          }

          .question-text {
            font-size: 15px;
            margin-right: 15px;
          }

          .faq-answer p {
            font-size: 14px;
            padding-right: 10px;
          }

          .read-more-btn {
            padding: 14px 28px;
            font-size: 15px;
          }
        }

        @media (max-width: 360px) {
          .faq-container {
            padding: 20px 10px;
          }

          .faq-title {
            font-size: 24px;
          }

          .faq-right {
            padding: 15px;
          }

          .question-text {
            font-size: 14px;
          }

          .faq-answer p {
            font-size: 13px;
          }

          .faq-question {
            padding: 16px 0;
          }
        }
      `}</style>
    </div>
  );
};

export default AgricultureFAQ;