import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./App.css";
import "./media.css"

import profileImg from "./assets/Vishwash.jpeg";
import certImg from "./assets/Certificate.jpeg";

import img1 from "./assets/Post/Image1.jpeg";
import img2 from "./assets/Post/Image2.jpeg";
import img3 from "./assets/Post/Image3.jpeg";
import img4 from "./assets/Post/image4.png";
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
      offset: 50,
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

  const blogs = [
    {
      id: 1,
      title: "Full Stack Developer Live Projects",
      description:
        "Choosing a career today is not as simple as it used to be. Students often look for skills that offer long-term opportunities, practical knowledge, and good career growth. One field that continues to attract attention is full stack development. As businesses increasingly depend on websites and web applications, the need for skilled developers is growing faster than ever.",
      link: "https://yourman12.blogspot.com/2026/05/full-stack-developer-live-projects.html",
    },
    {
      id: 2,
      title: "A Complete Guide for Creative Minds",
      description:
        "Graphic design is the art of communicating ideas through visual elements. It combines creativity with strategy to create designs that inform, inspire, and influence people. A graphic designer uses images, colors, fonts, shapes, icons, and layouts to create visuals that deliver a message in an engaging way.",
      link: "https://yourman12.blogspot.com/2026/07/a-complete-guide-for-creative-minds.html",
    },
    {
      id: 3,
      title: "Digital Marketing Course",
      description:
        "Nowadays almost every business is going online. If you look around, even small shops in Jamnagar are trying to get customers through Instagram, Google, and WhatsApp marketing. This is why digital marketing has slowly become a very popular career choice for students and freshers.",
      link: "https://yourman12.blogspot.com/2026/05/digital-marketing-course.html",
    },
    {
      id: 4,
      title: "Best Python with Odoo",
      description:
        "If you are from Jamnagar and thinking about entering the IT field, Python with Odoo is one of those courses that can actually help you start from zero and move towards a job-oriented skill set. These days many companies are using Odoo ERP to manage their daily business work like sales, billing, accounts, inventory, HR and everything in one system. Python is the base language used in Odoo, so learning both together makes a lot of sense.",
      link: "https://yourman12.blogspot.com/2026/05/best-python-with-odoo.html",
    },
    {
      id: 5,
      title: "Best UI/UX Design",
      description:
        "If you Have Ever Used Mobile App and Thought “This Feel  Easy to Use,”  Visited a Website That Looked Clean and Attractive, You Have Already Experienced Good UI/UX Designs. Behind Every Smooth Digital Experience There is a Designer who Understand How People Think and Interact with Technology.",
      link: "https://yourman12.blogspot.com/2026/05/best-uiux-design.html",
    },
    {
      id: 6,
      title: "Best Institute for UI/UX Training",
      description:
        "If you are planning to build a career in web and app design, learning UI/UX design is one of the smartest choices today. Every website and mobile app you use is designed by UI/UX professionals. Because of this high demand, many students in Jamnagar are now looking for the best UI/UX training institutes to start their journey in the IT and design field.",
      link: "https://yourman12.blogspot.com/2026/05/best-institute-for-uiux-training.html",
    },
    {
      id: 7,
      title: "Laravel Training Institute in Beginner.",
      description:
        "If You are Planning To Start Like Careers  web Development, Learning Laravel is One of The Best Decisions you Can Makes. Laravel is  Powerful PHP Framework Used to Build Modern, Secure, and Dynamic Web Application. In Jamnagar Many Training Institute Offer Be MDIDM Infoway ginner-Friendly Laravel Courses that Help Student Step Into the IT Industry With Confidence.",
      link: "https://yourman12.blogspot.com/2026/05/laravel-training-institute-in-beginner.html",
    },
    {
      id: 8,
      title: "Joining a Web Design Institute",
      description:
        "Choosing a career path can feel confusing, especially when there are so many options available today. But one field that continues to grow every year is web design. As businesses move online, the need for attractive and user-friendly websites is increasing rapidly. From local shops to large companies, everyone wants a professional online presence.",
      link: "https://yourman12.blogspot.com/2026/05/joining-web-design-institute.html",
    },
    {
      id: 9,
      title: "Social Media Marketing Training",
      description:
        "In Today’s Digital world, Social Media is No Longer Just a Platform For Sharing Photo and Update. It Has Become one of The Most Powerful Tools For Businesses to Connect With Customers Build Brand Awareness and Increase Sales. From Every Business Now Depends on Platforms Like Instagram, Facebook, LinkedIn, and YouTube to Grow online. This Growing Demands Has Created Exciting Career Opportunities, Making Social Media Marketing (SMM) one of the Most Valuable Skills to Learn.",
      link: "https://yourman12.blogspot.com/2026/05/social-media-marketing-training.html",
    },
    {
      id: 10,
      title: "Web Design Course in Jamnagar",
      description:
        "The Digital World is Growing Rapidly, and Businesses Today Need Attractive Because of This Increasing Demand, web Design has Become One of The Most Popular Skills For Students and Beginners Who Want to Enter The Technology Industry, If you are Planning to Learn a Creative and Career-Focused Skill, Joining a Web Design Course in Jamnagar Can Be an Excellent Starting Point.",
      link: "https://yourman12.blogspot.com/2026/05/web-design-course-in-jamnagar.html",
    },
  ];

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
      <header className="header">
        <div className="logo">
          Vishwash<span>.</span>
        </div>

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
                <a
                  href={blog.link}
                  className="blog-btn"
                  target="_blank"
                  rel="noreferrer"
                >
                  Read More
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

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
