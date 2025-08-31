import "./Explore.css";

const Explore = () => {
  const exploreTopics = [
    {
      title: "The History of Manuka Honey",
      image: "/images/show1.png",
      description: "Discover the rich history and traditional uses of Manuka honey by the Māori people of New Zealand."
    },
    {
      title: "How Manuka Honey is Made",
      image: "/images/show2.png",
      description: "Learn about the unique process of creating Manuka honey from nectar to jar."
    },
    {
      title: "Health Benefits",
      image: "/images/show3.png",
      description: "Explore the scientific research behind Manuka honey's health benefits."
    },
    {
      title: "Culinary Uses",
      image: "/images/show4.png",
      description: "Get inspired with delicious recipes and creative ways to use Manuka honey in your kitchen."
    },
    {
      title: "Skincare Applications",
      image: "/images/show5.png",
      description: "Learn how Manuka honey can enhance your skincare routine naturally."
    },
    {
      title: "Sustainability Practices",
      image: "/images/show6.png",
      description: "See how we protect New Zealand's environment while producing premium Manuka honey."
    }
  ];

  return (
    <div className="explore">
      <div className="container">
        <h1>Explore the World of Manuka Honey</h1>
        <p className="subtitle">Dive deep into the fascinating story behind New Zealand's most prized honey</p>

        <div className="topics-grid">
          {exploreTopics.map((topic, index) => (
            <div key={index} className="topic-card">
              <div className="topic-image">
                <img src={topic.image} alt={topic.title} />
              </div>
              <div className="topic-content">
                <h3>{topic.title}</h3>
                <p>{topic.description}</p>
                <button className="read-more-btn">Read More</button>
              </div>
            </div>
          ))}
        </div>

        <div className="newsletter-section">
          <h2>Stay Updated</h2>
          <p>Subscribe to our newsletter for the latest stories, recipes, and Manuka honey insights</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Your email address" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explore;