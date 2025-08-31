import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
import ProducutInfo from '../ProductInfo/ProductInfo'
import "./Product.css";

const Product = () => {
  const images = [
    "/images/show1.png",
    "/images/show2.png",
    "/images/show3.png",
    "/images/show4.png",
    "/images/show5.png",
    "/images/show6.png",
    "/images/show7.png"
  ];

  const brands = [
    "/images/brand1.png",
    "/images/brand2.png",
    "/images/brand3.png",
    "/images/brand4.png",
    "/images/mainBrand.png"
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState("125g | 4.4oz");
  const [selectedPayment, setSelectedPayment] = useState("one-time");
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCart();
  const navigate = useNavigate();

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const increaseQuantity = () => setQuantity(prev => prev + 1);
  const decreaseQuantity = () => quantity > 1 && setQuantity(prev => prev - 1);

  const handleAddToCart = () => {
    const product = {
      id: Date.now(),
      name: "Manuka Honey UMF™24+",
      size: selectedVariant,
      price: selectedPayment === "one-time" ? 55.88 : 44.70,
      quantity: quantity,
      image: images[0],
      paymentType: selectedPayment
    };

    addToCart(product);

    navigate('/cart');
  };

  const handleAddBundleToCart = () => {
    const bundleItems = [
      {
        id: Date.now() + 1,
        name: "Manuka Honey UMF 20+",
        size: "250g",
        price: 45.99,
        quantity: 1,
        image: "/images/cart1.png",
        isBundleItem: true
      },
      {
        id: Date.now() + 2,
        name: "Manuka Honey UMF 24+",
        size: "250g",
        price: 55.88,
        quantity: 1,
        image: "/images/cart2.png",
        isBundleItem: true
      },
      {
        id: Date.now() + 3,
        name: "Wooden Spoon",
        size: "",
        price: 8.99,
        quantity: 1,
        image: "/images/cart3.png",
        isBundleItem: true
      }
    ];

    bundleItems.forEach(item => addToCart(item));

    // navigate('/cart');
  };

  return (
    <div className="product-container">
     
      <div className="product-left">
        <div className="product-image-gallery">
          <div className="image-navigation">
            <button className="nav-arrow" onClick={prevImage}>‹</button>
            <img
              src={images[currentImageIndex]}
              alt="Manuka Honey UMF™24+"
              className="main-product-image"
            />
            <button className="nav-arrow" onClick={nextImage}>›</button>
          </div>
        </div>
      </div>

      <div className="product-right">
        <h1>Manuka Honey</h1>
        <div className="product-ratings">
          <h2>UMF™24+</h2>
          <h2>MGO 1122+</h2>
        </div>

        <div className="info-section">
          <div className="info-trigger">
            <ProducutInfo />
          </div>
        </div>

        <div className="divider"></div>

        <div className="product-description">
          <h4>The Optimiser</h4>
          <p>
            For those times in life when quality comes first. This pure UMF™ 24+ Manuka Honey is powerfully active, sourced from wild and rugged locations around Aotearoa New Zealand and great for almost all uses. It has a full, delicious flavour and your body will love you for it.
          </p>
        </div>

        <div className="brands-section">
          <h4>AVAILABLE BRANDS</h4>
          <div className="brands-gallery">
            {brands.map((brand, index) => (
              <img
                key={index}
                src={brand}
                className="brand-logo"
                alt={`Brand ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="divider"></div>

        <div className="variant-section">
          <h4>SIZE (SELECT ONE)</h4>
          <div className="variant-options">
            {["125g | 4.4oz", "250g | 8.8oz"].map((variant) => (
              <div
                key={variant}
                className={`variant-option ${selectedVariant === variant ? "selected" : ""}`}
                onClick={() => setSelectedVariant(variant)}
              >
                {variant}
              </div>
            ))}
          </div>
        </div>

        <div className="divider"></div>

        <div className="thumbnail-section">
          <h4>PRODUCT IMAGES</h4>
          <div className="thumbnail-gallery">
            {images.map((image, index) => (
              <img
                key={index}
                src={image}
                className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                onClick={() => setCurrentImageIndex(index)}
                alt={`Product view ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="divider"></div>

        <div className="payment-section">
          <h4>PAYMENT OPTIONS (SELECT ONE)</h4>
          <div className="payment-grid">
            <div
              className={`payment-grid-item ${selectedPayment === "one-time" ? "selected" : ""}`}
              onClick={() => setSelectedPayment("one-time")}
            >
              <div className="payment-type">One-time purchase</div>
              <div className="payment-price">$55.88 USD</div>
            </div>
            <div
              className={`payment-grid-item ${selectedPayment === "subscribe" ? "selected" : ""}`}
              onClick={() => setSelectedPayment("subscribe")}
            >
              <div className="payment-type">Subscribe & save 20%</div>
              <div className="payment-price">$44.70 USD</div>
            </div>
          </div>
          <div className="subscription-info">
            <span>What is a subscription?</span>
          </div>
        </div>

        <div className="divider"></div>

        <div className="quantity-section">
          <h4>SELECT QUANTITY</h4>
          <div className="quantity-selector">
            <button className="quantity-btn" onClick={decreaseQuantity}>-</button>
            <span className="quantity-value">{quantity}</span>
            <button className="quantity-btn" onClick={increaseQuantity}>+</button>
          </div>
        </div>

        <div className="button-group">
          <button className="add-to-cart-btn primary-btn" onClick={handleAddToCart}>
            ADD TO CART
          </button>
        </div>

        <div className="bundle-pricing-section">
          <h4 className="bundle-title">Beauty Bundle</h4>
          <div className="bundle-pricing">
            <span className="original-price">$478.75 USD</span>
            <span className="discounted-price">$430.88 USD</span>
          </div>
          <div className="save-percentage">Save 10%</div>
          <button className="add-bundle-btn" onClick={handleAddBundleToCart}>
            ADD BUNDLE TO CART
          </button>
        </div>

        <div className="bundle-section">
          {[
            { img: "/images/cart1.png", title: "UMF 20+", size: "250g" },
            { img: "/images/cart2.png", title: "UMF 24+", size: "250g" },
            { img: "/images/cart3.png", title: "Wooden Spoon", size: null }
          ].map((item, index) => (
            <div key={index} className="bundle-item">
              <img src={item.img} alt={item.title} className="bundle-image" />
              <div className="bundle-details">
                <div className="bundle-title">{item.title}</div>
                {item.size && <div className="bundle-size">{item.size}</div>}
              </div>
            </div>
          ))}
        </div>
        <div className="reward-notice">
          <p>
            <em>Coburdub members earn up to 56 reward points when buy this item. Sign up or log in</em>
          </p>
        </div>

        <div className="divider"></div>
        <div className="delivery-section">
          <h4>DELIVERY</h4>
          <p className="delivery-info">FREE DELIVERY ON ORDERS OVER $30</p>
          <p className="delivery-date">ESTIMATED DELIVERY DATE: Jun 9 - Jun 13</p>
        </div>

        <div className="divider"></div>

        <div className="afterpay-section">
          <h4>AFTER PAY</h4>
          <p className="afterpay-info">
            or 4 interest-free payments of $13.97 with <strong>Afterpay</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Product;