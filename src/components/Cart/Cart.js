import { useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
import "./Cart.css";

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
    } else {
      updateQuantity(itemId, newQuantity);
    }
  };

  const handleContinueShopping = () => {
    navigate("/");
  };

  const handleCheckout = () => {
    clearCart()
    alert("Proceeding to checkout!");
  };

  const shipping = cart.total > 0 ? 5.99 : 0;
  const total = cart.total + shipping;

  return (
    <div className="cart">
      <div className="container">
        <h1>Shopping Cart</h1>

        {cart.items.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty</h2>
            <p>Browse our collection to find something you'll love</p>
            <button className="continue-shopping" onClick={handleContinueShopping}>
              Shop Now
            </button>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items">
              <div className="cart-header">
                <div className="header-product">Product</div>
                <div className="header-quantity">Quantity</div>
                <div className="header-price">Price</div>
                <div className="header-remove"></div>
              </div>

              {cart.items.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="item-product">
                    <img src={item.image} alt={item.name} />
                    <div className="product-details">
                      <h3>{item.name}</h3>
                      {item.size && <p>{item.size}</p>}
                      {item.paymentType === "subscribe" && <p className="subscription-badge">Subscription</p>}
                    </div>
                  </div>

                  <div className="item-quantity">
                    <button
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  <div className="item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>

                  <div className="item-remove">
                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>${cart.total.toFixed(2)}</span>
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <span>${shipping.toFixed(2)}</span>
              </div>

              <div className="summary-row total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button className="checkout-btn" onClick={handleCheckout}>
                Proceed to Checkout
              </button>

              <div className="continue-shopping">
                or <span onClick={handleContinueShopping}>Continue Shopping</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;