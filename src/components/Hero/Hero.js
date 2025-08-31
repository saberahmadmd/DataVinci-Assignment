import { useState } from "react";
import "./Hero.css";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();
  const products = [
    {
      name: "Manuka Honey",
      subtitle: "MGO 1122+",
      image: "/images/cart1.png",
      description: "The Optimiser — For those times in life when quality comes first. This pure UMF™ 24+ Manuka Honey is sourced from wild and rugged locations around New Zealand."
    },
    {
      name: "Manuka Honey",
      subtitle: "MGO 829+",
      image: "/images/cart2.png",
      description: "Premium quality Manuka Honey with strong antibacterial properties. Perfect for daily wellness maintenance."
    },
    {
      name: "Manuka Honey",
      subtitle: "MGO 514+",
      image: "/images/show2.png",
      description: "A great entry point to experience the benefits of Manuka Honey. Ideal for everyday use."
    },
    {
      name: "Manuka Honey",
      subtitle: "MGO 263+",
      image: "/images/show3.png",
      description: "Pure New Zealand Manuka Honey with certified UMF rating. Perfect for sweetening and light therapeutic use."
    }
  ];

  const [currentProductIndex, setCurrentProductIndex] = useState(0);

  const nextProduct = () => {
    setCurrentProductIndex((prevIndex) =>
      prevIndex === products.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevProduct = () => {
    setCurrentProductIndex((prevIndex) =>
      prevIndex === 0 ? products.length - 1 : prevIndex - 1
    );
  };

  const handleProductClick = () => {
    navigate("/product");
  };

  return (
    <section className="hero">
      <div className="hero-header">
        <h2 className="hero-title">Featured Products</h2>
        <p className="hero-subtitle">Discover our premium selection of Manuka Honey</p>
      </div>

      <div className="hero-products">
        <button
          className={`arrow ${currentProductIndex === 0 ? 'disabled' : ''}`}
          onClick={prevProduct}
          disabled={currentProductIndex === 0}
          aria-label="Previous product"
        >
          ‹
        </button>

        <div className="products-container">
          {products.map((product, index) => (
            <div
              key={index}
              className={`product-card ${index === currentProductIndex ? 'active' : ''}`}
              onClick={handleProductClick}
            >
              <div className="card-image">
                <img src={product.image} alt={product.name} />
                <div className="product-badge">Premium</div>
              </div>
              <div className="card-content">
                <div className="product-header">
                  <h3>{product.name}</h3>
                  <h4>{product.subtitle}</h4>
                </div>
                <p>{product.description}</p>
                <button className="view-product-btn">
                  View Product →
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          className={`arrow ${currentProductIndex === products.length - 1 ? 'disabled' : ''}`}
          onClick={nextProduct}
          disabled={currentProductIndex === products.length - 1}
          aria-label="Next product"
        >
          ›
        </button>
      </div>

      <div className="product-indicators">
        {products.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentProductIndex ? 'active' : ''}`}
            onClick={() => setCurrentProductIndex(index)}
            aria-label={`View product ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;