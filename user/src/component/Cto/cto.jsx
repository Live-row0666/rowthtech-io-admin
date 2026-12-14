import React, { useEffect, useState, useRef } from "react";
import SubmitButton from "../helpers/SubmitButton";
import "./cto.css";
import { Form, Modal, Container, Row, Col } from 'react-bootstrap';
import PhoneInput, { isValidPhoneNumber, parsePhoneNumber } from "react-phone-number-input";
import 'react-phone-number-input/style.css';
import calculatorImg from "../../Assets/calculator.webp";
import bottomCircleImg from "../../Assets/bottomcircle.webp";
import box from "../../Assets/box.webp"
import calender from "../../Assets/calender2.png"
import maskImage from "../../Assets/maskimage.webp";
import arrowImg from "../../Assets/arrow.webp";
import { ImArrowUpRight2 } from "react-icons/im";
import { Helmet } from "react-helmet-async";
import axios from "axios";
import { buildApiUrl } from "../../utils/apiUrl";
import bannermen from "../../Assets/bannermen2.webp"
import ctoservice from "../../Assets/ctoservice.webp"
import startup from "../../Assets/startup.png"
import ideas from "../../Assets/ideas.png"
import products from "../../Assets/products.png"
import sideimg from "../../Assets/sideimg.png"
import caas from "../../Assets/caas.png"
import savecost from "../../Assets/savecost.png"
import Professional from "../../Assets/Professional.png"
import payperuse from "../../Assets/payperuse.png"
import Increase from "../../Assets/Increase.png"
import Reduce from "../../Assets/Reduce.png"
import Get from "../../Assets/Get.png"


