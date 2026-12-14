import React, { useEffect, useState } from "react";
import SubmitButton from "../helpers/SubmitButton";
import { Helmet } from "react-helmet-async";
import "./about.css";
import {
  Button,
  Card,
  Col,
  Container,
  Row,
  Form,
  Modal,
} from "react-bootstrap";
import 'react-phone-number-input/style.css';
import maskImage from "../../Assets/maskimage.webp";
import { useForm } from "react-hook-form";
import axios from "axios";
import { buildApiUrl } from "../../utils/apiUrl";
import { ImArrowUpRight2 } from "react-icons/im";
import excellenceFirstImg from "../../Assets/Excellencefirstimag.webp";
import devlopmentImg from "../../Assets/sound.webp";
import mobileProcessImg from "../../Assets/lightmobile.webp";
import transformingImg from "../../Assets/Transforming.webp";
import ourHeadImg from "../../Assets/cto.svg";
import Excellencesecondimage from "../../Assets/Excellencesecondimage.webp"
import aboutbg from "../../Assets/aboutbg.webp"
import aboutbg2 from "../../Assets/aboutbg2.webp"
import Plan from "../../Assets/Plan2.png";
import Web from "../../Assets/web3.png";
import Requirement from "../../Assets/Requirement.png"
import Brain from "../../Assets/Brain.webp"
import Networking from "../../Assets/networking.webp"
import Research from "../../Assets/Resarch.webp"
import Marketing from "../../Assets/Marketing.webp"
import sideline from "../../Assets/sideline.webp"
import branding from "../../Assets/branding.png"
import PhoneInput, { isValidPhoneNumber, parsePhoneNumber } from "react-phone-number-input";
function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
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
  const steps = [
    {
      number: "01",
      title: "Discover",
      desc: "We devise innovative ways to help brands grow following original thought.",
      lampColor: "orange"
    },
    {
      number: "02",
      title: "Design",
      desc: "We create software that is easy to use and guaranteed to be user friendly.",
      lampColor: "white"
    },
    {
      number: "03",
      title: "Develop",
      desc: "We build business-driven solutions that are flexible and scalable.",
      lampColor: "orange"
    },
    {
      number: "04",
      title: "Deliver",
      desc: "We believe in finding ways to improve our work and our practices every day.",
      lampColor: "white"
    }
  ];
  const aboutStats = [
    {
      value: "105",
      title: "Strong Developers",
      description:
        "Skilled professionals delivering robust, scalable software solutions, fully committed to turning your ideas into high-quality products.",
    },
    {
      value: "220+",
      title: "Products Built",
      description:
        "RowthTech encourages its employees to experiment, innovate, and learn from failure, with the aim of improving processes and customer experiences.",
    },
    {
      value: "25+",
      title: "Combined Experience",
      description:
        "With 25+ years of experience, we’ve thrived in a fast-paced, evolving industry. Our adaptability and relevance reflect our expertise and commitment.",
    },
  ];
  const { reset } = useForm();
  const handleReset = () => {
    reset({
      email: "",
      name: "",
      msg: "",
      phone: "",
      place: "",
    });
  };
  const [show, setShow] = useState(false);
  const [selectedTitle, setSelectedTitle] = useState("Contact Us"); // default title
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
  const [isExpandedRaavish, setIsExpandedRaavish] = useState(false);
  const [isExpandedMukesh, setIsExpandedMukesh] = useState(false);
  const fullTextRaavish = `A serial entrepreneur and the visionary behind RowthTech, Raavish brings a passion for technology and innovation to every project. At RTL, we don’t just help businesses adopt digital solutions, we partner with them to create real, lasting transformation.<br/> “I believe every great business begins with the belief that you can create impact and make a difference. All it takes is one idea that matters. Let’s talk about what’s next.”`;
  const shortTextRaavish = `A serial entrepreneur and the visionary behind RowthTech, Raavish brings a passion for technology and innovation to every project. At RTL, we don’t just help businesses adopt digital solutions,`;
  const fullTextMukesh = `With over 13 years of experience in product development, Mukesh specializes in technology forecasting, strategic planning, and aligning digital solutions with real-world business needs. His expertise spans both Waterfall and DevOps methodologies, ensuring flexible and secure infrastructure for global clients. Mukesh and his team focus on transforming concepts into intuitive, scalable products that prioritize user experience.<br/><br/> “We’ve helped over 200 businesses bring their ideas to life, and we’re just getting started. I’m committed to delivering exceptional quality and experiences every single time.”`;
  const shortTextMukesh = `With over 13 years of experience in product development, Mukesh specializes in technology forecasting, strategic planning, and aligning digital solutions with real-world business needs.`;
  return (
    <>
      <Helmet>
        <title>Mobile App Development Agency | Application Development Company</title>

        <meta
          name="description"
          content="RowthTech is a global mobile app development agency offering innovative Android, iOS, and cross-platform solutions for startups and enterprises worldwide."
        />

        {/* Open Graph */}
        <meta property="og:title" content="Mobile App Development Agency | Application Development Company" />
        <meta
          property="og:description"
          content="RowthTech is a global mobile app development agency offering innovative Android, iOS, and cross-platform solutions for startups and enterprises worldwide."
        />
        <meta property="og:image" content="https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png" />
        <meta property="og:url" content="https://www.rowthtech.com/about" />
        <meta property="og:type" content="website" />

        {/* Twitter (optional but good) */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Mobile App Development Agency | Application Development Company" />
        <meta
          name="twitter:description"
          content="RowthTech is a global mobile app development agency offering innovative Android, iOS, and cross-platform solutions for startups and enterprises worldwide."
        />
        <meta name="twitter:image" content="https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png" />
      </Helmet>
      <div className="main_div">

        <div className="pb-md-0 pb-0">
          {/* ======== Desktop & Tablet View ======== */}
          <div className="container-fluid d-none d-md-block position-relative px-0">
            <div className="row position-relative flex-column flex-lg-row">
              <div className="col-lg-12 p-0 d-flex align-items-center justify-content-center">
                <img
                  src={aboutbg}
                  alt="Banner"
                  className="w-100 add_height_mobile d-md-block"
                  width="1200"
                  height="600"
                  loading="eager"
                />
              </div>
            </div>

            <div className="container position-absolute top-0 start-50 translate-middle-x w-100 ps-lg-5">
              <div className="row align-items-center pt-md-5 ps-lg-0 mx-auto px-0 text-md-start text-center">
                <div className="col-md-auto pt-5 ps-lg-2">
                  <p className="mb-0 add_orange_Color pt-md-0 pt-lg-5 pt-3">About Us</p>
                  <h1 className="banner-title font_color">
                    <span className="fw-semibold">
                      Expert-Driven Digital Solutions,
                    </span>
                    <br />
                    <span className="fw-regular">Tailored for Impact</span>
                  </h1>
                  <p className="banner-subtitle_about font_color my-md-4 my-3">
                    <span className="fw-regular">
                      Empowering businesses with innovative software solutions
                    </span>{" "}
                    <span className="fw-semibold">Since 2018</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ======== Mobile View ======== */}
          <div className="container d-block d-md-none position-relative px-0">
            <div className="row position-relative">
              <div className="col-12 p-0 d-flex align-items-center justify-content-center">
                <img
                  src={aboutbg2}
                  alt="Banner"
                  className="w-100 add_height_mobile"
                  width="800"
                  height="400"
                  loading="eager"
                />
              </div>
            </div>

            <div className="container position-absolute top-0 start-50 translate-middle-x w-100">
              <div className="row align-items-center pt-5 mx-auto px-0">
                <div className="col-12 text-start">
                  <p className="mb-0 add_orange_Color pt-5">About Us</p>
                  <h2 className="banner-title font_color">
                    <span className="fw-semibold">
                      Expert-Driven Digital Solutions,
                    </span>
                    <br />
                    <span className="fw-regular">Tailored for Impact</span>
                  </h2>
                  <p className="banner-subtitle_about font_color my-3 text-center text-md-start">
                    <span className="fw-regular">
                      Empowering businesses with innovative software solutions
                    </span>{" "}
                    <span className="fw-semibold">Since 2018</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section
          className="py-4 pt-md-5 pb-md-5 px-md-5 px-0 add_second_bg_image"
          style={{ minHeight: "600px" }}
        >
          <div className="container-fluid px-md-0 px-lg-5 px-3">
            <Row className="align-items-center mx-auto">
              {/* ===== Left Images Section ===== */}
              <Col
                lg={6}
                md={12}
                className="d-flex justify-content-center px-md-4 px-2 mb-4 mb-md-0"
              >
                <div className="row justify-content-center">
                  <div className="col-6">
                    <img
                      src={excellenceFirstImg}
                      alt="Rowthtech Vision to Innovation"
                      className="w-100 rounded-3"
                      loading="lazy"
                      style={{
                        aspectRatio: "3/4",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                  <div className="col-6 mt-4 mt-md-5">
                    <img
                      src={Excellencesecondimage}
                      alt="Rowthtech Vision to Innovation"
                      className="w-100 rounded-3"
                      loading="lazy"
                      style={{
                        aspectRatio: "3/4",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                </div>
              </Col>

              {/* ===== Right Content Section ===== */}
              <Col lg={6} md={12} className="px-md-4 px-3">
                <p className="mb-0 add_orange_Color d-flex align-items-center">
                  <i className="bi bi-arrow-right pe-2 fs-2"></i>
                  About Us
                </p>

                <p
                  className="mt-3 mb-2 add_font_head_card_about"
                  style={{ color: "#060E41" }}
                >
                  From Vision to Innovation — We Build What You Imagine
                </p>

                <h3
                  className="fw-medium add_subhead_about mt-4 mb-2"
                  style={{ color: "#060E41" }}
                >
                  Who We Are
                </h3>
                <p className="add_font_serve">
                  Since 2018, we’ve helped startups, SMEs, and enterprises turn ideas
                  into powerful, scalable solutions. Leveraging emerging technologies
                  and expert talent, we transform imagination into impact with
                  precision, creativity, and excellence.
                </p>

                <h3
                  className="fw-medium add_subhead_about mt-4 mb-2"
                  style={{ color: "#060E41" }}
                >
                  What We Do?
                </h3>
                <p className="add_font_serve mb-0">
                  We go beyond code to deliver value-driven digital solutions. From
                  ideation to deployment, we craft scalable products by understanding
                  your vision, conducting strategic research, and applying hands-on
                  development for results that win.
                </p>
              </Col>
            </Row>
          </div>
        </section>
        <div className="numberbg">
          <div className="container-fluid d-none d-md-none d-lg-block ">
            <div className="row p-md-5 px-md-5 pt-4 pb-1 px-4 mx-auto">
              {aboutStats.map((item, index) => (
                <div
                  key={index}
                  className={`col-md-4 col-12 px-md-5 px-0 pb-3 pb-md-0 text-center ${index < aboutStats.length - 1 ? "border-end-about" : ""
                    } ${index === 1 ? "my-4 my-md-0" : ""}`}
                >
                  <h2 className="text-white add_font_head_card_about_num">{item.value}</h2>
                  <h3 className="text-white add_subhead_about_num">{item.title}</h3>
                  <p className="add_font_serve text-white  px-0 mb-md-0 mb-4 text-center">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="container d-block d-md-block d-lg-none ">
            <div className="row p-md-5 px-md-0 pt-4 pb-1 px-4 mx-auto">
              {aboutStats.map((item, index) => (
                <div
                  key={index}
                  className={`col-md-12 col-12 px-md-5 px-0 py-3 text-center ${index < aboutStats.length - 1 ? "border-bottom" : ""
                    } ${index === 1 ? "my-4 my-md-0" : ""}`}
                >
                  <h2 className="text-white add_font_head_card_about_num">{item.value}</h2>
                  <h3 className="text-white add_subhead_about_num">{item.title}</h3>
                  <p className="add_font_serve text-white  px-0 mb-md-0 mb-4 text-center">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="oue_head_section our_head_bg add_second_bg_image py-md-5 py-0 px-md-5 px-0">
          <div className="px-md-0 px-lg-5 px-4 py-md-0 py-lg-5 py-0 container-fluid">
            <Row className=" mx-auto px-md-0 px-lg-5">
              <div className="col-12 col-md-12 col-lg-6 px-md-0 px-0 d-md-block mt-4 mt-md-0 mt-lg-5 mb-4 my-md-0 align-items-center">
                <div className="pe-md-0 ps-md-0 ">
                  <div className=" ">
                    <img
                      src={ourHeadImg}
                      alt="Ourhead Image"
                      className="add_width_img_about_our ms-md-0 animate-fade-up hover-scale"
                      width="400"
                      height="500"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
              <Col lg={6} className="mb-md-0 mb-2 py-md-5 py-4 ps-md-0 ps-lg-5 px-0">
                {/* Title */}
                <div className="col-12 text-start mt-md-0 mb-md-0 my-2">
                  <p
                    className="mb-0 banner-title_about text-start text-md-start fw-semibold"
                    style={{ color: "#060E41" }}
                  >
                    Our Heads
                  </p>
                </div>
                {/* Raavish Section */}
                <h4 className="fw-medium add_subhead_about mt-md-4 mt-3 mb-2">
                  Raavish Dahuja{" "}
                  <span className="text-dark opacity-50">: FOUNDER & CEO</span>
                </h4>
                {/* Desktop View */}
                <div className="d-md-none d-lg-block d-none">
                  <p className="add_font_serve color_opcity">
                    A serial entrepreneur and the visionary behind RowthTech, Raavish
                    brings a passion for technology and innovation to every project. At
                    RTL, we don’t just help businesses adopt digital solutions, we partner
                    with them to create real, lasting transformation.
                  </p>
                  <p className="add_font_serve color_opcity">
                    “I believe every great business begins with the belief that you can
                    create impact and make a difference. All it takes is one idea that
                    matters. Let’s talk about what’s next.”
                  </p>
                </div>
                {/* Mobile View */}
                <div className="d-md-block d-lg-none d-block">
                  <p className="add_font_serve color_opcity">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: isExpandedRaavish ? fullTextRaavish : shortTextRaavish,
                      }}
                    />
                    <span
                      onClick={() => setIsExpandedRaavish(!isExpandedRaavish)}
                      style={{
                        color: "#007bff",
                        cursor: "pointer",
                        marginLeft: "5px",
                        fontWeight: 500,
                      }}
                    >
                      {isExpandedRaavish ? " Read Less" : " Read More"}
                    </span>
                  </p>
                </div>
                {/* Mukesh Section */}
                <h4 className="fw-medium add_subhead_about mt-md-5 mt-3 mb-2">
                  Mukesh Bhandari{" "}
                  <span className="text-dark opacity-50">: FOUNDER & CTO</span>
                </h4>
                {/* Desktop View */}
                <div className="d-md-none d-lg-block d-none">
                  <p className="add_font_serve color_opcity mb-md-4 mb-0">
                    With over 13 years of experience in product development, Mukesh
                    specializes in technology forecasting, strategic planning, and
                    aligning digital solutions with real-world business needs. His
                    expertise spans both Waterfall and DevOps methodologies, ensuring
                    flexible and secure infrastructure for global clients. Mukesh and his
                    team focus on transforming concepts into intuitive, scalable products
                    that prioritize user experience.
                  </p>
                  <p className="add_font_serve color_opcity">
                    “We’ve helped over 200 businesses bring their ideas to life, and we’re
                    just getting started. I’m committed to delivering exceptional quality
                    and experiences every single time.”
                  </p>
                </div>
                {/* Mobile View */}
                <div className="d-md-block d-lg-none d-block">
                  <p className="add_font_serve color_opcity mb-md-4 mb-0">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: isExpandedMukesh ? fullTextMukesh : shortTextMukesh,
                      }}
                    />
                    <span
                      onClick={() => setIsExpandedMukesh(!isExpandedMukesh)}
                      style={{
                        color: "#007bff",
                        cursor: "pointer",
                        marginLeft: "5px",
                        fontWeight: 500,
                      }}
                    >
                      {isExpandedMukesh ? " Read Less" : " Read More"}
                    </span>
                  </p>
                </div>
              </Col>
            </Row>
          </div>
        </div>
        <div className="add_second_bg_image px-md-5 d-lg-block d-md-none d-none">
          <section className="   container-fluid ps-0 mb-0  pb-md-5 px-md-5">
            <div className="row mx-auto px-md-5">
              <div className="col-12">
                <div className="row align-items-start mt-md-0 mt-0 pt-md-0 pt-0 px-3 ps-lg-0">
                  <div className="col-md-5 pt-md-5 pt-5 text-center text-md-start  ps-lg-0">
                    <div className="col-12 text-start d-flex align-items-center justify-content-md-start justify-content-start mb-2 mt-md-4 mt-0">
                      <p className="mb-0 add_orange_Color d-flex align-items-center">
                        <i class="bi bi-arrow-right pe-2 fs-2"></i>
                        Our Development Process
                      </p>
                    </div>                  <h2 className="add_font_head_card_about font_color">
                      <span className="fw-semibold">Scalable Digital Solutions, Tailored to Real-World Needs
                      </span>
                    </h2>
                    <p className="banner-subtitle_about font_color my-md-4 my-3">
                      As a forward-thinking app development company, we follow a structured, innovation-driven approach that transforms your ideas into high-performing digital products. Our process blends creativity, technical expertise, and smart strategy to deliver impactful solutions built to last.
                    </p>
                    <div className="col-auto d-flex justify-content-center justify-content-md-start">
                      <div className="row">
                        <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                          onClick={() => handleShow("Find out More")}
                        >
                          <button
                            className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill"
                          >
                            Find out More
                          </button>
                          <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                            <ImArrowUpRight2 className="fw-bold arrow_icon" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-7 text-center mt-4 mt-md-0 ">
                    <img
                      src={devlopmentImg}
                      className="development-section animate-fade-up animate-delay-1 hover-scale"
                      alt="devlopment"
                      width="600"
                      height="400"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
        <div className="row mx-auto ps-0 mb-md-0 mb-0 d-lg-none d-md-block d-block">
          <div className="col-12">
            <div className="row align-items-center mt-md-0 mt-0 pt-md-5 pt-0 px-4 ps-lg-0 mx-auto">
              <div className="col-md-12 pt-md-3 pt-4 text-center text-md-start px-0 mb-5">
                <div className="col-12 text-start d-flex align-items-center justify-content-md-start justify-content-start">
                  <p className="mb-0 add_orange_Color d-flex align-items-center">
                    <i class="bi bi-arrow-right pe-2 fs-2"></i>
                    Our Development Process
                  </p>
                </div>                  <h2 className="banner-title_about font_color text-start">
                  <span className="fw-semibold">Scalable Digital Solutions, Tailored to Real-World Needs
                  </span>
                </h2>
                <p className="banner-subtitle_about font_color my-md-4 my-3" style={{ textAlign: "justify" }}>
                  As a forward-thinking app development company, we follow a structured, innovation-driven approach that transforms your ideas into high-performing digital products. Our process blends creativity, technical expertise, and smart strategy to deliver impactful solutions built to last.
                </p>
                <div className="col-12 d-flex justify-content-center justify-content-md-start">
                  <div className="row">
                    <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover ps-0 "
                      onClick={() => handleShow("Find out More")}
                    >
                      <button
                        className="ps-3 add_btn_format ms-0 ms-md-0 fw-semibold py-2 rounded-pill"
                      >
                        Find out More
                      </button>
                      <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                        <ImArrowUpRight2 className="fw-bold arrow_icon" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-6 text-center banner-image mt-4 mt-md-0">{/* Optional content */}</div>
            </div>
          </div>
          <div className="col-12">
            <img
              src={mobileProcessImg}
              className="development-section-img animate-fade-up hover-scale"
              alt="mobileproces"
              width="100%"
              height="300"
              loading="lazy"
            />
          </div>
        </div>
        <section class="py-5 px-md-5 px-0 add_second_bg_image pt-4 pt-md-5 pb-md-5 pb-4">
          <div className="container-fluid px-md-0 px-lg-5 px-3">
            <div className="row mx-auto px-md-5 px-0">
              <div class="section-heading px-md-0 px-0">
                <div className="col-12 text-center d-flex align-items-center justify-content-md-center justify-content-center">
                  <p className="mb-0 add_orange_Color mb-2 d-flex align-items-center justify-content-center">
                    <i class="bi bi-arrow-right fs-2 pe-2"></i>
                    Our Core Values</p>
                </div>
                <h2 className="add_font_head_card_about font_color text-center"
                // style={{whiteSpace:"nowrap"}}
                >
                  <span className="fw-semibold">Empowering Businesses Through Trust, Innovation, and Expertise
                  </span>
                </h2>
                <p class="banner-subtitle_about font_color my-md-4 mb-md-0 my-3 mb-0 text-center col-12 mx-auto">At Rowthtech, we build more than applications; we build trust. Focused on client satisfaction, honesty, and professionalism, we deliver smart digital solutions that drive business growth.
                </p>
              </div>
            </div>
            <div class="row mx-auto mt-md-5 mt-5 px-md-5 px-0">
              <div class="col-md-12 col-lg-7 ps-md-0 mt-md-4 mt-0 px-0">
                <div class="value-item mb-md-3 mb-lg-5 mb-3">
                  <div className="value-main">
                    <div class="value-icon">1</div>
                    <div class="value-line"></div>
                  </div>
                  <div class="value-content ps-md-4 ps-2">
                    <h3 className="fw-semibold add_subhead_about" style={{ color: "#060E41" }}>Trust</h3>
                    <p className="banner-subtitle_about font_color mb-0">We believe strong partnerships are built on transparency, accountability, and integrity. Our clients rely on us not just as service providers, but as dependable, long-term collaborators who put their success first.</p>
                  </div>
                </div>
                <div class="value-item mb-md-3 mb-lg-5 mb-3">
                  <div className="value-main">
                    <div class="value-icon">2</div>
                    <div class="value-line"></div>
                  </div>
                  <div class="value-content ps-md-4 ps-2">
                    <h3 className="fw-semibold add_subhead_about" style={{ color: "#060E41" }}>Innovation
                    </h3>
                    <p className="banner-subtitle_about font_color mb-0">We constantly explore new technologies and creative approaches to help businesses stay ahead. From modern tech stacks to custom strategies, we bring fresh thinking that leads to smarter, scalable digital solutions.</p>
                  </div>
                </div>
                <div class="value-item">
                  <div className="value-main">
                    <div class="value-icon">3</div>
                  </div>
                  <div class="value-content ps-md-4 ps-2">
                    <h3 className="fw-semibold add_subhead_about" style={{ color: "#060E41" }}>Expertise</h3>
                    <p className="banner-subtitle_about font_color mb-0">Our strength lies in our deep technical knowledge and hands-on industry experience. Whether it's building from the ground up or optimizing what exists, we offer tailored solutions that solve real problems and deliver lasting impact.</p>
                  </div>
                </div>
              </div>
              <div class="col-md-12 col-lg-5 d-flex justify-content-center align-items-start mt-md-4 mt-4 px-0">
                <div class="images-wrapper">
                  <img
                    src={transformingImg}
                    alt="Rowthtech Team"
                    width="400"
                    height="500"
                    loading="lazy"
                    className="animate-fade-up animate-delay-2 hover-scale"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section class="work-section py-4 pb-md-5 pb-4 add_bg_color_white px-md-5 px-0" >
          <div className="container pt-md-3 pt-0">
            <div className="col-12 text-center d-flex align-items-center justify-content-md-center justify-content-center pt-md-0 pt-0">
              <p className="mb-2 add_orange_Color d-flex align-items-center justify-content-center">
                <i class="bi bi-arrow-right fs-2 pe-2"></i>
                Our Work Process</p>
            </div>
            <h2 className="add_font_head_card_about font_color text-center mb-md-5 mb-0 pb-4 pb-md-0">
              <span className="fw-semibold">What We Do For You
              </span>
            </h2>
          </div>
          <div class="container position-relative px-0 d-md-none d-lg-block d-none pb-md-4 pb-0">
            <div class="workflow-line"></div>
            <div class="workflow-row mb-5">
              <div className="mainworkflow col-3 d-flex flex-column align-items-center justify-content-start">
                <div class="workflow-item d-flex align-items-center justify-content-center">
                  <img src={Plan} alt="plan" className="add_icon_image_width"
                    loading="lazy"
                  />
                </div>
                <div class="workflow-title"><h4 className="mb-0 banner-subtitle_about">Plan</h4></div>
              </div>
              <div className="mainworkflow col-3 d-flex flex-column align-items-center justify-content-start">
                <div class="workflow-item d-flex align-items-center justify-content-center">
                  <img src={Requirement} alt="requirment" className="add_icon_image_width"
                    loading="lazy"
                  />
                </div>
                <div class="workflow-title"> <h4 className="mb-0 banner-subtitle_about">Requirement</h4></div>
              </div>
              <div className="mainworkflow col-3 d-flex flex-column align-items-center justify-content-start">
                <div class="workflow-item d-flex align-items-center justify-content-center">
                  <img src={Brain} alt="brain" className="add_icon_image_width"
                    loading="lazy"
                  />
                </div>
                <div class="workflow-title"> <h4 className="mb-0 banner-subtitle_about">Brain Storm</h4></div>
              </div>
              <div className="mainworkflow col-3 d-flex flex-column align-items-center justify-content-start">
                <div class="workflow-item d-flex align-items-center justify-content-center">
                  <img src={Networking} alt="networking" className="add_icon_image_width"
                    loading="lazy"
                  />
                </div>
                <div class="workflow-title"><h4 className="mb-0 banner-subtitle_about">Networking</h4></div>
              </div>
            </div>
            <div class="workflow-vertical-line">
              <img src={sideline} alt="arrow" className="arrows_img"
                loading="lazy"
              />
            </div>
            <div class="workflow-line bottom"></div>
            <div class="workflow-row">
              <div className="mainworkflow col-3 d-flex flex-column align-items-center justify-content-start">
                <div class="workflow-item d-flex align-items-center justify-content-center">
                  <img src={Research} alt="research" className="add_icon_image_width"
                    loading="lazy"
                  />
                </div>
                <div class="workflow-title"><h4 className="mb-0 banner-subtitle_about">Research</h4></div>
              </div>
              <div className="mainworkflow col-3 d-flex flex-column align-items-center justify-content-start ">
                <div class="workflow-item d-flex align-items-center justify-content-center">
                  <img src={Marketing} alt="marketing" className="add_icon_image_width"
                    loading="lazy"
                  />
                </div>
                <div class="workflow-title"><h4 className="mb-0 banner-subtitle_about">Marketing Consultancy</h4></div>
              </div>
              <div className="mainworkflow col-3 d-flex flex-column align-items-center justify-content-start">
                <div class="workflow-item d-flex align-items-center justify-content-center">
                  <img src={Web} alt="webs" className="add_icon_image_width"
                    loading="lazy"
                  />
                </div>
                <div class="workflow-title"><h4 className="mb-0 banner-subtitle_about">Web Consultancy</h4></div>
              </div>
              <div className="mainworkflow col-3 d-flex flex-column align-items-center justify-content-start">
                <div class="workflow-item d-flex align-items-center justify-content-center">
                  <img src={branding} alt="breanding" className="add_icon_image_width"
                    loading="lazy"
                  />
                </div>
                <div class="workflow-title"><h4 className="mb-0 banner-subtitle_about">Branding</h4></div>
              </div>
            </div>
          </div>
          <div class="container px-0 d-block d-lg-none d-md-block">
            <div class="row mx-auto mb-0 justify-content-center">
              <div className="mainworkflow col-4 d-flex flex-column align-items-center justify-content-center">
                <div class="workflow-item d-flex align-items-center justify-content-center">
                  <img src={Plan} alt="plan" className="add_icon_image_width" loading="lazy"
                  />
                </div>
                <div class="workflow-title"><h4 className="mb-0 banner-subtitle_about text-center">Plan</h4></div>
              </div>
              <div className="mainworkflow col-4 d-flex flex-column align-items-center justify-content-center">
                <div class="workflow-item d-flex align-items-center justify-content-center">
                  <img src={Requirement} alt="requirment" className="add_icon_image_width"
                    loading="lazy"
                  />
                </div>
                <div class="workflow-title"><h4 className="mb-0 banner-subtitle_about text-center">Requirement</h4></div>
              </div>
              <div className="mainworkflow col-4 d-flex flex-column align-items-center justify-content-center">
                <div class="workflow-item d-flex align-items-center justify-content-center">
                  <img src={Brain} alt="brain" className="add_icon_image_width"
                    loading="lazy"
                  />
                </div>
                <div class="workflow-title"><h4 className="mb-0 banner-subtitle_about text-center">Brain Storm</h4></div>
              </div>
              <div className="mainworkflow col-4 d-flex flex-column align-items-center justify-content-center mt-3">
                <div class="workflow-item d-flex align-items-center justify-content-center">
                  <img src={Networking} alt="networking" className="add_icon_image_width"
                    loading="lazy"
                  />
                </div>
                <div class="workflow-title"><h4 className="mb-0 banner-subtitle_about text-center">Networking</h4></div>
              </div>
              <div className="mainworkflow col-4 d-flex flex-column align-items-center justify-content-center mt-3">
                <div class="workflow-item d-flex align-items-center justify-content-center">
                  <img src={Research} alt="research" className="add_icon_image_width"
                    loading="lazy"
                  />
                </div>
                <div class="workflow-title"><h4 className="mb-0 banner-subtitle_about text-center">Research</h4></div>
              </div>
              <div className="mainworkflow col-4 d-flex flex-column align-items-center justify-content-center mt-3">
                <div class="workflow-item d-flex align-items-center justify-content-center">
                  <img src={branding} alt="breanding" className="add_icon_image_width"
                    loading="lazy"
                  />
                </div>
                <div class="workflow-title"><h4 className="mb-0 banner-subtitle_about text-center">Branding</h4></div>
              </div>
              <div className="mainworkflow col-4 d-flex flex-column align-items-center justify-content-center mt-3">
                <div class="workflow-item d-flex align-items-center justify-content-center">
                  <img src={Marketing} alt="marketing" className="add_icon_image_width"
                    loading="lazy"
                  />
                </div>
                <div class="workflow-title"><h4 className="mb-0 banner-subtitle_about text-center">Marketing Consultancy</h4></div>
              </div>
              <div className="mainworkflow col-4 d-flex flex-column align-items-center justify-content-center mt-3">
                <div class="workflow-item d-flex align-items-center justify-content-center">
                  <img src={Web} alt="webs" className="add_icon_image_width"
                    loading="lazy"
                  />
                </div>
                <div class="workflow-title"><h4 className="mb-0 banner-subtitle_about text-center">Web Consultancy</h4></div>
              </div>
            </div>
          </div>
        </section>
        <div class="bg_img_Add py-md-5 py-4">
          <div class="container">
            <div class="row mx-auto">
              <div class="col-md-12 col-12 mx-auto">
                <div class="row">
                  <div class="col-md-12 col-12">
                    <div class="value-content ps-md-4 ps-0 ps-md-2 text-center text-white "><h3 class="fw-semibold add_small_big_text" >Hire Professional</h3>
                      <h2 class="add_web_fontt text-white text-center mb-0"><span class="fw-semibold">WEB & MOBILE DEVELOPERS</span></h2></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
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
                        <div className={`mt-3 text-center ${formMessage.type === "success" ? "text-success" : "text-danger"}`}>
                          {formMessage.text}
                        </div>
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
      {/* Success Popup Modal */}
      {showSuccessModal && (
        <div
          style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0,4,28,0.6)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center" }}
          onClick={() => setShowSuccessModal(false)}
        >
          <div
            style={{ backgroundColor: "#fff", borderRadius: "16px", padding: "48px 36px 40px", maxWidth: "440px", width: "90%", textAlign: "center", position: "relative", boxShadow: "0 16px 48px rgba(0,4,28,0.22)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setShowSuccessModal(false)} style={{ position: "absolute", top: "14px", right: "16px", background: "none", border: "none", fontSize: "20px", color: "#9B9FB3", cursor: "pointer", lineHeight: 1 }} aria-label="Close">✕</button>
            <div style={{ width: "72px", height: "72px", borderRadius: "50%", backgroundColor: "rgba(78, 192, 103, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
              <div style={{ width: "52px", height: "52px", borderRadius: "50%", backgroundColor: "#42ca36", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12.5l4.5 4.5 9.5-10" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <h5 style={{ color: "#060E41", fontWeight: 700, fontSize: "20px", marginBottom: "10px" }}>Message Sent Successfully!</h5>
            <p style={{ color: "#777984", fontSize: "14px", marginBottom: "28px", lineHeight: "1.6" }}>Thank you for reaching out.<br />We'll get back to you shortly.</p>
          </div>
        </div>
      )}
      </div>
    </>
  );
}

export default About;



