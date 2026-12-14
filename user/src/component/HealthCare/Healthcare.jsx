import React, { useEffect, useState } from "react";
import SubmitButton from "../helpers/SubmitButton";
import { buildApiUrl } from "../../utils/apiUrl";
import { Helmet } from "react-helmet-async";
import "./healthCare.css";
import "../Home/home.css";

import el from "../../Assets/Advanced.webp"
import eRx from "../../Assets/Prescription.webp"
import heartlab from '../../Assets/healthLAb.webp';
import healthimg from '../../Assets/healthimg.webp';
import PhoneInput, { isValidPhoneNumber, parsePhoneNumber } from "react-phone-number-input";
import 'react-phone-number-input/style.css';
import hl7 from "../../Assets/hl7-interface 1.png";
import customdigital from "../../Assets/customer2.webp";
import industryiPhone from "../../Assets/leading.webp";
import iPhoneindia from "../../Assets/smart.webp";
import iPhone15pro from "../../Assets/Pharmacy.webp";
import image443 from "../../Assets/image443.png";
import zenBookDuo14 from "../../Assets/Electronice.webp";
import zenBookDuonext from "../../Assets/ZenBookduonext.png";
import redmiNote11Pro from "../../Assets/Redmi Note 11 Pro.png";
import hpEliteDragonfly from "../../Assets/Lab.webp";
import centersecondimg from "../../Assets/centersecondimg.png";
import heartmac from "../../Assets/heartmac.png";
import veterinary from "../../Assets/Veterinary.webp";
import iPhoneAssistive from "../../Assets/Assistive.webp";
import weensure from "../../Assets/weensure.webp";
import AssistiveDeaf from "../../Assets/Assistive+Tech+for+Deaf+&+Hearing+Impaired.webp";
import AssistiveBlind from "../../Assets/Assistive+Tech+for+Blind+&+Visually+Impaired.webp";
import dellXPS from "../../Assets/RCM2.webp";
import modernizing from "../../Assets/Modernizing.webp";
import health from "../../Assets/healthcare-banner.webp";
import health2 from "../../Assets/health2.webp";
import aiconsuling from '../../Assets/aiconsuling.webp'
import allscriptsintegration from '../../Assets/allscripts-integration.webp'
import assitivetechnology from '../../Assets/assitive-technology.webp'
import dicompacs from '../../Assets/dicom-pacs.webp'
import eprescribing from '../../Assets/e-prescribing.webp'
import healthinformationexchange from '../../Assets/health-information-exchange.webp'
import hispractice from '../../Assets/hispractice.webp'
import laboratoryinformation from '../../Assets/laboratory-information.webp'
import mirthconnect from '../../Assets/mirth-connect.webp'
import pharmacymanagementsoftware from '../../Assets/pharmacy-management-software.webp'
import rcmandmedicalbilling from '../../Assets/rcm-and-medical-billing.webp'
import telemedicinetelehealth from '../../Assets/telemedicine-telehealth.webp'
import MobileAppDevelopment from '../../Assets/Mobile+App+Development.webp' 
import ImplementationServices from '../../Assets/Implementation+Services.webp'
import IntegrationServices from '../../Assets/Integration+Services.webp'
import AIEnabledRemoteMonitoring from '../../Assets/AI-Enabled+Remote+Monitoring.webp'
import AIPoweredEHRs from '../../Assets/AI-Powered+EHRs.webp'
import InternetofMedicalThingsIoMT from '../../Assets/Internet+of+Medical+Things+(IoMT).webp'
import MedicalAIChatbots from '../../Assets/Medical+AI+Chatbots.webp'
import MedicalImagingAnalysis from '../../Assets/Medical+Imaging+Analysis.webp' 
import Medical from '../../Assets/Medical.webp'
import Interoperability from '../../Assets/Interoperability.webp'
import Voice from '../../Assets/Voice.webp'
import VirtualNursing from '../../Assets/VirtualNursing.webp'
import Social from '../../Assets/Social.webp'
import Bundled from '../../Assets/Bundled.webp'
import Ambientfrom from '../../Assets/Ambient.webp'
import IntegratedPatientManagement from '../../Assets/Integrated+Patient+Management.webp'
import TelehealthServices from '../../Assets/Telehealth+Services.webp'
import DataAnalyticsandAI from '../../Assets/Data+Analytics+and+AI.webp'
import TelemedicineAppDevelopment from '../../Assets/Telemedicine+App+Development.webp'
import TelehealthLiveVideoStreaming from '../../Assets/Telehealth+Live+Video+Streaming.webp'
import CloudBasedTelemedicineApps from '../../Assets/Cloud-Based+Telemedicine+Apps.webp'
import TelemedicineIntegrations from '../../Assets/Telemedicine+Integrations.webp'
import HIEStandards from '../../Assets/HIE+Standards.webp'
import PACSImplementationServices from '../../Assets/PACS+Implementation+Services.webp'
import DICOMViewerDevelopment from '../../Assets/DICOM+Viewer+Development.webp'
import ProgrammingTeleradiologyServices from '../../Assets/Programming+Teleradiology+Services.webp'
import DICOMIntegration from '../../Assets/DICOM+Integration.webp'
import LIMSProtocolExecution from '../../Assets/LIMS+Protocol+Execution.webp'
import LIMSInventoryManagement from '../../Assets/LIMS+Inventory+Management.webp'
import LIMSSecurityModules from '../../Assets/LIMS+Security+Modules.webp'
import PharmacySoftwareDevelopment from '../../Assets/Pharmacy+Software+Development.webp'
import PharmacyAutomationSystem from '../../Assets/Pharmacy+Automation+System.webp'
import PharmacyInventoryManagement from '../../Assets/Pharmacy+Inventory+Management.webp'
import PharmacyPOSSoftwareIntegration from '../../Assets/Pharmacy+POS+Software+Integration.webp'
import eRxClinicalDecisionSupportCDS from '../../Assets/eRx+Clinical+Decision+Support+(CDS).webp'
import HospitalInformationSystemsHIS from '../../Assets/Hospital+Information+Systems+(HIS).webp'
import PracticeManagementSystemsPMS from '../../Assets/Practice+Management+Systems+(PMS).webp'
import HospitalCaseManagementSystems from '../../Assets/Hospital+Case+Management+Systems.webp'
import HospitalRCMSoftwareSolutions from '../../Assets/Hospital+RCM+Software+Solutions.webp'
import ThirdPartyRCMImplementation from '../../Assets/Third-Party+RCM+Implementation.webp'
import MedicalCodingSoftwareServices from '../../Assets/Medical+Coding+Software+Services.webp'
import HL7InterfaceEngineDevelopment from '../../Assets/HL7+Interface+Engine+Development.webp'
import HL7ThirdPartyImplementations from '../../Assets/HL7+Third-Party+Implementations.webp'
import HL7MobileHealthApplications from '../../Assets/HL7+Mobile+Health+Applications.webp'
import FullTechnicalSupport from '../../Assets/Full+Technical+Support.webp'
import HealthcareApplication from '../../Assets/Healthcare+Application.webp'
import ExtendedSupport from '../../Assets/Extended+Support.webp'
import CustomDevelopment from '../../Assets/Custom+Development.webp'
import HealthcareApplicationSecurity from '../../Assets/Healthcare+Application+Security.webp'
import AssistiveTechtoEnhanceCommunication from '../../Assets/Assistive+Tech+to+Enhance+Communication.webp'
import tools from '../../Assets/tools.webp'
import learning from '../../Assets/learning.webp'
import ecommerceanalytic from '../../Assets/e-commerce+analytic.png'
import bspoke from '../../Assets/bspoke.webp'
import VeterinarySoftwareDevelopment from '../../Assets/Veterinary+Software+Development.webp'
import PetGPSTrackingSoftware from '../../Assets/Pet+GPS+Tracking+Software.webp'
import VeterinaryAccountingSoftware from '../../Assets/Veterinary+Accounting+Software.webp'
import {
  Row,
  Col,
  Button,
  Form,
  Container,
  Card,
  Modal,
} from "react-bootstrap";
import { ImArrowUpRight2 } from "react-icons/im";
import { motion } from "framer-motion";
import maskImage from "../../Assets/maskimage.webp";
import axios from "axios";
const Healthcare = () => {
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

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const bannerData = {
    title: "Your Trusted Partner for Seamless Healthcare Software Development",
    subtitle: "Healthcare",
    description:
      "RowthTech delivers custom healthcare software development services to streamline workflows, enhance care, and drive sustainable tech growth.",
    buttonText: "Get Started with Custom Healthcare Solutions",
    images: {
      mobile: "https://rowthautoss3.s3.ap-south-1.amazonaws.com/colmbg.webp",
      desktop: "https://rowthautoss3.s3.ap-south-1.amazonaws.com/colmbg2.webp",
    },
  };
  const solutionsData = {
    title: "Driving Excellence in Custom Healthcare Software Development",
    description:
      "We deliver secure, scalable, and compliant healthcare solutions that streamline operations, boost care quality, and accelerate digital transformation across the healthcare ecosystem.",
    leftItems: [
      {
        label: "AI Consulting",
        icon: aiconsuling,
        mobileWidth: "25px",
        mobileHeight: "24px",
        desktopWidth: "39px",
        desktopHeight: "38px",
      },
      {
        label: "Veradigm Integration",
        icon: allscriptsintegration,
        mobileWidth: "17px",
        mobileHeight: "26px",
        desktopWidth: "25px",
        desktopHeight: "35px",
      },
      {
        label: "Assistive Technology",
        icon: assitivetechnology,
        mobileWidth: "19px",
        mobileHeight: "23px",
        desktopWidth: "29px",
        desktopHeight: "35px",
      },
      {
        label: "DICOM / PACS",
        icon: dicompacs,
        mobileWidth: "23px",
        mobileHeight: "23px",
        desktopWidth: "36px",
        desktopHeight: "35px",
      },
      {
        label: "E-prescribing (eRx)",
        icon: eprescribing,
        mobileWidth: "19px",
        mobileHeight: "26px",
        desktopWidth: "22px",
        desktopHeight: "35px",
      },
      {
        label: "Health Information Exchange",
        icon: healthinformationexchange,
        mobileWidth: "28px",
        mobileHeight: "28px",
        desktopWidth: "45px",
        desktopHeight: "45px",
      },
      {
        label: "HIS & Practice Management Sysytem",
        icon: hispractice,
        mobileWidth: "23px",
        mobileHeight: "23px",
        desktopWidth: "35px",
        desktopHeight: "35px",
      },
    ],

    centerImage: centersecondimg,
    rightItems: [
      {
        label: "HL7 Interface",
        icon: hl7,
        mobileWidth: "23px",
        mobileHeight: "23px",
        desktopWidth: "35px",
        desktopHeight: "35px",
      },
      {
        label: "Laboratory Information",
        icon: laboratoryinformation,
        mobileWidth: "19px",
        mobileHeight: "25px",
        desktopWidth: "27px",
        desktopHeight: "39px",
      },
      {
        label: "Mirth Connect",
        icon: mirthconnect,
        mobileWidth: "28px",
        mobileHeight: "21px",
        desktopWidth: "44px",
        desktopHeight: "32px",
      },
      {
        label: "Pharmacy Management System",
        icon: pharmacymanagementsoftware,
        mobileWidth: "26px",
        mobileHeight: "24px",
        desktopWidth: "40px",
        desktopHeight: "37px",
      },
      {
        label: "RCM & Medical Billing",
        icon: rcmandmedicalbilling,
        mobileWidth: "23px",
        mobileHeight: "23px",
        desktopWidth: "35px",
        desktopHeight: "35px",
      },
      {
        label: "Telemedicine / Telehealth",
        icon: telemedicinetelehealth,
        mobileWidth: "24px",
        mobileHeight: "21px",
        desktopWidth: "37px",
        desktopHeight: "31px",
      },
      {
        label: "Veterinary",
        icon: veterinary,
        mobileWidth: "23px",
        mobileHeight: "23px",
        desktopWidth: "35px",
        desktopHeight: "35px",
      },
    ],
  };
  const dataSolutionsData = {
    subtitle: "Electronic Health Record (EHR) & Medical Record App Development",
    subDescription:
      "We build custom EHR and medical record apps that streamline workflows, improve interoperability, and enhance doctor-patient collaboration. Our secure, compliant, and scalable solutions support both legacy modernization and new digital healthcare tools.",
    features: [
      {
        icon: MobileAppDevelopment,
        iconStyle: { width: "31px", height: "30px" },
        title: "Mobile App Development",
        description:
          "Design and develop custom mobile EHR apps that enable real-time access to patient records, appointment scheduling, and secure data exchange between healthcare providers and patients.",
      },
      {
        icon: ImplementationServices,
        iconStyle: { width: "30px", height: "41px" },
        title: "Implementation Services",
        description:
          "Our team supports end-to-end implementation of EHR systems, including legacy system migration, ICD-10 integration, user training, testing, and compliance with healthcare regulations such as HIPAA.",
      },
      {
        icon: IntegrationServices,
        iconStyle: { width: "32px", height: "34px" },
        title: "Integration Services",
        description:
          "Connect seamlessly with third-party tools for lab results, insurance databases, billing platforms, and more. We ensure smooth integration across all healthcare modules for unified, efficient workflows.",
      },
    ],
    image: zenBookDuo14,
  };

  const Featuredata = ({ item }) => (
    <div className="d-flex align-items-start pb-md-4 mb-4 pe-2 ps-1 pe-md-0 pb-3">
      <div className="col-md-1 col-auto d-flex align-items-center justify-content-center mt-md-1 me-md-4 me-3 icon-box change-color-icon-box">
        <img src={item.icon} alt="" style={item.iconStyle} loading="lazy" />
      </div>
      <div className="col-10">
        <h3 className="fw-semibold mb-2 add_span_data text-white">{item.title}</h3>
        <p className="mb-0 add_small_text text-white" style={{ textAlign: "justify" }}>
          {item.description}
        </p>
      </div>
    </div>
  );
  const realEstateData = {
    title: "AI-Powered Healthcare Solutions",
    description:
      "We create AI healthcare solutions that automate workflows, improve patient care, and drive efficient, innovative healthcare systems. Our solutions empower providers to make smarter decisions and achieve lasting impact.",
    cards: [
      {
        img: AIEnabledRemoteMonitoring,
        title: "AI Remote Monitoring",
        desc: "AI monitoring cuts readmissions and improves outcomes with data insights.",
        mobileWidth: "30px",
        mobileHeight: "30px",
        desktopWidth: "50px",
        desktopHeight: "50px",
      },
      {
        img: AIPoweredEHRs,
        title: "Smart EHR Systems",
        desc: "Streamlined AI-based EHR for faster documentation, automation, and seamless provider collaboration.",
        mobileWidth: "28px",
        mobileHeight: "27px",
        desktopWidth: "48px",
        desktopHeight: "47px",
      },
      {
        img: InternetofMedicalThingsIoMT,
        title: "IoMT Solutions",
        desc: "Connect medical devices for time monitoring, visibility, and smarter care decisions.",
        mobileWidth: "31px",
        mobileHeight: "36px",
        desktopWidth: "36px",
        desktopHeight: "48px",
      },
      {
        img: MedicalAIChatbots,
        title: "AI Chatbots",
        desc: "NLP-based chatbots for triage, scheduling, and patient queries, boosting efficiency and satisfaction.",
        mobileWidth: "32px",
        mobileHeight: "32px",
        desktopWidth: "55px",
        desktopHeight: "54px",
      },
      {
        img: MedicalImagingAnalysis,
        title: "Medical Imaging AI",
        desc: "Deep learning to analyze scans, accelerate diagnosis, and deliver precise, actionable insights.",
        mobileWidth: "33px",
        mobileHeight: "35px",
        desktopWidth: "45px",
        desktopHeight: "50px",
      },
      {
        img: Medical,
        title: "Medical Device Software",
        desc: "Innovative, compliant solutions for diagnostics, monitoring, and smart healthcare devices.",
        mobileWidth: "28px",
        mobileHeight: "30px",
        desktopWidth: "32px",
        desktopHeight: "44px",
      },
    ],
  };
  const healthcareTopics = [
    {
      id: 1,
      icon: (
        <img
          src={Interoperability}
          alt="Interoperability"
          className="healthcare-topic-icon"
          style={{
            width: "clamp(50px, 8vw, 70px)",
            height: "clamp(60px, 9vw, 81px)",
            objectFit: "contain",
          }}
          loading="lazy"
        />
      ),
      description: "Interoperability using QHIN",
      image:
        "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1473&q=80",
    },
    {
      id: 2,
      icon: (
        <img
          src={Voice}
          alt="Voice Assisted EHR"
          className="healthcare-topic-icon"
          style={{
            width: "clamp(55px, 9vw, 70px)",
            height: "clamp(50px, 8vw, 81px)",
            objectFit: "contain",
          }}
          loading="lazy"
        />
      ),
      description: "Voice Assisted EHR",
      image:
        "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1473&q=80",
    },
    {
      id: 3,
      icon: (
        <img
          src={VirtualNursing}
          alt="Virtual Nursing"
          className="healthcare-topic-icon"
          style={{
            width: "clamp(35px, 6vw, 70px)",
            height: "clamp(50px, 8vw, 81px)",
            objectFit: "contain",
          }}
          loading="lazy"
        />
      ),
      description: "Virtual Nursing",
      image:
        "https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=1480&q=80",
    },
    {
      id: 4,
      icon: (
        <img
          src={Social}
          alt="Social Determinant of Health"
          className="healthcare-topic-icon"
          style={{
            width: "clamp(50px, 8vw, 70px)",
            height: "clamp(40px, 7vw, 81px)",
            objectFit: "contain",
          }}
          loading="lazy"
        />
      ),
      description: "Social Determinant of Health (SDOH)",
      image:
        "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1473&q=80",
    },
    {
      id: 5,
      icon: (
        <img
          src={Bundled}
          alt="Bundled Payments"
          className="healthcare-topic-icon"
          style={{
            width: "clamp(55px, 9vw, 70px)",
            height: "clamp(45px, 7vw, 81px)",
            objectFit: "contain",
          }}
          loading="lazy"
        />
      ),
      description: "Bundled Payments",
      image:
        "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1473&q=80",
    },
    {
      id: 7,
      icon: (
        <img
          src={Ambientfrom}
          alt="Ambient Clinical Documentation"
          className="healthcare-topic-icon"
          style={{
            width: "clamp(35px, 6vw, 70px)",
            height: "clamp(50px, 8vw, 81px)",
            objectFit: "contain",
          }}
          loading="lazy"
        />
      ),
      description: "Ambient Clinical Documentation",
      image:
        "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1473&q=80",
    },
  ];
  const sectionData = {
    image: customdigital,
    heading: "Innovating Health Experiences with Digital Solutions",
    subheading: (
      <>
        Delivering next-gen Digital Health Solutions that simplify care, enhance
        patient engagement, and accelerate innovation across the healthcare
        ecosystem.
      </>
    ),
    features: [
      {
        title: "Smart Patient Management Systems",
        icon: IntegratedPatientManagement,
        description:
          "Simplify scheduling, patient tracking, and communication with intelligent tools that reduce delays, improve workflows, and enhance care delivery.",
        mobileWidth: "32px",
        mobileHeight: "36px",
        desktopWidth: "39px",
        desktopHeight: "46px",
      },
      {
        title: "Virtual Care & Remote Access",
        icon: TelehealthServices,
        description:
          " Leverage AI-driven insights to reduce clinical errors, optimize diagnostics, and empower faster, data-backed decisions for better patient outcomes.",
        mobileWidth: "42px",
        mobileHeight: "40px",
        desktopWidth: "55px",
        desktopHeight: "53px",
      },
      {
        title: "AI-Driven Healthcare Intelligence",
        icon: DataAnalyticsandAI,
        description:
          "Enable secure video consultations, continuous remote monitoring, and digital health access to deliver connected care anytime, anywhere.",
        mobileWidth: "40px",
        mobileHeight: "40px",
        desktopWidth: "51px",
        desktopHeight: "51px",
      },
      {
        title: "Seamless Health System Connectivity",
        icon: IntegratedPatientManagement,
        description:
          "Ensure seamless data exchange and interoperability with advanced EHR integration, improving collaboration and coordination across healthcare systems.",
        mobileWidth: "32px",
        mobileHeight: "36px",
        desktopWidth: "39px",
        desktopHeight: "46px",
      },
    ],
  };
  const aiSolutionsData = {
    title:
      "Next-Gen Telehealth & Telemedicine Platforms for Smarter Healthcare",
    description:
      "We build advanced, secure telehealth platforms that enable virtual consultations, remote monitoring, and seamless care delivery empowering healthcare providers to serve patients anytime, anywhere.",
    features: [
      {
        icon: TelemedicineAppDevelopment,
        title: "Telemedicine App Development",
        description:
          "HIPAA-compliant apps with VoIP, SMS, and video for secure virtual visits and patient engagement.",
        widthDesktop: "27px",
        heightDesktop: "45px",
        widthMobile: "40px",
        heightMobile: "40px",
      },
      {
        icon: TelehealthLiveVideoStreaming,
        title: "Telehealth Live Video Streaming",
        description:
          "HD, real-time video consults for remote diagnostics, care management, and follow-ups.",
        widthDesktop: "45px",
        heightDesktop: "40px",
        widthMobile: "38px",
        heightMobile: "38px",
      },
      {
        icon: CloudBasedTelemedicineApps,
        title: "Cloud-Based Telemedicine Apps",
        description:
          "Interoperable cloud solutions for fast, secure access to care, records, and scheduling.",
        widthDesktop: "48px",
        heightDesktop: "40px",
        widthMobile: "36px",
        heightMobile: "36px",
      },
      {
        icon: TelemedicineIntegrations,
        title: "Telemedicine Integrations",
        description:
          "Seamless EHR/RCM integration with HL7/DICOM for smooth data, billing, and diagnostics.",
        widthDesktop: "35px",
        heightDesktop: "40px",
        widthMobile: "34px",
        heightMobile: "34px",
      },
    ],
    buttonText: "Talk to an Expert",
  };

  const featuresData = {
    title: "Smart Health Information Exchange (HIE) App Development",
    description:
      "We build secure, scalable HIE platforms that enable real-time data sharing, empowering providers with better decisions, faster treatment, and improved care coordination.",
    features: [
      {
        icon: TelemedicineIntegrations,
        title: "HIE Interoperability",
        description:
          " Enable seamless data sharing across multiple EHR systems, hospitals, and care networks, ensuring real-time access to patient information for better decision-making and coordinated care delivery.",
        width: "33px",
        height: "39px",
      },
      {
        icon: TelemedicineAppDevelopment,
        title: "Mobile-First HIE Experience",
        description:
          " Provide secure, on-the-go access to patient records, lab updates, and diagnostic results through robust mobile applications, empowering clinicians to make informed decisions anytime, anywhere.",
        width: "22px",
        height: "43px",
      },
      {
        icon: HIEStandards,
        title: "HIE Standards Compliance",
        description:
          "Develop applications aligned with HL7, FHIR, and IHE protocols to support secure, seamless, and fully compliant data exchange, improving interoperability and regulatory adherence across healthcare systems.",
        width: "34px",
        height: "34px",
      },
    ],
  };
  const pacsSolutionsData = {
    subtitle: "Advanced PACS & DICOM Viewer Platform",
    subDescription:
      "Delivering secure, scalable, and high-performance PACS/DICOM solutions tailored for modern healthcare environments. Our platform empowers providers with real-time image access, seamless data exchange, and efficient diagnostic workflows.",
    features: [
      {
        icon: PACSImplementationServices,
        iconStyle: { width: "60px", height: "60px" },
        title: "PACS Implementation",
        description:
          "Deploy reliable cloud or on-prem PACS with secure storage, fast image transfer, and scalable architecture.",
      },
      {
        icon: DICOMViewerDevelopment,
        iconStyle: { width: "50px", height: "52px" },
        title: "DICOM Development",
        description:
          "Custom viewers with 3D rendering, annotations, zoom/pan, and cross-platform compatibility.",
      },
      {
        icon: ProgrammingTeleradiologyServices,
        iconStyle: { width: "44px", height: "44px" },
        title: "Teleradiology Support",
        description:
          "Build APIs and tools supporting MRI, CT, PET standards for remote diagnostics and collaboration.",
      },
      {
        icon: DICOMIntegration,
        iconStyle: { width: "40px", height: "47px" },
        title: "DICOM Integration",
        description:
          "Seamless EHR and imaging system integration for unified access across teams and facilities.",
      },
    ],
    image: zenBookDuonext,
  };
  const leftFeatures = [
    {
      icon: LIMSProtocolExecution,
      title: "Smart Protocol Automation",
      description:
        " Automate complex lab protocols to streamline testing, improve tracking, and ensure accurate data capture. This boosts efficiency while maintaining strict compliance with healthcare standards.",
      width: "38px",
      height: "38px",
    },
    {
      icon: LIMSInventoryManagement,
      title: "Advanced Inventory Tracking",
      description:
        "Monitor reagents and lab supplies in real time with predictive insights for future needs. This minimizes waste, prevents shortages, and keeps laboratories always prepared.",
      width: "34px",
      height: "37px",
    },
    {
      icon: LIMSSecurityModules,
      title: "Robust Data Security & Compliance",
      description:
        " Safeguard sensitive patient and lab data with continuous monitoring and audit trails. Role-based access ensures only authorized personnel handle critical information securely.",
      width: "30px",
      height: "35px",
    },
  ];
  const pharmacyFeatures = {
    image: iPhone15pro,
    heading: "Pharmacy Management System Solutions",
    subheading: (
      <>
        We upgrade Pharmacy Management Systems with smart features to automate
        workflows, optimize inventory, and improve communication.
      </>
    ),
    features: [
      {
        title: "Pharmacy Software Development",
        icon: PharmacySoftwareDevelopment,
        description:
          "Powerful pharmacy software with prescription, communication, and data tools for smooth operations.",
        width: "42px",
        height: "30px",
      },
      {
        title: "Pharmacy Automation System",
        icon: PharmacyAutomationSystem,
        description:
          "Automate refills, inventory updates, and compounding using RPA with minimal effort.",
        width: "39px",
        height: "29px",
      },
      {
        title: "Pharmacy Inventory Management",
        icon: PharmacyInventoryManagement,
        description:
          "Barcode scan, quick system integration, smart NDC track, auto alerts for better compliance.",
        width: "33px",
        height: "38px",
      },
      {
        title: "Pharmacy POS Integration",
        icon: PharmacyPOSSoftwareIntegration,
        description:
          "Secure POS with access control, digital signatures, and synced sales-inventory tracking.",
        width: "35px",
        height: "40px",
      },
    ],
  };
  const eRxSolutionsData = {
    subtitle: "Electronic Prescription (eRx) Software Solutions",
    subDescription:
      "We build intelligent and secure eRx application solutions that streamline prescription workflows, enhance clinical decision-making, and improve medication safety and compliance.",
    features: [
      {
        icon: eRxClinicalDecisionSupportCDS,
        iconStyle: { width: "29px", height: "25px" },
        title: "eRx Clinical Decision Support (CDS)",
        description:
          "Enhance medication safety with CDS tools that assess prescriptions, flag interactions, and support informed decision-making at the point of care.",
      },
      {
        icon: TelemedicineAppDevelopment,
        iconStyle: { width: "28px", height: "36px" },
        title: "eRx Mobile App Development",
        description:
          "Create custom mobile apps that simplify e-prescriptions, improve EMR/EHR visibility, and facilitate real-time communication between doctors, pharmacists, and patients.",
      },
      {
        icon: TelemedicineIntegrations,
        iconStyle: { width: "28px", height: "32px" },
        title: "eRx Third-Party Integration",
        description:
          "Seamless integration with PDMPs, drug databases, CDS tools, and pharmacy systems for a connected, compliant e-prescription process.",
      },
    ],
    image: image443,
  };
  const hisPmsSolutionsData = {
    title: "Modernizing Healthcare Operations with HIS & PMS",
    description:
      "We design custom hospital information systems (HIS) and practice management software (PMS) to streamline patient administration, simplify clinical operations, and optimize hospital workflows.",
    features: [
      {
        icon: HospitalInformationSystemsHIS,
        title: "Hospital Information Systems",
        description:
          "Scalable platforms that support medical coding, data management, and clinical documentation. They improve operational efficiency while ensuring accuracy and compliance.",
        width: "44px",
        height: "45px",
      },
      {
        icon: PracticeManagementSystemsPMS,
        title: "Practice Management Systems",
        description:
          "Efficient systems for patient registration, billing, scheduling, and compliance. They reduce administrative burden and improve staff productivity.",
        width: "46px",
        height: "48px",
      },
      {
        icon: HospitalCaseManagementSystems,
        title: "Hospital Case Management",
        description:
          "End-to-end solutions to manage patient care from admission through recovery. These tools streamline workflows and enhance overall care coordination.",
        width: "48px",
        height: "42px",
      },
      {
        icon: "https://rowthautoss3.s3.ap-south-1.amazonaws.com/HIS+%26+PMS+Patient+Portal+Integration.png",
        title: "HIS & PMS Integration",
        description:
          "Secure connectivity between hospital systems and patient portals for data and billing. This integration ensures smoother communication and better patient experience.",
        width: "43px",
        height: "40px",
      },
    ],
    buttonText: "Talk to an Expert",
  };
  const rcmFeaturesData = {
    title: "Streamlined Revenue Cycle Management (RCM) Software Solutions",
    description:
      "We build powerful RCM software platforms that unify payment workflows, reduce billing complexities, and boost financial performance across healthcare practices.",
    features: [
      {
        icon: HospitalRCMSoftwareSolutions,
        title: "Integrated RCM for Hospital Systems",
        description:
          "Seamlessly embed RCM functionality into multi-site or standalone HISs with built-in contract modeling, real-time claims tracking, and insurance eligibility verification.",
        width: "36px",
        height: "39px",
      },
      {
        icon: ThirdPartyRCMImplementation,
        title: "Third-Party RCM Integrations",
        description:
          "Deliver custom implementations of third-party RCM platforms like NextGen and Veradigm, ensuring full HL7 interoperability, patient portal connectivity, and back-office automation.",
        width: "35px",
        height: "31px",
      },
      {
        icon: MedicalCodingSoftwareServices,
        title: "Advanced Medical Coding Solutions",
        description:
          "Automate and update ICD-10, CPT, and HCPCS codes in full compliance with CMS regulations, improving coding accuracy and reimbursement timelines.",
        width: "44px",
        height: "28px",
      },
    ],
  };
  const hl7Features = {
    image: heartmac,
    heading: "Secure & Scalable HL7 Interface Software Solutions",
    subheading: (
      <>
        We build scalable HL7 interface platforms that enable seamless
        healthcare data exchange, system interoperability, and optimized
        communication across EHR, EMR, and third-party applications.
      </>
    ),
    features: [
      {
        title: "HL7 Software Integration",
        icon: PharmacyPOSSoftwareIntegration,
        description:
          "Seamless data exchange with FHIR, CDA, EDI, and XML, ensuring ICD-10 compliance.",
        width: "45px",
        height: "49px",
      },
      {
        title: "HL7 Interface Engine Development",
        icon: HL7InterfaceEngineDevelopment,
        description:
          "Custom engines for smooth healthcare messaging with DICOM, CCD/C32, EDI, and FHIR.",
        width: "60px",
        height: "35px",
      },
      {
        title: "HL7 Third-Party Implementations",
        icon: HL7ThirdPartyImplementations,
        description:
          "Secure integration with Cloverleaf, Mirth Connect, and OPENLink.",
        width: "59px",
        height: "53px",
      },
      {
        title: "HL7 Mobile Health App",
        icon: HL7MobileHealthApplications,
        description:
          "HIPAA, FDA, and EPCS-compliant apps for remote monitoring and HL7 sync.",
        width: "45px",
        height: "42px",
      },
    ],
  };
  const healthcareSupportData = {
    title: "Advanced Support for Healthcare Software Services",
    description:
      "Rowthtech delivers robust healthcare software support covering FHIR integration, ICD-10 coding, IT help desk services, and middleware support. Our team ensures your applications run reliably, remain compliant, and adapt swiftly in today’s ever-evolving healthcare landscape.",
    cards: [
      {
        img: FullTechnicalSupport,
        title: "Full Technical Support",
        desc: "We keep healthcare apps smooth with quick issue fixes, optimized performance, and stable systems.",
        width: "40px",
        height: "40px",
      },
      {
        img: HealthcareApplication,
        title: "Healthcare Maintenance",
        desc: "We keep your solutions secure and efficient with proactive system audits and server optimizations.",
        width: "25px",
        height: "39px",
      },
      {
        img: ExtendedSupport,
        title: "Extended Support",
        desc: "We provide after-hours assistance for healthcare data warehousing and legacy software integration to ensure continuous performance.",
        width: "39px",
        height: "32px",
      },
      {
        img: ExtendedSupport,
        title: "24/7 Support",
        desc: "Our team is available around the clock to troubleshoot and resolve issues, ensuring uninterrupted operations.",
        width: "39px",
        height: "32px",
      },
      {
        img: CustomDevelopment,
        title: "Dev Support",
        desc: "We adapt and enhance your healthcare applications with UI/UX improvements, new features, and functionality upgrades.",
        width: "42px",
        height: "42px",
      },
      {
        img: HealthcareApplicationSecurity,
        width: "44px",
        height: "42px",
        title: "Security & Compliance",
        desc: "We protect your data with HIPAA and HL7 compliant measures, delivering secure and scalable support.",
      },
    ],
  };
  const assistiveTechFeatures = [
    {
      icon: AssistiveDeaf,
      title: "Assistive Tech for Deaf & Hearing Impaired",
      description:
        "We develop smart hearing aids and listening devices with advanced features like noise reduction, direct audio input, infrared systems, and frequency modulation to support better auditory experiences.",
      width: "38px",
      height: "32px",
    },
    {
      icon: AssistiveBlind,
      title: "Assistive Tech for Blind & Visually Impaired",
      description:
        "Our solutions include text-to-speech readers, talking and braille smartwatches, and IoT-enabled navigation aids such as GPS-integrated devices, smart magnifiers, and spatial mobility tools.",
      width: "37px",
      height: "24px",
    },
    {
      icon: AssistiveTechtoEnhanceCommunication,
      title: "Assistive Tech to Enhance Communication",
      description:
        "We create custom AAC (Augmentative and Alternative Communication) applications for users with cognitive or learning disabilities, helping them communicate clearly and independently.",
      width: "41px",
      height: "35px",
    },
  ];

  const contentAuthoringDataList = [
    {
      image: "https://via.placeholder.com/400x300?text=Image+1",
      title: "Advanced Content Authoring Solutions for Modern Learning",
      description:
        "Design, develop, and deliver dynamic digital learning content with Rowthtech’s tailored authoring platforms built for collaboration, branding, and seamless LMS integration.",
      softwareDevelopment: {
        title: "Content Authoring Software Development",
        description:
          "We develop responsive web and mobile applications to streamline eLearning content creation, automate repetitive tasks, and provide seamless access to educational resources and learner insights.",
      },
      features: [
        {
          icon: tools,
          title: "Instructional Strategy Integration",
          description:
            "We integrate proven instructional design models like ADDIE, SAM, Kemp, Kirkpatrick, and Bloom’s Taxonomy to create structured, goal-oriented eLearning platforms.",
        },
        {
          icon: learning,
          title: "Interactive Content Creation",
          description:
            "We build interactive learning content with animations, motion paths, quizzes, gamified elements, and personalized audio feedback to boost engagement and knowledge retention.",
        },
      ],
    },
    {
      image: "https://via.placeholder.com/400x300?text=Image+2",

      features: [
        {
          icon: ecommerceanalytic,
          title: "Real-Time Learning Analytics",
          description:
            "Track real-time learner performance with advanced analytics, custom filters (by date, location, device), and interactive dashboards.",
          width: "36px",
          height: "36px",
        },
        {
          icon: bspoke,
          title: "Custom Digital Learning Materials",
          description:
            "We deliver tailored eLearning content using global fonts, 360° visuals, and multimedia enhancements for highly immersive subject matter delivery.",
        },
      ],
      buttonText: "Get Contact Authoring Solutions",
    },
  ];

  const veterinarySolutionsData = {
    title: "Future-Ready Veterinary Practice Management Software Solutions",
    description:
      "Rowthtech empowers veterinary clinics with cloud-based software solutions that streamline practice workflows, enhance patient record management, and drive better operational performance across the board.",
    features: [
      {
        icon: VeterinarySoftwareDevelopment,
        title: "Veterinary Software Development",
        description:
          "Custom veterinary clinic software with PMS, eRx, inventory, and billing modules. It streamlines operations and enhances clinic efficiency.",
        width: "34px",
        height: "39px",
      },
      {
        icon: VeterinarySoftwareDevelopment,
        title: "Veterinary Mobile Applications",
        description:
          "Apps with ePrescriptions, scheduling, and engagement features. They improve accessibility and strengthen vet-pet communication.",
        width: "34px",
        height: "39px",
      },
      {
        icon: PetGPSTrackingSoftware,
        title: "Pet GPS Tracking Software",
        description:
          "Advanced GPS/RFID solutions for pet safety, health monitoring, and tracking. These tools give owners peace of mind with real-time updates.",
        width: "29px",
        height: "38px",
      },
      {
        icon: VeterinaryAccountingSoftware,
        title: "Veterinary Accounting Software",
        description:
          "BI-powered tools for finances, KPIs, analytics, and compliance reporting. They simplify accounting while ensuring accuracy and transparency.",
        width: "30px",
        height: "50px",
      },
    ],
    buttonText: "Get Custom Veterinary Software Solutions",
  };
  const footerData = {
    title: "Start your digital transformation ",
    highlight: "journey with us today.",
    buttonText: "TALK TO AN EXPERT",
  };

  return (
    <>
      <Helmet>
        <title>Healthcare Software Development Company|Healthcare App Development </title>
        <meta
          name="description"
          content="Partner with RowthTech, a healthcare app development company delivering HIPAA-ready telehealth apps, EHR systems, & secure digital solutions for providers."
        />
          {/* Open Graph Tags */}
                <meta property="og:title" content="Healthcare Software Development Company|Healthcare App Development " />
                <meta
                  property="og:description"
                  content="Partner with RowthTech, a healthcare app development company delivering HIPAA-ready telehealth apps, EHR systems, & secure digital solutions for providers."
                />
           <meta property="og:image" content="https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png" />
      </Helmet>
      <div className="main_div">
        <div style={{ backgroundColor: "#f3f3f3", borderBottomLeftRadius: "80px",overflowX:"hidden" }} className=" d-block ">
          <div className=" position-relative px-0">
            <div className="row position-relative flex-column flex-lg-row">

              <div className="col-lg-12 pe-0 d-md-flex align-items-center justify-content-center p-0 d-none d-md-block">
                <img src={health} alt="Banner" className="banner_height_mention  "
                  style={{ objectFit: "cover", height: "600px", width: "100%" }}
                  loading="lazy"
                />
              </div>
              <div className=" d-md-flex align-items-center justify-content-center  d-block d-md-none">
                <img
                  src={health2}
                  alt="Banner"
                  className="banner_height_mention "
                  style={{
                    objectFit: "cover",
                    objectPosition: "right", // ✅ aligns image content to the left
                    height: "100%",
                    width: "100%",
                  }}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="container position-absolute top-0 mt-5 start-50 translate-middle-x w-100 pt-md-4 pt-4" >
              <div className="row align-items-center mt-md-0 mt-0 pt-md-5 pt-0 px-1 ps-lg-0">
                <div className="col-md-7 pt-md-0 pt-0 text-start ">
                  <p className="mb-2 add_orange_Color mb-md-2">{bannerData.subtitle}</p>
                  <h1 className="banner-title font_color fw-semibold">
                    {bannerData.title}
                  </h1>
                  <p className="add_small_text d-lg-block d-md-none d-none" style={{ textAlign: "justify" }}>{bannerData.description}</p>
                  <div className="col-md-auto col-12 d-flex align-items-center justify-content-start mt-3 mt-md-5">
                    <div className="row">
                      <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                        onClick={() => handleShow(bannerData.buttonText)}
                      >
                        <button
                          className="ps-3 add_btn_format ms-0 ms-md-0 fw-semibold py-2 rounded-pill"
                        >
                          Get Started    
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
        <div
          style={{ backgroundColor: "#f3f3f3" }}
          className="pb-md-4 pb-4 d-none "
        >
          <div className="container-fluid position-relative">
            <div className="row position-absolute flex-column flex-lg-row">
              <div className="col-lg-6 d-flex align-items-center bg-transparent ps-0">
                <img
                  src={health}
                  alt="Banner"
                  className=" d-md-none d-block"
                  style={{ Height: "100%", objectFit: "cover" }}
                  loading="lazy"
                />
              </div>
              <div className="col-lg-6 pe-0 d-md-flex align-items-center justify-content-end d-none">
                <img
                  src={bannerData.images.desktop}
                  alt="Banner"
                  className="pt-4"
                  style={{
                    maxHeight: "400px",
                    objectFit: "contain",
                    width: "459px",
                    marginRight: "-37px",
                  }}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="container w-100 ps-lg-5">
              <div className="row align-items-center mt-md-0 mt-0 pt-md-5 pt-0 px-0 ps-lg-0">
                <div className="col-md-7 col-12 pt-md-0 pt-5 text-center text-md-start px-0">
                  <p className="mb-0 add_orange_Color mb-md-2">
                    {bannerData.subtitle}
                  </p>
                  <p className="banner-title font_color fw-semibold">
                    {bannerData.title}
                  </p>
                  <p className="add_small_text" style={{ color: "gray" }}>{bannerData.description}</p>

                  <div className="d-flex justify-content-center justify-content-md-start"
                    onClick={() => handleShow(bannerData.buttonText)}
                  >
                    <button
                      className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-1 rounded-pill"
                    >
                      Get Started 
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
        </div>
        <div className=" py-md-5 py-0  mt-md-0 mt-0 d-lg-block d-md-none">
          <div className="container px-0">
            <div className="col-12">
              <Row className="align-items-center text-center text-md-start mb-md-0 mb-0 mb-md-0 py-md-0 py-4 mx-auto">
                <Col md={3}> {solutionsData.leftItems.map((item, idx) => (<div key={idx} className="d-flex align-items-center pb-md-4 mb-md-0 mb-2 justify-content-md-end justify-content-start row mx-auto" >
                  <div className="col-md-auto col-auto px-0 order-1 order-md-2">
                    <div className="icon-box text-center">
                      <img src={item.icon} alt={item.label} className="d-md-none" style={{ width: item.mobileWidth || "25px", height: item.mobileHeight || "25px", }} loading="lazy" />
                      <img src={item.icon} alt={item.label} className="d-none d-md-block" style={{ width: item.desktopWidth || "35px", height: item.desktopHeight || "35px", }} loading="lazy" />
                    </div>
                  </div>
                  <div className="col-9 order-2 order-md-1 text-md-end text-start">
                    <span className="add_small_text">{item.label}</span>
                  </div> </div>))} </Col>
                <Col
                  md={6}
                  className="text-center mb-4 pb-md-0 mb-md-0 d-flex align-items-center justify-content-center px-0 mt-3 mt-md-0"
                >
                  <img
                    src={healthimg}
                    alt="Custom Healthcare Software"
                    className="px-3 pb-0 "
                    loading="lazy"
                  />
                </Col>
                <Col md={3} className="d-md-block d-none"> {solutionsData.rightItems.map((item, idx) => (
                  <div key={idx} className="d-flex align-items-center mb-md-4 mb-2 mx-auto row" >
                    <div className="col-md-auto col-auto px-0">
                      <div className="icon-box me-md-0 me-0 ms-md-0 ms-0 text-center">
                        <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi_health d-md-none" style={{ width: item.mobileWidth || "25px", height: item.mobileHeight || "25px", }} />
                        <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi_health d-none d-md-block" style={{ width: item.desktopWidth || "35px", height: item.desktopHeight || "35px", }} />
                      </div>
                    </div>
                    <div className="col-9 text-start pe-0"> <span className="add_small_text">{item.label}</span>
                    </div>
                  </div>))}
                </Col>
                  <Col md={3} className="d-md-none d-block mt-3"> {solutionsData.rightItems.map((item, idx) => (
                  <div key={idx} className="d-flex align-items-center mb-md-4 mb-2 mx-auto row" >
                   <div className="col-10 text-end"> <span className="add_small_text">{item.label}</span>
                    </div>
                    <div className="col-2 ps-0 d-flex align-items-center justify-content-end pe-0">
                      <div className="icon-box me-md-0 me-0 ms-md-0 ms-0 text-center">
                        <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi_health d-md-none" style={{ width: item.mobileWidth || "25px", height: item.mobileHeight || "25px", }} />
                        <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi_health d-none d-md-block" style={{ width: item.desktopWidth || "35px", height: item.desktopHeight || "35px", }} />
                      </div>
                    </div>
                  </div>))}
                </Col>
              </Row>
            </div>
          </div>
        </div>


           <div className=" pt-md-5 pb-md-4 py-0 bg-white mt-md-0 mt-0 d-lg-none d-md-block d-none">
          <div className="container px-0">
            <div className="col-12">
              <Row className="align-items-center text-center text-md-start mb-md-0 mb-0 mb-md-0 py-md-0 py-4 mx-auto">
                 <Col
                  md={12}
                  className="text-center mb-4 pb-md-0 mb-md-0 d-flex align-items-center justify-content-center px-0 mt-3 mt-md-0"
                >
                  <img
                    src={healthimg}
                    alt="Custom Healthcare Software"
                    className="px-3 pb-0 "
                    loading="lazy"
                  />
                </Col>
                <Col md={6} className="pe-5"> {solutionsData.leftItems.map((item, idx) => (<div key={idx} className="d-flex align-items-center pb-md-4 mb-md-0 mb-2 justify-content-md-end justify-content-start row mx-auto" >
                  <div className="col-md-auto col-auto px-0 order-1 order-md-2">
                    <div className="icon-box text-center">
                      <img src={item.icon} alt={item.label} className="d-md-none" style={{ width: item.mobileWidth || "25px", height: item.mobileHeight || "25px", }} loading="lazy" />
                      <img src={item.icon} alt={item.label} className="d-none d-md-block" style={{ width: item.desktopWidth || "35px", height: item.desktopHeight || "35px", }} loading="lazy" />
                    </div>
                  </div>
                  <div className="col-10 order-2 order-md-1 text-md-end text-start">
                    <span className="add_small_text">{item.label}</span>
                  </div> </div>))} </Col>
               
                <Col md={6} className="d-md-block d-none ps-5"> {solutionsData.rightItems.map((item, idx) => (
                  <div key={idx} className="d-flex align-items-center mb-md-4 mb-2 mx-auto row" >
                    <div className="col-md-auto col-auto px-0">
                      <div className="icon-box me-md-0 me-0 ms-md-0 ms-0 text-center">
                        <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi_health d-md-none" style={{ width: item.mobileWidth || "25px", height: item.mobileHeight || "25px", }} />
                        <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi_health d-none d-md-block" style={{ width: item.desktopWidth || "35px", height: item.desktopHeight || "35px", }} />
                      </div>
                    </div>
                    <div className="col-10 text-start pe-0"> <span className="add_small_text">{item.label}</span>
                    </div>
                  </div>))}
                </Col>
                  <Col md={3} className="d-md-none d-block mt-3"> {solutionsData.rightItems.map((item, idx) => (
                  <div key={idx} className="d-flex align-items-center mb-md-4 mb-2 mx-auto row" >
                   <div className="col-10 text-end"> <span className="add_small_text">{item.label}</span>
                    </div>
                    <div className="col-2 ps-0 d-flex align-items-center justify-content-end pe-0">
                      <div className="icon-box me-md-0 me-0 ms-md-0 ms-0 text-center">
                        <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi_health d-md-none" style={{ width: item.mobileWidth || "25px", height: item.mobileHeight || "25px", }} />
                        <img src={item.icon} alt={item.label} className="img-fluid add_icon_size_multi_health d-none d-md-block" style={{ width: item.desktopWidth || "35px", height: item.desktopHeight || "35px", }} />
                      </div>
                    </div>
                  </div>))}
                </Col>
              </Row>
            </div>
          </div>
        </div>
        <div className="blue_card text-white py-md-5 py-4 px-2 px-md-5 ">
          <div className="container px-0">
            <div className="text-center mb-md-5 mb-3 col-12">
              <h2 className="add_font_head_card text-white mb-0">
                Advancing Healthcare, One Remote Solution at a Time{" "}
              </h2>
            </div>
            <div className="row g-3 mx-auto">
              {healthcareTopics.map((topic) => (
                <div className="col-md-6 col-lg-4 col-6 " key={topic.id}>
                  <div className="healthcare-card h-100">
                    <div className="card-content h-100 d-flex align-items-start justify-content-between flex-column p-md-4 p-2">
                      <div>
                        <div className="icon_image">{topic.icon}</div>
                        <h3 className="mt-md-4 mt-2 mb-0 add_small_text fw-semibold text-dark">
                          {topic.description}
                        </h3>
                      </div>
                      <div className='col-12 text-end'>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="pb-md-0 bg-light pb-0 px-0 px-md-0">
          <div className="container px-2 px-md-0 py-md-5 py-4">
            <div className="row justify-content-center mx-auto g-2 ">
              <div className="col-lg-6 col-md-12 col-12 pt-lg-4 pt-md-0">
                <div className="row mx-auto">
                  <div className="col-12 text-start mt-md-2 mb-md-0 my-3">
                    <h2 className="mb-0 add_font_head_card text-start " style={{ color: "#060E41" }}>
                      {realEstateData.title}
                    </h2>
                  </div>
                  <div className="col-12 mx-auto my-md-3">
                    <p
                      className="add_small_text text-dark"
                      style={{ textAlign: "justify" }}
                    >
                      {realEstateData.description}
                    </p>
                  </div>
                </div>
              </div>
              {realEstateData.cards.map((card, idx) => (
                <div
                  key={idx}
                  className="col-6 col-sm-12 col-lg-3 col-md-6 position-relative mb-md-0 mb-0"
                >
                  <div className="row h-100 mx-auto">
                    <div className="col py-md-3 text-center py-3 px-md-3 px-2 add_bg_color_card">
                      <div className="row d-flex align-items-center justify-content-center">
                        <div
                          className="col-auto rounded-pill d-flex align-items-center justify-content-center add_rounded_width"
                          style={{ backgroundColor: "#F5F5F5" }}
                        >
                          <img
                            src={card.img}
                            alt=""
                            className="d-md-none"
                            style={{
                              width: card.mobileWidth || "30px",
                              height: card.mobileHeight || "30px",
                            }}
                            loading="lazy"
                          />
                          <img
                            src={card.img}
                            alt=""
                            className="d-none d-md-block"
                            style={{
                              width: card.desktopWidth || "30px",
                              height: card.desktopHeight || "30px",
                            }}
                            loading="lazy"
                          />
                        </div>
                        <div className="col-12 my-md-3  mt-2 ">
                          <h3 className="add_span_data fw-semibold mb-1 mb-md-3 ">
                            {card.title}
                          </h3>
                        </div>
                        <div className="col-12 ">
                          <p className="mb-0 add_font_card_para_card_data">
                            {card.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="add_second_bg_image2  pt-md-0 py-0">
          <div className="container py-md-5 py-4 ">
            <div className="row align-items-center mx-auto">
              {[sectionData].map((section, i) => (
                <React.Fragment key={i}>
                  <div className="col-12 d-flex flex-column align-items-center justidy-content-center">
                    <h2 className="fw-bold mb-4 add_font_head_card ">
                      {section.heading}
                    </h2>
                    <p
                      className=" add_small_text mb-4 col-md-7 col-12 text-md-center text-start "
                      style={{ textAlign: "justify" }}
                    >
                      {section.subheading}
                    </p>
                  </div>
                  <div className="col-lg-5 col-md-12 text-center mb-0 mb-md-0">
                    <img
                      src={section.image}
                      alt="Digital Health Solutions"
                      className="img-fluid mb-3 w-100"
                      loading="lazy"
                    />
                  </div>
                  <div className="col-lg-7 col-md-12 px-0 mt-md-4 mt-0">
                    <div className="row mx-auto">
                      {[0, 1].map((colIndex) => {
                        const animationClass =
                          colIndex === 0
                            ? "industry-column-1"
                            : "industry-column-2";
                        return (
                          <div
                            className={`col-md-6 col-12 p-md-1 p-0 ${animationClass}`}
                            key={colIndex}
                          >
                            <div
                              className={`row g-2 ${colIndex === 1 ? "mt-md-5 mt-0" : ""
                                }`}
                            >
                              {section.features
                                .filter(
                                  (_, idx) => Math.floor(idx / 2) === colIndex
                                )
                                .map((feature, index) => (
                                  <div className="col-md-12" key={index}>
                                    <div className="rounded-4 p-md-3 px-2 py-3 h-100 text-center industry-card">
                                      <div className="mb-2 d-flex align-items-center justify-content-center">
                                        <img
                                          src={feature.icon}
                                          alt="Icon"
                                          className="d-md-none"
                                          style={{
                                            width:
                                              feature.mobileWidth || "36px",
                                            height:
                                              feature.mobileHeight || "36px",
                                          }}
                                          loading="lazy"
                                        />
                                        <img
                                          src={feature.icon}
                                          alt="Icon"
                                          className="d-none d-md-block"
                                          style={{
                                            width:
                                              feature.desktopWidth || "36px",
                                            height:
                                              feature.desktopHeight || "36px",
                                          }}
                                          loading="lazy"
                                        />
                                      </div>
                                      <h3 className=" mb-2 add_span_data" style={{ color: "#060E41" }}>
                                        {feature.title}
                                      </h3>
                                      <p className="mb-0 add_font_card_para_card text-center">
                                        {feature.description}
                                      </p>
                                    </div>
                                  </div>
                                ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
        <div className="add_bg_dark_color2 text-white py-md-5 py-4 px-0 px-md-5 ">
          <div className="container">
            <div className="row align-items-center mx-auto">
              <div className="col-md-12 col-12 mt-0 pb-3">
                <h2 className="fw-semibold mb-3 add_font_head_card text-white ">
                  {dataSolutionsData.subtitle}
                </h2>
                <p className="pb-md-5 mb-4 add_small_text col-md-11 col-12 text-white">
                  {dataSolutionsData.subDescription}
                </p>
              </div>

              <div className="col-lg-7 ps-0">
                <div className="mb-md-0 mb-0 row mx-auto">
                  {dataSolutionsData.features.map((item, index) => (
                    <Featuredata key={index} item={item} />
                  ))}
                </div>
                <div className="col-md-auto col-12 d-md-flex d-none align-items-center justify-content-md-start justify-content-center mt-3 mb-md-4 mb-0 mt-md-0">
                  <div className="row mb-4">
                    <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                      onClick={() => handleShow("Let's Build Together")}
                    >
                      <button
                        className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill "
                      >
                        Let’s Build Together{" "}
                      </button>
                      <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                        <ImArrowUpRight2 className="fw-bold arrow_icon" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-5 text-center mt-md-5 mt-3 mt-lg-0">
                <img
                  src={dataSolutionsData.image}
                  alt="Electronic Health Record "
                  className="rounded "
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
        <section className="ai-elearning-section  py-md-5 py-4  pt-5 pb-0 rounded-top-left" style={{ backgroundColor: "#F3F3F3" }}>
          <div className="container pt-0">
            <div className="row">
              <div className="col-md-12 text-md-center text-start">
                <h2 className="add_font_head_card">{aiSolutionsData.title}</h2>
                <p className="add_small_text mb-0 col-md-9 col-12 mx-auto">
                  {aiSolutionsData.description}
                </p>
                <div className="col-md-12 col-12 d-flex align-items-center justify-content-center mt-3 mt-md-5 ms-2 mb-0">
                  <div className="row">
                    <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover mb-md-5 mb-4"
                      onClick={() => handleShow(aiSolutionsData.buttonText)}
                    >
                      <button
                        className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill "
                      >
                        {aiSolutionsData.buttonText}
                      </button>
                      <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                        <ImArrowUpRight2 className="fw-bold arrow_icon" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row mt-0 align-items-center">
                  <div className="col-md-4 d-flex flex-column align-items-center">
                    {aiSolutionsData.features
                      .slice(0, 2)
                      .map((feature, index) => (
                        <div
                          className="feature-box col-md-12 col-12 mt-lg-2 mt-md-3 mt-4 px-2 d-flex flex-column align-items-center justify-content-start"
                          key={index}
                        >
                          <div
                            className="col-auto rounded-pill p-3 mb-4 d-flex align-items-center justify-content-center add_rounded_width"
                            style={{ backgroundColor: "#6C7986" }}
                          >
                            <img
                              src={feature.icon}
                              alt={feature.title}
                              className="feature-icon"
                              style={{
                                width: isMobile
                                  ? feature.widthMobile
                                  : feature.widthDesktop,
                                height: isMobile
                                  ? feature.heightMobile
                                  : feature.heightDesktop,
                              }}
                            />
                          </div>
                          <h3 className="add_span_data  mb-3 mt-4">
                            {feature.title}
                          </h3>
                          <p className="add_font_card_para_card mb-0">
                            {feature.description}
                          </p>
                        </div>
                      ))}
                  </div>
                  <div className="col-lg-4 d-md-none d-lg-block text-center mt-4 mb-0 my-md-0 mt-md-0">
                    <img
                      src={industryiPhone}
                      alt="Telehealth & Telemedicine App"
                      className="img-fluid w-75"
                      loading="lazy"
                    />
                  </div>
                  <div className="col-md-4 d-flex flex-column align-items-start">
                    {aiSolutionsData.features
                      .slice(2, 4)
                      .map((feature, index) => (
                        <div
                          className="feature-box col-md-12 col-12 mt-md-3 mt-4 px-2 d-flex flex-column align-items-center justify-content-center"
                          key={index}
                        >
                          <div
                            className="col-auto rounded-pill p-3 mb-4 d-flex align-items-center justify-content-center add_rounded_width"
                            style={{ backgroundColor: "#6C7986" }}
                          >
                            <img
                              src={feature.icon}
                              alt={feature.title}
                              className="feature-icon"
                              style={{
                                width: isMobile
                                  ? feature.widthMobile
                                  : feature.widthDesktop,
                                height: isMobile
                                  ? feature.heightMobile
                                  : feature.heightDesktop,
                              }}
                            />
                          </div>
                          <h3 className="add_span_data mt-4 mb-3">
                            {feature.title}
                          </h3>
                          <p className="add_font_card_para_card mb-0">
                            {feature.description}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="add_second_bg_image2  py-md-5 py-4">
          <div className="container px-0">
            <div className="row mx-auto">
              <div className="col-12 heading_ParentFontcontent_Realstate px-0">
                <div className="row mx-auto align-items-center">
                  <div className="col-12 text-md-center text-start">
                    <h2 className=" mb-3 add_font_head_card">
                      {featuresData.title}
                    </h2>
                    <p className="mb-md-5 mb-3 add_small_text col-md-9 col-12 mx-auto">
                      {featuresData.description}
                    </p>
                  </div>
                  <div className="col-lg-6 col-md-12 col-12 box_size text-capitalize ps-0">
                    <div className="realestate4 row my-md-0 mt-3 mx-auto p-md-4 px-1">
                      {featuresData.features.map((feature, index) => (
                        <div
                          className="d-flex align-items-start pb-md-4 mb-4 pe-5 pe-md-0 pb-3"
                          key={index}
                        >
                          <div className="col-md-1 col-auto d-flex align-items-center justify-content-center mt-md-1 me-md-4 me-3 icon-box change-color-icon-box">
                            <img
                              src={feature.icon}
                              alt={feature.title}
                              className="img-fluid add_icon_size_multi"
                              style={{
                                width: feature.width || "36px",
                                height: feature.height || "36px",
                              }}
                            />
                          </div>
                          <div className="col-11">
                            <h3 className="fw-semibold mb-1 add_span_data">
                              {feature.title}
                            </h3>
                            <p
                              className="mb-0 add_small_text"
                              style={{ textAlign: "justify" }}
                            >
                              {feature.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-12 col-12 d-block realestate5 d-flex align-items-center mt-md-0 justify-content-center ps-4">
                    <img 
                      src={iPhoneindia}
                      className="w-100"
                      alt="Health Information Exchange App"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="blue_card text-white py-md-5 py-4 px-0 px-md-5 ">
          <div className="container ">
            <div className="row align-items-center mx-auto">
              <div className="col-md-12 col-12  mt-0">
                <h2 className="fw-semibold mb-3 add_font_head_card text-white">
                  {pacsSolutionsData.subtitle}
                </h2>
                <p className="pb-md-5 mb-4 add_small_text col-md-8 col-12 text-white">
                  {pacsSolutionsData.subDescription}
                </p>
              </div>
              <div className="col-lg-6">
                <div className="row mx-auto">
                  {pacsSolutionsData.features.map((item, index) => (
                    <div className="col-md-6 p-1 " key={index}>
                      <motion.div
                        className="bg-white shadow-sm rounded-4 p-3 h-100 text-center"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        viewport={{ once: false, amount: 0.2 }}
                        whileHover={{
                          boxShadow: "0px 8px 20px rgba(0,0,0,0.15)",
                        }}
                      >
                        <div className="mb-3">
                          <img
                            src={item.icon}
                            alt="Icon"
                            width="36"
                            style={item.iconStyle}
                            loading="lazy"
                          />
                        </div>
                        <h3 className="fw-semibold mb-2 add_span_data text-dark">
                          {item.title}
                        </h3>
                        <p className="mb-0 add_font_card_para_card text-dark">
                          {item.description}
                        </p>
                      </motion.div>
                    </div>
                  ))}
                </div>
                <div className="row mb-4 mt-4">
                  <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                    onClick={() => handleShow("Let's Build Together")}
                  >
                    <button
                      className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill "
                    >
                      Book a Free LIMS Consultation                  
                    </button>
                    <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                      <ImArrowUpRight2 className="fw-bold arrow_icon" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 text-center mt-5 mt-lg-0 d-md-block d-none">
                <img
                  src={el}
                  alt="PACS & DICOM"
                  className="rounded"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="row mx-auto py-md-5 py-4">
            <div className="col-12 text-start  py-0 mb-md-0">
              <h2 className="mb-0 add_font_head_card text-md-center text-start">
                Lab Information Management System (LIMS) Solutions   
              </h2>
            </div>
            <div className="col-md-12 col-12 mx-auto my-md-3">
              <p className="add_small_text text-md-center text-start col-md-9 col-12 mx-auto">
                We build scalable LIMS solutions that streamline lab operations,
                ensure compliance, and improve accuracy with secure data
                management.{" "}
              </p>
            </div>
            <div className="col-12 heading_ParentFontcontent_Realstate mx-auto mt-md-0 pt-md-0 mb-md-0 px-0">
              <div className="row mx-auto mt-md-0">
                <div className="col-lg-5 col-md-12 col-12 realestate5 d-flex align-items-center">
                  <div className="row my-md-0 show_desktop d-md-block d-none">
                    <div className="col-12 py-md-0 mx-md-auto px-0 d-flex align-items-center justify-content-center">
                      <img
                        src={hpEliteDragonfly}
                        alt="Lab Information Management System"
                        loading="lazy"
                        className="w-100"
                      />
                    </div>
                  </div>
                </div>
                <div className="col-lg-7 col-md-12 col-12 box_size text-capitalize px-0 d-flex align-items-center">
                  <div className="realestate4 row my-md-0 mt-3 mx-auto">
                    {leftFeatures.map((item, index) => (
                      <div
                        className="d-flex align-items-start pb-md-4 mb-4 pe-5 pe-md-0 pb-3"
                        key={index}
                      >
                        <div className="col-md-1 col-auto d-flex align-items-center justify-content-center mt-md-1 me-md-4 me-3 icon-box change-color-icon-box">
                          <img
                            src={item.icon}
                            alt=""
                            className="img-fluid add_icon_size_multi"
                            style={{
                              width: item.width || "36px",
                              height: item.height || "36px",
                            }}
                            loading="lazy"
                          />
                        </div>
                        <div className="col-11">
                          <h3 className="fw-semibold mb-1 add_span_data" style={{ color: "#343A63" }}>
                            {item.title}
                          </h3>
                          <p
                            className="mb-0 add_small_text"
                            style={{ textAlign: "justify" }}
                          >
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div className="row mb-4">
                      <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                        onClick={() => handleShow("Let's Build Together")}
                      >
                        <button
                          className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill "
                        >
                          Book a Free LIMS Consultation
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
        <div className="add_second_bg_image py-md-5 py-0">
          <div className="container py-4 py-md-0 pt-0">
            <div className="row align-items-center mx-auto">
              <div className="col-12 text-md-center text-start">
                <h2 className=" mb-4  add_font_head_card">
                  {pharmacyFeatures.heading}
                </h2>
                <p className="text-muted add_small_text mb-4 col-md-7 col-12 mx-auto">
                  {pharmacyFeatures.subheading}
                </p>
              </div>
              <div className="col-lg-5 col-md-12 text-center pt-3 mb-0 mb-md-0">
                <img
                  src={pharmacyFeatures.image}
                  alt="Pharmacy Management Software"
                  className="img-fluid mb-3 mobile-mockup-pharmacyFeatures"
                  loading="lazy"
                />
              </div>
              <div className="col-lg-7 col-md-12 mt-md-4 mt-2 px-0">
                <div className="row mx-auto">
                  {[0, 1].map((colIndex) => {
                    const animationClass =
                      colIndex === 0
                        ? "industry-column-1"
                        : "industry-column-2";
                    return (
                      <div
                        className={`col-md-6 col-12 p-md-1 p-0 ${animationClass}`}
                        key={colIndex}
                      >
                        <div
                          className={`row g-2 ${colIndex === 1 ? "mt-md-5 mt-0" : ""
                            }`}
                        >
                          {pharmacyFeatures.features
                            .filter((_, idx) => idx % 2 === colIndex)
                            .map((feature, index) => (
                              <div className="col-md-12" key={index}>
                                <div className="rounded-4 p-4 h-100 text-center industry-card">
                                  <div className="mb-3">
                                    <img
                                      src={feature.icon}
                                      alt="Icon"
                                      style={{
                                        width: feature.width || "36px",
                                        height: feature.height || "36px",
                                      }}
                                    />
                                  </div>
                                  <h3 className=" mb-2 add_span_data" style={{ color: "#1E2553" }}>
                                    {feature.title}
                                  </h3>
                                  <p className="mb-0 add_font_card_para_card text-center">
                                    {feature.description}
                                  </p>
                                </div>
                              </div>
                            ))}
                        </div>
                      </div>
                    );
                  })}
                  <div className="col-md-auto col-12 d-flex align-items-center justify-content-md-end justify-content-center mt-4 mb-4 mb-md-0">
                    <div className="row mb-4">
                      <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                        onClick={() => handleShow("Let's Build Together")}
                      >
                        <button
                          className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill "
                        >
                          Talk to an Expert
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
        <div className="blue_card text-white py-md-0 py-4 pb-0 px-0 px-md-5 ">
          <div className="container py-md-5 py-0">
            <div className="row align-items-center mx-auto">
              <div className="col-lg-9">
                <h2 className="fw-semibold mb-3 add_font_head_card text-white">
                  {eRxSolutionsData.subtitle}
                </h2>
                <p className=" pb-3 pb-md-5 add_small_text text-white">
                  {eRxSolutionsData.subDescription}
                </p>
                <div className="mb-md-0 mb-0 row mx-auto">
                  {eRxSolutionsData.features.map((item, index) => (
                    <Featuredata key={index} item={item} />
                  ))}
                </div>
                <div className="col-md-auto col-12 d-md-flex d-none align-items-center justify-content-md-start justify-content-centermt-0 mb-md-5">
                  <div className="row mb-4">
                    <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                      onClick={() => handleShow("Let's Build Together")}
                    >
                      <button
                        className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill "
                      >
                        Build Your eRx App Now
                      </button>
                      <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                        <ImArrowUpRight2 className="fw-bold arrow_icon" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 text-center my-lg-0">
                <img
                  src={eRx}
                  alt="Electronic Prescription Software"
                  className="rounded "
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
        <section className="ai-elearning-section bg-light py-md-5 py-4 pb-0  mt-0 rounded-top-left">
          <div className="container">
            <div className="row">
              <div className="col-md-12 text-md-center text-start">
                <h2 className="add_font_head_card">
                  {hisPmsSolutionsData.title}
                </h2>
                <p className="add_small_text mb-0 col-md-8 col-12 mx-auto">
                  {hisPmsSolutionsData.description}
                </p>
                <div className="row mb-4 text-md-center mt-4">
                  <div className="d-flex justify-content-center justify-content-md-center add_btn_format_circle_hover"
                    onClick={() => handleShow("Let's Build Together")}
                  >
                    <button
                      className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill "
                    >
                      {hisPmsSolutionsData.buttonText}
                    </button>
                    <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                      <ImArrowUpRight2 className="fw-bold arrow_icon" />
                    </div>
                  </div>
                </div>
                <div className="row  align-items-center">
                  <div className="col-lg-4 d-md-none d-lg-block text-center ">
                    <img
                      src={modernizing}
                      alt="HIS & PMS"
                      className="img-fluid mt-0 w-75"
                      loading="lazy"
                    />
                  </div>
                  <div className="col-md-4 d-flex flex-column align-items-center">
                    {hisPmsSolutionsData.features
                      .slice(0, 2)
                      .map((feature, index) => (
                        <div
                          className="feature-box col-md-12 col-12 mt-md-4 mt-3 px-2 d-flex flex-column align-items-center justify-content-start"
                          key={index}
                        >
                          <div
                            className="col-auto rounded-pill p-3 mb-4 d-flex align-items-center justify-content-center add_rounded_width"
                            style={{ backgroundColor: "#D9D9D9" }}
                          >
                            <img
                              src={feature.icon}
                              alt={feature.title}
                              className="feature-icon"
                              style={{
                                width: feature.width || "30px",
                                height: feature.height || "30px",
                              }}
                            />
                          </div>
                          <h3 className="add_span_data" style={{ color: "#1E2553" }}>
                            {feature.title}
                          </h3>
                          <p className="add_font_card_para_card mb-0 text-center">
                            {feature.description}
                          </p>
                        </div>
                      ))}
                  </div>
                  <div className="col-md-4 d-flex flex-column align-items-center">
                    {hisPmsSolutionsData.features
                      .slice(2, 4)
                      .map((feature, index) => (
                        <div
                          className="feature-box col-md-12 col-12 mt-md-4 mt-3 px-2 d-flex flex-column align-items-center justify-content-start"
                          key={index}
                        >
                          <div
                            className="col-auto rounded-pill p-3 mb-4 d-flex align-items-center justify-content-center add_rounded_width"
                            style={{ backgroundColor: "#D9D9D9" }}
                          >
                            <img
                              src={feature.icon}
                              alt={feature.title}
                              className="feature-icon"
                              style={{
                                width: feature.width || "30px",
                                height: feature.height || "30px",
                              }}
                            />
                          </div>
                          <h3 className="add_span_data " style={{ color: "#1E2553" }}>
                            {feature.title}
                          </h3>
                          <p className="add_font_card_para_card mb-0 text-center">
                            {feature.description}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="add_second_bg_image py-md-5 py-4">
          <div className="container px-0">
            <div className="row mx-auto">
              <div className="col-12 heading_ParentFontcontent_Realstate px-0">
                <div className="row mx-auto align-items-center">
                  <div className="col-12 text-md-center text-start mb-4">
                    <h2 className="mb-3 add_font_head_card">
                      {rcmFeaturesData.title}
                    </h2>
                    <p className="mb-md-5 mb-3 add_small_text col-md-9 col-12 mx-auto">
                      {rcmFeaturesData.description}
                    </p>
                  </div>
                  <div className="col-lg-6 col-md-12 col-12 box_size text-capitalize ps-0">
                    <div className="realestate4 row my-md-0 mt-3 mx-auto">
                      {rcmFeaturesData.features.map((feature, index) => (
                        <div
                          className="d-flex align-items-start pb-md-4 mb-4 pe-5 pe-md-0 pb-3"
                          key={index}
                        >
                          <div className="col-md-1 col-auto d-flex align-items-center justify-content-center mt-md-1 me-md-4 me-3 icon-box change-color-icon-box">
                            <img
                              src={feature.icon}
                              alt={feature.title}
                              className="img-fluid add_icon_size_multi"
                              style={{
                                width: feature.width || "36px",
                                height: feature.height || "36px",
                              }}
                            />
                          </div>
                          <div className="col-11">
                            <h3 className="fw-semibold mb-1 add_span_data">
                              {feature.title}
                            </h3>
                            <p
                              className="mb-0 add_small_text"
                              style={{ textAlign: "justify" }}
                            >
                              {feature.description}
                            </p>
                          </div>
                        </div>
                      ))}
                      <div className="col-md-auto col-12 d-flex align-items-center justify-content-md-start justify-content-center mt-4 mb-4">
                        <div className="row mb-4">
                          <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                            onClick={() => handleShow("Let's Build Together")}
                          >
                            <button
                              className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill "
                            >
                              Request a Free RCM Consultation
                            </button>
                            <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                              <ImArrowUpRight2 className="fw-bold arrow_icon" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-12 col-12 d-block realestate5 d-flex align-items-center mt-md-0 mt-4 justify-content-center">
                    <img
                      src={dellXPS}
                      className="w-50"
                      alt="RCM Software"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="blue_card text-white py-md-5 py-4 px-0 px-md-5 ">
          <div className="container py-0 pt-0 px-0">
            <div className="row align-items-center mx-auto">
              <div className="col-12 text-md-center text-start  ">
                <h2 className=" add_font_head_card text-white">
                  {hl7Features.heading}
                </h2>
                <p className=" add_small_text mb-4 col-md-8 col-12 mx-auto text-white">
                  {hl7Features.subheading}
                </p>
              </div>
              <div className="col-lg-5 col-md-12 text-center mb-0 mb-md-0  col-12">
                <img
                  src={heartlab}
                  alt="HL7 Interface Software"
                  className=" mb-3 mobile-mockup-pharmacyFeatures-data"
                  loading="lazy"
                />
              </div>
              <div className="col-lg-7 col-md-12 col-12 mt-md-4 mt-0">
                <div className="row mx-auto">
                  {[0, 1].map((colIndex) => {
                    const animationClass =
                      colIndex === 0
                        ? "industry-column-1"
                        : "industry-column-2";
                    return (
                      <div
                        className={`col-md-6 col-12 p-1 ${animationClass}`}
                        key={colIndex}
                      >
                        <div
                          className={`row g-2 ${colIndex === 1 ? "mt-md-5 mt-0" : ""
                            }`}
                        >
                          {hl7Features.features
                            .filter((_, idx) => idx % 2 === colIndex)
                            .map((feature, index) => (
                              <div className="col-md-12" key={index}>
                                <div className="bg-white shadow-sm rounded-4 p-4 h-100 text-center industry-card">
                                  <div className="mb-3">
                                    <img
                                      src={feature.icon}
                                      alt="Icon"
                                      style={{
                                        width: feature.width || "36px",
                                        height: feature.height || "36px",
                                      }}
                                    />
                                  </div>
                                  <h3 className="mb-2 add_span_data text-dark">
                                    {feature.title}
                                  </h3>
                                  <p className="mb-0 add_font_card_para_card text-dark text-center">
                                    {feature.description}
                                  </p>
                                </div>
                              </div>
                            ))}
                        </div>
                      </div>
                    );
                  })}
                  <div className="col-md-auto col-12 d-flex align-items-center justify-content-md-start justify-content-center mt-4 mb-4 mt-md-4">
                    <div className="row mb-4">
                      <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                        onClick={() => handleShow("Let's Build Together")}
                      >
                        <button
                          className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill "
                        >
                          Talk to an Expert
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
        <div className="pb-md-4 bg-light pb-0 px-0 px-md-0">
          <div className="container px-2 px-md-0 py-md-5 py-4">
            <div className="row justify-content-center mx-auto g-2 ">
              <div className="col-lg-6 col-md-12 col-12">
                <div className="row mx-auto">
                  <div className="col-12 text-start mt-md-2 mb-md-0 my-md-3 my-0">
                    <h2 className="mb-0 add_font_head_card text-start ">
                      {healthcareSupportData.title}
                    </h2>
                  </div>
                  <div className="col-12 mx-auto my-md-3">
                    <p
                      className="add_small_text text-dark"
                      style={{ textAlign: "justify" }}
                    >
                      {healthcareSupportData.description}
                    </p>
                  </div>
                  <div className="col-md-auto col-12 d-md-flex d-none align-items-center justify-content-md-start justify-content-center mt-4 mb-4 mt-md-0">
                    <div className="row mb-4">
                      <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                        onClick={() => handleShow("Let's Build Together")}
                      >
                        <button
                          className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill "
                        >Talk to an Expert
                        </button>
                        <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                          <ImArrowUpRight2 className="fw-bold arrow_icon" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {healthcareSupportData.cards.map((card, idx) => (
                <div
                  key={idx}
                  className="col-12 col-sm-12 col-lg-3 col-md-6 position-relative mb-md-0 mb-0"
                >
                  <div className="row h-100 mx-auto">
                    <div className="col py-md-4 text-center py-md-3 py-2 px-md-3 px-3 add_bg_color_card">
                      <div className="row d-flex align-items-center justify-content-center">
                        <div
                          className="col-auto rounded-pill p-3 d-flex align-items-center justify-content-center add_rounded_width"
                          style={{ backgroundColor: "#FEF9F9" }}
                        >
                          <img
                            src={card.img}
                            alt=""
                            style={{
                              width: card.width || "30px",
                              height: card.height || "30px",
                            }}
                            loading="lazy"
                          />
                        </div>
                        <div className="col-12 my-md-3 mb-2 mt-2">
                          <h3 className="add_span_data  mb-0 ">
                            {card.title}
                          </h3>
                        </div>
                        <div className="col-12">
                          <p className="mb-0 add_font_card_para_card px-3 px-md-0 text-center">
                            {card.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className=" ">
          <div className="blue_card">
            <div
              class="container  px-0  w-100"
            >
              <div class="row align-items-center  py-md-5 py-4  px-md-3 px-0  d-flex justify-content-center mx-auto">
                <div class="col-lg-6 col-md-12 col-12 pt-md-0 pt-0 text-md-start text-center">
                  <h4 class="add_font_head_card fw-semibold  pb-3 text-white">
                    Ensuring Compliance With Global Healthcare Standards{" "}
                  </h4>
                  <p class="text-light mb-4 add_small_text text-white">
                    At Rowthtech, we build custom healthcare software that aligns
                    with the highest regulatory standards. Our solutions comply
                    with specifications set by the U.S. Department of Health and
                    Human Services (HHS), ONC-ATCB (Authorized Testing and
                    Certification Body), and support frameworks such as MU-1 &
                    MU-2 (Meaningful Use), HIPAA, HL7, FHIR, and the 21st Century
                    Cures Act. We ensure your systems meet all technical, legal,
                    and data protection requirements empowering providers to
                    operate with confidence and integrity.
                  </p>
                </div>
                <div class="col-lg-6 col-12 text-center banner-image mt-4 mt-md-4 mt-lg-0">
                  <img
                    src={weensure}
                    alt="Global Healthcare"
                    loading="lazy"
                    class="width1 object_fit image_heigths_wedevlopright"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="container px-0">
            <div className="row mx-auto">
              <div className="col-12 text-start mt-md-5 mb-md-0 my-3">
                <h2 className="mb-0 add_font_head_card text-md-center text-start">
                  Personalized Assistive Technology Software Solutions
                </h2>
              </div>
              <div className="col-md-12 col-12 mx-auto my-md-3">
                <p className="add_small_text text-md-center text-start col-md-8 col-12 mx-auto">
                  Rowthtech builds custom assistive technology software that
                  enhances care for individuals with disabilities and enables
                  seamless health information exchange.
                </p>
              </div>
              <div className="col-12 heading_ParentFontcontent_Realstate mx-auto mt-md-0 pt-md-0 mb-md-5">
                <div className="row mx-auto mt-md-0">
                  <div className="col-lg-6 col-md-12 col-12 realestate5 d-flex align-items-center">
                    <div className="row my-md-0 show_desktop d-md-block d-none">
                      <div className="col-12 py-md-0 mx-md-auto">
                        <img
                          src={iPhoneAssistive}
                          alt="Assistive Technology Software"
                          loading="lazy"
                          className="w-100"
                        />  
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-12 col-12 box_size text-capitalize ps-md-4 px-0  d-flex align-items-center">
                    <div className="realestate4 row my-md-0 mt-3 mx-auto">
                      {assistiveTechFeatures.map((item, index) => (
                        <div
                          className="d-flex align-items-start pb-md-4 mb-4 pe-5 pe-md-0 ps-0 pb-3"
                          key={index}
                        >
                          <div className="col-md-1 col-auto d-flex align-items-center justify-content-center mt-md-1 me-md-4 me-3 icon-box change-color-icon-box">
                            <img
                              src={item.icon}
                              alt=""
                              className="img-fluid add_icon_size_multi"
                              style={{
                                width: item.width || "36px",
                                height: item.height || "36px",
                              }}
                              loading="lazy"
                            />
                          </div>
                          <div className="col-11">
                            <h3 className="fw-semibold mb-1 add_span_data" style={{ color: "#343A63" }}>
                              {item.title}
                            </h3>
                            <p
                              className="mb-0 add_small_text"
                              style={{ textAlign: "justify" }}
                            >
                              {item.description}
                            </p>
                          </div>
                        </div>
                      ))}
                      <div className="col-md-auto col-12 d-flex align-items-center justify-content-md-end justify-content-center mt-0 mb-md-0 mb-4">
                        <div className="row mb-4">
                          <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                            onClick={() => handleShow("Let's Build Together")}
                          >
                            <button
                              className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill "
                            >
                              Discover Assistive Tech Solutions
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
          </div>
        </div>
        {/* Content Authoring Section */}
        <div className="add_second_bg_image2 py-md-5 py-4">
          <div className="container">
            {contentAuthoringDataList.map((item, i) => (
              <div className="row align-items-start mx-auto mb-md-5 mb-4" key={i}>
                {item.softwareDevelopment && (
                  <>
                    <div className="col-12 text-start mb-3">
                      <h2 className="add_font_head_card">{item.softwareDevelopment.title}</h2>
                      <p className="add_small_text">{item.softwareDevelopment.description}</p>
                    </div>
                  </>
                )}
                <div className="col-md-12">
                  <div className="row">
                    {item.features.map((feature, idx) => (
                      <div className="col-md-6 col-12 mb-4" key={idx}>
                        <div className="d-flex align-items-start">
                          <div className="col-auto me-3 icon-box change-color-icon-box d-flex align-items-center justify-content-center">
                            <img
                              src={feature.icon}
                              alt={feature.title}
                              style={{ width: feature.width || "36px", height: feature.height || "36px", objectFit: "contain" }}
                              loading="lazy"
                            />
                          </div>
                          <div>
                            <h3 className="fw-semibold mb-1 add_span_data">{feature.title}</h3>
                            <p className="mb-0 add_small_text" style={{ textAlign: "justify" }}>{feature.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {item.buttonText && (
                  <div className="col-12 d-flex justify-content-start mt-2">
                    <div className="d-flex add_btn_format_circle_hover" onClick={() => handleShow(item.buttonText)}>
                      <button className="ps-3 add_btn_format ms-0 fw-semibold py-2 rounded-pill">{item.buttonText}</button>
                      <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                        <ImArrowUpRight2 className="fw-bold arrow_icon" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <section className="bg-light  py-md-5 py-4 px-3 px-md-5 rounded-top-left">
          <div className="container">
            <div className="row">
              <div className="col-md-12 text-md-center text-start">
                <h2 className="add_font_head_card ">
                  {veterinarySolutionsData.title}
                </h2>
                <p className="add_small_text mb-0 col-md-9 col-12 mx-auto">
                  {veterinarySolutionsData.description}
                </p>
                <div className="col-md-12 ms-2 col-12 d-md-flex d-none align-items-center justify-content-center mt-5 mb-4">
                  <div className="row mb-4">
                    <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                      onClick={() => handleShow("Let's Build Together")}
                    >
                      <button
                        className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill "
                      >
                        {veterinarySolutionsData.buttonText}
                      </button>
                      <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                        <ImArrowUpRight2 className="fw-bold arrow_icon" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row mt-md-5 mt-3 align-items-center">
                  <div className="col-md-4 d-flex flex-column align-items-center">
                    {veterinarySolutionsData.features
                      .slice(0, 2)
                      .map((feature, index) => (
                        <div
                          className="feature-box col-md-12 col-12 mt-4 px-2 d-flex flex-column align-items-center justify-content-start"
                          key={index}
                        >
                          <div
                            className="col-auto rounded-pill p-3 mb-4 d-flex align-items-center justify-content-center add_rounded_width"
                            style={{ backgroundColor: "#D9D9D9" }}
                          >
                            <img
                              src={feature.icon}
                              alt={feature.title}
                              className="feature-icon"
                              style={{
                                width: feature.width || "30px",
                                height: feature.height || "30px",
                              }}
                            />
                          </div>
                          <h3 className="add_span_data mt-4">
                            {feature.title}
                          </h3>
                          <p className="add_font_card_para_card mb-0 text-center">
                            {feature.description}
                          </p>
                        </div>
                      ))}
                  </div>
                  <div className="col-md-4 text-center mt-4 mb-0 my-md-0 d-md-none d-lg-block">
                    <img
                      src={veterinary}
                      alt="Veterinary Practice Management Software"
                      className="img-fluid"
                      style={{ maxHeight: "550px" }}
                      loading="lazy"
                    />
                  </div>
                  <div className="col-md-4 d-flex flex-column align-items-center">
                    {veterinarySolutionsData.features
                      .slice(2, 4)
                      .map((feature, index) => (
                        <div
                          className={`feature-box col-md-12 col-12 px-2 d-flex flex-column align-items-center justify-content-start ${index === 0 || index === 0 ? "mt-4" : "mt-4"
                            }`}
                          key={index}
                        >
                          <div
                            className="col-auto rounded-pill p-3 mb-4 d-flex align-items-center justify-content-center add_rounded_width"
                            style={{ backgroundColor: "#D9D9D9" }}
                          >
                            <img
                              src={feature.icon}
                              alt={feature.title}
                              className="feature-icon"
                              style={{
                                width: feature.width || "30px",
                                height: feature.height || "30px",
                              }}
                            />
                          </div>
                          <h3 className="add_span_data  mt-4">
                            {feature.title}
                          </h3>
                          <p className="add_font_card_para_card mb-0 text-center">
                            {feature.description}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="bg_img_Add py-4 py-md-5 ">
          <div className="container px-3 px-md-0 ">
            <div className="row mx-auto">
              <div className="col-md-12 col-12 mx-auto px-0">
                <div className="row">
                  <div className="col-md-9 col-12 px-0">
                    <h3 className="mb-0 fw-semibold  add_font_bg_section text-center text-lg-start text-md-center text-white">
                      {footerData.title}
                      <span className="mb-0 ">
                        {" "}
                        {footerData.highlight}
                      </span>
                    </h3>
                  </div>
                  <div className="col-md-12 col-lg-3 col-12 d-flex align-items-center justify-content-md-center justify-content-lg-end justify-content-center mt-3 mt-md-2 mt-lg-0">
                    <div className="row mb-4">
                      <div className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover"
                        onClick={() => handleShow("Let's Build Together")}
                      >
                        <button
                          className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill "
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
};

export default Healthcare;



