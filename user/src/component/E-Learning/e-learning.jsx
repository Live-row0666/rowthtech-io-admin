import React, { useEffect, useState } from "react";
import SubmitButton from "../helpers/SubmitButton";
import { Row, Col, Button, Form, Container, Card, Modal } from 'react-bootstrap';
import '../E-Learning/e-learning.css'
import PhoneInput, { isValidPhoneNumber, parsePhoneNumber } from "react-phone-number-input";
import 'react-phone-number-input/style.css';
import perameter from "../../Assets/perameter.png"
import lmsdevlopment from "../../Assets/lmsdevlopment.webp"
import softwares from "../../Assets/softwares.webp"
import studentinfoimg from "../../Assets/studentinfoimg.png"
import studentinfoleft from "../../Assets/studentinfoleft.png"
import customizedright from "../../Assets/customizedright.webp"
import customizedright2 from "../../Assets/Custom-web2.webp"
import customizedleft from "../../Assets/Customizedleft.webp"
import customizeleft from "../../Assets/Custom-web.webp"
import bannerLerning from "../../Assets/E-lerningbanner.webp"
import maskImage from "../../Assets/maskimage.webp";
import { ImArrowUpRight2 } from "react-icons/im";
import { Helmet } from "react-helmet-async";
import axios from "axios";
import { buildApiUrl } from "../../utils/apiUrl";
import student from '../../Assets/student.webp'
import Realtime from '../../Assets/Realtime.webp'
import imgtab from '../../Assets/tabimg.webp'
import sealfservice from '../../Assets/selfservice.webp'
import digitalrecord from '../../Assets/digitalrecord.webp'
import studentenrollment from '../../Assets/studentenrollment.webp'
import attendance from '../../Assets/attendance.webp'
import behavior from '../../Assets/behavior.webp'
import aid from '../../Assets/aid.webp'
import selfpaced from '../../Assets/selfpaced.webp'
import customonline from '../../Assets/customonline.webp'
import digital from '../../Assets/digital.webp'
import payment from '../../Assets/payment.webp'
import realtimereporting from '../../Assets/realtimereporting.webp'
import continuingedu from '../../Assets/continuingedu.webp'
import system from '../../Assets/system.webp'
import content from '../../Assets/content.webp'
import based from '../../Assets/based.webp'
import modules from '../../Assets/module.webp'
import lmservice from '../../Assets/lmservice.webp'
import integration from '../../Assets/integration.webp'
import migration from '../../Assets/migration.webp'
import lmsapp from '../../Assets/lmsapp.webp'
import arlms from '../../Assets/arlms.webp'
import basedsolution from '../../Assets/basedsolution.webp'
import rbac from '../../Assets/rbac.webp'
import tools from '../../Assets/tools.webp'
import learning from '../../Assets/learning.webp'
import bspoke from '../../Assets/bspoke.webp'
import aipowered from '../../Assets/aipowered.webp'
import generative from '../../Assets/generative.webp'
import natural from '../../Assets/natural.webp'
import aitutories from '../../Assets/aitutories.webp'
import full from '../../Assets/full.webp'
import studentss from '../../Assets/studentss.webp'
import elearning from '../../Assets/elearning.webp'
import videos from '../../Assets/videos.webp'
import scrom from '../../Assets/scrom.webp'
import cloud from '../../Assets/cloud.webp'
import ecommerceanalytic from '../../Assets/e-commerce+analytic.png'

