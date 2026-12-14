import React, { useEffect, useState } from "react";
import SubmitButton from "../helpers/SubmitButton";
import { Row, Col, Form, Container, Modal } from 'react-bootstrap';
import PhoneInput, { isValidPhoneNumber, parsePhoneNumber } from "react-phone-number-input";
import 'react-phone-number-input/style.css';
import "./realestate.css";
import centerimages from "../../Assets/centerimages.webp"
import MacBook from "../../Assets/Homegi.webp"
import GalaxyTab from "../../Assets/Temge.webp"
import maskImage from "../../Assets/maskimage.webp";
import { ImArrowUpRight2 } from "react-icons/im";
import { Helmet } from "react-helmet-async";
import axios from "axios";
import { buildApiUrl } from "../../utils/apiUrl";
import Intuitive from '../../Assets/Intuitive.webp';
import software from '../../Assets/software.webp'
import mls from '../../Assets/mls.webp'
import proper from '../../Assets/proper.webp'
import real from '../../Assets/real.webp'
import idx from '../../Assets/idx.webp'
import hoa from '../../Assets/hoa.webp'
import estate from '../../Assets/estate.webp'
import solution from '../../Assets/solution.webp'
import arvr from '../../Assets/arvr.webp'
import chatboxs from '../../Assets/chatboxs.webp'
import automaction from '../../Assets/automaction.webp'
import aot from '../../Assets/aot.webp'
import virtuaal from '../../Assets/virtuaal.webp'
import settingarrow from '../../Assets/settingarrow.webp'
import phnkey from '../../Assets/phnkey.webp'
import handollar from '../../Assets/handollar.webp'
import webapi from '../../Assets/webapi.webp'
import mobilemls from '../../Assets/mobilemls.webp'
import mobilemlsapp from '../../Assets/mobilemlsapp.webp'
import legacy from '../../Assets/legacy.webp'
import homes from '../../Assets/homes.webp'
import property from '../../Assets/property.webp'
import tenant from '../../Assets/tenant.webp'
import sevice from '../../Assets/sevice.webp'
import backup from '../../Assets/backup.webp'
import party from '../../Assets/party.webp'
import risks from '../../Assets/risks.webp'
import tenders from '../../Assets/tenders.webp'
import regulation from '../../Assets/regulation.webp'
import idxint from '../../Assets/idxint.webp'
import globes from '../../Assets/globes.webp'
import designidx from '../../Assets/designidx.webp'
import phnphn from '../../Assets/phnphn.webp'
function Realestate() {
  // Modal states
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
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const leftItems = [
    {
      label: 'Real Estate Management Software',
      icon: software,
      mobileWidth: '30px',
      mobileHeight: '30px',
      desktopWidth: '35px',
      desktopHeight: '35px'
    },
    {
      label: 'Multiple Listing Service (MLS)',
      icon: mls,
      mobileWidth: '28px',
      mobileHeight: '27px',
      desktopWidth: '30px',
      desktopHeight: '30px'
    },
    {
      label: 'RETS (Real Estate Transaction Standard)',
      icon: mls,
      mobileWidth: '30px',
      mobileHeight: '25px',
      desktopWidth: '30px',
      desktopHeight: '30px'
    },
    {
      label: 'Property Management',
      icon: proper,
      mobileWidth: '32px',
      mobileHeight: '32px',
      desktopWidth: '39px',
      desktopHeight: '36px'
    }
  ];
  const rightItems = [
    {
      label: 'Real Estate Valuation Engines',
      icon: real,
      mobileWidth: '34px',
      mobileHeight: '30px',
      desktopWidth: '34px',
      desktopHeight: '36px'
    },
    {
      label: 'IDX (Internet Data Exchange)',
      icon: idx,
      mobileWidth: '30px',
      mobileHeight: '30px',
      desktopWidth: '34px',
      desktopHeight: '40px'
    },
    {
      label: 'HOA Management',
      icon: hoa,
      mobileWidth: '31px',
      mobileHeight: '31px',
      desktopWidth: '37px',
      desktopHeight: '37px'
    },
    {
      label: 'Real Estate Mortgages',
      icon: estate,
      mobileWidth: '33px',
      mobileHeight: '32px',
      desktopWidth: '37px',
      desktopHeight: '37px'
    }
  ];
  const servicesData = [
    {
      title: "Predictive Analytics Solutions",
      description: "We use advanced algorithms to analyze large datasets, delivering accurate, data-driven insights.",
      image: solution,
      mobileWidth: "25px",
      mobileHeight: "25px",
      desktopWidth: "42px",
      desktopHeight: "30px"
    },
    {
      title: "AR/VR Immersiveness",
      description:
        "Create 3D tours, floor plans, and virtual designs to transform how clients view and interact with properties.",
      image: arvr,
      mobileWidth: "28px",
      mobileHeight: "27px",
      desktopWidth: "39px",
      desktopHeight: "43px"
    },
    {
      title: "AI Chatbots",
      description:
        "Our AI chatbots answer queries, engage visitors, and streamline customer interactions instantly.",
      image: chatboxs,
      mobileWidth: "30px",
      mobileHeight: "25px",
      desktopWidth: "45px",
      desktopHeight: "44px"
    },
    {
      title: "Intelligent Process Automation",
      description:
        "Automate tasks with machine learning and NLP to boost efficiency and detect trends.",
      image: automaction,
      mobileWidth: "26px",
      mobileHeight: "32px",
      desktopWidth: "38px",
      desktopHeight: "40px"
    },
    {
      title: "IoT Implementation",
      description:
        "Use smart sensors and real-time monitoring to provide insights and detect issues proactively.",
      image: aot,
      mobileWidth: "32px",
      mobileHeight: "26px",
      desktopWidth: "40px",
      desktopHeight: "40px"
    },
    {
      title: "Virtual Assistants",
      description:
        "Integrate with MLS, CRM, and social media to deliver instant property stats and market data.",
      image: virtuaal,
      mobileWidth: "29px",
      mobileHeight: "29px",
      desktopWidth: "44px",
      desktopHeight: "44px"
    },

  ];
  const realEstateServices = [
    {
      icon: settingarrow,
      title: "MLS Software Development Services",
      description:
        "Custom MLS platforms that let agents and brokers manage listings, sales, and market trends efficiently with real-time insights.",
      mobileWidth: "27px",
      mobileHeight: "31px",
      desktopWidth: "38px",
      desktopHeight: "38px"
    },
    {
      icon: phnkey,
      title: "Real Estate Accounting Software",
      description:
        "Tailored accounting tools that automate commissions, track performance, and simplify financial reporting for real estate businesses.",
      mobileWidth: "33px",
      mobileHeight: "30px",
      desktopWidth: "34px",
      desktopHeight: "37px"
    },
    {
      icon: handollar,
      title: "Real Estate Transaction Software",
      description:
        "Centralized platforms for secure document storage, deal management, and seamless collaboration between clients and teams.",
      mobileWidth: "30px",
      mobileHeight: "33px",
      desktopWidth: "32px",
      desktopHeight: "32px"
    },
    {
      icon: webapi,
      title: "RESO Web API Integration",
      description:
        "Integration services that sync with MLS and IDX systems, ensuring accurate, updated property data for better decision-making.",
      mobileWidth: "31px",
      mobileHeight: "27px",
      desktopWidth: "36px",
      desktopHeight: "31px"
    },
  ];
  const featureItems = [
    {
      icon: mobilemls,
      iconStyle: { width: "25px", height: "30px" },
      title: "Custom Real Estate Applications",
      description:
        "We build native and cross-platform apps for property managers, agents, and tenants, enabling efficient management and communication.",
      mobileWidth: "20px",
      mobileHeight: "35px",
      desktopWidth: "25px",
      desktopHeight: "35px"
    },
    {
      icon: mobilemlsapp,
      iconStyle: { width: "30px", height: "30px" },
      title: "MLS-Integrated Mobile Apps",
      description:
        "Our MLS mobile apps keep agents and buyers informed with instant alerts on price changes, new listings, open house schedules, and driving directions.",
      mobileWidth: "25px",
      mobileHeight: "35px",
      desktopWidth: "25px",
      desktopHeight: "35px"
    },
    {
      icon: legacy,
      iconStyle: { width: "30px", height: "30px" },
      title: "Cloud Migration & Modernization",
      description:
        "We migrate real estate software to the cloud, unifying data, boosting performance, improving scalability, and enhancing accessibility.",
      mobileWidth: "35px",
      mobileHeight: "35px",
      desktopWidth: "35px",
      desktopHeight: "35px"
    },
  ];
  const propertyFeatures = [
    {
      icon: homes,
      title: "Residential Property Management",
      description:
        "Secure, role-based access and easy payment tools make managing residential properties simple and efficient.",
      mobileWidth: "28px",
      mobileHeight: "30px",
      desktopWidth: "35px",
      desktopHeight: "34px"
    },
    {
      icon: property,
      title: "Commercial Property Management",
      description:
        "Advanced features and analytics help you oversee commercial spaces and maximize your property’s potential.",
      mobileWidth: "28px",
      mobileHeight: "30px",
      desktopWidth: "40px",
      desktopHeight: "33px"
    },
    {
      icon: tenant,
      title: "Tenant Onboarding & Management Development",
      description:
        "Streamlined onboarding and management tools ensure a smooth and professional experience for every tenant.",
      mobileWidth: "26px",
      mobileHeight: "32px",
      desktopWidth: "42px",
      desktopHeight: "47px"
    },
  ];
  const cardData = [
    {
      img: sevice,
      title: "IT Services for Real Estate",
      desc: "24/7 support, app development, analytics, and BI for seamless operations.",
      mobileWidth: "30px",
      mobileHeight: "30px",
      desktopWidth: "50px",
      desktopHeight: "49px"
    },
    {
      img: backup,
      title: "Cloud & Backup",
      desc: "Secure cloud storage and backup for seamless collaboration and disaster recovery.",
      mobileWidth: "25px",
      mobileHeight: "30px",
      desktopWidth: "54px",
      desktopHeight: "54px"
    },
    {
      img: party,
      title: "Integration & Support",
      desc: "Integrate external platforms efficiently with expert development and maintenance support.",
      mobileWidth: "30px",
      mobileHeight: "30px",
      desktopWidth: "52px",
      desktopHeight: "48px"
    },
    {
      img: risks,
      title: "Risk Analysis",
      desc: "Comprehensive risk checks to protect transactions and ensure resilience.",
      mobileWidth: "30px",
      mobileHeight: "30px",
      desktopWidth: "40px",
      desktopHeight: "40px"
    },
    {
      img: tenders,
      title: "Recovery & Data Backup",
      desc: "Backup and disaster recovery solutions tailored for real estate needs.",
      mobileWidth: "40px",
      mobileHeight: "30px",
      desktopWidth: "46px",
      desktopHeight: "46px"
    },
    {
      img: regulation,
      title: "Compliance",
      desc: "Automated compliance tools to keep you up-to-date and audit-ready.",
      mobileWidth: "30px",
      mobileHeight: "35px",
      desktopWidth: "38px",
      desktopHeight: "59px"
    }
  ];
  const idxFeatures = [
    {
      icon: idxint,
      title: "Smart IDX Integration",
      description:
        "Seamlessly connect search engine analytics, content automation, and CRM enhancements to help your real estate team capture and convert more leads, more efficiently.",
      mobileWidth: "30px",
      mobileHeight: "31px",
      desktopWidth: "42px",
      desktopHeight: "42px"
    },
    {
      icon: globes,
      title: "Dynamic IDX Websites",
      description:
        "We deliver powerful IDX integration, intuitive listing search modules, and client-focused features to elevate the user experience and drive measurable online engagement.",
      mobileWidth: "33px",
      mobileHeight: "30px",
      desktopWidth: "36px",
      desktopHeight: "36px"
    },
    {
      icon: designidx,
      title: "Responsive IDX Designs",
      description:
        "Our responsive IDX web designs, mobile apps, and indexable web pages are crafted for both style and functionality ensuring an exceptional, user-friendly experience across all devices.",
      mobileWidth: "25px",
      mobileHeight: "30px",
      desktopWidth: "35px",
      desktopHeight: "35px"
    },
  ];

  return (
    <>
      <Helmet>
        <title>Real Estate Software Development Company| RowthTech</title>
        <meta name="description" content="Build powerful property platforms with RowthTech real estate software development services including listing portals, CRM systems, and smart digital tools." />

              {/* Open Graph Tags */}
                <meta property="og:title" content="Real Estate Software Development Company| RowthTech" />
                <meta
                  property="og:description"
                  content="Build powerful property platforms with RowthTech real estate software development services including listing portals, CRM systems, and smart digital tools."
                />
           <meta property="og:image" content="https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png" />
      </Helmet>
      <div className="main_div" style={{ overflowX: "hidden" }}>
        <div className="d-block">
          <div className="container-fluid position-relative p-0 d-md-block d-none">
            <div className="row flex-column flex-lg-row p-0 position-relative pt-0 mt-0">
              {/* Mobile Banner */}
              <div className="col-lg-6 d-flex align-items-center ps-0">
                <img
                  src="https://rowthautoss3.s3.ap-south-1.amazonaws.com/colmbg.webp"
                  alt="Real Estate Mobile Banner"
                  className="d-none"
                  style={{ maxHeight: "240px", objectFit: "cover" }}
                />
              </div>

              {/* Desktop Banner */}

            </div>

            {/* Banner Content */}
            <div className="real_banner_image pt-md-5 pt-4 pb-4 pb-md-0 d-md-block d-none" style={{ height: '600px', backgroundSize: 'cover', backgroundPosition: 'center' }}>
              <div className="container w-100 ps-lg-5 pt-0">
                <div className="row align-items-center pt-0 pt-md-5 px-0 ps-lg-0 mt-0 mt-md-0">
                  <div className="col-lg-7 col-7 col-md-10 text-center text-md-start ps-lg-5 pt-5 pt-md-0">
                    <p className="mb-2 mb-md-2 add_orange_Color">Real Estate</p>
                    <h1 className="banner-title font_color fw-semibold">
                      REAL ESTATE SOFTWARE <br /> DEVELOPMENT
                    </h1>
                    <p
                      className="add_small_text"
                      style={{ textAlign: "justify", hyphens: "auto" }}
                    >
                      Empower your real estate business with innovative software tailored
                      to your needs. Our expertise in real estate software development
                      ensures streamlined operations, enhanced client engagement, and
                      data-driven decision making.
                    </p>

                    {/* CTA Button */}
                    <div className="mt-md-5 mt-3 d-flex justify-content-center justify-content-md-start mb-2 mb-md-0">
                      <div
                        className="d-flex add_btn_format_circle_hover"
                        onClick={() => handleShow("Contact Our Experts")}
                      >
                        <button className="ps-3 add_btn_format fw-semibold py-2 ms-4 ms-md-0 rounded-pill">
                          Contact Our Experts
                        </button>
                        <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                          <ImArrowUpRight2 className="fw-bold arrow_icon" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 text-center banner-image mt-4 mt-md-0 d-none d-md-block"></div>
                </div>
              </div>
            </div>
          </div>
          <div className="container position-relative p-0 d-md-none d-block">
            <div className="row flex-column flex-lg-row p-0 position-relative pt-0 mt-0">
              {/* Mobile Banner */}
              <div className="col-lg-6 d-flex align-items-center ps-0">
                <img
                  src="https://rowthautoss3.s3.ap-south-1.amazonaws.com/colmbg.webp"
                  alt="Real Estate Mobile Banner"
                  className="d-none"
                  style={{ maxHeight: "240px", objectFit: "cover" }}
                />
              </div>

              {/* Desktop Banner */}

            </div>
            <div className="real_banner_image2 pt-md-5 pt-4 pb-4 pb-md-0 d-md-none d-block" style={{ height: '260px', backgroundSize: 'cover', backgroundPosition: 'center' }}>
              <div className="container w-100 ps-lg-5 pt-0">
                <div className="row align-items-center pt-0 pt-md-5 px-0 ps-lg-0 mt-0 mt-md-0">
                  <div className="col-md-7 text-start ps-lg-5 pt-5 pt-md-0">
                    <p className="mb-2 mb-md-2 add_orange_Color">Real Estate</p>
                    <p className="banner-title font_color fw-semibold">
                      REAL ESTATE SOFTWARE <br /> DEVELOPMENT
                    </p>
                    {/* CTA Button */}
                    <div className="mt-md-5 mt-3 d-flex justify-content-start mb-2 mb-md-0">
                      <div
                        className="d-flex add_btn_format_circle_hover"
                        onClick={() => handleShow("Contact Our Experts")}
                      >
                        <button className="ps-3 add_btn_format fw-semibold py-2 rounded-pill">
                          Contact Our Experts
                        </button>
                        <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                          <ImArrowUpRight2 className="fw-bold arrow_icon" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 text-center banner-image mt-4 mt-md-0 d-none d-md-block"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="add_second_bg_image pb-lg-5 pb-md-0  pb-4 pt-md-0 pt-4">
          <div className="container d-md-none d-lg-block d-block">
            <div className="row mx-auto">
              <Row className="align-items-center text-center text-md-start mx-auto pb-0 pb-md-0">
                <Col md={4}>
                  {leftItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="d-flex align-items-center pb-md-4 mb-4 justify-content-start row"
                    >
                      <div className="col-auto px-0 order-1 order-md-2">
                        <div className="icon-box">
                          <img
                            src={item.icon}
                            alt={item.label}
                            className="img-fluid d-md-none"
                            style={{ width: item.mobileWidth || '25px', height: item.mobileHeight || '25px' }}
                          />
                          <img
                            src={item.icon}
                            alt={item.label}
                            className="img-fluid d-none d-md-block"
                            style={{ width: item.desktopWidth || '35px', height: item.desktopHeight || '35px' }}
                          />
                        </div>
                      </div>
                      <div className="col-9 order-2 order-md-1 text-md-end text-start">
                        <span className="add_small_text">{item.label}</span>
                      </div>
                    </div>
                  ))}
                </Col>

                <Col md={4} className="text-center mb-4 pb-md-0 pb-4 mb-md-0 d-flex align-items-center justify-content-center">
                  <img
                    src={centerimages}
                    alt="Real estate software solutions"
                    className=" center-image"
                  />
                </Col>
                <Col md={4} className="px-0 ps-md-5 d-md-block d-none">
                  {rightItems.map((item, idx) => (
                    <div key={idx} className="d-flex align-items-center pb-md-4 mb-4 mx-auto row">
                      <div className="col-auto px-0">
                        <div className="icon-box">
                          <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi d-md-none" style={{ width: item.mobileWidth || '25px', height: item.mobileHeight || '25px' }} />
                          <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi d-none d-md-block" style={{ width: item.desktopWidth || '35px', height: item.desktopHeight || '35px' }} />
                        </div>
                      </div>
                      <div className="col-9 text-start">
                        <span className="add_small_text">{item.label}</span>

                      </div>

                    </div>
                  ))}
                </Col>
                <Col md={4} className="px-0 ps-md-5  d-md-none d-block pb-3">
                  {rightItems.map((item, idx) => (
                    <div key={idx} className="d-flex align-items-center pb-md-4 mb-4 mx-auto row">
                      <div className="col-10 text-end">
                        <span className="add_small_text">{item.label}</span>

                      </div>
                      <div className="col-auto px-0">
                        <div className="icon-box">
                          <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi d-md-none" style={{ width: item.mobileWidth || '25px', height: item.mobileHeight || '25px' }} />
                          <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi d-none d-md-block" style={{ width: item.desktopWidth || '35px', height: item.desktopHeight || '35px' }} />
                        </div>
                      </div>


                    </div>
                  ))}
                </Col>
              </Row>

            </div>
          </div>
          <div className="container d-md-block d-lg-none d-none">
            <div className="row mx-auto">
              <Row className="align-items-center text-center text-md-start mx-auto pb-0 pb-md-0">
                  <Col md={12} className="text-center mb-4 pb-md-0 pb-4 mb-md-0 d-flex align-items-center justify-content-center">
                  <img
                    src={centerimages}
                    alt="Real estate software solutions"
                    className=" center-image"
                  />
                </Col>
                <Col md={4}>
                  {leftItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="d-flex align-items-center pb-md-4 mb-4 justify-content-start row"
                    >
                      <div className="col-auto px-0 order-1 order-md-2">
                        <div className="icon-box">
                          <img
                            src={item.icon}
                            alt={item.label}
                            className="img-fluid d-md-none"
                            style={{ width: item.mobileWidth || '25px', height: item.mobileHeight || '25px' }}
                          />
                          <img
                            src={item.icon}
                            alt={item.label}
                            className="img-fluid d-none d-md-block"
                            style={{ width: item.desktopWidth || '35px', height: item.desktopHeight || '35px' }}
                          />
                        </div>
                      </div>
                      <div className="col-9 order-2 order-md-1 text-md-end text-start">
                        <span className="add_small_text">{item.label}</span>
                      </div>
                    </div>
                  ))}
                </Col>

              
                <Col md={4} className="px-0 ps-md-5 d-md-block d-none">
                  {rightItems.map((item, idx) => (
                    <div key={idx} className="d-flex align-items-center pb-md-4 mb-4 mx-auto row">
                      <div className="col-auto px-0">
                        <div className="icon-box">
                          <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi d-md-none" style={{ width: item.mobileWidth || '25px', height: item.mobileHeight || '25px' }} />
                          <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi d-none d-md-block" style={{ width: item.desktopWidth || '35px', height: item.desktopHeight || '35px' }} />
                        </div>
                      </div>
                      <div className="col-9 text-start">
                        <span className="add_small_text">{item.label}</span>

                      </div>

                    </div>
                  ))}
                </Col>
                <Col md={4} className="px-0 ps-md-5  d-md-none d-block pb-3">
                  {rightItems.map((item, idx) => (
                    <div key={idx} className="d-flex align-items-center pb-md-4 mb-4 mx-auto row">
                      <div className="col-10 text-end">
                        <span className="add_small_text">{item.label}</span>

                      </div>
                      <div className="col-auto px-0">
                        <div className="icon-box">
                          <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi d-md-none" style={{ width: item.mobileWidth || '25px', height: item.mobileHeight || '25px' }} />
                          <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi d-none d-md-block" style={{ width: item.desktopWidth || '35px', height: item.desktopHeight || '35px' }} />
                        </div>
                      </div>


                    </div>
                  ))}
                </Col>
              </Row>

            </div>
          </div>
          <div className=" Aibg mt-md-0 mt-0">
            <div className=" w-100 ">
              <div className="row align-items-center mt-md-0 mt-0 py-md-5 pt-0 px-0  ps-lg-0 d-flex justify-content-center mx-auto">
                <div className="col-lg-7 col-md-8 col-12 pt-md-0 pt-4 text-center text-md-center px-0">
                  <h2 className="add_font_head_card  text-white fw-semibold text_orange mb-0">
                    Experience the Future of Real Estate-Explore Game-Changing Technology
                  </h2>
                  <p class="my-4 add_orange_Color text-white"><span className="blank_div"></span>AI Virtual Staging</p>

                  <div
                    className="d-flex add_btn_format_circle_hover text-center justify-content-center"
                    onClick={() => handleShow("TALK TO AN EXPERT")}
                  >
                    <button className="ps-3 add_btn_format fw-semibold py-2 ms-4 ms-md-0 rounded-pill">
                      Learn More
                    </button>
                    <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                      <ImArrowUpRight2 className="fw-bold arrow_icon" />
                    </div>
                  </div>
                </div>
                <div className="col-md-6 text-center banner-image mt-4 mt-md-0"></div>
              </div>
            </div>
          </div>
          <div className="container px-0">

            <div className="col-12  heading_ParentFontcontent_Realstate mx-auto mt-md-0 pt-md-0 mb-md-0">
              <div className="row mx-auto ">
                <div class="col-12 text-start mt-md-5 mb-md-0 my-3">
                  <h2 class="mb-0 add_font_head_card text-md-center text-start">Experienced Real Estate Software Developers
                  </h2>
                </div>
                <div className="col-md-10 col-lg-7 col-12 mx-auto my-md-3">
                  <p className="add_small_text text-md-center text-start">Enhance your real estate business with tailored software solutions designed by industry experts.
                    Our team specializes in building robust, multi-purpose platforms that streamline operations, improve efficiency, and drive growth.</p>
                </div>
                <div className="col-md-12 col-lg-6 col-12 realestate5">

                  <div className="row my-md-0 show_desktop d-md-block d-none">
                    <div className=" col-12 pt-4 py-md-0 mx-md-auto ">
                      <img
                        src={MacBook}
                        alt="Real estate software"
                        loading="lazy"
                        className="w-100"
                      />
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-lg-6 col-12 text-capitalize">

                  <div className="row mx-auto ">

                  </div>
                  <div className="realestate4 row my-md-3 mt-3  mx-auto">
                    {realEstateServices.map((service, index) => (
                      <div key={index} className="col-12 my-md-2 mb-3 mx-md-auto ps-lg-4 px-0">
                        <div className="row d-flex align-items-start justify-content-start mx-auto">

                          <div className="col-md-1 col-auto icon-box change-color-icon-box mt-md-1 me-md-4 me-0 d-flex align-items-cente justify-content-center">
                            <img
                              src={service.icon}
                              alt="rowthtech_img"
                              loading="lazy"
                              className="img-fluid add_icon_size_multi d-md-none"
                              style={{ width: service.mobileWidth || '25px', height: service.mobileHeight || '25px' }}
                            />
                            <img
                              src={service.icon}
                              alt="rowthtech_img"
                              loading="lazy"
                              className="img-fluid add_icon_size_multi d-none d-md-block"
                              style={{ width: service.desktopWidth || '35px', height: service.desktopHeight || '35px' }}
                            />
                          </div>
                          <div className="col col-md-10 ">
                            <h3 className="text-capitalize m-0 add_span_data fw-semibold">
                              {service.title}
                            </h3>
                            <p className="col-12 add_small_text pt-1" style={{ textAlign: "justify" }}>{service.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}


                    <div className="col-md-auto col-12 d-flex align-items-center justify-content-md-start justify-content-center mt-4 mb-4 mb-md-0 ms-3">
                      <div className="row">
                        <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                          onClick={() => handleShow("Get a Custom MLS Solution")}
                        >
                          <button
                            className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill"
                          >
                            Get a Custom MLS Solution
                          </button>
                          <div
                            className="d-flex align-items-center justify-content-center add_btn_format_circle">
                            <ImArrowUpRight2 className="fw-bold arrow_icon" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="pb-md-0 pb-0 px-0 px-md-0 add_second_bg_image" >
          <div className="container px-0 px-md-0 py-md-5 py-4">
            <div className="row justify-content-center mx-auto">
              <div class="col-12 text-start mt-md-0 mb-md-0 my-md-3 mt-0 mb-3">
                <h2 class="mb-0 add_font_head_card text-md-center text-start ">Transformative Real Estate Solutions Driven by AI & Innovation
                </h2>
              </div>
              <div className="col-md-9 col-12 mx-auto my-md-3">
                <p className="add_small_text text-md-center text-start">Leverage AI, IoT, blockchain, and AR/VR to transform your real estate business.
                  Our innovative solutions enhance prospecting and lead generation across all real estate sectors for maximum impact.</p>
              </div>
              <div className="col-12 mt-lg-5 mt-lg-2 mt-md-0 mt-0">
                <div className="row g-md-3 g-2 mx-auto">
                  {servicesData.map((service, index) => (
                    <div
                      className="col-6 col-sm-12 col-md-4 position-relative mb-md-0 mb-0"
                      key={index}
                    >
                      <div className="row h-100 mx-auto">
                        <div className="col py-lg-4 py-md-3 text-center py-2 px-lg-4 px-md-3 px-2">
                          <div className="row d-flex align-items-center justify-content-center">
                            <div className="col-auto rounded-pill p-3 add_rounded_width" style={{ backgroundColor: "#F1FAFE" }} >
                              <img
                                src={service.image}
                                alt={service.title}
                                className="d-md-none"
                                style={{ width: service.mobileWidth || "25px", height: service.mobileHeight || "25px" }}
                              />
                              <img
                                src={service.image}
                                alt={service.title}
                                className="d-none d-md-block"
                                style={{ width: service.desktopWidth || "35px", height: service.desktopHeight || "35px" }}
                              />
                            </div>
                            <div className="col-12 my-md-3 my-2 px-0">
                              <h3 className="add_span_data fw-semibold mb-0">{service.title}</h3>
                            </div>
                            <div className="col-12">
                              <p className="mb-0 add_font_card_para_data text-center">{service.description}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-md-auto col-12 d-flex align-items-center  justify-content-center mt-md-5 mt-4 mb-4 d-md-block d-none">
                <div className="row">
                  <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover" onClick={() => handleShow("Ready to transform your real estate business with AI?")}
>
                    <button
                      className="ps-md-3 ps-2 add_btn_format ms-0 ms-md-0 fw-semibold py-2 rounded-pill"
                    >
                      Ready to transform your real estate business with AI?
                    </button>
                    <div
                      className="d-flex align-items-center justify-content-center add_btn_format_circle">
                      <ImArrowUpRight2 className="fw-bold arrow_icon" />
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
        <div className="bluecover text-white py-md-5 py-5 px-0 px-md-5">
          <div className="container">
            <div className="row align-items-center mx-auto">
              <div className="col-12 text-md-center text-start">
                <h2 className=" mb-2 add_font_head_card text-white">Comprehensive Real Estate Software Development
                </h2>
                <p className="text-light mb-4 add_small_text col-md-8 col-12 mx-auto">We create advanced web and mobile solutions tailored to the unique needs of real estate enterprises, streamlining operations and enhancing business performance.</p>
              </div>


              <div className="col-lg-7 ps-0">
                <div className="row mx-auto mb-3 mb-md-0">
                  <div className="col-12  mt-md-4 mt-3">
                    <h3 className="fw-semibold mb-md-3 mb-2 add_span_data ">Intuitive Real Estate Software Development Services
                    </h3>
                    <p className="pb-md-4 mb-4 text-white add_small_text">Our team crafts intuitive web and mobile applications that revolutionize real estate workflows, automate everyday processes, and deliver instant, effortless access to critical market insights.</p>
                  </div>
                </div>

                <div className="mb-md-4 mb-0 row mx-auto">
                  {featureItems.map((item, index) => (
                    <div className="d-flex align-items-start pb-md-4 mb-4 pb-3" key={index}>
                      <div className="col-md-1 col-auto d-flex align-items-center justify-content-center mt-md-1 me-4 icon-box change-color-icon-box">
                        <img src={item.icon} alt="" style={item.iconStyle} />
                      </div>
                      <div className="col-10">
                        <h3 className="fw-semibold mb-2 add_span_data">{item.title}</h3>
                        <p className="mb-0 text-white add_small_text" style={{ textAlign: "justify" }}>{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>



                <div className="col-md-auto col-12 d-flex justify-content-center justify-content-md-start mt-md-4 mt-0">
                  <div className="row">
                    <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                      onClick={() => handleShow("Start Your Custom App Project")}
                    >
                      <button
                        className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill"
                      >
                        Start Your Custom App Project
                      </button>
                      <div
                        className="d-flex align-items-center justify-content-center add_btn_format_circle">
                        <ImArrowUpRight2 className="fw-bold arrow_icon" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-5 text-center mt-4 mt-lg-0 d-lg-block d-md-none d-none">
                <img
                  src={Intuitive}
                  alt="Custom Real Estate"
                  className=" rounded add_big_img"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="add_second_bg_image">
          <div className="container px-0">
            <div className="row mx-auto">
              <div className="col-12  heading_ParentFontcontent_Realstate mx-auto mt-md-0 pt-md-0 mb-md-5 px-0">
                <div className="row mx-auto ">
                  <div class="col-12 text-start mt-md-5 mb-md-0 my-3">
                    <h2 class="mb-0 add_font_head_card text-md-center text-start ">Personalized Property Management Platforms for Your Business
                    </h2>
                  </div>
                  <div className="col-md-10 col-12 mx-auto my-md-3">
                    <p className="add_small_text text-md-center text-start">We deliver customized, web-based property management platforms that empower businesses, academic institutions, and organizations to optimize their operations and elevate job performance.</p>
                  </div>
                  <div className="col-lg-6 col-md-12 col-12 realestate5 d-flex align-items-center">

                    <div className="row my-md-0 show_desktop d-md-block d-none">
                      <div className=" col-12  py-md-0 mx-md-auto ">
                        <img
                          src={GalaxyTab}
                          alt="Rental Property Management Dashboard"
                          loading="lazy"
                          className="width1 object_fit image_heigths"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-12 col-12 box_size  text-capitalize px-0">
                    <div className="realestate4 row my-md-3 mt-0 mx-auto">
                      <div className="col-12 my-md-2 mt-0 ps-md-0 ps-0 mx-md-auto">
                        <div className="row mx-auto">
                          <div className="col-12 col-md-12 mx-auto pb-md-4 mb-4 pb-3">
                            <h3 className="text-capitalize m-0 add_span_data fw-semibold">
                              Comprehensive Rental Property Management
                            </h3>
                            <p className="col-12 add_small_text m-0 pt-2">
                              Our advanced solutions streamline rental property management and tenant onboarding,
                              automating essential business processes for greater efficiency and seamless workflows.
                            </p>
                          </div>
                        </div>
                      </div>

                      {propertyFeatures.map((item, index) => (
                        <div className="d-flex align-items-start pb-md-4 mb-4 pb-3 pe-5 pe-md-0" key={index}>
                          <div className="col-md-1 col-auto d-flex align-items-center justify-content-center mt-md-1 me-4 icon-box change-color-icon-box">
                            <img src={item.icon} alt="" className="img-fluid add_icon_size_multi" />
                          </div>
                          <div className="col-lg-11 col-11 col-md-10">
                            <h6 className="fw-semibold mb-1 add_span_data">{item.title}</h6>
                            <p className="mb-0 add_small_text" style={{ textAlign: "justify" }}>{item.description}</p>
                          </div>
                        </div>
                      ))}
                      <div className="col-md-auto col-12 d-flex justify-content-center justify-content-md-start mt-0 pb-lg-4 pb-4 pb-md-0 mb-md-0">
                        <div className="row">
                          <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                            onClick={() => handleShow("Book a Free Consultation")}
                          >
                            <button
                              className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill"
                            >
                              Book a Free Consultation
                            </button>
                            <div
                              className="d-flex align-items-center justify-content-center add_btn_format_circle">
                              <ImArrowUpRight2 className="fw-bold arrow_icon" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bluebg pb-md-5 pt-md-5 pb-0 px-0 px-md-0">
          <div className="container px-0 px-md-0 py-lg-5 py-md-0 py-4">
            <div className="row justify-content-center mx-auto">
              <div className="col-12 mt-md-0 mt-2 px-0">
                <div className="row g-md-2 g-3 mx-auto">
                  {/* Left side static content */}
                  <div className="col-lg-6 col-md-12 col-12 px-0">
                    <div className="row mx-auto">
                      <div className="col-12 text-start mt-md-2 mb-md-0 mb-3 mt-0">
                        <h2 className="mb-0 add_font_head_card text-start text-white">
                          Transform Your Real Estate Business with Rowthtech’s Custom Solutions
                        </h2>
                      </div>
                      <div className="col-12 mx-auto my-md-3">
                        <p className="add_small_text text-start text-white">
                          At Rowthtech, we empower real estate professionals with tailored software solutions
                          designed to streamline workflows, enhance productivity, and address your unique
                          operational challenges. Our expertise helps you optimize every aspect of your
                          business, ensuring efficiency and growth.
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* Right side mapped cards */}
                  {cardData.map((card, idx) => (
                    <div key={idx} className="col-6 col-sm-12 col-md-6 col-lg-3 position-relative mb-md-0 mb-0">
                      <div className="row h-100 mx-auto">
                        <div className="col py-md-4 text-center py-3 px-md-3 px-2 add_bg_color_card">
                          <div className="row d-flex align-items-center justify-content-center">
                            <div className="col-auto rounded-pill p-3 add_rounded_width" style={{ backgroundColor: "#F5F5F5" }}>
                              <img src={card.img} alt="" className="d-md-none" style={{ width: card.mobileWidth || "25px", height: card.mobileHeight || "25px" }} />
                              <img src={card.img} alt="" className="d-none d-md-block" style={{ width: card.desktopWidth || "35px", height: card.desktopHeight || "35px" }} />
                            </div>
                            <div className="col-12 my-md-3 my-2">
                              <h3 className="add_span_data fw-semibold mb-0">{card.title}</h3>
                            </div>
                            <div className="col-12">
                              <p className="mb-0 add_font_card_para_data text-center">{card.desc}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="add_second_bg_image">
          <div className="container px-0">
            <div className="row mx-auto">
              <div className="col-12  heading_ParentFontcontent_Realstate mx-auto mt-md-0 pt-md-0 mb-md-5 mb-4 px-0">
                <div className="row mx-auto ">
                  <div class="col-12 text-start mt-md-5 mb-md-0 my-3">
                    <h2 class="mb-0 add_font_head_card text-md-center text-start ">IDX-Powered Digital Solutions for Real Estate

                    </h2>
                  </div>
                  <div className="col-lg-7 col-md-10 col-12 mx-auto my-md-3">
                    <p className="add_small_text text-md-center text-start">Boost your lead generation with IDX-powered solutions that ensure seamless connectivity, automated content, and smart property search for the right prospects every time.</p>
                  </div>
                  <div className="col-lg-6 col-md-12 col-12 box_size text-capitalize px-0">
                    <div className="realestate4 row my-lg-3 mt-md-0 mt-0 mx-auto">
                      <div className="col-12 my-md-2 mt-lg-4 mt-md-0 mt-0 mx-md-auto px-0">
                        <div className="row mx-auto">
                          <div className="col-12 col-md-12 mx-auto pb-md-4 mb-4 pb-3">
                            <h3 className="text-capitalize m-0 add_span_data fw-semibold">
                              Internet Data Exchange (IDX)
                            </h3>
                            <p className="col-12 add_small_text m-0 pt-2">
                              Give your business a competitive edge and maximize online visibility
                              with up-to-date property listings, while safeguarding seller data and
                              building buyer trust.
                            </p>
                          </div>
                        </div>
                      </div>
                      {idxFeatures.map((item, index) => (
                        <div key={index} className="d-flex align-items-start pb-4 pe-5 pe-md-0">
                          <div className="col-md-1 col-auto d-flex align-items-center justify-content-center mt-md-1 me-4 icon-box change-color-icon-box ">
                            <img
                              src={item.icon}
                              alt={item.title}
                              className="img-fluid add_icon_size_multi d-md-none"
                              style={{ width: item.mobileWidth || '25px', height: item.mobileHeight || '25px' }}
                            />
                            <img
                              src={item.icon}
                              alt={item.title}
                              className="img-fluid add_icon_size_multi d-none d-md-block"
                              style={{ width: item.desktopWidth || '35px', height: item.desktopHeight || '35px' }}
                            />
                          </div>
                          <div className="col-lg-11 col-11 col-md-10">
                            <h3
                              className="fw-semibold mb-1 add_span_data"
                              style={item.title === "Responsive IDX Designs" ? { whiteSpace: "nowrap" } : {}}
                            >
                              {item.title}
                            </h3>
                            <p className="mb-0 add_small_text" style={{ textAlign: "justify" }}>{item.description}</p>
                          </div>
                        </div>
                      ))}
                      <div className="col-md-auto col-12 d-flex justify-content-center justify-content-md-start mt-4 d-md-block d-none">
                        <div className="row">
                          <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                            onClick={() => handleShow("Explore IDX Solutions")}
                          >
                            <button
                              className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill"
                            >
                              Explore IDX Solutions
                            </button>
                            <div
                              className="d-flex align-items-center justify-content-center add_btn_format_circle">
                              <ImArrowUpRight2 className="fw-bold arrow_icon" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-6 col-md-12 col-12 realestate5">

                    <div className="row mt-5 my-md-0 show_desktop d-md-block d-none">
                      <div className=" col-10 pt-4 py-lg-0 pb-md-5 mx-md-auto ">
                        <img
                          src={phnphn}
                          alt="rowthtech_img"
                          loading="lazy"
                          className="width1 object_fit image_heigth2"
                        />
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="bg_img_Add">
          <div className="container">
            <div className="row mx-auto">
              <div className="col-md-12 col-12 mx-auto">
                <div className="row">
                  <div className="col-lg-9 col-md-10 col-12">
                    <h2 className="mb-0 fw-semibold text-white add_font_bg_section text-center text-lg-start text-md-center fs-2">Start your digital transformation
                      <sapn className="mb-0 "> journey with us today.</sapn> </h2>
                  </div>

                  <div className="col-lg-3 col-md-12 col-12 d-flex align-items-center justify-content-lg-end justify-content-md-center justify-content-center mt-3 mt-lg-0 mt-md-4">
                    <div className="row">

                      <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                        onClick={() => handleShow("TALK TO AN EXPERT")}
                      >

                        <button
                          className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill"
                        >
                          TALK TO AN EXPERT
                        </button>
                        <div
                          className="d-flex align-items-center justify-content-center add_btn_format_circle">
                          <ImArrowUpRight2 className="fw-bold arrow_icon" />
                        </div>
                      </div>
                    </div>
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
      </div>
    </>
  );
}

export default Realestate;




