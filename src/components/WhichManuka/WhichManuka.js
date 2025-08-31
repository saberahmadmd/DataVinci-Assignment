import "./WhichManuka.css";

const WhichManuka = () => {
  const honeyTypes = [
    {
      level: "UMF 5+ | MGO 83+",
      name: "Everyday Wellness",
      description: "Perfect for daily use, adding to food and drinks, and general wellbeing.",
      bestFor: ["Daily consumption", "Sweetening teas & smoothies", "General wellness"]
    },
    {
      level: "UMF 10+ | MGO 263+",
      name: "Active Support",
      description: "Good antibacterial activity for throat soothing and digestive health.",
      bestFor: ["Sore throats", "Digestive health", "Immune support"]
    },
    {
      level: "UMF 15+ | MGO 514+",
      name: "Strong Support",
      description: "Higher antibacterial strength for more targeted wellness support.",
      bestFor: ["Seasonal wellness", "Skin application", "Wound care"]
    },
    {
      level: "UMF 20+ | MGO 829+",
      name: "Advanced Potency",
      description: "High antibacterial activity for targeted therapeutic use.",
      bestFor: ["Serious wellness needs", "Professional recommendations", "Therapeutic use"]
    },
    {
      level: "UMF 24+ | MGO 1122+",
      name: "Premium Strength",
      description: "Exceptional potency for the most demanding wellness requirements.",
      bestFor: ["Maximum potency", "Specialized therapeutic use", "Professional grade"]
    }
  ];

  return (
    <div className="which-manuka">
      <div className="container">
        <h1>Which Manuka Honey is Right For You?</h1>
        <p className="subtitle">Our guide to help you choose the perfect Manuka honey for your needs</p>

        <div className="honey-guide">
          {honeyTypes.map((honey, index) => (
            <div key={index} className="honey-card">
              <div className="honey-header">
                <h3>{honey.level}</h3>
                <h4>{honey.name}</h4>
              </div>
              <p>{honey.description}</p>
              <div className="best-for">
                <h5>Best For:</h5>
                <ul>
                  {honey.bestFor.map((use, i) => (
                    <li key={i}>{use}</li>
                  ))}
                </ul>
              </div>
              <button className="view-products-btn">View Products</button>
            </div>
          ))}
        </div>

        <div className="guide-footer">
          <h2>Still Not Sure?</h2>
          <p>Take our quick quiz to find your perfect match</p>
          <button className="quiz-btn">Take the Quiz</button>
        </div>
      </div>
    </div>
  );
};

export default WhichManuka;