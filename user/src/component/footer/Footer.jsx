import React, { useEffect, useState } from "react";
import SubmitButton from "../helpers/SubmitButton";
import { Link, useLocation } from "react-router-dom";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { Form, Button, Row, Col, Card, Container } from "react-bootstrap";
import axios from "axios";
import { buildApiUrl } from "../../utils/apiUrl";
import {
  MdOutlineKeyboardArrowLeft,
  MdOutlineKeyboardArrowRight,
} from "react-icons/md";
import dotsImg from "../../Assets/dots.webp";
import arrowImg from "../../Assets/arrow.webp";
import colanImg from "../../Assets/colum.png";
import maskImage from "../../Assets/maskimage.webp";
import imgHome5 from "../../Assets/imgHome5.webp";
import homeimg2 from "../../Assets/imgHome2.webp";
import imgHome18 from "../../Assets/imgHome18.webp";
import imgHome19 from "../../Assets/imgHome19.png";
import "../footer/footer.css";
import PhoneInput, { isValidPhoneNumber, parsePhoneNumber } from "react-phone-number-input";
import 'react-phone-number-input/style.css';
import indea from "../../Assets/indea.jpg";
import CuratorImg from "../../Assets/Curator.png";
import America from "../../Assets/America.jpg";
import Australia from "../../Assets/Australia.jpg";
const Footer = () => {
  const [faqActiveTab, setFaqActiveTab] = useState("All Questions");
  const [faqOpen, setFaqOpen] = useState(2);
  const faqData = [
    { q: "How do I open an account?", a: "To begin your journey with Traders Hub, click the 'Get Started' button in the navigation. You'll need to provide basic identity verification and complete our curated suitability assessment. The process typically takes less than 10 minutes.", category: "Open Account" },
    { q: "Are my funds secure with Traders hub?", a: "Yes, your funds are held in segregated accounts with top-tier financial institutions and are protected by industry-standard security protocols.", category: "Open Account" },
    { q: "What platforms do you support?", a: "To begin your journey with Traders Hub, click the 'Get Started' button in the navigation. You'll need to provide basic identity verification and complete our curated suitability assessment. The process typically takes less than 10 minutes.", category: "Trading Features" },
    { q: "Do you offer educational resources?", a: "Yes, we offer a comprehensive library of webinars, tutorials, and market analysis to help you grow as a trader.", category: "Explore Markets" },
    { q: "Can I use copy trading or social trading features?", a: "Yes, our platform supports copy trading so you can follow and replicate the strategies of experienced traders.", category: "Trading Features" },
    { q: "What fees or spreads should I expect?", a: "We offer competitive spreads starting from 0.0 pips on major pairs. Full fee schedule is available in your account dashboard.", category: "Explore Markets" },
  ];
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = (title) => setShow(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [formMessage, setFormMessage] = useState({ type: "", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(4);
  const [isHovered, setIsHovered] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [phoneError, setPhoneError] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const handleDoneClick = () => {
    if (typeof window.gtag === "function") {
      window.gtag("event", "form_submission_done", {
        event_category: "Contact Form",
        event_label: "Done Button Clicked",
      });
    }
    if (window.dataLayer) {
      window.dataLayer.push({
        event: "form_submission_done",
        event_category: "Contact Form",
        event_label: "Done Button Clicked",
      });
    }
    setShowSuccessModal(false);
  };
  const location = useLocation();
  const getPhoneHint = () => {
    if (!formData.phone) return;
    try {
      const phoneNumber = parsePhoneNumber(formData.phone);
      if (!phoneNumber) return null;
      const country = phoneNumber.country;
      const national = phoneNumber.nationalNumber;
      if (country === "IN") return national.length < 10 ? "10 digits required" : null;
      if (country === "US") return national.length < 10 ? "10 digits required" : null;
      if (country === "AU") return national.length < 9 ? "9-10 digits" : null;
    } catch (e) { }
    return null;
  };
  const validatePhone = () => {
    if (!formData.phone) {
      setPhoneError("Phone number is required");
      return false;
    }
    if (!isValidPhoneNumber(formData.phone)) {
      setPhoneError("Please enter a valid phone number");
      return false;
    }
    setPhoneError("");
    return true;
  };
  const testimonials = [
    {
      name: "Vineet Verma",
      text: "RowthTech managed every challenge effectively without impacting timelines or quality. Their leadership and dedication ensured smooth execution of our marquee project. The team’s efforts played a key role in our recent success.",
      stars: 5,
    },
    {
      name: "Sophie Reynolds",
      text: "The RowthTech team turned our complex requirements into a scalable and efficient system. Their problem-solving skills and attention to detail have greatly improved our operations and user experience.",
      stars: 5,
    },
    {
      name: "Vishal Gupta",
      text: "RowthTech developers deliver excellent results on time and tailored to our needs. Their technical expertise and professionalism impressed us. We would gladly collaborate again and recommend their services to others.",
      stars: 5,
    },

    {
      name: "David Mitchell",
      text: "Partnering with RowthTech has been a turning point for our business. Their proactive communication, deep technical know-how, and commitment to results have made them an invaluable partner.",
      stars: 5,
    },
    {
      name: "Mudit Mathur",
      text: "RowthTech fulfilled our requirements proactively and within schedule. The quality of work exceeded expectations, making them a trusted partner. We consider them an integral part of the Easygov family.",
      stars: 5,
    },

    {
      name: "Emily Carter",
      text: "We rely on RowthTech for our most critical development projects. They don’t just deliver software, they deliver solutions that strengthen our business and drive measurable success.",
      stars: 5,
    },
    {
      name: "Rajesh Kumar",
      text: "RowthTech's innovative approach and technical excellence have transformed our business operations. Their team consistently delivers high-quality solutions that exceed our expectations.",
      stars: 5,
    },
    {
      name: "Sarah Johnson",
      text: "Working with RowthTech has been exceptional. Their expertise in modern technologies and commitment to delivering results on time makes them our preferred partner.",
      stars: 5,
    },
  ];
  const duplicatedTestimonials = [...testimonials, ...testimonials];
  const handlePrev = () => setCurrentIndex(prev => prev - 1);
  const handleNext = () => setCurrentIndex(prev => prev + 1);
  useEffect(() => {
    if (currentIndex >= testimonials.length) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(0);
        setTimeout(() => setIsTransitioning(true), 50);
      }, 300);
    } else if (currentIndex < 0) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(testimonials.length - 1);
        setTimeout(() => setIsTransitioning(true), 50);
      }, 300);
    }
  }, [currentIndex, testimonials.length]);
  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormMessage({ type: "error", text: "Please enter a valid email." });
      setTimeout(() => setFormMessage({ type: "", text: "" }), 5000);
      return;
    }
    if (!validatePhone()) {
      setFormMessage({ type: "error", text: phoneError });
      setTimeout(() => setFormMessage({ type: "", text: "" }), 5000);
      return;
    }
    setIsSubmitting(true);
    try {
      const response = await axios.post(
        buildApiUrl("sendmail"),
        formData
      );
      if (response.status === 200) {
        if (typeof window.gtag === "function") {
          window.gtag("event", "form_submission", {
            event_category: "Contact Form",
            event_label: "Submit Now Clicked",
          });
        }
        if (window.dataLayer) {
          window.dataLayer.push({
            event: "form_submission",
            event_category: "Contact Form",
            event_label: "Submit Now Clicked",
          });
        }
        setFormData({ name: "", email: "", phone: "", message: "" });
        setPhoneError("");
        setShowSuccessModal(true);
      } else {
        setFormMessage({ type: "error", text: "Something went wrong." });
      }
    } catch (error) {
      setFormMessage({ type: "error", text: "Failed to send message." });
    } finally {
      setIsSubmitting(false);
    }
    setTimeout(() => setFormMessage({ type: "", text: "" }), 5000);
  };
  useEffect(() => {
    if (isHovered) return;
    const autoplay = setInterval(() => setCurrentIndex(prev => prev + 1), 3000);
    return () => clearInterval(autoplay);
  }, [isHovered]);
  useEffect(() => {
    const handleResize = () => {
      setCardsPerPage(window.innerWidth < 1200 ? 1 : 8);
      setIsMobile(window.innerWidth < 1200);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  useEffect(() => {
    const hash = location.hash;
    const searchParams = new URLSearchParams(location.search);
    const scrollTarget = hash ? hash.substring(1) : searchParams.get("scroll");
    if (scrollTarget) {
      const element = document.getElementById(scrollTarget);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);
  if (isMobile && location.pathname === "/cost-estimation") return null;
  return (
    <>
      {/* Success Popup Modal */}
      {showSuccessModal && (
        <div
          style={{
            position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
            backgroundColor: "rgba(0,4,28,0.6)", zIndex: 9999,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
          onClick={() => setShowSuccessModal(false)}
        >
          <div
            style={{
              backgroundColor: "#fff", borderRadius: "16px", padding: "48px 36px 40px",
              maxWidth: "440px", width: "90%", textAlign: "center", position: "relative",
              boxShadow: "0 16px 48px rgba(0,4,28,0.22)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close X */}
            <button
              onClick={handleDoneClick}
              style={{
                position: "absolute", top: "14px", right: "16px",
                background: "none", border: "none", fontSize: "20px",
                color: "#9B9FB3", cursor: "pointer", lineHeight: 1,
              }}
              aria-label="Close"
            >✕</button>

            {/* Icon */}
            <div style={{
              width: "72px", height: "72px", borderRadius: "50%",
              backgroundColor: "rgba(78, 192, 103, 0.1)", display: "flex",
              alignItems: "center", justifyContent: "center", margin: "0 auto 20px",
            }}>
              <div style={{
                width: "52px", height: "52px", borderRadius: "50%",
                backgroundColor: "#42ca36", display: "flex",
                alignItems: "center", justifyContent: "center",
              }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12.5l4.5 4.5 9.5-10" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            <h5 style={{ color: "#060E41", fontWeight: 700, fontSize: "20px", marginBottom: "10px" }}>
              Message Sent Successfully!
            </h5>
            <p style={{ color: "#777984", fontSize: "14px", marginBottom: "28px", lineHeight: "1.6" }}>
              Thank you for reaching out.<br />We'll get back to you shortly.
            </p>

           
          </div>
        </div>
      )}
      {/* FAQ Section */}
      {location.pathname !== "/cost-estimation" && (
        <div className="container my-md-5 my-4 mb-3 d-none">
          <div className="w-100 row mx-auto justify-content-center">
            {/* Left */}
            <div className="faq-left col-md-4 col-12 mb-4 mb-md-0 d-flex align-content-between flex-wrap">
              <div className="w-100">
                <span className="faq-badge" style={{background:"#E1E6E7"}}><i className="bi bi-bar-chart-fill me-1"></i> FAQs</span>
                <h2 className="faq-heading">FAQ</h2>
              </div>
              <div className="faq-need-help px-5 py-4">
                <img src={CuratorImg} alt="Curator" className="faq-avatar" />
                <p className="faq-need-title text-dark" style={{fontSize:"20px"}}>Need help?</p>
                <p className="faq-need-sub text-dark" style={{fontSize:"14px"}}>Our curation specialists are available to guide your trading journey.</p>
                <button className="faq-contact-btn rounded-pill" onClick={() => handleShow("Contact Us")}>Contact Us</button>
              </div>
            </div>
            {/* Right */}
            <div className="faq-right col-md-8 col-12">
              <div className="faq-tabs">
                {["All Questions", "Open Account", "Explore Markets", "Trading Features"].map((tab) => (
                  <button
                    key={tab}
                    className={`faq-tab-btn${faqActiveTab === tab ? " active" : ""}`}
                    onClick={() => setFaqActiveTab(tab)}
                  >
                    {tab === "All Questions" && <i className="bi bi-list-ul me-1"></i>}
                    {tab === "Open Account" && <i className="bi bi-person-plus me-1"></i>}
                    {tab === "Explore Markets" && <i className="bi bi-graph-up me-1"></i>}
                    {tab === "Trading Features" && <i className="bi bi-lightning me-1"></i>}
                    {tab}
                  </button>
                ))}
              </div>
              <div className="faq-accordion">
                {faqData
                  .filter(f => faqActiveTab === "All Questions" || f.category === faqActiveTab)
                  .map((item, i) => (
                    <div key={i} className={`faq-item${faqOpen === i ? " open" : ""}`}>
                      <button className="faq-question" onClick={() => setFaqOpen(faqOpen === i ? null : i)}>
                        <span>{item.q}</span>
                        <span className="faq-icon">{faqOpen === i ? "−" : "+"}</span>
                      </button>
                      {faqOpen === i && <div className="faq-answer">{item.a}</div>}
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Testimonial Section */}
      {location.pathname !== "/cost-estimation" && ( 
        <div
          className="testimonial-section py-md-5 py-4 px-md-0 position-relative"
          style={{ backgroundColor: "white" }}
        >
          <div className="container px-md-0 position-relative">
            <img
              src={dotsImg}
              alt="Decorative dots"
              className="dotsimages d-lg-block col-md-none d-none"
              style={{
                position: "absolute",
                width: "12.5rem",
                top: "0", // relative to testimonial-section
                left: "0",
                transform: "translate(14.6rem, -3rem)",
                zIndex: 0, // keeps it behind text/cards
                pointerEvents: "none", // ensures it doesn’t block clicks
              }}
            />{" "}
            <Col lg={12} className="mb-4">
              <div className="col-12 text-start d-flex align-items-center justify-content-center ">
                <p className="mb-0 add_orange_Color d-flex align-items-center">
                  <i className="bi bi-arrow-right fs-2 me-2"></i>
                  Testimonials
                </p>

              </div>
              <div className="col-lg-5 col-md-8 col-12 mx-auto text-start my-md-3 my-2">
                <h2 className="mb-0 add_font_head_card text-center">
                  What Our Customers Say
                </h2>
                <p className="mb-0 text-center">
                  Discover how RowthTech helps businesses succeed through
                  innovative solutions and exceptional service.
                </p>
              </div>
            </Col>
            <Col
              md={12}
              xs={12}
              className="d-flex justify-content-center align-items-center"
            >
              <div className="d-flex col-12 justify-content-between align-items-center position-relative flex-md-row flex-column">
                {/* ==== Left Button ==== */}
                <Button
                  onClick={handlePrev}
                  disabled={false}
                  className="border-0 shadow-none p-3 d-none d-md-flex align-items-center justify-content-center position-absolute"
                  style={{
                    left: "0",
                    transform: "translate(-40px, 0)",
                    zIndex: 10,
                    backgroundColor: "white",
                    height: "100%",
                  }}
                  aria-label="Previous testimonial"
                >
                  <MdOutlineKeyboardArrowLeft
                    className="fw-bold"
                    style={{ color: "#212121", width: "25px", height: "25px" }}
                  />
                </Button>
                {/* ==== Carousel Container ==== */}
                <div
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  className="carousel-container w-100 d-flex align-items-center justify-content-center"
                  style={{ padding: "50px 20px 0px 20px" }}
                >
                  <div
                    className="carousel-slider"
                    style={{
                      display: "flex",
                      transform: `translateX(-${(100 / cardsPerPage) * currentIndex}%)`,
                      transition: isTransitioning
                        ? "transform 0.3s ease-in-out"
                        : "none",
                      width: `${(duplicatedTestimonials.length * 100) / cardsPerPage}%`,
                    }}
                  >
                    {duplicatedTestimonials.map((card, index) => (
                      <div
                        key={index}
                        className="carousel-card px-2 mx-0 d-flex flex-column align-items-center"
                        style={{
                          flex: `0 0 ${100 / cardsPerPage}%`,
                          padding: "0 0.5rem",
                          transition: "all 0.3s ease",
                          minWidth: 0,
                        }}
                      >
                        <div className="col-12 mb-3">
                          <Card
                            className="testimonial-card testimonial-hover-effect text-center h-100 p-3 d-flex flex-column justify-content-start align-items-center border-0 position-relative"
                            style={{
                              borderRadius: "14px",
                              width: "100%",
                              minHeight: "340px",
                              border: "1px solid rgba(74, 118, 82, 0.1)",
                              boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px",
                            }}
                          >
                            <div
                              className="card-icon-top shadow-sm d-flex justify-content-center align-items-center position-absolute"
                              style={{
                                top: "-30px",
                                width: "70px",
                                height: "70px",
                                borderRadius: "50%",
                                backgroundColor: "#fff",
                                border: "1px solid rgba(74, 118, 82, 0.1)",
                              }}
                            >
                              <img
                                style={{
                                  width: "60%",
                                  height: "60%",
                                  objectFit: "contain",
                                }}
                                src={colanImg}
                                alt="Quote icon"
                              />
                            </div>
                            <Card.Body className="d-flex flex-column col-12 justify-content-between h-100 pt-5 pb-3 px-2">
                              <div>
                                <Card.Title
                                  className="fw-semibold mb-3"
                                  style={{
                                    color: "#060E41",
                                    fontSize: "1.1rem",
                                  }}
                                >
                                  {card.name}
                                </Card.Title>
                                <Card.Text
                                  style={{
                                    fontSize: "0.9rem",
                                    textAlign: "justify",
                                  }}
                                >
                                  {card.text}
                                </Card.Text>
                              </div>
                              <div className="mt-auto">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <span
                                    key={i}
                                    style={{
                                      fontSize: "1.2rem",
                                      color: i < card.stars ? "#F38B19" : "#e0e0e0",
                                      margin: "0 2px",
                                    }}
                                  >
                                    &#9733;
                                  </span>
                                ))}
                              </div>
                            </Card.Body>
                          </Card>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* ==== Right Button ==== */}
                <Button
                  onClick={handleNext}
                  disabled={false}
                  className="border-0 shadow-none p-3 d-none d-md-flex align-items-center justify-content-center position-absolute"
                  style={{
                    right: "0",
                    transform: "translate(40px, 0)",
                    zIndex: 10,
                    backgroundColor: "white",
                    height: "100%",
                  }}
                  aria-label="Next testimonial"
                >
                  <MdOutlineKeyboardArrowRight
                    style={{ color: "#212121", width: "25px", height: "25px" }}
                  />
                </Button>
              </div>
            </Col>
            <div className="d-flex d-md-none justify-content-center gap-3 mt-0">
              <button
                className="btn btn-light shadow-sm rounded-circle d-flex align-items-center justify-content-center shadow-none"
                onClick={handlePrev}
                disabled={false}
                style={{ border: "0px", backgroundColor: "transparent" }}
                aria-label="Previous testimonial"
              >
                <MdOutlineKeyboardArrowLeft
                  className="fw-bold"
                  style={{ color: "#9B9FB3", width: "25px", height: "25px" }}
                />
              </button>
              <button
                className="btn btn-light shadow-sm rounded-circle d-flex align-items-center justify-content-center shadow-none"
                disabled={false}
                onClick={handleNext}
                style={{ border: "0px", backgroundColor: "transparent" }}
                aria-label="Next testimonial"
              >
                <MdOutlineKeyboardArrowRight
                  style={{ color: "#9B9FB3", width: "25px", height: "25px" }}
                />
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Contact Section */}
      {location.pathname !== "/cost-estimation" && (
        <section className="py-md-5 py-4 add_second_bg_image" id="contactUs-form">
          <Container>
            <Row className="align-items-center mx-auto">
              <Col md={12} lg={6} className="mb-0 mb-md-0">
                <div className="col-12 text-start d-flex align-items-center justify-start px-2 px-md-0">
                  <p className="mb-0 add_orange_Color d-flex align-items-center" style={{ color: "#4755A6" }}>
                    <i className="bi bi-arrow-right me-2 fs-2 mb-0"></i> Contact Us
                  </p>
                </div>
                <div className="col-12 text-start my-md-3 mb-md-5 mt-2 pb-3 pb-md-0 px-2 px-md-0">
                  <h3 className="mb-0 add_font_head_card text-start" style={{ color: "#060E41" }}>
                    Turn Ideas into Reality with Tech Experts
                  </h3>
                </div>
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <div className="col-md-6 col-12 mb-3">
                      <Form.Group controlId="formName">
                        {/* <Form.Label>Name</Form.Label> */}
                        <Form.Control className="custom_control py-2" placeholder="Your name here" value={formData.name} onChange={handleChange("name")}
                          style={{ fontSize: "16px", color: formData.name ? "black" : "#777984", height: isMobile ? "45px" : "62px" }} required />
                      </Form.Group>
                    </div>
                    <div className="col-md-6 col-12 mb-3">
                      <Form.Group controlId="formEmail">
                        {/* <Form.Label>Email</Form.Label> */}
                        <Form.Control className="custom_control py-2" type="email" placeholder="Your email here" value={formData.email} onChange={handleChange("email")}
                          style={{ fontSize: "16px", color: formData.email ? "black" : "#777984", height: isMobile ? "45px" : "62px" }} required />
                      </Form.Group>
                    </div>
                  </Row>
                  <Row className="mb-3">
                    <Col>
                      <Form.Group controlId="formPhone">
                        {/* <Form.Label>Phone</Form.Label> */}
                        <PhoneInput
                          international
                          defaultCountry="IN"
                          countryCallingCodeEditable={false}
                          value={formData.phone}
                          onChange={(value) => {
                            setFormData({ ...formData, phone: value || "" });
                            setPhoneError(""); // रीसेट
                          }}
                          placeholder="Enter phone number"
                          className="custom_control px-3"
                          style={{ fontSize: "16px", color: formData.phone ? "black" : "#777984", height: isMobile ? "45px" : "62px" }}
                        />
                        {phoneError && (
                          <div className="text-danger mt-1" style={{ fontSize: "14px" }}>{phoneError}</div>
                        )}
                        <div className="text-muted" style={{ fontSize: "12px", marginTop: "4px" }}>
                          {getPhoneHint()}
                        </div>
                      </Form.Group>
                    </Col>
                  </Row>

                  <Row className="mb-3">
                    <Col>
                      <Form.Group controlId="formMessage">
                        {/* <Form.Label>Message</Form.Label> */}
                        <Form.Control className="custom_control py-2" as="textarea" rows={4} placeholder="Your message here" value={formData.message} onChange={handleChange("message")}
                          style={{ fontSize: "16px", color: formData.message ? "black" : "#777984" }} required />
                      </Form.Group>
                    </Col>
                  </Row>

                  <div className="d-flex justify-content-center mt-4 px-2 px-md-0 col-12">
                    <SubmitButton isSubmitting={isSubmitting} />
                  </div>
                  {formMessage.text && (
                    <div className={`mt-3 text-center ${formMessage.type === "success" ? "text-success" : "text-danger"}`}>
                      {formMessage.text}
                    </div>
                  )}
                </Form>
              </Col>
              <Col md={6} className="d-flex justify-content-end d-md-none d-lg-block d-none ps-md-5">
                <img src={maskImage} alt="Contact" className="img-fluid ps-md-5" style={{ maxHeight: "645px", borderRadius: "1rem", objectFit: "cover" }} />
              </Col>
            </Row>
          </Container>
        </section>
      )}

      {/* Footer */}
      <footer
        className="pt-md-5 pb-md-0 py-4"
        style={{ backgroundColor: "#FFFF", fontSize: "14px", color: "#000" }}
      >
        <Container>
          <Row className="text-center text-md-start mb-4">
            <Col xs={12} className="px-0">
              <h4 className=" footer-header" style={{ color: "#060E41 !important" }}>
                Ready to transform your business?
                <Link
                  to="#contactUs-form"
                  className="ms-1"
                  style={{ color: "#060E41", textDecoration: "underline" }}
                >
                  Let’s Connect!
                </Link>
              </h4>
            </Col>
          </Row>
          <Row className="align-items-start text-center text-md-start mt-md-5 mt-0">
            <Col md={12} lg={8} className="px-2 px-md-0">
              <Row className="text-center text-md-start align-items-start gy-3 px-4 px-md-0">
                <Col md={4} className="">
                  <div className="d-flex align-items-center justify-content-start justify-content-md-start">
                    <div
                      style={{
                        backgroundColor: "#494EA4",
                        color: "#fff",
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "16px",
                      }}
                      className="me-2"
                    >
                      <FaPhoneAlt />
                    </div>
                    <Link
                      className="text-decoration-none"
                      to="tel:+919592226666"
                      aria-label="Call us"
                    >
                      <span className="add_font_footer_para fw-semibold">
                        +91 95922 26666
                      </span>
                    </Link>
                  </div>


                </Col>
                <Col md={4}>
                  <div className="d-flex align-items-center justify-content-start   justify-content-md-start">
                    <div
                      style={{
                        backgroundColor: "#494EA4",
                        color: "#fff",
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "16px",
                      }}
                    >
                      <FaEnvelope />
                    </div>
                    <Link
                      className="text-decoration-none ms-2 col_imp"
                      to="mailto:hello@rowthtech.com"
                      aria-label="Email us"
                    >
                      <span className="add_font_footer_para fw-medium">
                        hello@rowthtech.com
                      </span>
                    </Link>
                  </div>


                </Col>

                <Col md={4}>

                </Col>

              </Row>
              <Row className="text-center text-md-start align-items-start gy-3 px-4 mt-md-2 mt-1 px-md-0">
                <Col md={4} className="">

                  <span className="add_font_footer_para fw-medium text-start">
                    <div className="text-decoration-none text-dark d-flex mb-2">
                      <img src={indea} className="flag-w me-2 " alt="" />
                      Plot No 24, Industrial Area Phase 1, Chandigarh, 160002
                    </div>
                  </span>

                </Col>
                <Col md={4}>


                  <span className="add_font_footer_para fw-medium text-start">


                    <div className="text-decoration-none text-dark d-flex mb-2 ">
                      <img src={America} className="flag-w me-2 " alt="" />
                      30799 Pinetree Rd., #432, Pepper Pike OH 44124, United States of America (USA)
                    </div>

                  </span>
                </Col>

                <Col md={4}>
                  <div className="d-flex align-items-start justify-content-start justify-content-md-start">
                    <span className="add_font_footer_para fw-medium text-start">
                      <div className="text-decoration-none text-dark d-flex mb-2">
                        <img src={Australia} className="flag-w me-2 " alt="" />
                        Level 3, 478 George Street, Sydney 2000, Australia
                      </div>
                      <br />
                      <br />
                    </span>
                  </div>
                </Col>
              </Row>
            </Col>
            <div className="col-md-12 col-lg-4 d-flex justify-content-center justify-content-md-center justify-content-lg-end gap-5 mt-0 mt-md-0 mb-2">
              <div>
                <div className="row  justify-content-center">
                  <div className="col-auto ps-lg-5 ms-lg-4 ms-xl-1 ps-xl-1 text-align-right">
                    <Link
                      className="d-block text-decoration-none text-dark add_font_social"
                      target="_blank"
                      to="https://www.facebook.com/RowthTech"
                      aria-label="Visit our Facebook page"
                    >
                      {/* <img
                        className="social_img"
                        src={imgHome18}
                        alt="Facebook logo"
                      /> */}
                      Facebook
                    </Link>
                  </div>
                  <div className="col-auto ps-lg-5 ms-lg-4 ps-xl-1 ms-xl-2">
                    <Link
                      className="d-block text-decoration-none text-dark add_font_social"
                      target="_blank"
                      to="https://www.instagram.com/rowthtech/"
                      aria-label="Visit our Instagram page"
                    >
                      {/* <img
                        className="social_img"
                        src={imgHome5}
                        alt="Instagram logo"
                      /> */}
                      Instagram
                    </Link>
                  </div>
                  <div className="col-auto ps-lg-5 ms-lg-4 ps-xl-1 ms-xl-2">
                    <Link
                      className="d-block text-decoration-none text-dark add_font_social"
                      target="_blank"
                      to="https://www.linkedin.com/company/rowth-tech/?originalSubdomain=in"
                      aria-label="Visit our Linkedin page"
                    >
                      {/* <img
                        className="social_img"
                        src={imgHome19}b    
                        alt="linkedin logo"
                      /> */}
                      LinkedIn                                                                                       
                    </Link>
                  </div>
                  <div className="col-auto ps-lg-5 ms-lg-4 ps-xl-1 ms-xl-2">
                    <Link                        src={imgHome19}

                      className="d-block text-decoration-none text-dark add_font_social"
                      to="#"
                      aria-label="Visit our LinkedIn page"
                    >
                      {/* <img
                        className="social_img"
                        src={homeimg2}
                        alt="LinkedIn logo"
                      /> */}
                      Twitter 
                    </Link>
                  </div>
                </div>
                <div className="row mt-md-4 mt-0">
                  <div className="col-auto d-none d-md-block px-4 px-xl-1 me-3">
                    <Link to="/PrivacyPolicy" className="text-decoration-none">
                      <p className="m-0 copy_link">Privacy Policy</p>
                    </Link>
                  </div>
                  <div className="col-auto d-none d-md-block px-4 px-xl-1 me-3">
                    <Link to="/Cookies" className="text-decoration-none">
                      <p className="m-0 copy_link">Manage Cookies</p>
                    </Link>
                  </div>
                  <div className="col-auto d-none d-md-block m-0 p-0 me-3">
                    <Link className="text-decoration-none" to="#">
                      <p className="m-0 copy_link">Sitemap</p>
                    </Link>
                  </div>
                  <div className="col-auto d-none d-md-block m-0 p-0">
                    <Link className="text-decoration-none" to="/blog">
                      <p className="m-0 copy_link">Blog</p>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Row>
        </Container>
      </footer>
      <div className="copyright py-md-3 py-3 d-flex align-items-center justify-content-center bg-white border-top">
        <span className="copyright varten: test add_font_social">
          © {new Date().getFullYear()} RowthTech | All Rights Reserved.
        </span>
      </div>

    </>
  );
};

export default Footer;
