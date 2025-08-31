import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="contact">
      <div className="container">
        <h1>Contact Us</h1>
        <p className="subtitle">We'd love to hear from you! Get in touch with any questions or feedback.</p>

        <div className="contact-content">
          <div className="contact-info">
            <h2>Get In Touch</h2>
            <div className="info-item">
              <div className="info-icon">📧</div>
              <div className="info-details">
                <h3>Email</h3>
                <p>info@nzhoneyco.com</p>
                <p>support@nzhoneyco.com</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">📞</div>
              <div className="info-details">
                <h3>Phone</h3>
                <p>+64 9 123 4567 (NZ)</p>
                <p>+1 888 123 4567 (US)</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">📍</div>
              <div className="info-details">
                <h3>Address</h3>
                <p>123 Honey Lane</p>
                <p>Auckland, New Zealand 1010</p>
              </div>
            </div>

            <div className="business-hours">
              <h3>Business Hours</h3>
              <p>Monday-Friday: 9am-5pm NZST</p>
              <p>Saturday: 10am-2pm NZST</p>
              <p>Sunday: Closed</p>
            </div>
          </div>

          <div className="contact-form">
            <h2>Send Us a Message</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>
        </div>

        <div className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>How should I store my Manuka honey?</h3>
              <p>Store your Manuka honey in a cool, dry place away from direct sunlight. There's no need to refrigerate it - in fact, refrigeration can cause crystallization.</p>
            </div>

            <div className="faq-item">
              <h3>What does UMF rating mean?</h3>
              <p>UMF (Unique Manuka Factor) is a quality trademark and grading system that authenticates and rates the quality of Manuka honey. The higher the UMF rating, the higher the concentration of signature compounds.</p>
            </div>

            <div className="faq-item">
              <h3>How long does shipping take?</h3>
              <p>Domestic NZ orders typically arrive within 2-3 business days. International shipping times vary by destination but generally take 7-14 business days.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;