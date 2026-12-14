import "./App.css";
import React, { Suspense } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
  useLocation,
} from "react-router-dom";
import HomePage from "./component/Home/home";
import Cto from "./component/Cto/cto";
import Header from "./component/header/Header";
import Footer from "./component/footer/Footer";
import { usePageTracking } from "./hooks/usePageTracking";
import { useSEO } from "./hooks/useSEO";
import { initWebVitals } from "./utils/webVitals";

const Carrers = React.lazy(() => import("./component/Carrers/Carrers"));
const Finance = React.lazy(() => import("./component/Finance/finance"));
const Services = React.lazy(() => import("./component/Services/services"));
const Cookies = React.lazy(() => import("./component/Cookies/Cookies"));
const Portfolio = React.lazy(() => import("./component/Portfolio/portfolio"));
const Banking = React.lazy(() => import("./component/Banking/banking"));
const About = React.lazy(() => import("./component/About/about"));
// const Wedding = React.lazy(() => import("./component/Wedding_event/Wedding"));
const Blog = React.lazy(() => import("./component/Blogs/Blog"));
const MobileDevelopment = React.lazy(() =>
  import("./component/OurServices/MobileDevelopment")
);
const PrivacyPolicy = React.lazy(() =>
  import("./component/PrivacyPolicy/PrivacyPolicy")
);
const ELearning = React.lazy(() =>
  import("./component/E-Learning/e-learning")
);
const HealthCare = React.lazy(() =>
  import("./component/HealthCare/Healthcare")
);
const Food = React.lazy(() =>
  import("./component/Food&Beverages/food&beverages")
);
const Realestate = React.lazy(() =>
  import("./component/Realestate/realestate")
);
const Automotive = React.lazy(() =>
  import("./component/Automotive/automotive")
);
const ReadMore = React.lazy(() =>
  import("./component/Blogs/ReadMore/ReadMore")
);
const CostEstimation = React.lazy(() =>
  import("./component/costEstimation/CostEstimation.jsx")
);
const NotFound = React.lazy(() => import("./component/404/NotFound"));
const Redirect = React.lazy(() => import("./component/Redirect/Redirect"));

// Simple loading component
const LoadingSpinner = () => (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "50vh",
      flexDirection: "column",
      gap: "1rem",
    }}
  >
    <div className="loader"></div>
    <p style={{ color: "#666", fontSize: "14px" }}>Loading...</p>
  </div>
);

function AppContent() {
  const location = useLocation();
  const isCostEstimationPage = location.pathname === "/cost-estimation";

  // Initialize page tracking
  usePageTracking();

  // Initialize SEO
  useSEO();

  // Initialize Web Vitals tracking on mount
  React.useEffect(() => {
    initWebVitals();
  }, []);

  return (
    <>
      <Header />
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/careers" element={<Carrers />} />
          <Route path="/finance" element={<Finance />} />
          <Route path="/services" element={<Services />} />
          <Route path="/mobiledevelopment" element={<MobileDevelopment />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/e-learning-software-development-usa/" element={<ELearning />} />
          <Route path="/food" element={<Food />} />
          <Route path="/about" element={<About />} />
          <Route path="/cto" element={<Cto />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/privacypolicy" element={<PrivacyPolicy />} />
          <Route path="/healthcare" element={<Navigate to="/healthcare-software-development-usa/" replace />} />
          <Route path="/healthcare-software-development" element={<Navigate to="/healthcare-software-development-usa/" replace />} />
          <Route path="/healthcare-software-development-usa/" element={<HealthCare />} />
          <Route path="/realestate" element={<Navigate to="/real-estate-software-development-usa/" replace />} />
          <Route path="/real-estate-software-development-usa/" element={<Realestate />} />
          <Route path="/e-learning" element={<Navigate to="/e-learning-software-development-usa/" replace />} />
          <Route path="/automotive" element={<Automotive />} />
          <Route path="/banking" element={<Banking />} />
          {/* <Route path="/wedding" element={<Wedding />} /> */}
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<ReadMore />} />
          <Route path="/cost-estimation" element={<CostEstimation />} />
          <Route path="/redirect" element={<Redirect />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer />
      {/* {!isCostEstimationPage && (
        <a
          href={`${window.location.origin}/cost-estimation`}
          rel="noopener noreferrer"
        >
          <div className="chat-eva-wrapper">
            <img
              id="chatTogglerImg"
              className="eva-inner-image"
              src="https://rowthautoss3.s3.ap-south-1.amazonaws.com/calculator.webp"
              alt="Ask Eva"
            />
            <img
              className="eva-rotate-image"
              src="https://rowthautoss3.s3.ap-south-1.amazonaws.com/bottomcircle.webp"
              alt="Rotating Frame"
            />
          </div>
        </a>
      )} */}
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