const Cto = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const servicesData = [
    {
      title: "Startups",
      description:
        "Early-stage startups accelerate product development, make key tech decisions, and build scalable MVPs without a full-time CTO.",
      image: startup,
    },
    {
      title: "Innovators & Visionaries",
      description:
        "Teams with unique or experimental ideas needing expert CTO insights to bring fresh perspectives and ensure technical feasibility.",
      image: ideas,
    },
    {
      title: "Innovative Enterprises",
      description:
        "Mid-to-large companies need expert senior guidance to successfully drive innovation, digital transformation, and complex launches.",
      image: products,
    },
  ];
  useEffect(() => {
    if (window.innerWidth >= 280 && window.innerWidth <= 768) {
      setShowHide(false);
    }
  }, [window.innerWidth]);
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 5000,
    appendDots: dots => (
      <div
        style={{
          position: "relative",
          bottom: "-10px",
          display: "flex",
          justifyContent: "center",
          padding: "0px",
          margin: "0px",
        }}
      >
        <ul style={{ margin: "0px", display: "flex", gap: "8px" }}> {dots} </ul>
      </div>
    ),
    customPaging: i => (
      <div
        style={{
          width: "10px",
          height: "10px",
          borderRadius: "50%",
          background: "#ccc",
          transition: "all 0.3s ease",
        }}
      ></div>
    ),
  };
  const sliderRef = useRef(null);
  const [showHide, setShowHide] = useState(true);
  const [show, setShow] = useState(false);
  const [selectedTitle, setSelectedTitle] = useState("Contact Us");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [formMessage, setFormMessage] = useState({ text: "", type: "" });
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = (title) => {
    setSelectedTitle(title);
    setShow(true);
  };
  const [phoneError, setPhoneError] = useState("");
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
  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };
  const handlePhoneChange = (value) => {
    setFormData({ ...formData, phone: value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormMessage({ type: "error", text: "Please enter a valid email address." });
      setTimeout(() => setFormMessage({ type: "", text: "" }), 5000);
      return;
    }
    if (!validatePhone()) return;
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
        handleClose();
        setShowSuccessModal(true);
      } else {
        setFormMessage({ type: "error", text: "Something went wrong. Please try again." });
      }
    } catch (error) {
      setFormMessage({ type: "error", text: "An error occurred while sending your message." });
    } finally {
      setIsSubmitting(false);
    }
    setTimeout(() => setFormMessage({ type: "", text: "" }), 5000);
  };
  return (
    <>
      <Helmet>
        <title>Virtual CTO Services | Technology Strategy| RowthTech</title>
        <meta name="description" content="RowthTech delivers on-demand CTO services for startups and businesses, helping plan tech architecture, product strategy, and scalable software development." />

         {/* Open Graph Tags */}
        <meta property="og:title" content="Virtual CTO Services | Technology Strategy| RowthTech" />
        <meta
          property="og:description"
          content="RowthTech delivers on-demand CTO services for startups and businesses, helping plan tech architecture, product strategy, and scalable software development."
        />
        <meta property="og:image" content="https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png" />
      </Helmet>
      <div className="bg-light">
        {/* === Hero Section === */}
        <div style={{ backgroundColor: "#f3f3f3" }} className="pb-md-0 pb-0 add_border_radius_first rounded-0">
          <div className=" cto_banner d-lg-block d-md-none d-none">
            {/* Centered Banner Content */}
            <div className="container  ">
              <div className="row align-items-center mt-md-5 mt-lg-0 mt-0 pt-5 px-3">
                <div className="col-md-6 pt-md-0 pt-3 text-center text-md-start">
                  <h1 className="banner-title fw-bold">
                    CTO <span className="fw-normal">
                      as a Service</span>
                  </h1>
                  <p className="banner-subtitle mt-md-0 mb-md-4 my-lg-4 my-3">Accelerate your tech journey with our CTO as a Service expert guidance for product strategy, tech roadmap, and team scaling without a full-time CTO.
                    <br /><br />
                    <p className="mb-0 fw-semibold">
                      Turn Ideas into Impact. Start Scaling with Purpose
                    </p>
                  </p>
                  <div className="col-md-auto col-12 d-flex align-items-center justify-content-md-start justify-content-center mt-3 mt-md-0 mt-lg-5">
                    <div className="row">
                      <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                        onClick={() => handleShow("Discuss a project")}
                      >
                        <button
                          className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill"
                        >
                          Discuss a project
                        </button>
                        <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                          <ImArrowUpRight2 className="fw-bold arrow_icon" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6 position-relative d-flex justify-content-md-end justify-content-center">
                  <div className="image-bg position-absolute rounded"></div>
                  <img src={bannermen} alt="Rowthtech CTO" className=" position-relative w-75 z-2 rounded mt-5" />
                </div></div>
            </div>
          </div>
          <div className=" d-lg-none d-md-block d-block">
            {/* Centered Banner Content */}
            <div className=" top-0 w-100  px-0">
              <div className="row align-items-center mt-md-0 mt-0 pt-md-0 pt-0 px-0 mx-auto">
                <div className="col-md-12 col-lg-6 cto_banner2 pt-md-0 pt-3 text-start pt-5 pb-4 d-flex align-items-center ">
                 <div>
                   <p className="banner-title pt-md-0 pt-5 px-4">
                    CTO as a Service
                  </p>
                  <div className="col-md-auto col-12 d-flex align-items-center justify-content-start">
                    <div className="row">
                      <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                        onClick={() => handleShow("Discuss a project")}
                      >
                        <button
                          className="ps-3 add_btn_format  fw-semibold py-2 rounded-pill ms-4"
                        >
                          Discuss a project
                        </button>
                        <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                          <ImArrowUpRight2 className="fw-bold arrow_icon" />
                        </div>
                      </div>
                    </div>
                  </div>
                 </div>
                </div>
                <div className="col-lg-6 col-md-6 position-relative d-flex justify-content-md-end justify-content-center d-md-none d-lg-block d-none">
                  <div className="image-bg position-absolute rounded"></div>
                  <img src={bannermen} alt="CTO" className="Man position-relative z-2 rounded" loading="lazy" />
                </div>          </div>
            </div>
          </div>
        </div>
        {/* === Who is CTO === */}
        <div className="howtocto ">
          <div className="container  w-100 ps-lg-5">
            <div className="row align-items-center mt-md-0 mt-0 py-md-5 pt-0 px-0 ps-lg-0">
              <div className="col-md-12 pt-md-0 pt-4 text-center text-md-center  ps-lg-5">
                <h2 className="banner-title_about  text-white fw-semibold text_orange mb-0">
                  Who is <span className="">CTO</span>
                </h2>
                <p className="banner-subtitle_about my-md-3 my-3 mb-md-0 text-white text-center">
                  A Chief Technology Officer (CTO) is a key executive responsible for defining and executing a company’s overall technology strategy, leading product architecture,
                  driving innovation, managing technical teams, and ensuring that all digital solutions are scalable, secure, and aligned with business objectives.
                </p>
                <p className="banner-subtitle_about my-md-3 my-3 mb-md-0 text-white text-center">For startups and early-stage ventures, a skilled CTO helps launch products faster and smarter. But hiring the right candidate full-time can be time-consuming and costly.
                </p>
                <p className="banner-subtitle_about my-md-3 my-3 mb-md-0 text-white text-center">
                  That’s where CTO as a Service comes in, giving you access to high-level technical leadership, when you need it, with the flexibility you want.              </p>

              </div>
              <div className="col-md-6 text-center banner-image mt-4 mt-md-0">{/* Optional content */}</div>
            </div>
          </div>
        </div>
        {/* === CTO as a Service Section === */}
        <section className="add_second_bg_image py-md-0 pb-md-0 py-0">
          <div className="container ">
            <div className="row align-items-center py-md-5 pt-5 pb-0 mx-auto">
              <div className="col-lg-6 mb-4 mb-lg-0 d-flex align-items-center justify-content-center">
                <img src={ctoservice} alt="CTO as a service" className="Men2 position-relative z-1 rounded" />
              </div>
              <div className="col-lg-6 box4 mt-4 mt-md-0">
                <div className="col-12 text-start d-flex align-items-center justify-content-md-start justify-content-start">
                  <p className="mb-0 add_orange_Color d-flex align-items-center">
                    <i class="bi bi-arrow-right fs-2 me-2"></i>
                    Service</p>
                </div>
                <div className="col-12 text-start mt-md-3 mb-md-0 my-2">
                  <h2 className="mb-0 add_font_head_card_about text-start text-md-start" style={{ color: "#060E41" }}>
                    <span className="fw-bolder">CTO</span> <span className="">as a service </span>
                  </h2>
                </div>
                <p className="banner-subtitle_about my-md-3 my-3 mb-md-0">
                  Enterprises that need high-level technology leadership without the cost or commitment of a full-time hire.
                </p>
                <p className="banner-subtitle_about my-md-3 my-3 mb-md-0">
                  <span className="fw-semibold">CaaS</span> provides on-demand access to experienced Chief Technology Officers who offer expert guidance across:
                </p>
                <ul className="my-3 fw-semibold mb-md-0 ps-3 ps-md-4 fs-6 fs-md-5">
                  <li className="mb-2">Technology strategy and architecture</li>
                  <li className="mb-2">Product development and scalability</li>
                  <li className="mb-2">Team structure and tech leadership</li>
                  <li>Vendor evaluation and infrastructure planning</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        {/* === Who needs CaaS === */}
        <section className="sec py-md-5 py-4 position-relative" style={{ backgroundColor: "#FFFF" }}>
          <div className="container-fluid px-md-0 px-lg-5 px-3">
            <div className="row text-center">
              <div className="col-12 text-center d-flex align-items-center justify-content-md-center justify-content-center">
                <p className="mb-0 add_orange_Color d-flex align-items-center justify-content-center">
                  <i class="bi bi-arrow-right fs-2 me-2"></i>
                  CaaS</p>
              </div>
              <div className="col-12 text-center mt-md-0 mb-md-0 my-2">
                <h2 className="mb-0 add_font_head_card_about text-center text-md-center fw-semibold" style={{ color: "#060E41" }}>
                  <span className="">Who needs</span> <span className="">CaaS</span>
                </h2>
              </div>
            </div>
            <div className="col-12 mt-md-4 mt-2 d-md-block d-none px-md-5 px-0">
              <div className="row px-md-0 px-lg-5 px-0 d-flex align-items-center justify-content-center">
                {servicesData.map((service, index) => (
                  <div
                    className="col-12 col-sm-12 col-md-4 position-relative mb-md-4 mb-3 px-2"
                    key={index}
                    style={{ zIndex: "10" }}
                  >
                    <div className="row h-100 mx-auto">
                      <div className="col py-md-5 py-4 px-md-4 px-3 add_bg_color_card services-hover-effect ">
                        <div className="row">
                          <div class="col-12 d-flex align-items-center justify-content-start pb-4">
                            <img
                              src={service.image}
                              alt={service.title}
                              style={{ width: "58px", height: "59px" }}
                              loading="lazy" />
                          </div>
                          <h3 class="add_top_heading_content mb-0  fw-semibold " style={{ color: "#060E41" }}>{service.title}</h3>
                          <div className="col-12 mt-2">
                            <p className="mb-0 add_font_card_para_data">{service.description}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <img
                      src={sideimg}
                      alt=""
                      className="add_position_card_img position-absolute"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="container my-md-5 my-4 mb-3 d-md-none d-block">
              <div id="mobileCardsCarousel" className="carousel slide" data-bs-ride="carousel">
                <div className="carousel-inner">
                  {/* Slide 1 */}
                  <div className="carousel-item active">
                    <div
                      className="col-12 col-sm-12 col-md-4 position-relative mb-md-4 mb-3"
                    >
                      <div className="row h-100 mx-auto" >
                        <div className="col py-md-4 py-4 px-md-4 px-3 add_bg_color_card" style={{ height: '150px' }}>
                          <div className="row">
                            <div className="col-12 d-flex align-items-center justify-content-start mb-3">
                              <img
                                src={startup}
                                style={{ width: "48px", height: "49px" }}
                                loading="lazy"
                              />
                              <h6 className="add_font_card mb-0 ms-3">Startups
                              </h6>
                            </div>
                            <div className="col-12">
                              <p className="mb-0 add_font_card_para">
                                Early-stage startups accelerate product development, make key tech decisions, and build scalable MVPs without a full-time CTO.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <img
                        src="https://rowthautoss3.s3.ap-south-1.amazonaws.com/wire.webp"
                        alt=""
                        className="add_position_card_img position-absolute"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  {/* Slide 2 */}
                  <div className="carousel-item">
                    <div
                      className="col-12 col-sm-12 col-md-4 position-relative mb-md-4 mb-3"
                    >
                      <div className="row h-100 mx-auto">
                        <div className="col py-md-4 py-4 px-md-4 px-3 add_bg_color_card" style={{ height: '150px' }}>
                          <div className="row">
                            <div className="col-12 d-flex align-items-center justify-content-start mb-3">
                              <img
                                src={ideas}
                                style={{ width: "48px", height: "49px" }}
                                loading="lazy"
                              />
                              <h6 className="add_font_card mb-0 ms-3">"Innovators & Visionaries
                              </h6>
                            </div>
                            <div className="col-12">
                              <p className="mb-0 add_font_card_para">
                                Teams with unique or experimental ideas needing expert CTO insights to bring fresh perspectives and ensure technical feasibility.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <img
                        src="https://rowthautoss3.s3.ap-south-1.amazonaws.com/wire.webp"
                        alt=""
                        className="add_position_card_img position-absolute"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  {/* Slide 3 */}
                  <div className="carousel-item">
                    <div
                      className="col-12 col-sm-12 col-md-4 position-relative mb-md-4 mb-3"
                    >
                      <div className="row h-100 mx-auto" >
                        <div className="col py-md-4 py-4 px-md-4 px-3 add_bg_color_card" style={{ height: '150px' }}>
                          <div className="row">
                            <div className="col-12 d-flex align-items-center justify-content-start mb-3">
                              <img
                                src={products}
                                alt="Products"
                                style={{ width: "48px", height: "49px" }}
                                loading="lazy"
                              />
                              <h6 className="add_font_card mb-0 ms-3">Innovative Enterprises

                              </h6>
                            </div>
                            <div className="col-12">
                              <p className="mb-0 add_font_card_para">
                                Mid-to-large companies need expert senior guidance to successfully drive innovation, digital transformation, and complex launches.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <img
                        src="https://rowthautoss3.s3.ap-south-1.amazonaws.com/wire.webp"
                        alt=""
                        className="add_position_card_img position-absolute"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
                <div className="carousel-indicators mt-3">
                  <button type="button" data-bs-target="#mobileCardsCarousel" data-bs-slide-to="0" className="active bg-secondary " aria-current="true" aria-label="Slide 1"></button>
                  <button type="button" data-bs-target="#mobileCardsCarousel" data-bs-slide-to="1" aria-label="Slide 2" className="bg-secondary"></button>
                  <button type="button" data-bs-target="#mobileCardsCarousel" data-bs-slide-to="2" aria-label="Slide 3" className="bg-secondary"></button>
                </div>
              </div>
            </div>
            <div className="col-md-auto col-12 d-flex align-items-center justify-content-md-center justify-content-center mt-4 mb-md-3 mb-0">
              <div className="row">
                <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                  onClick={() => handleShow("Discuss a project")}
                >
                  <button
                    className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill"
                  >
                    Discuss a project
                  </button>
                  <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                    <ImArrowUpRight2 className="fw-bold arrow_icon" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* === Benefits Section === */}
        <section className="py-md-5 pt-3 pb-0 pb-md-0 add_second_bg_image">
          <div className="container">
            <div className="">
              <div className="row mb-4 mx-auto">
                <div className="col-12 text-start d-flex align-items-center justify-content-md-start justify-content-start">
                  <p className="mb-0 add_orange_Color d-flex align-items-center">
                    <i class="bi bi-arrow-right fs-2 me-2"></i>  Benefits</p>
                </div>
                <div className="col-12 text-start mt-md-3 mb-md-3 my-2 ">
                  <h2 className="mb-0 add_font_head_card_about text-start text-md-start mb-4">
                    <span className="fw-semibold add_font_big "> Benefits </span> <span className="" style={{ fontWeight: "400" }}>of CTO as a Service</span>
                  </h2>
                </div>
              </div>
              <div className="row g-md-2 g-2 ">
                {[
                  { image: savecost, title: "Save cost", text: "Hiring a full-time CTO is costly. CTO-as-a-Service offers expert guidance at a fraction of the price." },
                  { image: Professional, title: "Professional Plan", text: "An outsourced CTO designs a structured, scalable strategy. It’s cost-efficient and fully aligned with your business objectives." },
                  { image: payperuse, title: "Pay-per-Use", text: "You only pay for the services you use. This flexible model avoids fixed costs like salaries, office rent, and recruitment expenses." },
                  { image: Increase, title: "Boost Performance", text: "A fractional CTO improves processes and efficiency. This reduces trial-and-error and accelerates business growth." },
                  { image: Reduce, title: "Reduce Risks", text: "CTOs identify and address risks early. This ensures your product is delivered securely, reliably, and on schedule even under pressure." },
                  { image: Get, title: "Market Insights", text: "Stay informed about new technologies and trends. A seasoned CTO helps you adapt quickly and maintain a competitive edge." },
                ].map((item, i) => (
                  <div className="col-md-12 col-lg-6 px-1 mb-md-0 mb-lg-3 mb-0" key={i}>
                    <div className=" p-md-3 p-2 card-cover rounded  d-flex h-100 align-items-start gap-3 ">
                      <div className="flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.title}
                          style={{ width: "48px", height: "48px", objectFit: "contain", padding: "10px", backgroundColor: "#060E41" }}
                          className="rounded mt-1"
                          loading="lazy"
                        />
                      </div>
                      <div>
                        <h3 className="fw-semibold font_color add_font_heading_benfits">{item.title}</h3>
                        <p className="add_font_card_para font_color mb-0">{item.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        {/* === CaaS Types Section === */}
        <section className="my-0  py-md-5 pt-4 pb-4 px-4 add_second_bg_image px-md-5">
          <div className="container px-0">
            <div className="row mx-auto">
              <div className="col-md-12 col-lg-6 mb-md-0 mb-0 pb-4 d-flex align-items-center justify-content-center">
                <img src={caas} alt="Rowthtech CTO Types" className="office-img rounded" style={{height:"100%"}}/>
              </div>
              <div className="col-md-12 col-lg-6  d-flex align-items-center">
                <div>
                  <div className="col-12 text-start d-flex align-items-center justify-content-md-start justify-content-start ps-md-3">
                  <p className="mb-0 add_orange_Color d-flex align-items-center">
                    <i class="bi bi-arrow-right fs-2 me-2"></i>
                    CaaS types</p>
                </div>
                <div className="col-12 text-start mt-md-3 mb-md-0 my-2 ps-md-3">
                  <h2 className="mb-0 add_font_head_card_about text-start text-md-start">
                    <span className="fw-semibold add_font_big"> CaaS </span> <span className="fw-regular">types we offer </span>
                  </h2>
                </div>
                {[
                  {
                    title: "Part-Time CTO",
                    desc: "Flexible expert guidance for startups, offering strategy, product, and team support without a full-time hire.",
                    image: box
                  },
                  {
                    title: "One-time CTO",
                    desc: "Best for short-term needs like audits, tech reviews, or solving critical issues. Offers focused expertise without a long-term commitment.",
                    image: box
                  },
                  {
                    title: "Interim CTO",
                    desc: "We offer interim CTO support to maintain technical continuity and strategic alignment during transitions.",
                    image: calender
                  },
                ].map((item, i, arr) => (
                  <div
                    className={`d-flex ${i === arr.length - 1 ? 'mb-md-0 mb-0 card-cover p-md-3 px-0 rounded' : 'my-lg-3 my-lg-4 my-md-0 my-0 card-cover p-md-3 py-2 rounded'}`}
                    key={i}
                  >
                    <div className="flex-shrink-0 me-3 ">
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{ width: "48px", height: "48px", objectFit: "contain", padding: "10px", backgroundColor: "#060E41" }}
                        className="rounded mt-1"
                        loading="lazy"
                      />
                    </div>
                    <div className="caas-text pe-0 pe-md-0">
                      <h4 className="fw-semibold add_font_heading_benfits">{item.title}</h4>
                      <p className="add_font_card_para  fw-medium mb-0">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
                {/* correct this  */}
                </div>
              </div>
            </div>
          </div>
        </section>
         {/* 🟦 Modal */}
        <Modal show={show} onHide={handleClose} size="xl" centered>
          {/* <Modal.Header closeButton>
                  <Modal.Title>{selectedTitle}</Modal.Title>
                </Modal.Header> */}
          <Modal.Body className="p-0 position-relative">
            {/* Custom close button */}
            <button
              type="button"
              aria-label="Close"
              onClick={handleClose}
              className="position-absolute border-0 bg-transparent"
              style={{
                top: "15px",
                right: "20px",
                fontSize: "1.2rem",
                color: "#061256", // matches your orange theme
                zIndex: 10,
                cursor: "pointer",
              }}
            >
              <i className="bi bi-x-lg"></i>
            </button>
            <section
              className="py-5 add_second_bg_image rounded-3"
              id="contactUs-form"
            >
              <Container>
                <Row className="align-items-center mx-auto">
                  <Col md={6} className="mb-0 mb-md-0">
                    <div className="col-12 text-start d-flex align-items-center justify-start">
                      <p className="mb-0 add_orange_Color">
                        <i class="bi bi-arrow-right pe-2"></i>
                        Contact Us
                      </p>
                    </div>
                    <div className="col-12 text-start my-md-3 mb-md-4 my-2">
                      <h3 className="mb-0 add_font_head_card text-start">
                        Turn Ideas into Reality with Tech Experts
                      </h3>
                    </div>
                    <Form onSubmit={handleSubmit}>
                      <Row className="">
                        <div className="col-md-6 col-12 mb-3">
                          <Form.Group controlId="formName">
                            {/* <Form.Label>Name</Form.Label> */}
                            <Form.Control
                              className="custom_control py-2" // Fixed typo
                              placeholder="Your name here"
                              value={formData.name}
                              onChange={handleChange("name")}
                              style={{
                                fontSize: formData.name ? "16px" : "16px",
                                color: formData.name ? "black" : "#777984",
                                height: isMobile ? "45px" : "62px", // 👈 responsive inline
                              }}
                              required
                            />
                          </Form.Group>
                        </div>
                        <div className="col-md-6 col-12 mb-3">
                          <Form.Group controlId="formEmail">
                            {/* <Form.Label>Email</Form.Label> */}
                            <Form.Control
                              className="custom_control py-2" // Fixed typo
                              type="email"
                              placeholder="Your email here"
                              value={formData.email}
                              onChange={handleChange("email")}
                              style={{
                                fontSize: formData.email ? "16px" : "16px",
                                color: formData.email ? "black" : "#777984",
                                height: isMobile ? "45px" : "62px", // 👈 responsive inline
                              }}
                              required
                            />
                          </Form.Group>
                        </div>
                      </Row>
                      <Row className="mb-3">
                        <Col className="">
                          <Form.Group controlId="formPhone">
                            {/* <Form.Label>Phone</Form.Label> */}
                            <PhoneInput international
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
                        <Col className="">
                          <Form.Group controlId="formMessage">
                            {/* <Form.Label>Message</Form.Label> */}
                            <Form.Control
                              className="custom_control py-2" // Fixed typo
                              as="textarea"
                              rows={4}
                              placeholder="Your message here"
                              value={formData.message}
                              onChange={handleChange("message")}
                              style={{
                                fontSize: formData.message ? "16px" : "16px",
                                color: formData.message ? "black" : "#777984",
                              }}
                              required
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      <div className="d-flex justify-content-center mt-4">
                        <SubmitButton isSubmitting={isSubmitting} />
                      </div>
                      {formMessage.text && (
                        <div className={`mt-3 text-center ${formMessage.type === "success" ? "text-success" : "text-danger"}`}>{formMessage.text}</div>
                      )}
                    </Form>
                  </Col>
                  <Col
                    md={6}
                    className="d-flex justify-content-end d-md-block d-none ps-md-5"
                  >
                    <img
                      src={maskImage}
                      alt="Contact illustration"
                      className="img-fluid ps-md-5"
                      loading="lazy"
                      style={{
                        maxHeight: "645px",
                        borderRadius: "1rem",
                        objectFit: "cover",
                      }}
                    />
                  </Col>
                </Row>
              </Container>
            </section>
          </Modal.Body>
        </Modal>
      {showSuccessModal && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0,4,28,0.6)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={() => setShowSuccessModal(false)}>
          <div style={{ backgroundColor: "#fff", borderRadius: "16px", padding: "48px 36px 40px", maxWidth: "440px", width: "90%", textAlign: "center", position: "relative", boxShadow: "0 16px 48px rgba(0,4,28,0.22)" }} onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowSuccessModal(false)} style={{ position: "absolute", top: "14px", right: "16px", background: "none", border: "none", fontSize: "20px", color: "#9B9FB3", cursor: "pointer", lineHeight: 1 }} aria-label="Close">✕</button>
            <div style={{ width: "72px", height: "72px", borderRadius: "50%", backgroundColor: "rgba(78, 192, 103, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
              <div style={{ width: "52px", height: "52px", borderRadius: "50%", backgroundColor: "#42ca36", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.5 4.5 9.5-10" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
            </div>
            <h5 style={{ color: "#060E41", fontWeight: 700, fontSize: "20px", marginBottom: "10px" }}>Message Sent Successfully!</h5>
            <p style={{ color: "#777984", fontSize: "14px", marginBottom: "28px", lineHeight: "1.6" }}>Thank you for reaching out.<br />We'll get back to you shortly.</p>
          </div>
        </div>
      )}
      </div >
    </>
  );
};

export default Cto;




