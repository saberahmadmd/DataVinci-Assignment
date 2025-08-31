import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Shop");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const { getCartItemsCount } = useCart();

  const [cartItemsCount, setCartItemsCount] = useState(0);

  useEffect(() => {
    setCartItemsCount(getCartItemsCount());
  }, [getCartItemsCount, location]); 
  
  useEffect(() => {
    const path = location.pathname;
    if (path === "/") {
      setActiveTab("Shop");
    } else if (path === "/product") {
      setActiveTab("Shop");
    } else if (path === "/which-manuka") {
      setActiveTab("Which Manuka is for me?");
    } else if (path === "/explore") {
      setActiveTab("Explore");
    } else if (path === "/about") {
      setActiveTab("About");
    } else if (path === "/rewards") {
      setActiveTab("Rewards");
    } else if (path === "/contact") {
      setActiveTab("Contact");
    } else if (path === "/cart") {
      setActiveTab("Shop");
    } else if (path === "/account") {
      setActiveTab("Shop");
    }
  }, [location]);

  const handleTabClick = (tabName) => {
    setActiveTab(tabName);
    setMenuOpen(false);

    // Navigate to the appropriate route
    switch (tabName) {
      case "Shop":
        navigate("/");
        break;
      case "Which Manuka is for me?":
        navigate("/which-manuka");
        break;
      case "Explore":
        navigate("/explore");
        break;
      case "About":
        navigate("/about");
        break;
      case "Rewards":
        navigate("/rewards");
        break;
      case "Contact":
        navigate("/contact");
        break;
      default:
        navigate("/");
    }
  };

  const handleLogoClick = () => {
    navigate("/");
    setActiveTab("Shop");
    setMenuOpen(false);
  };

  const handleSearchClick = () => {
    setSearchOpen(!searchOpen);
    if (searchOpen && searchQuery) {
      // Perform search action here
      console.log("Searching for:", searchQuery);
      // You can navigate to search results page or filter products
    }
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    // You can add live search functionality here
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery) {
      console.log("Search submitted:", searchQuery);
      // Navigate to search results or perform search
      setSearchOpen(false);
    }
  };

  const handleProfileClick = () => {
    navigate("/account");
    setMenuOpen(false);
  };

  const handleCartClick = () => {
    navigate("/cart");
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      {/* Mobile Hamburger and Logo */}
      <div className="navbar-mobile">
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
        <div className="navbar-logo" onClick={handleLogoClick}>
          <img
            src="/images/mainBrand.png"
            className="mainLogo"
            alt="New Zealand Honey Co."
          />
        </div>
      </div>

      {/* Desktop Logo */}
      <div className="navbar-desktop-logo" onClick={handleLogoClick}>
        <img
          src="/images/mainBrand.png"
          className="desktopLogo"
          alt="New Zealand Honey Co."
        />
      </div>

      {/* Navigation Links */}
      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        {["Which Manuka is for me?", "Shop", "Explore", "About", "Rewards", "Contact"].map((item) => (
          <li
            key={item}
            className={activeTab === item ? "active" : ""}
            onClick={() => handleTabClick(item)}
          >
            {item}
          </li>
        ))}
      </ul>

      {/* Icons */}
      <div className="navbar-right">
        <div className={`search-container ${searchOpen ? "open" : ""}`}>
          {searchOpen && (
            <form onSubmit={handleSearchSubmit} className="search-form">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="search-input"
                autoFocus
              />
              <button type="submit" className="search-submit">
                🔍
              </button>
            </form>
          )}
          <i
            className={`icon search-icon ${searchOpen ? "active" : ""}`}
            onClick={handleSearchClick}
          >
            🔍
          </i>
        </div>
        <i className="icon" onClick={handleProfileClick}>👤</i>
        <div className="cart-icon-container" onClick={handleCartClick}>
          <i className="icon">🛒</i>
          {cartItemsCount > 0 && (
            <span className="cart-badge">{cartItemsCount}</span>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
