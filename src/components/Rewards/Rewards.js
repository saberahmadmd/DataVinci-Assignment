import { useState } from "react";
import "./Rewards.css";

const Rewards = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [points] = useState(1250);

  const rewards = [
    {
      title: "100 Points",
      description: "$5 off your next purchase",
      points: 100,
      image: "/images/reward1.png"
    },
    {
      title: "250 Points",
      description: "Free shipping on your next order",
      points: 250,
      image: "/images/reward2.png"
    },
    {
      title: "500 Points",
      description: "15% off your entire order",
      points: 500,
      image: "/images/reward3.png"
    },
    {
      title: "1000 Points",
      description: "Free Manuka Honey (125g)",
      points: 1000,
      image: "/images/reward4.png"
    },
    {
      title: "2000 Points",
      description: "Wellness Bundle worth $150",
      points: 2000,
      image: "/images/reward5.png"
    },
    {
      title: "5000 Points",
      description: "New Zealand Honey Experience Tour",
      points: 5000,
      image: "/images/reward6.png"
    }
  ];

  return (
    <div className="rewards">
      <div className="container">
        <h1>Honey Rewards Program</h1>
        <p className="subtitle">Earn points with every purchase and redeem for exclusive rewards</p>

        {!isLoggedIn ? (
          <div className="auth-section">
            <div className="auth-card">
              <h2>Sign In to Your Account</h2>
              <form className="auth-form">
                <input type="email" placeholder="Email Address" />
                <input type="password" placeholder="Password" />
                <button type="button" className="signin-btn">Sign In</button>
              </form>
              <p>Don't have an account? <button className="toggle-auth" onClick={() => setIsLoggedIn(true)}>Join Now</button></p>
            </div>
          </div>
        ) : (
          <>
            <div className="points-balance">
              <h2>Your Points Balance</h2>
              <div className="points-display">{points} points</div>
              <p>Earn 10 points for every $1 spent</p>
            </div>

            <div className="how-it-works">
              <h2>How It Works</h2>
              <div className="steps">
                <div className="step">
                  <div className="step-number">1</div>
                  <h3>Shop</h3>
                  <p>Make purchases both online and in-store</p>
                </div>
                <div className="step">
                  <div className="step-number">2</div>
                  <h3>Earn Points</h3>
                  <p>Collect points with every dollar you spend</p>
                </div>
                <div className="step">
                  <div className="step-number">3</div>
                  <h3>Redeem</h3>
                  <p>Exchange points for exclusive rewards</p>
                </div>
              </div>
            </div>

            <div className="rewards-grid">
              <h2>Available Rewards</h2>
              <div className="rewards-list">
                {rewards.map((reward, index) => (
                  <div key={index} className="reward-card">
                    <div className="reward-image">
                      <img src={reward.image} alt={reward.title} />
                    </div>
                    <div className="reward-details">
                      <h3>{reward.title}</h3>
                      <p>{reward.description}</p>
                      <div className="points-required">{reward.points} points</div>
                      <button
                        className="redeem-btn"
                        disabled={points < reward.points}
                      >
                        {points >= reward.points ? "Redeem Now" : "Need More Points"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Rewards;