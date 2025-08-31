import { useState } from "react";
import "./ProductInfo.css";

const ProductInfo = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="product-info">
      <div
        className="hover-trigger"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onClick={() => setIsOpen(!isOpen)}
      >
        What is UMF and MGO?
      </div>

      {isOpen && (
        <div
          className="info-box"
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
        >
          <div className="umf-section">
            <h3>UMF</h3>
            <p>UMF is the strength and purity rating of Manuka honey.</p>
            <div className="rating-scale">
              <span className="scale-item">10+</span>
              <span className="scale-item">15+</span>
              <span className="scale-item">20+</span>
              <span className="scale-item">24+</span>
              <span className="scale-item">26+</span>
              <span className="scale-item">28+</span>
              <span className="scale-item">30+</span>
            </div>
            <p className="scale-description">The higher the number, the greater the potency and rarity of Manuka honey.</p>
          </div>

          <div className="mgo-section">
            <h3>MGO</h3>
            <p>MGO is the key natural compound that gives Manuka honey its special antibacterial strength.</p>
            <div className="rating-scale">
              <span className="scale-item">263+</span>
              <span className="scale-item">514+</span>
              <span className="scale-item">829+</span>
              <span className="scale-item">1122+</span>
              <span className="scale-item">1282+</span>
              <span className="scale-item">1450+</span>
              <span className="scale-item">1620+</span>
            </div>
            <p className="scale-description">The higher the number, the higher the antibacterial properties in the honey.</p>
          </div>

          <button className="close-btn" onClick={() => setIsOpen(false)}>
            Close
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductInfo;