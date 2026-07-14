import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./App.css"; // બધી જ સ્ટાઈલ અને મીડિયા કવેરી આમાં જ છે હવે

// --- Images Import ---
import profileImg from "./assets/Vishwash.jpeg";
import certImg from "./assets/Certificate.jpeg";

import img1 from "./assets/Post/Image1.jpeg";
import img2 from "./assets/Post/Image2.jpeg";
import img3 from "./assets/Post/Image3.jpeg";
import img4 from "./assets/Post/Image4.png";
import img5 from "./assets/Post/Image5.jpeg";
import img6 from "./assets/Post/Image6.jpeg";
import img7 from "./assets/Post/Image7.jpg";
import img8 from "./assets/Post/Image8.jpeg";
import img9 from "./assets/Post/Image9.jpeg";
import img10 from "./assets/Post/Image10.jpeg";
import img11 from "./assets/Post/Image11.jpeg";
import img12 from "./assets/Post/Image12.jpeg";
import img13 from "./assets/Post/Image13.jpeg";
import img14 from "./assets/Post/Image14.jpeg";
import img15 from "./assets/Post/Image15.png";

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      offset: 50, // Mobile માટે offset થોડો ઓછો કર્યો છે
      easing: "ease-in-out",
    });
    window.addEventListener("load", AOS.refresh);
    return () => window.removeEventListener("load", AOS.refresh);
  }, []);

  const portfolioImages = [
    img1,
    img2,
    img3,
    img4,
    img5,
    img6,
    img7,
    img8,
    img9,
    img10,
    img11,
    img12,
    img13,
    img14,
    img15,
  ];

  const blogs = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    title: `Digital Marketing Strategy ${i + 1}`,
    description:
      "Learn the best strategies to grow your online business, optimize SEO, and leverage AI in your marketing campaigns.",
    link: "#",
  }));

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === portfolioImages.length - 1 ? 0 : prev + 1,
    );
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === 0 ? portfolioImages.length - 1 : prev - 1,
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, mobile, subject, message } = formData;

    if (!name || !email || !mobile || !message) {
      alert("Please fill in all required fields!");
      return;
    }

    if (mobile.length !== 10) {
      alert("Mobile number must be exactly 10 digits!");
      return;
    }

    const newMessage = {
      id: Date.now(),
      name,
      email,
      mobile,
      subject,
      message,
      date: new Date().toLocaleString(),
    };

    const existingMessages =
      JSON.parse(localStorage.getItem("adminMessages")) || [];
    const updatedMessages = [newMessage, ...existingMessages];

    localStorage.setItem("adminMessages", JSON.stringify(updatedMessages));

    alert("Your message has been sent successfully!");

    setFormData({ name: "", email: "", mobile: "", subject: "", message: "" });
  };

  return (
    <div className="main-wrapper">
      {/* Header */}
      <header className="header">
        <div className="logo">
          Vishwash<span>.</span>
        </div>

        {/* ગેરંટીડ SVG મેનુ આઈકોન (આ ક્યારેય ફેલ નહિ થાય) */}
        <div
          className="menu-icon-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg
            width="35"
            height="35"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </div>

        <nav className={`navbar ${isMenuOpen ? "active" : ""}`}>
          <a href="#home" onClick={() => setIsMenuOpen(false)}>
            Home
          </a>
          <a href="#about" onClick={() => setIsMenuOpen(false)}>
            About
          </a>
          <a href="#services" onClick={() => setIsMenuOpen(false)}>
            Services
          </a>
          <a href="#portfolio" onClick={() => setIsMenuOpen(false)}>
            Portfolio
          </a>
          <a href="#blogs" onClick={() => setIsMenuOpen(false)}>
            Blogs
          </a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>
            Contact
          </a>
        </nav>
      </header>

      {/* Home Section */}
      <section className="home" id="home">
        <div className="home-content" data-aos="fade-right">
          <h3>Hello, I'm</h3>
          <h1>Vishwash Pagdar</h1>
          <h3>
            Digital Marketing <span>Executive</span>
          </h3>
          <p>
            Passionate Digital Marketing Professional with a 5-Month
            Comprehensive Industrial Training & Internship at MDIDM INFOWAY.
            Skilled in SEO, Social Media Marketing, Content Marketing, AI
            Marketing, Analytics, and Brand Promotion.
          </p>
          <div className="social-icons">
            <a
              href="https://www.linkedin.com/in/vishwash-pagdar-51740140b"
              target="_blank"
              rel="noreferrer"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
            <a
              href="https://www.instagram.com/vishhhu__009?igsh=dGJoMzZiZHQzOGJl"
              target="_blank"
              rel="noreferrer"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
          </div>
          <a href="#portfolio" className="btn">
            View Portfolio
          </a>
        </div>

        <div className="home-img" data-aos="fade-left">
          <div className="img-box">
            <img src={profileImg} alt="Vishwash Pagdar" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <h2 className="heading" data-aos="fade-down">
          About <span>Me</span>
        </h2>
        <div className="about-container">
          <div className="about-text" data-aos="fade-right">
            <h3>Certified Digital Marketer</h3>
            <p>
              I recently completed my 5-month training and internship at MDIDM
              from Jan 2026 to May 2026. My journey in digital marketing started
              with a fascination for how brands connect with audiences online.
            </p>
            <p>
              I specialize in creating data-driven marketing strategies,
              optimizing social media presence, and leveraging the latest AI
              trends in marketing. My goal is to help businesses grow their
              online footprint and achieve high ROI.
            </p>
          </div>
          <div className="about-img" data-aos="fade-left">
            <div className="certificate-box">
              <h4>My Certification</h4>
              <img src={certImg} alt="Certificate" className="cert-img" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services">
        <h2 className="heading" data-aos="fade-down">
          My <span>Expertise</span>
        </h2>
        <div className="services-container">
          <div className="service-box" data-aos="flip-left">
            <i className="fa-solid fa-bullhorn"></i>
            <h3>Social Media Marketing</h3>
            <p>
              Building brand awareness and engaging audiences across platforms
              like Instagram, Facebook, and LinkedIn.
            </p>
          </div>
          <div className="service-box" data-aos="flip-up">
            <i className="fa-solid fa-magnifying-glass-chart"></i>
            <h3>SEO & Analytics</h3>
            <p>
              Optimizing websites to rank higher on search engines and analyzing
              data for better decision-making.
            </p>
          </div>
          <div className="service-box" data-aos="flip-right">
            <i className="fa-solid fa-robot"></i>
            <h3>AI in Marketing</h3>
            <p>
              Utilizing generative AI and prompt engineering to create
              high-quality content and automate marketing tasks.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio">
        <h2 className="heading" data-aos="fade-down">
          My <span>Portfolio</span>
        </h2>
        <p className="portfolio-subtext">
          Here are some of the social media creatives and campaigns I have
          designed.
        </p>
        <div className="portfolio-grid">
          {portfolioImages.map((imgSrc, index) => (
            <div
              className="port-box"
              key={index}
              data-aos="zoom-in"
              onClick={() => openLightbox(index)}
            >
              <img src={imgSrc} alt={`Portfolio ${index + 1}`} loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <button className="close-btn" onClick={closeLightbox}>
            &times;
          </button>
          <button className="prev-btn" onClick={prevImage}>
            &#10094;
          </button>
          <img
            src={portfolioImages[currentImageIndex]}
            alt="Fullscreen"
            className="lightbox-img"
          />
          <button className="next-btn" onClick={nextImage}>
            &#10095;
          </button>
        </div>
      )}

      {/* Blogs Section */}
      <section id="blogs">
        <h2 className="heading" data-aos="fade-down">
          My <span>Blogs</span>
        </h2>
        <div className="blog-grid">
          {blogs.map((blog, index) => (
            <div className="blog-card" key={blog.id} data-aos="fade-up">
              <div className="blog-img-placeholder">Blog Image {blog.id}</div>
              <div className="blog-content">
                <h3>{blog.title}</h3>
                <p>{blog.description}</p>
                <a href={blog.link} className="blog-btn">
                  Read More
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <h2 className="heading" data-aos="fade-down">
          Contact <span>Me</span>
        </h2>
        <form onSubmit={handleSubmit} data-aos="zoom-in">
          <div className="input-group">
            <div className="input-box">
              <input
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => {
                  const val = e.target.value.replace(/[^a-zA-Z\s]/g, "");
                  setFormData({ ...formData, name: val });
                }}
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
              />
            </div>
            <div className="input-box">
              <input
                type="tel"
                placeholder="Mobile Number"
                value={formData.mobile}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                  setFormData({ ...formData, mobile: val });
                }}
                required
              />
              <input
                type="text"
                placeholder="Inquiry Subject"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                required
              />
            </div>
          </div>
          <div className="input-group-2">
            <textarea
              cols="30"
              rows="8"
              placeholder="Your Message"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              required
            ></textarea>
            <button type="submit" className="btn">
              Send Message
            </button>
          </div>
        </form>
      </section>

      <footer className="footer">
        <p className="copyright">
          © 2026 Vishwash Pagdar | All Rights Reserved
        </p>
      </footer>
    </div>
  );
};

export default App;
