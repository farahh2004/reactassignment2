// src/components/Portfolio.jsx
import './Portfolio.css';
import { FaStar, FaPlus } from 'react-icons/fa';
import { useState } from 'react';

function Portfolio() {
  const images = [
    "/images/port1.png",
    "/images/port2.png",
    "/images/port3.png",
    "/images/port1.png",
    "/images/port2.png",
    "/images/port3.png"
  ];

  const [selectedImg, setSelectedImg] = useState(null);

  const handleClickOutside = (e) => {
    if (e.target.classList.contains('modal-overlay')) {
      setSelectedImg(null);
    }
  };

  return (
    <section className="portfolio-section">
      <h2 className="portfolio-title">PORTFOLIO COMPONENT</h2>

      <div className="divider">
        <div className="line"></div>
        <FaStar className="star" />
        <div className="line"></div>
      </div>

      <div className="portfolio-grid">
        {images.map((src, i) => (
          <div key={i} className="portfolio-item" onClick={() => setSelectedImg(src)}>
            <img src={src} alt={`Portfolio ${i + 1}`} />
            <div className="overlay">
              <FaPlus className="plus-icon" />
            </div>
          </div>
        ))}
      </div>

      {selectedImg && (
        <div className="modal-overlay" onClick={handleClickOutside}>
          <div className="modal-content">
            <img src={selectedImg} alt="Enlarged" />
          </div>
        </div>
      )}
    </section>
  );
}

export default Portfolio; 