import elearningsolutions from '../../Assets/elearningsolutions.png'
function ELearning() {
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
    window.scrollTo(0, 0);
  }, []);
  const featureItems = [
    {
      icon: sealfservice,
      iconStyle: { width: '30px' },
      title: 'Self-Service SIS Portals',
      description: 'Scalable self-service portals for students, parents, teachers, and administrators to easily access grades, transcripts, announcements, and school-wide updates anytime, anywhere.',
      mobileWidth: '30px',
      mobileHeight: '35px',
      desktopWidth: '30px',
      desktopHeight: '40px'
    },
    {
      icon: digitalrecord,
      iconStyle: { width: '30px' },
      title: 'Digital Records & Document Management',
      description: 'Our SIS eliminates paperwork by enabling digital upload, storage, and management of academic documents, forms, images, Excel files, and signatures in a secure and organized manner.',
      mobileWidth: '33px',
      mobileHeight: '33px',
      desktopWidth: '28px',
      desktopHeight: '38px'
    },
    {
      icon: studentenrollment,
      iconStyle: { width: '30px' },
      title: 'Student Enrollment Management',
      description: 'We implement dynamic enrollment systems that support seamless course registration, orientation modules, and workflow automation ensuring a smooth onboarding experience.',
      mobileWidth: '35px',
      mobileHeight: '30px',
      desktopWidth: '30px',
      desktopHeight: '30px'
    },
  ];

  const propertyFeatures = [
    {
      icon: attendance,
      title: 'Real-Time Attendance Monitoring',
      description: 'Our intuitive attendance tools let administrators track student attendance in real time with automated reports, alerts, and dashboards.',
      mobileWidth: '26px',
      mobileHeight: '32px',
      desktopWidth: '32px',
      desktopHeight: '38px'
    },
    {
      icon: behavior,
      title: 'Behavioral Insights & Incident Tracking',
      description: 'Track, report, and manage student behavior with dedicated modules for incident logging, disciplinary actions, parental notifications, and mobile alert system integrations.',
      mobileWidth: '29px',
      mobileHeight: '29px',
      desktopWidth: '34px',
      desktopHeight: '34px'
    },
    {
      icon: aid,
      title: 'Smart Financial Aid & Billing Management',
      description: 'We build end-to-end financial aid systems with automated billing, fee payments, vendor management, and detailed reporting to streamline campus accounting.',
      mobileWidth: '32px',
      mobileHeight: '25px',
      desktopWidth: '32px',
      desktopHeight: '40px'
    },
  ];
  const leftFeatures = [
    {
      icon: selfpaced,
      title: "Interactive Learning Experiences at Your Pace",
      description: "We build interactive platforms with self-paced and group learning, adaptive quizzes, assessments, and progress tracking, helping educators evaluate and enhance learner performance effectively.",
      mobileWidth: '24px',
      mobileHeight: '33px',
      desktopWidth: '43px',
      desktopHeight: '33px'
    },
    {
      icon: customonline,
      title: "Seamless Integration with Your Digital Ecosystem",
      description: "Our systems integrate effortlessly with your existing website or intranet, ensuring that your training environment aligns with your branding while offering centralized access to courses, materials, and user data.",
      mobileWidth: '31px',
      mobileHeight: '27px',
      desktopWidth: '35px',
      desktopHeight: '30px'
    },
    {
      icon: digital,
      title: "Smart Credentialing with Digital Badges & Certificates",
      description: "We embed digital credentialing capabilities that allow learners to earn verifiable badges and certifications. These tools enhance learner motivation and provide formal recognition of completed training programs and skills.",
      mobileWidth: '28px',
      mobileHeight: '30px',
      desktopWidth: '28px',
      desktopHeight: '30px'
    },
  ];

  const rightFeatures = [
    {
      icon: payment,
      title: "Integrated Payment Gateway Solutions",
      description: "Our WBT systems offer secure, multi-currency payment integration and seamless connectivity with LMS, LCMS, and major e-commerce platforms for smooth transactions.",
      mobileWidth: '26px',
      mobileHeight: '31px',
      desktopWidth: '40px',
      desktopHeight: '31px'
    },
    {
      icon: realtimereporting,
      title: "Real-Time Analytics & Reporting Dashboards",
      description: "Gain actionable insights with customizable dashboards and real-time reporting tools that track learner progress, course performance, and training outcomes with precision and ease.",
      mobileWidth: '29px',
      mobileHeight: '28px',
      desktopWidth: '35px',
      desktopHeight: '35px'
    },
    {
      icon: continuingedu,
      title: "Webinar & Continuing Education Management",
      description: "Deliver impactful live learning experiences with our webinar tools featuring session recording, screen sharing, presentation modules, and LMS embedding for ongoing professional development.",
      mobileWidth: '32px',
      mobileHeight: '26px',
      desktopWidth: '35px',
      desktopHeight: '35px'
    },
  ];
  const lmsSections = [
    {
      title: 'Custom Student Information System (SIS) Development',
      description:
        'We build tailored SIS platforms that simplify scheduling, attendance, enrollment, grading, records management, and communication all in one unified system.',
      features: featureItems,
      // buttonText: 'Start Your Custom App Project',
      image: studentinfoimg,
      imagePosition: 'right',
    },
    {
      features: propertyFeatures,
      buttonText: 'Schedule a Free Demo',
      image: studentinfoleft,
      imagePosition: 'left',
    },
  ];
  // Banner Data
  const bannerData = {
    title: "Tailored E-Learning Software Development Services",
    subtitle: "E-Learning",
    description: "RowthTech is an e-Learning software development company specializing in custom, interactive, and scalable platforms. Our solutions integrate seamlessly with existing systems and deliver measurable learning outcomes for institutions and enterprises.",
    buttonText: "Talk to Our E-Learning Experts",
    images: {
      mobile: "https://rowthautoss3.s3.ap-south-1.amazonaws.com/colmbg.webp",
      desktop: "https://rowthautoss3.s3.ap-south-1.amazonaws.com/colmbg2.webp"
    }
  };

  // Solutions Section
  const solutionsData = {
    title: "Custom eLearning Software Development Solutions",
    description: "RowthTech creates custom eLearning platforms for K-12 schools, universities, trade institutes, and corporate training. Our solutions provide seamless content delivery, real-time analytics, multi-device support, and scalable infrastructure to boost learning outcomes and engagement.",
    leftItems: [
      {
        label: 'Learning Management Systems',
        icon: system,
        mobileWidth: '35px',
        mobileHeight: '40px',
        desktopWidth: '30px',
        desktopHeight: '38px'
      },
      {
        label: 'Content Authoring',
        icon: content,
        mobileWidth: '38px',
        mobileHeight: '35px',
        desktopWidth: '34px',
        desktopHeight: '31px'
      },
    ],
    centerImage: softwares,
    rightItems: [
      {
        label: 'Student Information Systems',
        icon: studentenrollment,
        mobileWidth: '40px',
        mobileHeight: '38px',
        desktopWidth: '34px',
        desktopHeight: '30px'
      },
      {
        label: 'Web-Based Training',
        icon: based,
        mobileWidth: '36px',
        mobileHeight: '42px',
        desktopWidth: '33px',
        desktopHeight: '38px'
      },
    ]
  };
  // LMS Solutions Section
  const lmsSolutionsData = {
    title: "Results-Driven LMS Software Solutions for Maximum Learning Impact",
    description: "Our expert LMS developers build secure, scalable, and intuitive systems that track courses, engage learners, and ensure compliance for measurable outcomes.",
    subtitle: "Empowering Learning with Custom LMS Solutions",
    subDescription: "We deliver end-to-end LMS development tailored to schools, universities, and businesses supporting learning paths, certification, and multi-role access.",
    features: [
      {
        icon: tools,
        iconStyle: { width: "28px", height: "35px" },
        title: "Smarter eLearning Tools",
        description: "Seamless live video, messaging, forums, VoIP, streaming, and file sharing for hybrid and remote learning."
      },
      {
        icon: learning,
        iconStyle: { width: "35px", height: "35px" },
        title: "Gamified Learning",
        description: "Points, badges, leaderboards, storytelling, and 2D/3D simulations to boost engagement and course completion."
      },
      {
        icon: modules,
        iconStyle: { width: "34px", height: "35px" },
        title: "Custom Modules & Plugin",
        description: "Tailored LMS features, analytics, automation, and integrations with Zoom, Google Classroom, and Salesforce."
      },
      {
        icon: lmservice,
        iconStyle: { width: "35px", height: "30px" },
        title: "LMS Consulting & Integration",
        description: "End-to-end expert support for design, compliance, and fully scalable, future-ready LMS systems."
      }
    ],
    image: lmsdevlopment,
    buttonText: "Start Your Custom App Project"
  };

  // Services Section
  const servicesData = [
    {
      title: "LMS Integration",
      description: "Connect with Salesforce, Office 365, and Google Workspace for centralized learning.",
      image: integration,
      mobileWidth: "25px",
      mobileHeight: "30px",
      desktopWidth: "47px",
      desktopHeight: "47px"
    },
    {
      title: "LMS Migration",
      description: "Securely transfer courses, user data, and records with SSO-enabled transitions.",
      image: migration,
      mobileWidth: "28px",
      mobileHeight: "25px",
      desktopWidth: "46px",
      desktopHeight: "46px"
    },
    {
      title: "LMS Mobile Apps",
      description: "Cross-platform apps with offline access, time sync, and push notifications.",
      image: lmsapp,
      mobileWidth: "30px",
      mobileHeight: "28px",
      desktopWidth: "32px",
      desktopHeight: "44px"
    },
    {
      title: "AR & VR in LMS",
      description: "Enhance learning with immersive 3D simulations and realistic virtual experiences.",
      image: arlms,
      mobileWidth: "26px",
      mobileHeight: "32px",
      desktopWidth: "39px",
      desktopHeight: "43px"
    },
    {
      title: "Cloud LMS",
      description: "Deliver scalable cloud-based platforms with fast content delivery and global access.",
      image: basedsolution,
      mobileWidth: "32px",
      mobileHeight: "26px",
      desktopWidth: "58px",
      desktopHeight: "50px"
    },
    {
      title: "RBAC in LMS",
      description: "Assign role-based permissions to improve data security, access control, and efficiency.",
      image: rbac,
      mobileWidth: "29px",
      mobileHeight: "29px",
      desktopWidth: "47px",
      desktopHeight: "47px"
    },
  ];
  const contentAuthoringDataList = [
    {
      image: "https://via.placeholder.com/400x300?text=Image+1",
      title: "Content Authoring Software Development",
      description: "We develop responsive web and mobile applications to streamline eLearning content creation, automate repetitive tasks, and provide seamless access to educational resources and learner insights.",

      features: [
        {
          icon: tools,
          title: "Instructional Strategy Integration",
          description: "We integrate proven instructional design models like ADDIE, SAM, Kemp, Kirkpatrick, and Bloom’s Taxonomy to create structured, goal-oriented eLearning platforms.",
          mobileWidth: "30px",
          mobileHeight: "30px",
          desktopWidth: "30px",
          desktopHeight: "41px"
        },
        {
          icon: learning,
          title: "Interactive Content Creation",
          description: "We build interactive learning content with animations, motion paths, quizzes, gamified elements, and personalized audio feedback to boost engagement and knowledge retention.",
          mobileWidth: "30px",
          mobileHeight: "30px",
          desktopWidth: "30px",
          desktopHeight: "30px"
        },
      ],
    },
    {
      image: "https://via.placeholder.com/400x300?text=Image+2",

      features: [
        {
          icon: ecommerceanalytic,
          title: "Real-Time Learning Analytics",
          description: "Track real-time learner performance with advanced analytics, custom filters (by date, location, device), and interactive dashboards.",
          mobileWidth: "28px",
          mobileHeight: "32px",
          desktopWidth: "28px",
          desktopHeight: "32px"
        },
        {
          icon: bspoke,
          title: "Custom Digital Learning Materials",
          description: "We deliver tailored eLearning content using global fonts, 360° visuals, and multimedia enhancements for highly immersive subject matter delivery.",
          mobileWidth: "32px",
          mobileHeight: "28px",
          desktopWidth: "32px",
          desktopHeight: "28px"
        },
      ],
      buttonText: "Get Contact Authoring Solutions"

    },
  ];

  // Enterprise LMS Section
  const enterpriseLMSData = {
    title: "Integrated Learning Management Software Solutions",
    description: "We deliver scalable LMS solutions designed for enterprise training needs from employee development and compliance training to seamless tech integrations. Our systems automate learning workflows and boost workforce performance.",
    features: [
      "Advanced Learning Analytics",
      "CRM, ERP, and HRIS Integration",
      "Mobile-Responsive Learning",
      "Compliance Management",
      "Assessments & Quizzes",
      "Gamification Tools",
      "Smart Learning Groups",
      "Video Conferencing & Webinars",
      "Personalized Learning Paths",
      "Built-in Course Creation Tools",
      "Custom Dashboards",
      "Interactive Knowledge Checks",
      "Localization Support",
      "Single Sign-On (SSO)",
      "Learner progress tracking",
      "User management"
    ],
    image: perameter,
    buttonText: "Get Tailored Enterprise LMS Solutions"
  };
  // AI Solutions Section
  const aiSolutionsData = {
    title: "Revolutionizing AI-Powered eLearning Solutions",
    description: "AI is transforming the eLearning landscape by personalizing experiences, automating content creation, and enabling real-time learner support driving deeper engagement and better outcomes for modern learners.",
    features: [
      {
        icon: aipowered,
        title: 'Adaptive Learning with AI',
        mobileWidth: '25px',
        mobileHeight: '30px',
        desktopWidth: '47px',
        desktopHeight: '43px',
        description: 'Use AI to personalize content, detect patterns, and adapt to each learner’s style.'
      },
      {
        icon: generative,
        title: 'AI-Generated Content',
        description: 'Create engaging, multilingual course material faster with AI tools like image generation and voice synthesis.',
        mobileWidth: '28px',
        mobileHeight: '27px',
        desktopWidth: '43px',
        desktopHeight: '43px'
      },
      {
        icon: natural,
        title: 'AI Tutors & Chatbots',
        description: 'Provide instant support, feedback, and immersive learning via virtual tutors and chatbots.',
        mobileWidth: '30px',
        mobileHeight: '25px',
        desktopWidth: '49px',
        desktopHeight: '35px'
      },
      {
        icon: aitutories,
        title: 'NLP eLearning Tools',
        description: 'Enable smart chatbots and voice-based systems to understand and respond naturally to learners.',
        mobileWidth: '26px',
        mobileHeight: '32px',
        desktopWidth: '44px',
        desktopHeight: '46px'
      },
    ],
    buttonText: "Transform Learning with AI Solutions"
  };
  // Real Estate Solutions Section
  const realEstateData = {
    title: "Seamless eLearning Software Support Services",
    description: "Our expert LMS support team delivers 24/7 assistance to maintain peak performance across your eLearning ecosystem. From troubleshooting and system upgrades to real-time monitoring and SCORM compliance, we ensure minimal downtime and seamless learning experiences for educators and learners alike.",
    cards: [
      {
        img: full,
        title: "Virtual Classroom Support",
        desc: "We manage virtual classrooms with seamless live video and interactive real-time collaboration.",
        mobileWidth: "25px",
        mobileHeight: "30px",
        desktopWidth: "44px",
        desktopHeight: "48px"
      },
      {
        img: studentss,
        title: "Student Management Support",
        desc: "We streamline admin tasks, track performance, and enable real-time communication.",
        mobileWidth: "28px",
        mobileHeight: "27px",
        desktopWidth: "50px",
        desktopHeight: "35px"
      },
      {
        img: elearning,
        title: "LMS Software Upgrades",
        desc: "Upgrade content, UI/UX, and backend for better compatibility and learning outcomes.",
        mobileWidth: "30px",
        mobileHeight: "25px",
        desktopWidth: "46px",
        desktopHeight: "46px"
      },
      {
        img: videos,
        title: "Video Conferencing",
        desc: "Integrate Zoom, Teams, and Meet for uninterrupted hybrid or live classes.",
        mobileWidth: "26px",
        mobileHeight: "32px",
        desktopWidth: "42px",
        desktopHeight: "43px"
      },
      {
        img: cloud,
        title: "Cloud LMS Support",
        desc: "Enable multi-device access, reduce IT infrastructure costs, and support global learners.",
        mobileWidth: "32px",
        mobileHeight: "26px",
        desktopWidth: "41px",
        desktopHeight: "35px"
      },
      {
        img: scrom,
        title: "SCORM Compliance Help",
        desc: "Ensure SCORM/AICC compliance for all fully reusable, easily trackable learning modules.",
        mobileWidth: "29px",
        mobileHeight: "29px",
        desktopWidth: "41px",
        desktopHeight: "35px"
      }
    ],
    buttonText: "Get Expert LMS Support Now"
  };
  // Footer Section
  const footerData = {
    title: "Start your digital transformation",
    highlight: "journey with us today.",
    buttonText: "TALK TO AN EXPERT"
  };
  // Helper component for service cards
  const ServiceCard = ({ service }) => (
    <div className="col-6 col-sm-12 col-md-4 position-relative mb-md-0 mb-0 px-1">
      <div className="row h-100 mx-auto">
        <div className="col py-md-4 text-center py-2 px-md-4 px-1">
          <div className="row d-flex align-items-center justify-content-center">
            <div className="col-auto rounded-pill p-3 add_rounded_width" style={{ backgroundColor: "#F1FAFE" }}>
              <img
                src={service.image}
                alt={service.title}
                loading="lazy"
                className="d-md-none"
                style={{ width: service.mobileWidth || "25px", height: service.mobileHeight || "25px" }}
              />
              <img
                src={service.image}
                alt={service.title}
                loading="lazy"
                className="d-none d-md-block"
                style={{ width: service.desktopWidth || "35px", height: service.desktopHeight || "35px" }}
              />
            </div>
            <div className="col-12 my-md-3 my-2">
              <h3 className="add_span_data fw-semibold mb-0">{service.title}</h3>
            </div>
            <div className="col-12">
              <p className="mb-0 add_font_card_para_data text-center">{service.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  // Helper component for feature items
  const FeatureItem = ({ item }) => (
    <div className="d-flex align-items-start pb-md-4 mb-4 pb-3">
      <div className="col-md-1 col-auto d-flex align-items-center justify-content-center mt-md-1 me-md-4 me-3 icon-box change-color-icon-box">
        <img src={item.icon} alt="" loading="lazy" style={item.iconStyle} />
      </div>
      <div className="col-10">
        <h3 className="fw-semibold mb-2 add_span_data">{item.title}</h3>
        <p className="mb-0 add_small_text text-white" style={{ textAlign: "justify" }}>{item.description}</p>
      </div>
    </div>
  );
  return (
    <>
      <Helmet>
        <title>Best E-learning Software Development Company | RowthTech</title>
        <meta name="description" content="Looking for an e learning software development company? RowthTech builds custom LMS platforms, mobile learning apps, and interactive EdTech solutions." />
        {/* Open Graph Tags */}
        <meta property="og:title" content="Best E-learning Software Development Company | RowthTech" />
        <meta
          property="og:description"
          content="Looking for an e learning software development company? RowthTech builds custom LMS platforms, mobile learning apps, and interactive EdTech solutions."
        />
        <meta property="og:image" content="https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png" />
      </Helmet>
      <div className="main_div">
        {/* Banner Section */}
        <div style={{ backgroundColor: "#f3f3f3", overflowX: "hidden" }} className=" d-block  ">
          <div className="container-fluid position-relative px-0 d-md-none d-lg-block d-none">
            <div className="row position-relative flex-column flex-lg-row">
              <div className="col-lg-12 d-flex align-items-center bg-transparent ps-0">
                <img
                  src={bannerData.images.mobile}
                  alt="Banner"
                  loading="lazy"
                  className="d-none "
                  style={{ maxHeight: "240px", objectFit: "cover" }}
                />
              </div>
              <div className="col-lg-12 pe-0 d-md-flex align-items-center justify-content-center p-0">
                <img src={bannerLerning} alt="Banner" loading="lazy" className="banner_height_mention"
                  style={{ objectFit: "cover", height: "600px", width: "100%" }}
                />
              </div>
            </div>
            <div className="container position-absolute top-0 mt-5 start-50 translate-middle-x w-100 pt-md-4 pt-2" >
              <div className="row align-items-center mt-md-0 mt-0 pt-md-5 pt-4 px-1 ps-lg-0">
                <div className="col-md-7 pt-md-0 pt-0 text-start text-md-start ">
                  <p className="mb-0 add_orange_Color mb-md-2">{bannerData.subtitle}</p>
                  <h1 className="banner-title font_color fw-semibold ">
                    {bannerData.title}
                  </h1>
                  <p className="add_small_text d-md-block d-none" style={{ textAlign: "justify" }}>{bannerData.description}</p>

                  <div className="col-md-auto col-12 d-flex align-items-center justify-content-start mt-3 mt-md-5">
                    <div className="row">
                      <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                        onClick={() => handleShow(bannerData.buttonText)}
                      >
                        <button
                          className="ps-3 add_btn_format ms-0 ms-md-0 fw-semibold py-2 rounded-pill"
                        >
                          {bannerData.buttonText}
                        </button>
                        <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                          <ImArrowUpRight2 className="fw-bold arrow_icon" />
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="px-0 d-md-block d-lg-none d-block">
            <div className="row position-relative flex-column flex-lg-row">

              <div className="col-lg-12 pe-0  align-items-center justify-content-center p-0">
                <img src={bannerLerning} alt="Banner" loading="lazy" className="banner_height_mention"
                  style={{ objectFit: "cover", height: "600px", width: "100%" }}
                />
              </div>
            </div>
            <div className="container position-absolute top-0 mt-5 start-50 translate-middle-x w-100 pt-md-4 pt-2" >
              <div className="row align-items-center mt-md-0 mt-0  pt-4 px-1 ps-lg-0">
                <div className="col-md-12 pt-md-0 pt-0 text-start text-md-start ">
                  <p className=" add_orange_Color mb-2 ">{bannerData.subtitle}</p>
                  <p className="banner-title font_color fw-semibold ">
                    {bannerData.title}
                  </p>
                  <p className="add_small_text d-none" style={{ textAlign: "justify" }}>{bannerData.description}</p>

                  <div className="col-md-auto col-12 d-flex align-items-center justify-content-start mt-3 ">
                    <div className="row">
                      <div className="d-flex justify-content-center px-0 justify-content-md-start add_btn_format_circle_hover"
                        onClick={() => handleShow(bannerData.buttonText)}
                      >
                        <button
                          className="ps-3 add_btn_format ms-0 ms-md-0 fw-semibold py-2 rounded-pill"
                        >
                          {bannerData.buttonText}
                        </button>
                        <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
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
        {/* Solutions Section */}
        <div className="add_second_bg_image py-md-5   py-0">
          <div className="container pt-3 pt-md-0">
            <div className="row mx-auto mb-3 mb-md-0">
              <Row className="align-items-center text-center text-md-start mx-auto">
                <Col md={12} lg={4}>
                  {solutionsData.leftItems.map((item, idx) => (
                    <div key={idx} className="d-flex align-items-center pb-md-4 mb-md-5 mb-3 justify-content-start row">
                      <div className="col-auto px-0 order-1 order-md-2">
                        <div className="icon-box">
                          <img
                            src={item.icon}
                            alt={item.label}
                            loading="lazy"
                            className="img-fluid add_icon_size_multi d-md-none"
                            style={{ width: item.mobileWidth || '35px', height: item.mobileHeight || '35px' }}
                          />
                          <img
                            src={item.icon}
                            alt={item.label}
                            loading="lazy"
                            className="img-fluid add_icon_size_multi d-none d-md-block"
                            style={{ width: item.desktopWidth || '45px', height: item.desktopHeight || '45px' }}
                          />
                        </div>
                      </div>
                      <div className="col-9 order-2 order-md-1 text-md-end text-start">
                        <span className="add_small_text">{item.label}</span>
                      </div>
                    </div>
                  ))}
                </Col>
                <Col md={12} lg={4} className="text-center mb-4 pb-md-0 pb-3 pt-md-0 pt-3 mb-md-0 d-flex align-items-center justify-content-center">
                  <img
                    src={solutionsData.centerImage}
                    alt="Solutions Center"
                    loading="lazy"
                    className="center-image"
                  />
                </Col>
                <Col md={12} lg={4} className="px-0 ps-md-5 d-md-block d-none">
                  {solutionsData.rightItems.map((item, idx) => (
                    <div key={idx} className="d-flex align-items-center pb-md-4 mb-md-5 mb-3 mx-auto row">
                      <div className="col-auto px-0">
                        <div className="icon-box ">
                          <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi d-md-none" style={{ width: item.mobileWidth || '35px', height: item.mobileHeight || '35px' }} />
                          <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi d-none d-md-block" style={{ width: item.desktopWidth || '45px', height: item.desktopHeight || '45px' }} />
                        </div>
                      </div>
                      <div className="col-9 text-start">
                        <span className="add_small_text ">{item.label}</span>
                      </div>
                    </div>
                  ))}
                </Col>
                <Col md={12} lg={4} className="px-0 ps-md-5 d-block d-md-none">
                  {solutionsData.rightItems.map((item, idx) => (
                    <div key={idx} className="d-flex align-items-center pb-md-4 mb-md-5 mb-3 mx-auto row">
                      <div className="col-10 text-end">
                        <span className="add_small_text ">{item.label}</span>
                      </div>
                      <div className="col-2 px-0">
                        <div className="icon-box ">
                          <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi d-md-none" style={{ width: item.mobileWidth || '35px', height: item.mobileHeight || '35px' }} />
                          <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi d-none d-md-block" style={{ width: item.desktopWidth || '45px', height: item.desktopHeight || '45px' }} />
                        </div>
                      </div>
                    </div>
                  ))}
                </Col>
              </Row>
            </div>
          </div>
        </div>
        {/* LMS Solutions Section */}
        <div className="blue-cover text-white py-md-5 py-4 px-0 px-md-5 rounded-top-left">
          <div className="container">
            <div className="row align-items-center mx-auto">
              <div className="col-12 text-md-center text-start">
                <h2 className="fw-bold mb-2 add_font_head_card text-white">
                  {lmsSolutionsData.title}
                </h2>
                <p className="text-light mb-4 add_small_text col-md-10 col-12 mx-auto">
                  {lmsSolutionsData.description}
                </p>
              </div>
              <div className="col-md-8 col-12 mt-md-4 pb-md-4 pb-3 mt-0">
                <h3 className="fw-semibold mb-3 add_span_data">
                  {lmsSolutionsData.subtitle}
                </h3>
                <p className="mb-md-5 mb-4 add_small_text text-white">
                  {lmsSolutionsData.subDescription}
                </p>
              </div>
              <div className="col-lg-7 ps-0">
                <div className="mb-md-0 mb-0 row mx-auto">
                  {lmsSolutionsData.features.map((item, index) => (
                    <FeatureItem key={index} item={item} />
                  ))}
                </div>
              </div>
              <div className="col-lg-5 text-center mt-3 mt-lg-0">
                <img
                  src={lmsSolutionsData.image}
                  alt="LMS software solution"
                  loading="lazy"
                  className="rounded add_big_img_data"
                />
              </div>
            </div>
            <div className="col-auto d-flex justify-content-center justify-content-md-center mt-md-0 mt-4 ms-md-5 ms-0">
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
        </div>
        {/* Services Section */}
        <div className="pb-md-0 pb-0 px-0 px-md-0 add_second_bg_image">
          <div className="container px-2 px-md-0 py-md-5 py-4">
            <div className="row justify-content-center mx-auto">
              <div className="col-12 mt-md-0 mt-0 px-0">
                <div className="row g-md-3 g-2 mx-auto">
                  {servicesData.map((service, index) => (
                    <ServiceCard key={index} service={service} />
                  ))}
                </div>
              </div>
              <div className="col-md-auto col-12 d-flex align-items-center justify-content-md-center justify-content-center mt-3 mt-md-5">
                <div className="row">
                  <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                    onClick={() => handleShow("Talk to Our Experts")}
                  >
                    <button
                      className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill"
                    >
                      Talk to Our Experts
                    </button>
                    <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                      <ImArrowUpRight2 className="fw-bold arrow_icon" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Content Authoring Section */}
        <div className=" pb-md-0 pb-0 add_second_bg_image">
          <div className="container px-0">
            <div className="row mx-auto">
              <div className="col-12 heading_ParentFontcontent_Realstate mx-auto">
                {/* ✅ Heading & Description only once */}
                <div className="row mx-auto align-items-center">
                  <div className="col-12 text-md-center text-start mt-md-5 mb-md-0 my-3">
                    <h2 className="mb-0 add_font_head_card text-md-center text-start">
                      Advanced Content Authoring Solutions for Modern Learning
                    </h2>
                  </div>
                  <div className="col-md-9 col-12 mx-auto my-md-3">
                    <p className="add_small_text text-md-center text-start">
                      Design, develop, and deliver dynamic digital learning content with Rowthtech’s tailored authoring platforms built for collaboration, branding, and seamless LMS integration.
                    </p>
                  </div>
                </div>
                {/* ✅ Now loop only for feature blocks */}
                {contentAuthoringDataList.map((data, index) => (
                  <div key={index} className="row mx-auto align-items-center my-0">
                    {index % 2 === 0 && (
                      <div className="col-md-12 col-lg-5 col-12 d-block realestate5 d-flex align-items-center">
                        <img
                          src={customizedleft}
                          alt={data.title}
                          loading="lazy"
                          className="w-100"
                        />
                      </div>
                    )}
                    <div className="col-md-12 col-lg-6 col-12 box_size text-capitalize px-0">
                      <div className="realestate4 row my-md-0 mt-3 mx-auto">
                        {/* Title & Description only for even index */}
                        {index % 2 === 0 && (
                          <>
                            <div className="col-12 text-start mt-md-5 mb-md-0 my-3">
                              <h3 className="mb-0 fw-semibold add_span_data">{data.title}</h3>
                            </div>
                            <div className="col-md-12 col-12 mx-auto my-md-3">
                              <p className="add_small_text text-start">{data.description}</p>
                            </div>
                          </>
                        )}
                        {/* Features */}
                        {data.features.map((item, idx) => (
                          <div key={idx} className="d-flex align-items-start pb-md-4 pb-3 pe-4 pe-md-0">
                            <div className="col-md-1 col-auto d-flex align-items-center justify-content-center mt-md-1 me-md-4 me-3 icon-box change-color-icon-box">
                              <img
                                src={item.icon}
                                alt={item.title}
                                loading="lazy"
                                className="img-fluid add_icon_size_multi d-md-none"
                                style={{ width: item.mobileWidth || "25px", height: item.mobileHeight || "25px" }}
                              />
                              <img
                                src={item.icon}
                                alt={item.title}
                                loading="lazy"
                                className="img-fluid add_icon_size_multi d-none d-md-block"
                                style={{ width: item.desktopWidth || "35px", height: item.desktopHeight || "35px" }}
                              />
                            </div>
                            <div className="col-10">
                              <h3 className="fw-semibold mb-1 add_span_data">{item.title}</h3>
                              <p className="mb-0 add_small_text" style={{ textAlign: "justify" }}>{item.description}</p>
                            </div>
                          </div>
                        ))}
                        {/* Button only on last item */}
                        {index === contentAuthoringDataList.length - 1 && (
                          <div className="col-md-auto col-12 d-flex align-items-center justify-content-md-start justify-content-center mt-3 mt-md-0">
                            <div className="row">
                              <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover" onClick={() => handleShow(data.buttonText)}
                              >
                                <button
                                  className="ps-3 add_btn_format ms-0 ms-md-0 fw-semibold py-2 rounded-pill"
                                >
                                  {data.buttonText}
                                </button>
                                <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                                  <ImArrowUpRight2 className="fw-bold arrow_icon" />
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    {index % 2 !== 0 && (
                      <div className="col-md-12 col-lg-6 col-12 d-block realestate5 d-flex align-items-center mt-md-0 my-0 mb-md-0 justify-content-start">
                        <img
                          src={customizedright}
                          alt={data.title}
                          loading="lazy"
                          className="w-100 add_height_right h-100"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white  py-md-5 pt-5 pb-0 px-0 px-md-5 rounded-top-right">
          <div className="container">
            <div className="row mx-auto text-md-center text-start">
              <div className="col-12">
                <h2 className="fw-bold mb-2 add_font_head_card ">
                  Future-Ready eLearning Systems with Powerful Student Information System (SIS)
                </h2>
                <p className=" mb-4 pb-4 pb-md-0 add_small_text">
                  Our expert eLearning software developers build robust Student Information Systems (SIS) and deliver seamless integrations that ensure two-way communication, real-time data exchange, and interoperability across platforms.
                </p>
              </div>
            </div>
            {lmsSections.map((section, index) => (
              <div className="row align-items-center my-md-5 mt-0 mb-3 mx-auto" key={index}>
                {section.imagePosition === 'left' && (
                  <div className="col-lg-6 text-center mb-4 mb-lg-0 d-md-block d-none">
                    <img
                      src={Realtime}
                      alt="Student Information System "
                      loading="lazy"
                      className="w-100"
                    />
                  </div>
                )}
                <div className="col-lg-6">
                  {section.features.map((item, idx) => (
                    <div className="d-flex align-items-start pb-4" key={idx}>
                      <div className="col-auto me-3 icon-box change-color-icon-box">
                        <img src={item.icon} alt="" loading="lazy" className="d-md-none" style={{ width: item.mobileWidth || '25px', height: item.mobileHeight || '25px' }} />
                        <img src={item.icon} alt="" loading="lazy" className="d-none d-md-block" style={{ width: item.desktopWidth || '35px', height: item.desktopHeight || '35px' }} />
                      </div>
                      <div className="col">
                        <h3 className="fw-semibold mb-1 add_span_data">{item.title}</h3>
                        <p className="mb-0 add_small_text" style={{ textAlign: "justify" }}>{item.description}</p>
                      </div>
                    </div>
                  ))}
                  {section.buttonText && (
                    <div className="col-md-auto col-12 d-flex align-items-center justify-content-md-start justify-content-center mt-0 mt-md-4">
                      <div className="row">
                        <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                          onClick={() => handleShow(section.buttonText)}
                        >
                          <button
                            className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill"
                          >
                            {section.buttonText}
                          </button>
                          <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                            <ImArrowUpRight2 className="fw-bold arrow_icon" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                {section.imagePosition === 'right' && (
                  <div className="col-lg-6 col-md-12 text-center mt-0 mt-lg-5 pb-3 pb-md-0">
                    <img
                      src={student}
                      alt="Student Information System"
                      loading="lazy"
                      className="rounded "
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white">
          <div class="w-100  third_section_about  add_bottom_margin py-md-5 py-0" style={{ backgroundColor: "#132176" }}>
            <div class=" container  row align-items-center mt-md-0 mt-0 p-md-5  px-3  d-flex justify-content-center mx-auto">
              <div class="col-md-12 col-lg-6 col-12 pt-md-0 pt-5 text-start">
                <h2 class="add_font_head_card  text-white fw-semibold text_orange pb-3">
                  Standards-Compliant eLearning Solutions
                </h2>
                <p class="text-light mb-0 add_small_text" style={{ textAlign: "justify" }}>We design eLearning solutions that meet global standards like SCORM, AICC, xAPI, IMS CC, and LTI. Our platforms ensure smooth content integration, cross-platform compatibility, real-time tracking, and scalable delivery across web, mobile, and cloud for a consistent learning experience.
                </p>
              </div>
              <div class="col-md-12 col-lg-6 col-12 mt-4 text-center banner-image mt-4 mt-md-4 pb-5 pb-md-0">
                <img
                  src={elearningsolutions}
                  alt="elearning solutions"
                  loading="lazy"
                  className="width1 object_fit image_heigths_wedevlopright"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white">
          <div className="container px-0">
            <div className="row mx-auto">
              <div className="col-12 heading_ParentFontcontent_Realstate mx-auto mt-md-0 pt-md-0 mb-md-5 px-0">
                <div className="row mx-auto mt-md-0">
                  {/* Left Image */}
                  <div className="col-md-12 col-lg-5 col-12 realestate5 d-flex align-items-center">
                    <div className="row my-md-0 show_desktop d-md-block d-none">
                      <div className="col-12 py-md-0 mx-md-auto">
                        <img
                          src={customizeleft}
                          alt="Web-based training"
                          loading="lazy"
                          className="w-100"
                        />
                      </div>
                    </div>
                  </div>
                  {/* Left Features */}
                  <div className="col-md-12 col-lg-7 col-12 box_size text-capitalize">
                    <div className=" row my-md-0 mt-3 mx-auto">
                      <div className="col-12 text-start mt-md-5 mb-md-0 my-3">
                        <h2 className="mb-0 add_font_head_card text-start">
                          Custom Web-Based Training (WBT) Software Development
                        </h2>
                      </div>
                      <div className="col-md-12 col-12 mx-auto my-md-3">
                        <p className="add_small_text" style={{ textAlign: "justify" }}>
                          We specialize in building custom web-based training (WBT) platforms designed to help businesses, academic institutions, and organizations enhance workforce performance, improve learning outcomes, and streamline training delivery at scale.
                        </p>
                      </div>
                      {leftFeatures.map((item, index) => (
                        <div className="d-flex align-items-start pb-md-4 pb-3 pe-5 pe-md-0" key={index}>
                          <div className="col-md-1 col-auto d-flex align-items-center justify-content-center mt-md-1 me-md-4 me-3 icon-box change-color-icon-box">
                            <img src={item.icon} alt="" className="img-fluid add_icon_size_multi d-md-none" style={{ width: item.mobileWidth || '25px', height: item.mobileHeight || '25px' }} />
                            <img src={item.icon} alt="" className="img-fluid add_icon_size_multi d-none d-md-block" style={{ width: item.desktopWidth || '35px', height: item.desktopHeight || '35px' }} />
                          </div>
                          <div className="col-11">
                            <h3 className="fw-semibold mb-1 add_span_data">{item.title}</h3>
                            <p className="mb-0 add_small_text" style={{ textAlign: "justify" }} >{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Right Features */}
                  <div className="col-md-12 col-lg-7 col-12 box_size text-capitalize mt-md-5 mt-0 pb-4 pb-md-0">
                    <div className="realestate4 row my-md-0 mt-3 mx-auto">
                      {rightFeatures.map((item, index) => (
                        <div className="d-flex align-items-start pb-md-4 pb-3 pe-5 pe-md-0" key={index}>
                          <div className="col-md-1 col-auto d-flex align-items-center justify-content-center mt-md-1 me-md-4 me-3 icon-box change-color-icon-box">
                            <img src={item.icon} alt="" className="img-fluid add_icon_size_multi d-md-none" style={{ width: item.mobileWidth || '25px', height: item.mobileHeight || '25px' }} />
                            <img src={item.icon} alt="" className="img-fluid add_icon_size_multi d-none d-md-block" style={{ width: item.desktopWidth || '35px', height: item.desktopHeight || '35px' }} />
                          </div>
                          <div className="col-11">
                            <h3 className="fw-semibold mb-1 add_span_data">{item.title}</h3>
                            <p className="mb-0 add_small_text" style={{ textAlign: "justify" }}>{item.description}</p>
                          </div>
                        </div>
                      ))}
                      {/* CTA Button */}
                      <div className="col-md-auto col-12 d-flex align-items-center justify-content-md-start justify-content-center mt-0 mt-md-0 mb-4 mb-md-0">
                        <div className="row">
                          <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover" onClick={() => handleShow("Get Web Based training Software")}
                          >
                            <button
                              className="ps-3 add_btn_format ms-0 ms-md-0 fw-semibold py-2 rounded-pill"
                            >
                              Get Web Based training Software
                            </button>
                            <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                              <ImArrowUpRight2 className="fw-bold arrow_icon" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Right Image */}
                  <div className="col-md-5 col-12 realestate5 d-flex align-items-center mt-md-5 d-md-none d-lg-block d-none ">
                    <div className="row my-md-0 show_desktop ps-5">
                      <div className="col-12 py-md-0 mx-md-auto">
                        <img
                          src={customizedright2}
                          alt="Analytics & Reporting Dashboards"
                          loading="lazy"
                          className="w-100"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Additional sections would follow the same pattern */}
        {/* Enterprise LMS Section */}
        <div className="add_second_bg_image elearning_section py-md-5 pt-4 pb-2">
          <div className="container">
            <div className="row mx-auto">
              <div className="col-md-12 col-lg-7 col-12 text-capitalize content-column">
                <h2 className="add_font_head_card mb-md-3 mb-2">
                  {enterpriseLMSData.title}
                </h2>
                <p className="add_small_text mb-md-4 mb-2" style={{ textAlign: "justify" }}>
                  {enterpriseLMSData.description}
                </p>
                <div className="row">
                  <div className="col-md-6 ps-0">
                    <ul className="feature-list">
                      {enterpriseLMSData.features.slice(0, 8).map((feature, index) => (
                        <li key={index} className="add_small_text pb-md-2 pb-1">{feature}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="col-md-6 ps-0">
                    <ul className="feature-list">
                      {enterpriseLMSData.features.slice(8).map((feature, index) => (
                        <li key={index} className="add_small_text pb-md-2 pb-1">{feature}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="col-md-auto col-12 d-flex align-items-center justify-content-md-start justify-content-center mt-4 mb-4 mb-md-0">
                  <div className="row">
                    <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"                         onClick={() => handleShow(enterpriseLMSData.buttonText)}
>
                      <button
                        className="ps-3 add_btn_format ms-0 ms-md-0 fw-semibold py-2 rounded-pill"
                      >
                        {enterpriseLMSData.buttonText}
                      </button>
                      <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                        <ImArrowUpRight2 className="fw-bold arrow_icon" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-12 col-lg-5 col-12 text-center pt-md-5 py-0 pb-md-0">
                <img
                  src={imgtab}
                  alt="Learning management software solutions"
                  loading="lazy"
                  className=""
                />
              </div>
            </div>
          </div>
        </div>
        {/* AI Solutions Section */}
        <section className=" bluestar py-md-5  text-white py-5 px-0 px-md-5 rounded-top-right mt-md-5 mt-0">
          <div className="container">
            <div className="row mx-auto">
              <div className="col-md-10 col-12 mx-auto text-md-center text-start">
                <h2 className="text-center">{aiSolutionsData.title}</h2>
                <p className="add_small_text mb-0 col-md-8 col-12 mx-auto text-center text-white">
                  {aiSolutionsData.description}
                </p>
                <div className="row">
                  {aiSolutionsData.features.map((feature, index) => (
                    <div className="feature-box col-md-6 col-12 mt-md-5 mt-3 px-md-5 px-3 d-flex flex-column align-items-center justify-content-start" key={index}>
                      <div className="col-auto rounded-pill p-3 mb-4 add_rounded_width" style={{ backgroundColor: "#6C7986" }}>
                        <img src={feature.icon} alt={feature.title} loading="lazy" className="feature-icon d-md-none" style={{ width: feature.mobileWidth || "25px", height: feature.mobileHeight || "25px" }} />
                        <img src={feature.icon} alt={feature.title} loading="lazy" className="feature-icon d-none d-md-block" style={{ width: feature.desktopWidth || "35px", height: feature.desktopHeight || "35px" }} />
                      </div>
                      <h3 className="add_span_data fw-semibold">{feature.title}</h3>
                      <p className="add_font_card_para mb-0 text-center">{feature.description}</p>
                    </div>
                  ))}
                </div>
                <div className="col-md-auto col-12 d-flex align-items-center justify-content-md-center justify-content-center mt-md-5  py-3 mb-md-0">
                  <div className="row mt-3 mt-md-0">
                    <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                      onClick={() => handleShow(aiSolutionsData.buttonText)}
                    >
                      <button
                        className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill"
                      >
                        {aiSolutionsData.buttonText}
                      </button>
                      <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                        <ImArrowUpRight2 className="fw-bold arrow_icon" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Real Estate Solutions Section */}
        <div className="pb-md-4 pb-0 px-0 px-md-0 bg-white pt-md-5 pt-0">
          <div className="container px-2 px-md-0 py-md-5 py-4">
            <div className="row justify-content-center mx-auto g-2 ">
              <div className="col-md-12 col-lg-6 col-12">
                <div className="row mx-auto">
                  <div className="col-12 text-start mt-md-2 mb-md-0 mt-0 mb-3">
                    <h2 className="mb-0 add_font_head_card text-start">
                      {realEstateData.title}
                    </h2>
                  </div>
                  <div className="col-12 mx-auto my-md-3">
                    <p className="add_small_text text-start ">
                      {realEstateData.description}
                    </p>
                  </div>
                </div>
              </div>
              {realEstateData.cards.map((card, idx) => (
                <div key={idx} className="col-6 col-md-6 col-lg-3 col-md-3 position-relative mb-md-0 mb-0">
                  <div className="row h-100 mx-auto">
                    <div className="col py-md-4 text-center py-2 px-md-3 px-2 add_bg_color_card">
                      <div className="row d-flex align-items-center justify-content-center">
                        <div className="col-auto rounded-pill p-3 add_rounded_width" style={{ backgroundColor: "#F5F5F5" }}>
                          <img src={card.img} alt="" loading="lazy" className="d-md-none" style={{ width: card.mobileWidth || "25px", height: card.mobileHeight || "25px" }} />
                          <img src={card.img} alt="" loading="lazy" className="d-none d-md-block" style={{ width: card.desktopWidth || "35px", height: card.desktopHeight || "35px" }} />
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
        {/* Footer Section */}
        <div className="bg_img_Add">
          <div className="container">
            <div className="row mx-auto">
              <div className="col-md-12 col-12 mx-auto">
                <div className="row">
                  <div className="col-md-9 col-12">
                    <h2 className="mb-0 fw-semibold text-white add_font_bg_section text-center text-md-start fs-2">
                      {footerData.title}
                      <span className="mb-0 "> {footerData.highlight}</span>
                    </h2>
                  </div>
                  <div className="col-md-12 col-lg-3 col-12 d-flex align-items-center justify-content-md-center justify-content-center mt-3 mt-md-3">
                    <div className="row">
                      <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                        onClick={() => handleShow(footerData.buttonText)}
                      >
                        <button
                          className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill"
                        >
                          {footerData.buttonText}
                        </button>
                        <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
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

export default ELearning;


