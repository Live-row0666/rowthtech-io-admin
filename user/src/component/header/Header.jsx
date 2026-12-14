import React, { useState, useEffect } from "react";
import "../header/header.css";
import { NavLink, Link, useNavigate } from "react-router-dom";
import searchIcon from "../../Assets/menubar.png";
import logo from "../../Assets/logo.png";
import { IoChevronDownSharp, IoChevronUpSharp } from "react-icons/io5";

const Header = () => {
  const navigate = useNavigate();
  const handlePhoneClick = () => navigate("/rtgit");

  const [industryDropdown, setIndustryDropdown] = useState(false);
  const [showIndustriesDropdown, setShowIndustriesDropdown] = useState(false);
  const [btnHideShow, setBtnHideShow] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 992);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toppositon = () =>
    window.scroll({ top: 0, left: 0, behavior: "smooth" });

  const activeStyle = {
    color: "orange",
    textDecoration: "none",
  };

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="fixed">
      {/* ================= MOBILE + TABLET NAVBAR ================= */}
      <div className="main-body d-block d-lg-none mobile-navbar">
        <div className="container1">
          <div className="row navbar py-0 navbar-expand-lg navbar-light">
            <div className="col-auto navCol mx-auto">
              <div className="row">
                <div
                  className={`${btnHideShow ? "show" : "collapse"} col-12 navbar-collapse slide-right`}
                  id="navbarNav"
                >
                  {btnHideShow && (
                    <div className={`mobile-menu ${btnHideShow ? "open" : ""}`}>
                      {/* Logo + Close Button */}
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <img
                          src={logo}
                          alt="Logo"
                          className="w-75"
                          style={{ imageRendering: "auto" }}
                        />
                        <span
                          onClick={() => setBtnHideShow(false)}
                          style={{ cursor: "pointer", fontSize: "24px" }}
                        >
                          ✕
                        </span>
                      </div>

                      {/* Menu Links */}
                      <Link to="/" className="nav-link" onClick={() => setBtnHideShow(false)}>
                        Home
                      </Link>
                      <Link to="/about" className="nav-link" onClick={() => setBtnHideShow(false)}>
                        About Us
                      </Link>
                      <Link to="/cto" className="nav-link" onClick={() => setBtnHideShow(false)}>
                        CTO
                      </Link>

                      {/* Industries Dropdown */}
                      <div>
                        <div
                          className="d-flex align-items-center justify-content-between nav-link"
                          onClick={() => setIndustryDropdown(!industryDropdown)}
                          style={{ cursor: "pointer" }}
                        >
                          Industries{" "}
                          <i className={`fa ${industryDropdown ? "fa-angle-down" : "fa-angle-right"}`}></i>
                        </div>
                        {industryDropdown && (
                          <div className="ps-3">
                            <Link to="/e-learning-software-development-usa/" className="nav-link" onClick={() => setBtnHideShow(false)}>
                              E-Learning
                            </Link>
                            <Link to="/real-estate-software-development-usa/" className="nav-link" onClick={() => setBtnHideShow(false)}>
                              Real Estate
                            </Link>
                            <Link to="/healthcare-software-development-usa/" className="nav-link" onClick={() => setBtnHideShow(false)}>
                              Healthcare
                            </Link>
                          </div>
                        )}
                      </div>

                      <Link to="/blog" className="nav-link" onClick={() => setBtnHideShow(false)}>
                        Blog
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <header
        className={`${isMobile ? "container" : "container-fluid"} header-set mx-0 w-100  shadow-none py-md-2 bottomRAdius header ${scrolled ? "scrolled" : ""
          }`}
      >

        <nav className="navbar navbar-expand-lg custom-container">
          <div className="row align-items-center w-100 pt-2 pt-md-0">
            {/* Left: menu icon (for mobile/tablet) */}
            <div className="col-auto d-block d-lg-none">
              <img
                className="custom_search_icon"
                src={searchIcon}
                alt="menu_icon"
                style={{ width: "30px", cursor: "pointer" }}
                onClick={() => setBtnHideShow(!btnHideShow)}
              />
            </div>

            {/* Center: logo */}
            <div className="col d-flex justify-content-center  justify-content-md-end ps-md-5 ps-2 pe-0">
              <Link to="/" className="navbar-brand m-0 py-0 d-flex align-items-center justify-content-center ">
                <img className="w-75 d-md-none d-block" src={logo} alt="rowthtech_img" />
                <img className="w-100 d-md-block d-none" src={logo} alt="rowthtech_img" />
              </Link>
            </div>

            {/* Right: WhatsApp button */}
            <div className="col-auto d-flex d-lg-none justify-content-end px-0 align-items-center">
              <Link
                to="https://api.whatsapp.com/send/?phone=917042430271&text=Hi....&app_absent=0"
                target="_blank"
                className="liquid-btn22   rounded-pill"
              >
                <span className="text-dark fw-bold" style={{ whiteSpace: "nowrap", fontSize: "12px" }}>
                  Let's Talk!
                </span>
                <div className="liquid"></div>
              </Link>


            </div>

            {/* Desktop Menu */}
            <div className="col-12 nav_des col-md-10 col-xl-10 navbar_HeadFont d-none d-lg-flex align-items-end justify-content-end">
              <ul className="navbar-nav fw-bold d-flex align-items-center justify-content-end gap-4">
                <li className="nav-item">
                  <NavLink
                    to="/"
                    style={({ isActive }) => (isActive ? activeStyle : undefined)}
                    className="nav-link text-dark"
                    onClick={toppositon}
                  >
                    Home
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink
                    to="/about"
                    style={({ isActive }) => (isActive ? activeStyle : undefined)}
                    className="nav-link text-dark"
                  >
                    About Us
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink
                    to="/cto"
                    style={({ isActive }) => (isActive ? activeStyle : undefined)}
                    className="nav-link text-dark"
                  >
                    CTO
                  </NavLink>
                </li>

                {/* Industries Dropdown */}
                <li
                  className="nav-item dropdown"
                  onMouseEnter={() => setShowIndustriesDropdown(true)}
                  onMouseLeave={() => setShowIndustriesDropdown(false)}
                >
                  <a className="nav-link" href="#" role="button">
                    Industries{" "}
                    <i style={{ marginLeft: "5px", fontWeight: "bold" }}>
                      {showIndustriesDropdown ? <IoChevronUpSharp /> : <IoChevronDownSharp />}
                    </i>
                  </a>

                  <ul className={`custom-dropdown-menu py-3 ${showIndustriesDropdown ? "show" : ""}`}>
                    <div className="row mx-auto">
                      <div className="col-12">
                        <Link to="/e-learning-software-development-usa/" className="nav-link">
                          E-Learning
                        </Link>
                        <Link to="/healthcare-software-development-usa/" className="nav-link">
                          Healthcare
                        </Link>
                        <Link to="/real-estate-software-development-usa/" className="nav-link">
                          Real Estate
                        </Link>
                      </div>
                    </div>
                  </ul>
                </li>

                <li className="nav-item">
                  <NavLink
                    to="/blog"
                    style={({ isActive }) => (isActive ? activeStyle : undefined)}
                    className="nav-link text-dark"
                  >
                    Blog
                  </NavLink>
                </li>
              </ul>

              <div className="nav-icons d-flex align-items-center px-md-5">
                <Link
                  to="https://api.whatsapp.com/send/?phone=917042430271&text=Hi....&app_absent=0"
                  target="_blank"
                  className="liquid-btn rounded-pill"
                >
                  <span className="text-dark fw-bold">Let's Talk!</span>
                  <div className="liquid"></div>
                </Link>
              </div>
            </div>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default Header;
