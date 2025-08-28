import React from "react";
import Image3 from '../assets/images/Image3.png';
import Image4 from '../assets/images/Image4.png';
import Image5 from '../assets/images/Image5.png';

function App() {
  const [isVisible, setIsVisible] = React.useState(false);
  const [cardVisibility, setCardVisibility] = React.useState([false, false, false]);

  React.useEffect(() => {
    // Trigger initial animations
    const timer1 = setTimeout(() => setIsVisible(true), 100);
    
    // Stagger card animations
    const timer2 = setTimeout(() => {
      setCardVisibility([true, false, false]);
    }, 600);
    
    const timer3 = setTimeout(() => {
      setCardVisibility([true, true, false]);
    }, 800);
    
    const timer4 = setTimeout(() => {
      setCardVisibility([true, true, true]);
    }, 1000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  const articles = [
    {
      id: 1,
      category: "Technology & Innovation",
      date: "November 21, 2024",
      title: "How Precision Farming is Changing Agriculture",
      description:
        "Precision farming uses technology like GPS, sensors, and AI to revolutionize agricultural practices. Learn how...",
      image: Image3
    },
    {
      id: 2,
      category: "Sustainability",
      date: "November 20, 2024",
      title: "The Importance of Soil Health in Sustainable Farming",
      description:
        "This article explores why soil health matters, how to assess it, and what practices can improve it. From crop...",
      image: Image4
    },
    {
      id: 3,
      category: "Water Management",
      date: "November 19, 2024",
      title: "Smart Irrigation: Saving Water, Boosting Yields",
      description:
        "Water scarcity is a growing concern for farmers worldwide. Learn how smart irrigation systems powered...",
      image: Image5
    },
  ];

  return (
    <>
      <style>{`
        body {
          font-family: "Arial", sans-serif;
          background: #fff;
          color: #111;
          margin: 0;
          padding: 0;
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 40px 20px;
        }
        .latest-news {
          color: #4caf50;
          font-weight: 600;
          font-size: 14px;
          margin-bottom: 10px;
          opacity: ${isVisible ? 1 : 0};
          transform: translateY(${isVisible ? '0' : '20px'});
          transition: all 0.8s ease-out;
        }
        .heading {
          font-size: 32px;
          font-weight: 700;
          margin: 0;
          opacity: ${isVisible ? 1 : 0};
          transform: translateY(${isVisible ? '0' : '30px'});
          transition: all 1s ease-out 0.2s;
        }
        .subtext {
          font-size: 16px;
          color: #555;
          margin: 15px 0 30px;
          max-width: 600px;
          opacity: ${isVisible ? 1 : 0};
          transform: translateY(${isVisible ? '0' : '20px'});
          transition: all 1s ease-out 0.4s;
        }
        .read-more {
          background: #c0ff00;
          border: none;
          padding: 10px 18px;
          border-radius: 25px;
          font-weight: 600;
          cursor: pointer;
          margin-bottom: 60px;
          margin-left: 950px;
          margin-top: -30px;
          transition: all 0.3s ease;
          opacity: ${isVisible ? 1 : 0};
          transform: translateY(${isVisible ? '0' : '20px'}) scale(${isVisible ? '1' : '0.9'});
          transition-delay: 0.6s;
          box-shadow: 0 2px 10px rgba(192, 255, 0, 0.2);
        }
        .read-more:hover {
          background: #a8e600;
          transform: translateY(-2px) scale(1.05);
          box-shadow: 0 8px 25px rgba(192, 255, 0, 0.4);
        }
        .read-more:active {
          transform: translateY(0) scale(0.98);
        }
        .card-container {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }
        .card {
          flex: 1;
          min-width: 280px;
          max-width: 350px;
          padding-bottom: 60px;
          border-radius: 12px;
          overflow: hidden;
          background: #fff;
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
          position: relative;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          transform: translateY(30px);
          opacity: 0;
        }
        .card:nth-child(1) {
          opacity: ${cardVisibility[0] ? 1 : 0};
          transform: translateY(${cardVisibility[0] ? '0' : '30px'});
          transition-delay: 0s;
        }
        .card:nth-child(2) {
          opacity: ${cardVisibility[1] ? 1 : 0};
          transform: translateY(${cardVisibility[1] ? '0' : '30px'});
          transition-delay: 0.2s;
        }
        .card:nth-child(3) {
          opacity: ${cardVisibility[2] ? 1 : 0};
          transform: translateY(${cardVisibility[2] ? '0' : '30px'});
          transition-delay: 0.4s;
        }
        .card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
        }
        .card img {
          width: 100%;
          height: 220px;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .card:hover img {
          transform: scale(1.05);
        }
        .category {
          position: absolute;
          top: 10px;
          left: 10px;
          background: rgba(0, 0, 0, 0.7);
          color: #fff;
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 13px;
          transition: all 0.3s ease;
          transform: translateY(0);
          opacity: 1;
        }
        .card:hover .category {
          background: rgba(76, 175, 80, 0.9);
          transform: translateY(-2px);
        }
        .card-content {
          padding: 15px;
          transition: transform 0.3s ease;
        }
        .card:hover .card-content {
          transform: translateY(-2px);
        }
        .date {
          color: #4caf50;
          font-size: 14px;
          margin-bottom: 5px;
          transition: color 0.3s ease;
        }
        .card:hover .date {
          color: #1d571dff;
        }
        .card h3 {
          font-size: 18px;
          margin: 8px 0;
          transition: color 0.3s ease;
        }
        .card:hover h3 {
          color: #070907ff;
        }
        .description {
          font-size: 14px;
          color: #666;
          transition: color 0.3s ease;
        }
        .card:hover .description {
          color: #333;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }

        @keyframes slideInFromBottom {
          0% {
            transform: translateY(50px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes fadeInScale {
          0% {
            transform: scale(0.8);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes shimmer {
          0% { background-position: -200px 0; }
          100% { background-position: calc(200px + 100%) 0; }
        }

        .card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.2),
            transparent
          );
          transition: left 0.5s;
        }

        .card:hover::before {
          left: 100%;
        }

        @media (max-width: 768px) {
          .read-more {
            margin-left: auto;
            margin-right: auto;
            display: block;
            width: fit-content;
          }
          .card {
            min-width: 100%;
            max-width: 100%;
          }
          .heading {
            font-size: 28px;
          }
        }

        @media (max-width: 480px) {
          .heading {
            font-size: 24px;
          }
          .container {
            padding: 20px 15px;
          }
        }
      `}</style>

      <div className="container">
        <p className="latest-news">Latest News</p>
        <h1 className="heading">
          Stay Informed with Insights <br /> and Innovations in Agriculture
        </h1>
        <p className="subtext">
          Discover the latest trends, tips, and breakthroughs in the agricultural
          world. From sustainable practices to emerging technologies,
        </p>
        <button className="read-more">Read More →</button>

        <div className="card-container">
          {articles.map((article, index) => (
            <div className="card" key={article.id}>
              <img src={article.image} alt={article.title} />
              <span className="category">{article.category}</span>
              <div className="card-content">
                <p className="date">{article.date}</p>
                <h3>{article.title}</h3>
                <p className="description">{article.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;