import React, { useEffect, useState, useRef } from "react";
import SubmitButton from "../helpers/SubmitButton";
import { useForm } from "react-hook-form";
import { Helmet } from "react-helmet-async";
import ToastHandle from "../helpers/handleToastify";
import "./home.css";
import SwiperCore, { Autoplay, EffectCoverflow, FreeMode, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "../../../node_modules/aos/dist/aos.css";
import "../../../node_modules/swiper/swiper-bundle.min.css";
import "../../../node_modules/swiper/swiper.min.css";
import {
  deliveryApp,
  edureka,
  imgHome,
  imgHome5,
  imgHome6,
  iphone14,
  leranPanda,
  modernImg,
  mooverImg,
} from "../../static content/images";
import Hundrad from "../../Assets/Hundrad.webp";
import maskImage from "../../Assets/maskimage.webp";
import drsoniya from "../../Assets/Dr.Sonya-Logo.svg";
import teletak from "../../Assets/Teletak.svg";
import africabuy from "../../Assets/africabuy.svg";
import bmg from "../../Assets/bmg.svg";
import rcm from "../../Assets/rcm.svg";
import endoorphin from "../../Assets/Endoorphin.svg";
import accountspro from "../../Assets/Accountspro.svg"
import { motion } from "framer-motion";
import axios from "axios";
import { buildApiUrl } from "../../utils/apiUrl";
import probillLogo from "../../Assets/probilllogo.webp";
import probillImg from "../../Assets/Probill copy.webp";
import turnsLogo from "../../Assets/turnslogo.svg";
import turnsImg from "../../Assets/Truns.webp";
import EasygovLogo from "../../Assets/EasygovLogo.svg";
import PragmaticLogo from "../../Assets/PragmaticLogo.svg";
import Easygov from "../../Assets/Easygov.webp";
import macImg from "../../Assets/Pragmatic.webp";
import { ImArrowUpRight2 } from "react-icons/im";
import 'react-phone-number-input/style.css';
import oneImg from "../../Assets/0ne.webp";
import twoImg from "../../Assets/two.webp";
import threeImg from "../../Assets/three.webp";
import fourImg from "../../Assets/four.webp";
import fiveImg from "../../Assets/five.webp";
import sixImg from "../../Assets/six.webp";
import sevenImg from "../../Assets/seven.webp";
import eightImg from "../../Assets/eight.webp";
import webImg from "../../Assets/messege.png";
import appImg from "../../Assets/soft.png";
import mobileImg from "../../Assets/digital.png";
import apiImg from "../../Assets/aiml.png";
import settingImg from "../../Assets/it.png";
import tvImg from "../../Assets/dev.png";
import {
  Button,
  Card,
  Container,
  Row,
  Form,
  Modal,
  Tab, Nav, Col
} from "react-bootstrap";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import LightweightEarthScene from "../Earth/LightweightEarthScene";
import {
  MdOutlineKeyboardArrowLeft,
  MdOutlineKeyboardArrowRight,
} from "react-icons/md";
import tmcImg from "../../Assets/tmcImg.webp";
import TMCLogo from "../../Assets/TMCLogo.webp";
import CanberraImg from "../../Assets/CanberraImg.webp";
import CanberraLogo from "../../Assets/CanberraLogo.webp";
import AlmataImg from "../../Assets/AlmataImg.webp";
import AlmataLogo from "../../Assets/AlmataLogo.webp";
import PhoneInput, { isValidPhoneNumber, parsePhoneNumber } from "react-phone-number-input";
SwiperCore.use([EffectCoverflow, Autoplay, Pagination]);
const logos = [
  // drsoniya,
  teletak,
  africabuy,
  bmg,
  rcm,
  endoorphin,
  accountspro,
  turnsLogo,
  EasygovLogo,
  PragmaticLogo,
  CanberraLogo,
  AlmataLogo
];

function HomePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const slider_img = [
    { image: imgHome },
    { image: mooverImg },
    { image: imgHome5 },
    { image: imgHome6 },
    { image: modernImg },
    { image: deliveryApp },
    { image: iphone14 },
    { image: leranPanda },
    { image: edureka },
  ];
  const [apiResponse, setApiResponse] = useState("");
  const formDataResponseStatus = apiResponse?.status;
  const formDataResponseMessage = apiResponse?.data?.message;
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

  // 🔘 Jab button click ho, uska title set karke modal open karo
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
  useEffect(() => {
    const section = document.querySelector(".industry-cards-containers");

    const handleScroll = () => {
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // section kitna viewport me dikh raha hai (0 = top, 1 = fully visible)
      const progress = 1 - rect.top / windowHeight;

      // clamp karo 0 se 1 tak
      const clamped = Math.max(0, Math.min(1, progress));

      const maxTranslate = 100; // max move 50px tak hi

      // 1st column -> niche
      document
        .querySelectorAll(".industry-column-11 .industry-card")
        .forEach((el) => {
          el.style.transform = `translateY(${clamped * maxTranslate}px)`;
        });

      // 3rd column -> upar
      document
        .querySelectorAll(".industry-column-13 .industry-card")
        .forEach((el) => {
          el.style.transform = `translateY(-${clamped * maxTranslate}px)`;
        });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  const industryData = [
    // Column 1
    [
      {
        src: oneImg,
        alt: "Finance & Insurance",
        title: "Finance & Insurance",
        desc: "Secure, scalable fintech solutions for faster transactions and smarter service.",
        height: "200px",
      },
      {
        src: twoImg,
        alt: "Business Automation",
        title: "Business Automation",
        desc: "Automate workflows, cut manual tasks, and scale efficiently.",
        height: "200px",
      },
    ],
    // Column 2
    [
      {
        src: threeImg,
        alt: "Automotive",
        title: "Automotive",
        desc: "Smart software for fleet tracking and connected vehicles.",
        height: "190px",
      },
      {
        src: fourImg,
        alt: "Food & Beverages Software",
        title: "Food & Beverages",
        desc: "Tools to streamline orders, optimize delivery, and engage customers.",
        height: "190px",
      },
      {
        src: fiveImg,
        alt: "Cyber Security",
        title: "Cyber Security",
        desc: "Robust solutions to protect digital assets and ensure compliance.",
        height: "190px",
      },
    ],
    // Column 3
    [
      {
        src: sixImg,
        alt: "Retail & E-Commerce",
        title: "Retail & E-Commerce",
        desc: "Tech that boosts sales, manages inventory, and delivers seamless shopping.",
        height: "230px",
      },
      {
        src: sevenImg,
        alt: "Real Estate Software",
        title: "Real Estate Software",
        desc: "Platforms for virtual tours, listings, and efficient management.",
        height: "230px",
      },
      {
        src: eightImg,
        alt: "Banking Software",
        title: "Banking Software",
        desc: "Secure, user-friendly apps and systems for modern finance.",
        height: "230px",
      },
    ],
  ];
  const servicesData = [
    {
      title: "Mobile App Development",
      description: "We create sleek, responsive apps tailored to your needs. From native to cross-platform, our apps boost engagement and deliver smooth user experiences.",
      image: webImg,
      color: "rgba(181, 250, 181, 0.7)"
    },
    {
      title: "Software Development",
      description: "We develop custom software solutions that enhance performance, modernize systems, and drive innovation.",
      image: appImg,
      color: "rgba(211, 160, 245, 0.7)"
    },
    {
      title: "Digital Transformation",
      description: "We modernize legacy systems with agile, digital-first solutions to boost efficiency, upgrade infrastructure, and maintain your competitive edge.",
      image: mobileImg,
      color: "rgba(240, 134, 250, 0.7)"
    },
    {
      title: "AI & ML",
      description:
        "We create AI systems that automate tasks, improve decisions, and drive growth. From generative AI to analytics, our solutions solve real-world challenges.",
      image: apiImg,
      color: "rgba(248, 185, 143, 0.7)"


    },
    {
      title: "IT Consulting",
      description:
        "We guide tech decisions to align with goals, cut costs, and boost efficiency. Our experts ensure you choose the right technology for long-term success.",
      image: settingImg,
      color: "rgba(255, 156, 152, 0.7)"

    },
    {
      title: "DevOps",
      description:
        "We unify development and operations to deliver faster, improve quality, and boost collaboration.",
      image: tvImg,
      color: "rgba(177, 226, 173, 0.7)"
    },
  ];
  useEffect(() => {
    if (formDataResponseStatus === 200) {
      ToastHandle("success", formDataResponseMessage);
      handleReset();
      setApiResponse(null);
    } else if (formDataResponseStatus === 400) {
      ToastHandle("error", formDataResponseMessage);
    }
  }, [formDataResponseStatus]);

  useEffect(() => {
    if (window.innerWidth >= 280 && window.innerWidth <= 768) {
      // setShowHide(false); // This line was removed as per the new_code
    }
  }, [window.innerWidth]);
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false, // arrows are handled manually
    autoplay: true,
    autoplaySpeed: 5000, // 10 seconds in milliseconds
  };
  const sliderRef = React.useRef(null);
  const mobileSliderRef = useRef(null);
  const settingss = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 5000, // 10 seconds in milliseconds
  };
  const projects = [
    {
      Text: "Probill RCM",
      title: probillLogo,
      subtitle: "Streamlining Healthcare Revenue Smarter, Faster, and Fully Compliant.",
      description:
        "ProBill RCM is a comprehensive healthcare revenue cycle management platform, built to simplify billing, claims, and compliance for medical professionals and institutions. We developed the entire RCM software from the ground up creating a scalable, secure, and user-friendly system tailored for the healthcare industry. From automation of billing workflows to advanced reporting, we ensured ProBill delivers efficiency and accuracy at every step. ",
      image: probillImg,
      alt: "ProBill RCM medical billing platform",  // ✅ alt tag
      logoWidth: 160,
      logoHeight: 43,
      link: "https://probillrcm.com/"
    },

    {
      Text: "TURNS APP",
      title: turnsLogo,
      subtitle: "Delivering speed, accuracy, and efficiency through unified POS and rider apps.",
      description:
        "TurnsApp is an advanced POS (Point-of-Sale) and rider navigation solution designed for businesses to streamline operations and deliveries. We developed both the POS system and the rider navigation app, enabling businesses to manage sales efficiently and optimize delivery routes in real time. Our solutions helped TurnsApp deliver convenience, speed, and reliability for its users. ",
      image: turnsImg,
      alt: "Turns laundromat and dry cleaning management platform", // ✅ alt tag
      logoWidth: "160px",

    },
    {
      Text: "Easygov",
      title: EasygovLogo,
      subtitle: "Driving digital inclusion through technology for accessible governance.",
      description:
        'EasyGov (an initiative under Jio Platforms) makes welfare schemes, subsidies, and government services more accessible to citizens in India through digital innovation. We served as their dedicated technology support team, helping build and refine their product stack. From backend systems to user-facing interfaces, we contributed to EasyGov’s mission of driving digital inclusion and transparency. ',
      image: Easygov,
      alt: "Don Cruz premium tequila brand website", // ✅ alt tag
      logoWidth: 120,
      logoHeight: 100,
      link: "https://doncruzplatinium.com/",
    },
    {
      Text: "Pragmatic Play",
      title: PragmaticLogo,
      subtitle: "Powering world-class gaming experiences with next-gen software innovation",
      description:
        "Pragmatic Play is a global leader in the iGaming industry, offering a wide range of online casino games, slots, and live dealer solutions. We executed a technology upgrade for their software ecosystem, optimizing performance, enhancing scalability, and ensuring smooth integration across platforms to support seamless gaming experiences worldwide. ",
      image: macImg,
      alt: "Almata AI-powered business model platform", // ✅ alt tag
      logoWidth: "149px",
      link: "https://www.almata.co.jp/",
    },
    {
      Text: "Tata Memorial",
      title: TMCLogo,
      subtitle: "Atoms in the sicence of nation",
      description:
        "Tata Memorial is one of India’s leading healthcare institutions, known for its excellence in cancer research and treatment. We collaborated with Tata Memorial to develop and implement IoT-based solutions that enhance healthcare operations and patient management. Our work focused on leveraging connected devices and real-time data to improve efficiency, monitoring, and care delivery across their facilities. Through our IoT innovations, Tata Memorial strengthened its ability to provide smarter, data-driven healthcare services ensuring precision, reliability, and better patient outcomes.  ",
      image: tmcImg,
      alt: "", // ✅ alt tag
      logoWidth: "85px",

    },
    {
      Text: "University of Canberra",
      title: CanberraLogo,
      subtitle: "Gamified Learning Solutions for the Next Generation of Students",
      description:
        "University of Canberra collaborated with us to develop a set of gamified learning applications designed to make education more interactive and engaging for children. Built using Unity, these games combine entertainment with education helping students grasp complex concepts through play-based learning. Our team designed and developed immersive environments, interactive challenges, and progress-based rewards to encourage curiosity and retention. By blending education with gameplay, we created digital experiences that made learning both fun and effective.  ",
      image: CanberraImg,
      alt: "", // ✅ alt tag
      logoWidth: "160px",

    },
    {
      Text: "Almata Global",
      title: AlmataLogo,
      subtitle: "Strengthening cybersecurity resilience.",
      description:
        "Almata Global partnered with us to strengthen its cybersecurity framework through a comprehensive Cyber Risk Assessment. Our engagement focused on evaluating key aspects of their digital ecosystem from surface exposure to data safety ensuring the organization maintained a secure and resilient online presence. Through this assessment, Almata Global gained stronger cyber resilience, minimized potential threats, and demonstrated a proactive commitment to information security a key differentiator in their industry.  ",
      image: AlmataImg,
      alt: "", // ✅ alt tag
      logoWidth: "100px",

    },
  ];
  const swiperRef = useRef();
  const words = ["AI", "Web3", "Mobile", "Web"];
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  useEffect(() => {
    let currentWord = words[index];
    let typingSpeed = isDeleting ? 80 : 150;

    const interval = setInterval(() => {
      if (!isDeleting) {
        // Typing
        if (text.length < currentWord.length) {
          setText((prev) => currentWord.substring(0, prev.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1000); // Wait before deleting
          clearInterval(interval);
        }
      } else {
        // Deleting
        if (text.length > 0) {
          setText((prev) => currentWord.substring(0, prev.length - 1));
        } else {
          setIsDeleting(false);
          setIndex((prev) => (prev + 1) % words.length); // Move to next word
        }
      }
    }, typingSpeed);
    return () => clearInterval(interval);
  }, [text, isDeleting, index, words]);
  useEffect(() => {
    const swiperInstance = swiperRef.current?.swiper;
    if (!swiperInstance || !swiperInstance.wrapperEl) return; // safeguard
    const wrapper = swiperInstance.wrapperEl;
    let translateX = 0;
    const speed = 0.6; // smaller = slower & smoother
    let animationFrame;
    const animate = () => {
      const totalWidth = wrapper.scrollWidth / 2 || 0;
      translateX -= speed;
      // reset translate seamlessly
      if (Math.abs(translateX) >= totalWidth) {
        translateX = 0;
      }
      wrapper.style.transform = `translate3d(${translateX}px, 0, 0)`;
      animationFrame = requestAnimationFrame(animate);
    };
    animationFrame = requestAnimationFrame(animate);
    // cleanup to prevent memory leaks
    return () => cancelAnimationFrame(animationFrame);
  }, []);
  const [activeKey, setActiveKey] = useState("0");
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
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveKey((prevKey) => {
        const next = (parseInt(prevKey) + 1) % projects.length;
        return next.toString();
      });
    }, 15000); // ⏱ change every 5 seconds
    return () => clearInterval(interval); // cleanup
  }, [projects.length]);
  const cardData = [
    {
      title: "Custom Solutions",
      description:
        "Custom websites, backend systems, and mobile apps built for growth with a focus on custom mobile application development.",
    },
    {
      title: "From Idea to MVP",
      description:
        "Turn your ideas into powerful MVPs with fast execution, clean UI, and scalable code ready to attract investors and engage users.",
    },
    {
      title: "Built on Reliable, Scalable Tech",
      description:
        "React, Node.js, Flutter & Firebase flexible, future-ready solutions that effortlessly scale with your business needs.",
    },
  ];
  const tabItemStyle = {
    backgroundColor: "rgba(153, 153, 153, 0.4)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    borderRadius: "7px",
  };

  const projectImageStyle = {
    maxHeight: "550px",
    objectFit: "contain",
  };
  return (
    <>
      <Helmet>
        <title>Mobile App Development Company | Custom Software Development</title>

        <meta name="description" content="Transform your ideas into powerful apps with RowthTech, a trusted mobile app development company delivering secure, scalable Android and iOS solutions." />
        {/* Open Graph Tags */}
        <meta property="og:title" content="Mobile App Development Company | Custom Software Development" />
        <meta
          property="og:description"
          content="Transform your ideas into powerful apps with RowthTech, a trusted mobile app development company delivering secure, scalable Android and iOS solutions."
        />
        <meta property="og:image" content="https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png" />
      </Helmet>
      <div className="add_second_bg_image bg-white">
        <div className="bghome d-none d-md-flex align-items-center justify-content-center pt-5">
          <div className="container-fluid pt-lg-5 pt-md-0">
            <div className="row pt-4 ">
              {/* Left Decoration (Visible on large screens only) */}
              <div className="col-lg-3 d-none d-lg-block">
                <div className="bgtag pt-5"></div>
                <div className="text-center mt-4 " style={{ height: "200px" }}>

                </div>
              </div>
              {/* Center Content */}
              <div className="col-md-6 col-12 text-center pt-5 pb-5 px-0">
                <div>
                  <h1
                    className="banner-title fw-semibold pt-md-0 pt-lg-5 mt-lg-4 mt-md-0"
                    style={{ color: "#474880ff" }}
                  >               Because Boring Tech <br />is a Crime

                    {/* Building Future-Ready <br /> Solutions */}
                  </h1>
                  <div className="d-flex justify-content-center"  >
                    <div style={{ width: "480px" }} className="text-start">
                      <h5
                        className="mt-4 mb-0"
                        style={{ color: "#474880ff", fontWeight: "300", fontSize: "24px" }}
                      >
                        Crafting seamless <span
                          className="typewriter-text text-white bg-dark px-1 fw-semibold ms-1"
                          style={{ fontSize: "25px" }}
                        >
                          {text}
                        </span>
                        <span className="ms-1">experiences</span>
                      </h5>
                      <style>
                        {`
          @keyframes blink {
            0%, 50%, 100% { opacity: 1; }
            25%, 75% { opacity: 0; }
          }
        `}
                      </style>
                    </div>
                  </div>
                  <div className="text-center">
                    <h5 className="mt-0 mb-4" style={{ color: "#474880ff", fontWeight: "300", fontSize: "24px" }}>that fuel growth.</h5>
                  </div>
                  {/* Button Section */}
                  <div className="d-flex justify-content-center pt-3">
                    <div
                      className="d-flex align-items-center add_btn_format_circle_hover justify-content-center ps-5"
                      onClick={() => handleShow("TALK TO AN EXPERT")}
                    >
                      <button className="ps-3 add_btn_format fw-semibold py-2 py-md-3 rounded-pill">
                        Find out More
                      </button>
                      <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                        <ImArrowUpRight2 className="fw-bold arrow_icon" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Decoration (Visible on large screens only) */}
              <div className="col-lg-3 d-none d-lg-block text-start">
                <div className="bgtag2 pt-5"></div>
                <div className="text-center mt-4">
                  <img src={Hundrad} className="w-75" loading="lazy" alt="Decorative" />
                </div>
              </div>
            </div>
          </div>

          {/* Typewriter Cursor Blink Animation */}
          <style>
            {`
      @keyframes blink {
        0%, 50%, 100% { opacity: 1; }
        25%, 75% { opacity: 0; }  
      }
    `}
          </style>
        </div>
        <div className="bghome2 d-block d-md-none d-flex align-items-center justify-content-center" loading="lazy">
          <div className="text-start d-flex align-items-center justify-content-start">
            <div className="content-wrapper">

              {/* Banner Title */}
              <p
                className="banner-title fw-semibold mb-3"
                style={{
                  color: "#474880",
                  fontSize: "1.8rem",
                  lineHeight: "1.3",
                }}
              >
                Because Boring Tech <br />is a Crime
              </p>             {/* Subheading with Typewriter Effect */}
              <div className="d-flex justify-content-start">
                <div className="text-start" style={{ width: 290 }}>
                  <h5
                    className="mb-4"
                    style={{
                      color: "#474880ff",
                      fontWeight: 300,
                      fontSize: "19px",
                      lineHeight: "27px",
                    }}
                  >
                    Crafting seamless <br />
                    <span className="typewriter-text text-white bg-dark px-1">
                      {text}
                      <span className="cursor"></span>
                    </span>{" "}
                    experiences <br />
                    that fuel growth.
                  </h5>
                </div>
              </div>
              <div className="d-flex justify-content-start pt-3">
                <div
                  className="d-flex align-items-center add_btn_format_circle_hover"
                  onClick={() => handleShow("TALK TO AN EXPERT")}
                >
                  <button
                    className="ps-3 add_btn_format fw-semibold py-2 py-md-1 rounded-pill"
                    style={{
                      backgroundColor: "#FFA800",
                      border: "none",
                      color: "#fff",
                      fontSize: "0.9rem",
                      paddingRight: "2.5rem",
                    }}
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
        </div>
        <div style={{ backgroundColor: "#F1FBFF", padding: "10px 0" }}>
          <Swiper
            ref={swiperRef}
            slidesPerView={7}
            spaceBetween={30}
            loop={false}
            allowTouchMove={true} // ✅ enable swipe on mobile
            grabCursor={true}
            speed={400}
            breakpoints={{
              0: { slidesPerView: 2, spaceBetween: 10 },
              480: { slidesPerView: 3, spaceBetween: 15 },
              768: { slidesPerView: 4, spaceBetween: 20 },
              992: { slidesPerView: 5, spaceBetween: 25 },
              1200: { slidesPerView: 7, spaceBetween: 30 },
            }}
            style={{ width: "100%", overflow: "hidden" }} // ✅ ensure responsiveness
          >
            {logos.concat(logos).map((logo, i) => (
              <SwiperSlide key={i} className="sliderdata">
                <div className="d-flex justify-content-center align-items-center">
                  <img
                    src={logo}
                    alt={`logo-${i}`}
                    className="responsive-logo rounded-0 logo"
                    loading="lazy"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="container-fluid py-2 my-0 d-md-block d-none h-100 bg-white px-5">
          <div className="row justify-content-center my-5 px-5 mx-5">
            {cardData.map((card, index) => (
              <div key={index} className="col-md-4 col-sm-6 col-12 py-md-0 py-2 mt-1">
                <div className="my-box p-0 text-center d-flex flex-column justify-content-center card-hover-effect card-hover">
                  <div
                    className="p-5 card-hover d-flex align-items-center flex-column justify-content-center"
                    style={{
                      backgroundColor: "rgb(241, 252, 255)",
                      borderRadius: "35px",
                      height: "235px",
                    }}
                  >
                    <h5 className="pb-0 fw-bold add_top_heading_content">
                      {card.title}
                    </h5>
                    <p className="mb-0 add_top_para_content">{card.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
        <div className="container my-md-5 my-4 mb-3 d-md-none d-block">
          <div id="mobileCardsCarousel" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner">
              {/* Slide 1 */}
              <div className="carousel-item active">
                <div className="px-4 py-4 text-center d-flex flex-column justify-content-center" style={{ backgroundColor: "#343A63", color: "white", border: "2px solid white", borderRadius: "35px", minHeight: "170px" }}>
                  <h5 className="fw-bold add_top_heading_content">Custom Solutions</h5>
                  <p className="mb-0 add_top_para_content">
                    Custom websites, backend systems, and mobile apps built for growth with a focus on custom mobile application development.
                  </p>
                </div>
              </div>
              {/* Slide 2 */}
              <div className="carousel-item">
                <div className="px-4 py-4 text-center d-flex flex-column justify-content-center" style={{ backgroundColor: "#343A63", color: "white", border: "2px solid white", borderRadius: "35px", minHeight: "170px" }}>
                  <h5 className="fw-bold add_top_heading_content">From Idea to MVP</h5>
                  <p className="mb-0 add_top_para_content">
                    Turn your ideas into powerful MVPs with fast execution, clean UI, and scalable code ready to attract investors and engage users.
                  </p>
                </div>
              </div>
              {/* Slide 3 */}
              <div className="carousel-item">
                <div className="px-4 py-4 text-center d-flex flex-column justify-content-center" style={{ backgroundColor: "#343A63", color: "white", border: "2px solid white", borderRadius: "35px", minHeight: "170px" }}>
                  <h5 className="fw-bold add_top_heading_content">Built on Reliable, Scalable Tech</h5>
                  <p className="mb-0 add_top_para_content">
                    React, Node.js, Flutter & Firebase flexible, future-ready solutions that effortlessly scale with your business needs.
                  </p>
                </div>
              </div>
            </div>
            <div className="carousel-indicators mt-3">
              <button type="button" data-bs-target="#mobileCardsCarousel" data-bs-slide-to="0" className="active " aria-current="true" aria-label="Slide 1"></button>
              <button type="button" data-bs-target="#mobileCardsCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
              <button type="button" data-bs-target="#mobileCardsCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
            </div>
          </div>
        </div>
        <div className="bg-white">
          <div className="pb-0 pb-md-0 px-0 px-md-5 add_border_radius_second"
            style={{ backgroundColor: "rgb(246, 252, 255)" }}>
            <div className="container-fluid px-1 px-md-5 py-4 py-md-5">
              <div className="row px-0 px-md-0 px-lg-5 mx-3 justify-content-center mx-auto">
                {/* Section Title */}
                <div className="col-12 text-center d-flex align-items-center justify-content-center">
                  <p className="mb-0 add_orange_Color d-flex align-items-center justify-content-center">
                    <i className="bi bi-arrow-right pe-2 fs-2"></i>
                    Our Services
                  </p>
                </div>
                <div className="col-12 text-center mt-2 mt-md-3">
                  <h2 className="mb-0 add_font_head_card">
                    Drive Your Digital Growth with Reliable, Expert-Led Services
                  </h2>
                </div>
                <div className="col-12 mt-2 mt-md-5 px-2 px-md-0">
                  <div className="row justify-content-center">
                    {servicesData.map((service, index) => (
                      <div key={index}
                        className="col-6 col-md-4 mb-3 mb-md-4 px-2 position-relative"
                        onClick={() => handleShow("Find out More")}
                      >
                        <div className="h-100 add_bg_color_card rounded-5 services-hover-effect p-3 p-md-4 d-flex flex-column justify-content-between">
                          <div className="text-center text-md-start py-0 py-md-4">
                            <img
                              src={service.image}
                              alt={service.title}
                              className="img-fluid img-size-service-card"
                              loading="lazy"
                              style={{
                                filter: `drop-shadow(0 0 15px ${service.color})`,
                                borderRadius: "12px",
                                transition: "transform 0.3s ease",
                              }}
                            />
                            <h3 className="add_top_heading_content mb-2 fw-semibold">{service.title}</h3>
                            <p className="add_font_card_para_data mb-0">{service.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="pt-md-5 pt-4 bg-white">
          <div className="text-center d-flex align-items-center justify-content-center">
            <p className="mb-0 add_orange_Color d-flex align-items-center justify-content-center">
              <i className="bi bi-arrow-right pe-2 fs-2"></i>
              Our Recent Projects
            </p>
          </div>
          <div className="text-center my-3">
            <h2 className="mb-0 add_font_head_card">
              Transforming Ideas into Powerful Applications
            </h2>
          </div>
          <div className="add_second_bg_image blue-box px-lg-5 mt-4">
            <div className="py-md-5 px-md-0 px-lg-5 px-0 mx-md-5 mx-0 text-center position-relative">
              <div className="px-md-0 px-3 mx-md-2 mx-0">
                <Tab.Container activeKey={activeKey} onSelect={setActiveKey}>
                  <Row>
                    {/* ==== Tabs Column ==== */}
                    <Col
                      xs={12}
                      md={12}
                      lg={3}
                      className="mb-4 mb-md-0 d-flex align-items-start align-items-md-center justify-content-md-center justify-content-start"
                    >
                      <Nav
                        variant="pills"
                        className="d-flex flex-row flex-lg-column flex-md-nowrap justify-content-start flex-nowrap overflow-auto overflow-md-visible py-md-0 py-2 w-100"
                      >
                        {projects.map((proj, i) => (
                          <Nav.Item
                            key={i}
                            className="p-0 me-2 me-md-2 me-lg-0 my-md-1 flex-shrink-0 mb-md-3 mb-lg-0"
                            style={tabItemStyle}
                          >
                            <Nav.Link
                              eventKey={i.toString()}
                              className="p-2 tab-width text-nowrap"
                            >
                              <div className="tab-box text-center d-flex justify-content-center align-items-center">
                                <h4 className="mb-0 font-w">{proj.Text}</h4>
                              </div>
                            </Nav.Link>
                          </Nav.Item>
                        ))}
                      </Nav>
                    </Col>

                    {/* ==== Content Column ==== */}
                    <Col
                      xs={12}
                      md={12}
                      lg={9}
                      className="content-column d-flex align-items-center work-tab-content"
                    >
                      <Tab.Content className="w-100 bg-white px-0 px-md-3 py-md-3 py-4 h-100 rounded-4">
                        {projects.map((proj, i) => (
                          <Tab.Pane eventKey={i.toString()} key={i}>
                            <Row className="align-items-center mx-auto">
                              <Col
                                lg={5}
                                md={12}
                                className="text-md-start text-center mb-3 mb-md-0"
                              >
                                <img
                                  src={proj.title}
                                  alt={proj.alt || "Project image"}
                                  width={proj.logoWidth || "auto"}
                                  className="img-fluid"
                                  loading="lazy"
                                />
                                <h5 className="mb-3 mt-3 fw-semibold text-sub">
                                  {proj.subtitle}
                                </h5>
                                <p className="text-work">{proj.description}</p>
                              </Col>
                              <Col
                                lg={7}
                                md={12}
                                className="text-center d-flex align-items-center justify-content-center"
                              >
                                <img
                                  src={proj.image}
                                  alt={proj.subtitle}
                                  className="img-fluid"
                                  style={projectImageStyle}
                                  loading="lazy"
                                />
                              </Col>
                            </Row>
                          </Tab.Pane>
                        ))}
                      </Tab.Content>
                    </Col>
                  </Row>
                </Tab.Container>
              </div>
            </div>
          </div>

        </div>
        <div
          style={{ backgroundColor: "#f3f3f3" }}
          className="add_border_radius_five"
        >
          <div className="row justify-content-center pt-md-5 pt-4 mx-auto">
            <div className="col-12 text-center d-flex align-items-center justify-content-center">
              <p className="mb-0 add_orange_Color d-flex align-items-center justify-content-center">
                <i class="bi bi-arrow-right pe-2 fs-2"></i>
                Our Apps Project{" "}
              </p>
            </div>
            <div className="col-12 text-center mt-0">
              <h2 className="mb-0 add_font_head_card">
                Action Transformation Services</h2>
            </div>
          </div>
          <div className="main-swiper  mt-md-0 overflow-hidden mb-md-0 position-relative  mt-0 mb-0">
            <div className=" swiperheight custom_padding w-100  position-absolute">
              <div className="swipercenterimg"></div>
              <Swiper
                effect={"coverflow"}
                grabCursor={!1}
                centeredSlides={!0}
                speed={2e3}
                loop={true}
                autoplay={true}
                spaceBetween={40}
                autoHeight={false}
                allowTouchMove={true}
                preloadImages={false}
                slidesPerView={"auto"}
                coverflowEffect={{
                  rotate: 1,
                  depth: 200,
                  modifier: 1,
                  slideShadows: false,
                }}
                pagination={{ el: ".swiper-pagination", clickable: false }}
                className="mySwiper"
                breakpoints={{
                  1024: {
                    spaceBetween: 20,
                  },
                  500: {
                    spaceBetween: 12,
                  },
                  400: {
                    spaceBetween: 12,
                  },
                  300: {
                    spaceBetween: 8,
                  },
                }}
              >
                {slider_img.map((elem, index) => {
                  return (
                    <div className="swiper-slide" key={index}>
                      <SwiperSlide>
                        <img
                          className="imgheight"
                          src={elem.image}
                          alt="rowthtech_img"
                          loading="lazy"
                        />
                      </SwiperSlide>
                    </div>
                  );
                })}
              </Swiper>
            </div>
          </div>
        </div>
        <div className="bg_img_Add">
          <div className="container-fluid px-3 px-md-5">
            <div className="row align-items-center justify-content-center text-center text-md-start">
              {/* Text Section */}
              <div className="col-md-9 col-12 mb-3 mb-md-0">
                <h2 className="fw-semibold text-white add_font_bg_section mb-0">
                  Looking to learn more about us?
                  <span> It all starts here.</span>
                </h2>
              </div>
              <div className="col-md-auto col-12 d-flex justify-content-center justify-content-md-end">
                <div
                  className="d-flex align-items-center add_btn_format_circle_hover"
                  onClick={() => handleShow("TALK TO AN EXPERT")}
                  role="button"
                >
                  <button className="add_btn_format fw-semibold py-3 py-md-3 ps-3 rounded-pill border-0 ms-3 ms-md-0">
                    TALK TO AN EXPERT
                  </button>
                  <div className="add_btn_format_circle d-flex align-items-center justify-content-center ">
                    <ImArrowUpRight2 className="arrow_icon fw-bold" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className=" pb-0 px-md-0 px-0 my-3 my-lg-0 my-md-5 add_second_bg_image">
          <div className="container-fluid px-md-5 px-0 mx-0">
            <Row className="align-items-center mx-auto px-md-0 px-lg-5 px-0">
              <Col lg={6} className="mb-4">
                {/* Section Title */}
                <div className="text-start d-flex align-items-center justify-content-md-start justify-content-center">
                  <p className="mb-0 add_orange_Color d-flex align-items-center">
                    <i className="bi bi-arrow-right pe-2 fs-2"></i> Industries
                  </p>
                </div>
                <div className="my-md-3 my-2 text-center text-md-start px-2 px-md-0">
                  <h2 className="mb-0 add_font_head_card">
                    Empowering Industries Through Smart Digital Solutions
                  </h2>
                </div>
                <p className="add_font_card_para pb-4 mb-0">
                  We understand that every industry faces unique challenges and we don’t
                  believe in one-size-fits-all solutions. As a dedicated software and app
                  development company, we work closely with you to turn your goals into
                  smart, scalable solutions — whether you're streamlining operations,
                  enhancing user experiences, or automating complex workflows.
                  <br /><br />
                  From automotive to healthcare and finance, we combine expertise and
                  technology to help businesses thrive.
                </p>
                <div className="d-flex align-items-center justify-content-md-start justify-content-center pb-4" onClick={() => handleShow("TALK TO AN EXPERT")}>
                  <button className="add_btn_format fw-semibold py-3 py-md-3 ps-3 rounded-pill border-0 ms-3 ms-md-0 d-md-block d-none"
                  >
                    Explore More
                  </button>
                  <button
                    className="ps-3 add_btn_format fw-semibold py-2 py-md-1 rounded-pill d-block d-md-none"
                    style={{
                      backgroundColor: "#FFA800",
                      border: "none",
                      color: "#fff",
                      fontSize: "10px",
                      paddingRight: "2.5rem",
                      height: "2.5rem"
                    }}
                  >
                    Explore More                  </button>
                  <div className="add_btn_format_circle d-flex align-items-center justify-content-center ">
                    <ImArrowUpRight2 className="arrow_icon fw-bold" />
                  </div>
                </div>

              </Col>
              <Col md={12} lg={6} className="ps-md-5 d-none d-md-none d-lg-block mt-md-5 industry-cards-containers">
                <Row className="ps-md-0 w-100">
                  {industryData.map((column, colIndex) => (
                    <Col
                      md={4}
                      key={colIndex}
                      className={`${colIndex === 1
                        ? "my-auto industry-column-12"
                        : colIndex === 0
                          ? "mt-5 industry-column-11"
                          : "mt-5 industry-column-13"
                        }`}
                    >
                      {column.map((card, index) => (
                        <div className="mb-3 pe-0 ps-0" key={index}>
                          <Card className="border-0 shadow-sm overflow-hidden h-100 industry-card">
                            <div className="position-relative">
                              <Card.Img
                                src={card.src}
                                alt={card.alt}
                                className="img-fluid object-fit-cover"
                                style={{ height: card.height, transition: "transform 0.3s ease-out" }}
                                loading="lazy"
                              />
                              <div className="position-absolute bottom-0 w-100 text-white px-2 py-3 fw-semibold">
                                <h5 className="add_heading_industry">{card.title}</h5>
                                <p className="mb-0 add_para_industry">{card.desc}</p>
                              </div>
                            </div>
                          </Card>
                        </div>
                      ))}
                    </Col>
                  ))}
                </Row>
              </Col>
              <Col xs={12} className="d-block d-md-block d-lg-none">
                <Row className="mx-md-3 mx-0">
                  {industryData.flat().map((card, index) => (
                    <Col xs={6} className="mb-2 px-1 px-md-2" key={index}>
                      <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        viewport={{ once: false, amount: 0.2 }}
                        whileHover={{ boxShadow: "0px 8px 20px rgba(0,0,0,0.15)" }}
                      >
                        <Card className="border-0 shadow-sm overflow-hidden h-100">
                          <div className="position-relative">
                            <Card.Img
                              src={card.src}
                              alt={card.alt}
                              className="img-fluid object-fit-cover responsive-img"
                              data-desktop-height={card.height}
                              loading="lazy"
                            />
                            <div className="position-absolute bottom-0 w-100 text-white px-2 py-3 fw-semibold">
                              <h5 className="add_heading_industry">{card.title}</h5>
                              <p className="mb-0 add_para_industry">{card.desc}</p>
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    </Col>
                  ))}
                </Row>
              </Col>
            </Row>
          </div>
          {/* section seven  */}
          <div className="border-cover">
            <div className="d-flex align-items-md-center align-items-start justify-content-center">
              <div className="row mt-0 w-100">
                <Col
                  lg={6}
                  className="d-flex justify-content-lg-center justify-content-start justify-content-md-start align-items-center ps-md-5 ps-0 pt-5 pt-md-0 mt-4"
                >
                  <div className="col-md-12 col-lg-8 col-12 px-md-4 px-5 pt-5 pt-md-0">
                    {/* Subtitle */}
                    <div className="text-start pt-4 pt-md-0">
                      <p className="mb-0 add_orange_Color text-white d-flex align-items-center">
                        <i className="bi bi-arrow-right pe-2 fs-2"></i>
                        Global Scale
                      </p>
                    </div>

                    {/* Heading */}
                    <div className="my-md-3 my-2">
                      <h2 className="mb-0 add_font_head_card text-start text-white">
                        Powering Growth Across Borders
                      </h2>
                    </div>
                    {/* Description */}
                    <p className="add_font_card_para mb-4 text-white">
                      Our solutions are engineered for global impact. We partner with clients across
                      the globe to design, build, and scale digital products that align with local
                      market needs while supporting international growth. From agile startups to
                      established enterprises, we combine deep technical expertise with cultural
                      insight to deliver results that resonate in any region.
                    </p>

                    {/* Button */}
                    <div className="mt-4 d-flex justify-content-md-start">
                      <div
                        className="d-flex align-items-center add_btn_format_circle_hover"
                        onClick={() => handleShow("Find out More")}
                      >
                        <button className="add_btn_format fw-semibold py-3 ps-3 rounded-pill">
                          Find out More
                        </button>
                        <div className="add_btn_format_circle d-flex align-items-center justify-content-center">
                          <ImArrowUpRight2 className="fw-bold arrow_icon" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Col>
              </div>
            </div>
          </div>
        </section>

        {/* 🟦 Modal */}
        <Modal show={show} onHide={handleClose} size="xl" centered>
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
                      <p className="mb-0 add_orange_Color d-flex align-items-center justify-start">
                        <i className="bi bi-arrow-right pe-2 fs-2"></i>
                        Contact Us
                      </p>
                    </div>
                    <div className="col-12 text-start my-md-3 mb-md-4 my-2">
                      <h3 className="mb-0 add_font_head_card text-start">
                        Turn Ideas into Reality with Tech Experts
                      </h3>
                    </div>
                    <Form onSubmit={handleSubmit}>
                      <Row>
                        <div className="col-md-6 col-12 mb-3">
                          <Form.Group controlId="formName">
                            {/* <Form.Label>Name</Form.Label> */}
                            <Form.Control
                              className="custom_control py-2"
                              placeholder="Your name here"
                              value={formData.name}
                              onChange={handleChange("name")}
                              style={{
                                fontSize: "16px",
                                color: formData.name ? "black" : "#777984",
                                height: isMobile ? "45px" : "62px",
                              }}
                              required
                            />
                          </Form.Group>
                        </div>
                        <div className="col-md-6 col-12 mb-3">
                          <Form.Group controlId="formEmail">
                            {/* <Form.Label>Email</Form.Label> */}
                            <Form.Control
                              className="custom_control py-2"
                              type="email"
                              placeholder="Your email here"
                              value={formData.email}
                              onChange={handleChange("email")}
                              style={{
                                fontSize: "16px",
                                color: formData.email ? "black" : "#777984",
                                height: isMobile ? "45px" : "62px",
                              }}
                              required
                            />
                          </Form.Group>
                        </div>
                      </Row>
                      <Row className="mb-3">
                        <Col>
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
                      </Row >
                      <Row className="mb-3">
                        <Col>
                          <Form.Group controlId="formMessage">
                            {/* <Form.Label>Message</Form.Label> */}
                            <Form.Control
                              className="custom_control py-2"
                              as="textarea"
                              rows={4}
                              placeholder="Your message here"
                              value={formData.message}
                              onChange={handleChange("message")}
                              style={{
                                fontSize: "16px",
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
                      laoding="lazy"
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
export default HomePage;

