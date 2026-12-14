import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import "../Finance/finance.css";
import { financebanner, image1521, image158, image162, image169, image177 } from "../../static content/images";
const Finance = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Helmet>
        <title>Finance & Insurance Software Development | Rowthtech</title>
        <meta name="description" content="Rowthtech provides custom finance and insurance software development services including accounting systems, portfolio management, financial planning, and tax software solutions." />
      </Helmet>
      <div className="main-body pt-5">
        <section className="container-fluid">
          <div className="row mx-auto mt-2 mt-md-4 custom-container">
            <div className="col-12 my-md-2   py-md-2 px-0  ">
              <div className="row mx-auto position-relative px-2 ">
                <div className="col-12   d-block d-md-none ps-2">
                  <h1 className="banner-heading81 text-uppercase pt-md-3 pt-4  fw-bold d-block d-md-none ">
                    Finance & Insurance Software Development
                  </h1>
                </div>
                <div className="col-12   mt-auto ps-2">
                  <h4 className="sub-banner-heading8 pb-md-5 pb-2 d-block d-md-none ">
                    Agile, cost-effective, and operationally <br /> efficient
                    Finances software solutions
                  </h4>
                </div>
                <img
                  className="width show_desktop px-0 min_hieght_aviod"
                  src={financebanner}
                  alt="rowthtech_img"
                  loading="lazy"

                />
                <img
                  className="width11 show_mobile px-0 min_hieght_aviod"
                  src={financebanner}
                  alt="rowthtech_img"
                  loading="lazy"

                />
                <div className="col-12   heading_ParentFontcontent_Finance content_outer_box_finace top-0 d-none d-md-flex bottom-0 position-absolute">
                  <div className="row heigth width mx-auto p-5  ">
                    <div className="content row f-column position-relative">
                      <div className="col-8 ">
                        <h1 className="banner-heading1 text-uppercase pt-3 fw-bold d-none d-md-block border-0">
                          Finance & Insurance <br></br> Software Development
                        </h1>
                      </div>
                      <div className="col-md-12 mt-5  my-md-auto">
                        <h4 className="sub-banner-heading1 text-white mt-auto d-none d-md-block text-capitalize">
                          Agile, cost-effective, and operationally
                        </h4>
                        <h4 className="sub-banner-heading1 text-white mt-auto d-none d-md-block text-capitalize">
                          efficient Finance software solutions
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div
          className="container-fluid  bgeclipse"
          style={{
            backgroundImage: `url($"https://www.rowthtech.s3.amazonaws.com/bgifinance.png")`,
          }}
        >
          <section className=" section_2 col-md-11 col-12 mx-auto  custom-container ">
            <div className=" heading_ParentFontcontent_Finance mx-1 mx-md-5 ">
              <div className="row my-md-2 mx-md-3 ">
                <div className="bg_org col-12   px-2  px-md-3 mt-3  pt-md-1 mt-md-1">
                  <p className=" p-1 p-md-1 px-md-4 mx-3 px-2 m-md-1 m-2">
                    ROWTHTECH SOLUTIONS APPROACH
                  </p>
                </div>
              </div>

              <div className="row  align-items-center mb-4">
                <div className="col-md-5 col-11 mx-auto   pt-md-2">
                  <h4 className="mb-0">RowthTech's Financial</h4>
                  <h4>& Insurance Software Development Services</h4>
                </div>
                <div className="col-md-6 col-11   mx-auto px-md-0 ">
                  <p className="text-capitalize  text-justify px-md-0 px-0 pt-1">
                    Presenting accounting, portfolio management, financial
                    planning, & tax software solutions geared toward the finance
                    industry and insurance, we provide specific financial
                    software development services
                  </p>
                </div>
              </div>
            </div>
            <div className="row mx-auto ">
              <div className="col-12 px-4">
                <img
                  src={image1521}
                  className="width show_mobile"
                  alt="rowthtech_img"
                  loading="lazy"

                />
              </div>
              <div className="finance59   text-justify">
                <div className="row d-flex  mx-md-5  justify-content-between">
                  <div className="col-5 d-none  d-md-block mx-auto  mt-md-2 pt-md-2">
                    <div className="row mx-auto align-items-center">
                      <div className="col-md-2  ps-md-0">
                        <img
                          src="https://www.rowthtech.s3.amazonaws.com/image+153.png"
                          className="financimg"
                          alt="rowthtech_img"
                          loading="lazy"

                        />
                      </div>
                      <div className="col-md-10  mx-auto ">
                        <h6>Accounting</h6>
                      </div>
                    </div>
                    <div className="row mx-auto align-items-end pt-md-3">
                      <div className="col-md-2  ps-md-0 ">
                        <img
                          src="https://www.rowthtech.s3.amazonaws.com/image+154.png"
                          className="financimg"
                          alt="rowthtech_img"
                          loading="lazy"

                        />
                      </div>
                      <div className="col-md-10  mx-auto">
                        <h6>Portfolio Management</h6>
                      </div>
                    </div>
                    <div className="row mx-auto align-items-end  pt-md-3">
                      <div className="col-md-2  ps-md-0">
                        <img
                          src="https://www.rowthtech.s3.amazonaws.com/image+170.svg"
                          className="financimg"
                          alt="rowthtech_img"
                          loading="lazy"

                        />
                      </div>
                      <div className="col-md-10   mx-auto">
                        <h6>Financial Planning</h6>
                      </div>
                    </div>
                    <div className="row mx-auto align-items-end pt-md-3">
                      <div className="col-md-2  ps-md-0 ">
                        <img
                          src="https://www.rowthtech.s3.amazonaws.com/image+156.png"
                          className="financimg"
                          alt="rowthtech_img"
                          loading="lazy"

                        />
                      </div>
                      <div className="col-md-10 col-9 mx-auto ">
                        <h6>Insurance</h6>
                      </div>
                    </div>
                    <div className="row mx-auto align-items-end pt-md-3">
                      <div className="col-md-2   ps-md-0 ">
                        <img
                          src="https://www.rowthtech.s3.amazonaws.com/image+178.svg"
                          className="financimg"
                          alt="rowthtech_img"
                          loading="lazy"

                        />
                      </div>
                      <div className="col-9 col-md-10  mx-auto">
                        <h6>Taxes</h6>
                      </div>
                    </div>
                  </div>
                  <div className="col-6  mx-md-auto  d-flex justify-content-md-center align-items-md-center">
                    <img
                      src={image1521}
                      className="show_desktop custom_width_finance"
                      alt="rowthtech_img"
                      loading="lazy"

                    />
                  </div>
                </div>
              </div>

              <div className="row mx-auto mt-4 pt-3 mt-md-3 pt-md-3">
                <div className="financebgclr col-12  show_mobile">
                  <div className="finance8 d-block d-md-none d-flex justify-content-around pt-4 bgcolor1 ">
                    <div className="row mx-auto">
                      <div className=" col-8 px-2 mob_width mx-auto ">
                        <img
                          src="https://www.rowthtech.s3.amazonaws.com/image+153.png"
                          alt="rowthtech_img"
                          loading="lazy"

                        />
                      </div>
                      <div className="col-12 mx-auto  pt-2 text-center">
                        <h6>Accounting</h6>
                      </div>
                    </div>
                    <div className="row mx-auto">
                      <div className=" col-8 mob_width text-center mx-auto">
                        <img
                          src="https://www.rowthtech.s3.amazonaws.com/image+154.png"
                          alt="rowthtech_img"
                          loading="lazy"

                        />
                      </div>
                      <div className="col-12 mx-auto text-center mt-2">
                        <h6>Portfolio Management</h6>
                      </div>
                    </div>
                    <div className="row mx-auto">
                      <div className="col-8 mob_width text-center mx-auto ">
                        <img
                          src="https://www.rowthtech.s3.amazonaws.com/image+170.svg"
                          alt="rowthtech_img"
                          loading="lazy"

                        />
                      </div>
                      <div className="col-6 mx-auto text-center mt-2">
                        <h6>Financial Planning</h6>
                      </div>
                    </div>
                  </div>
                  <div className="finance8 d-flex justify-content-evenly d-block d-md-none py-3 ">
                    <div className="row mx-auto ms-5   ">
                      <div className=" col-6 mob_width mx-auto px-2">
                        <img
                          src="https://www.rowthtech.s3.amazonaws.com/image+156.png"
                          alt="rowthtech_img"
                          loading="lazy"

                        />
                      </div>
                      <div className="col-9 mx-auto text-center mt-2">
                        <h6>Insurance</h6>
                      </div>
                    </div>
                    <div className="row mx-auto me-5">
                      <div className="col-6 mob_width mx-auto px-2">
                        <img
                          src="https://www.rowthtech.s3.amazonaws.com/image+178.svg"
                          alt="rowthtech_img"
                          loading="lazy"

                        />
                      </div>
                      <div className="col-9 mx-auto text-center mt-1 ">
                        <h6>Taxes</h6>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
        <div className="container-fluid  my-md-2 py-md-2 py-2 pb-md-0">
          <div className="row ">
            <div
              className=" col-11 mx-auto show_desktop"
              style={{ border: "1px solid black " }}
            ></div>
            <div
              className=" col-11 line_color mx-auto my-4 show_mobile"
              style={{ border: " 1px solid black " }}
            ></div>
          </div>
        </div>
        <section className="section_38  mx-auto pt-md-3">
          <div className="row mx-auto">
            <div className="col-md-12 col-11 custom-container heading_ParentFontcontent_Finance text-md-center text-start mx-auto">
              <h2 className="d-none d-md-block">
                Be
                <span className="spokeborder">
                  spoke Accounting Software Developme
                </span>
                nt
              </h2>
              <h2 className="d-block d-md-none">
                Bespoke Accounting <br/>
                <span className="bordrspoke">Software Developme</span>nt
              </h2>
              <div className="row mx-auto">
                <div className="col-md-9 col-12 px-0 mx-auto">
                  <p className="text-capitalize pt-md-3 pt-3">
                    Among our personalized accounting software development
                    services are API programming <br></br>& integrations, AIS
                    architecture, and bookkeeping application development.
                  </p>
                </div>
              </div>
            </div>

            <div className="container ">
              <div className=" ">
                <div className=" section_3 custom-container row  mt-3 mt-md-3 mx-auto">
                  <div className="col-md-5 col-12 d-flex align-items-baseline mx-auto my-md-0">
                    <img
                      src={image158}
                      className="width leftImg_finance"
                      alt="rowthtech_img"
                      loading="lazy"

                    />
                  </div>
                  <div className=" col-md-6 col-12 mx-md-auto show_desktop">
                    <div className="row heading_ParentFontcontent_Finance">
                      <div className="col-12">
                        <div className="row align-md-items-center mx-auto">
                          <div className="col-md-2 mx-md-auto col-2 pt-3 p-0 ">
                            <img
                              src="https://www.rowthtech.s3.amazonaws.com/image+159.svg"
                              className="mob_width mob_width1"
                              alt="rowthtech_img"
                              loading="lazy"

                            />
                          </div>
                          <div className="col-10 mx-md-auto ">
                            <h3 className="Portfolio-headings">
                              Accounting Information Systems
                            </h3>
                            <div className="row">
                              <div className="col-12">
                                <p className="text-capitalize ">
                                  Online accounting software and AIS
                                  architectures that are integrated with ERP,
                                  CRM, vendor management, asset tracking, and
                                  other financial management programs are among
                                  our products.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className=" col-12 my-4 my-md-3">
                        <div className="row align-md-items-center mx-auto">
                          <div className="col-md-2 mx-md-auto col-2  pt-3 p-0 ">
                            <img
                              src="https://www.rowthtech.s3.amazonaws.com/image+160.svg"
                              className="mob_width mob_width1"
                              alt="rowthtech_img"
                              loading="lazy"

                            />
                          </div>
                          <div className="col-10 mx-md-auto ">
                            <h3 className="Portfolio-headings">
                              Mobile Accounting Apps
                            </h3>
                            <p className="text-capitalize">
                              Expand apps that furnish an entire procedure to
                              operational accounting workflows with responsive
                              cross-platform and native development.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="col-12 mt-md-3">
                        <div className="row mb-4 align-md-items-center mx-auto">
                          <div className="col-md-2 mx-md-auto col-2 p-0 pt-3">
                            <img
                              src="https://www.rowthtech.s3.amazonaws.com/image+161.svg"
                              className="mob_width mob_width1"
                              alt="rowthtech_img"
                              loading="lazy"

                            />
                          </div>
                          <div className="col-10 mx-md-auto ">
                            <h3 className="Portfolio-headings">
                              Accounts Receivable & Invoice
                            </h3>
                            <p className=" text-capitalize">
                              Software modules for accounts payable and
                              receivable automatically upload inventory
                              spreadsheets, design downloadable purchase orders,
                              develop reports, and more.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-7 col-12 show_mobile mt-5">
                    <div className="row mx-auto">
                      <div className="col-12 financebg p-2">
                        <div className="row mx-auto ps-4 justify-content-evenly">
                          <div className="col-md-1 col-2 pt-3 p-0 ">
                            <img
                              src="https://www.rowthtech.s3.amazonaws.com/image+159.svg"
                              className="mob_width mob_width1 "
                              alt="rowthtech_img"
                              loading="lazy"

                            />
                          </div>
                          <div className="col-10 align-self-center">
                            <h3 className="Portfolio-headings pt-4">
                              Accounting
                              <br /> Information Systems
                            </h3>
                          </div>
                        </div>
                        <div className="row ">
                          <div className="col-11 mx-auto">
                            <p className="text-capitalize pt-3">
                              Online accounting software and AIS architectures
                              that are integrated with ERP, CRM, vendor
                              management, asset tracking, and other financial
                              management programs are among our products.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-12 my-4 financebg p-2">
                        <div className="row mx-auto ps-4 justify-content-evenly">
                          <div className="col-md-1 col-2 pt-2 p-0 ">
                            <img
                              src="https://www.rowthtech.s3.amazonaws.com/image+160.svg"
                              className="mob_width mob_width1  "
                              alt="rowthtech_img"
                              loading="lazy"

                            />
                          </div>
                          <div className="col-10 align-self-center">
                            <h3 className="Portfolio-headings pt-4">
                              Mobile <br></br>Accounting Apps
                            </h3>
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-11 mx-auto">
                            <p className="text-capitalize pt-2">
                              Expand apps that furnish an entire procedure to
                              operational accounting workflows with responsive
                              cross-platform and native development.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-12 financebg p-2">
                        <div className="row mx-auto ps-4 justify-content-evenly">
                          <div className="col-md-1 col-2 pt-2 p-0 ">
                            <img
                              src="https://www.rowthtech.s3.amazonaws.com/image+161.svg"
                              className="mob_width mob_width1"
                              alt="rowthtech_img"
                              loading="lazy"

                            />
                          </div>
                          <div className="col-10 align-self-center">
                            <h3 className="Portfolio-headings pt-1">
                              Accounts
                              <br />
                              Receivable & Invoice
                            </h3>
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-11 mx-auto ">
                            <p className="text-capitalize pt-3">
                              Software modules for accounts payable and
                              receivable automatically upload inventory
                              spreadsheets, design downloadable purchase orders,
                              develop reports, and more.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="container-fluid  pb-md-0">
          <div className="row my-md-0">
            <div
              className=" col-11 mx-auto show_desktop my-md-2"
              style={{ border: "1px solid black" }}
            ></div>
            <div
              className=" col-11 line_color mx-auto my-4 show_mobile"
              style={{ border: "1px solid black; " }}
            ></div>
          </div>
        </div>

        <section className="finace1 container-l ">
          <div className="  custom-container">
            <div className="row d-flex align-items-center justify-content-evenly  my-md-3 pt-md-2 img2-4">
              <div className="col-md-5 mx-auto  px-0 col-11 show_desktop ">
                <img
                  src={image162}
                  className="width custom_width_finance"
                  alt="rowthtech_img"
                  loading="lazy"

                />
              </div>
              <div className="col-md-6 col-12 mx-4 mx-md-0 ">
                <div className="row heading_ParentFontcontent_Finance ">
                  <div className="col-12  col-md-12 px-2 ">
                    <h5 className="text-capitalize text-center text-md-start">
                      Advance Accounting Software
                      <br></br>Solutions Development of custom
                      <span className="borderport ms-2">
                        portfolio management software
                      </span>
                    </h5>
                  </div>
                  <div className="col-md-5 mx-auto col-11 show_mobile my-5 mb-4">
                    <img
                      src={image162}
                      className="width "
                      alt="rowthtech_img"
                      loading="lazy"

                    />
                  </div>
                  <div className=" col-12 col-md-11 heading_ParentFontcontent_Finance show_desktop">
                    <p className="pt-4 my-md-2 py-md-0 text-capitalize">
                      Portfolio management software integrates investments, risk
                      analysis, stock trading apps & fund management, all in a
                      single, streamlined platform
                    </p>
                  </div>

                  <div className="portfolio_icons col-12 col-md-10 pt-md-3 ">
                    <div className="row d-flex justify-content-evenly financebg pt-4 my-md-3 mx-2 mx-md-0">
                      <div className=" heading_ParentFontcontent_Finance"></div>
                      <div className="col-md-4 col-4">
                        <div className="row">
                          <div className="col-md-8  col-8 mx-auto">
                            <img
                              src="https://www.rowthtech.s3.amazonaws.com/image+163.svg"
                              className=" icons_widthFinance"
                              alt="rowthtech_img"
                              loading="lazy"

                            />
                          </div>
                        </div>
                        <p className="mt-3 my-md-4 mb-md-0 m  text-center">
                          Portfolio Management Dashboards
                        </p>
                      </div>
                      <div className="col-md-4 col-4">
                        <div className="row">
                          <div className=" col-md-8 col-8 mx-auto">
                            <img
                              src="https://www.rowthtech.s3.amazonaws.com/image+164.svg"
                              className=" icons_widthFinance"
                              alt="rowthtech_img"
                              loading="lazy"

                            />
                          </div>
                        </div>
                        <p className="mt-3 mt-md-3 pt-md-2 text-center">
                          Investment Data Integrations
                        </p>
                      </div>
                      <div className="col-md-4 col-4">
                        <div className="row">
                          <div className=" col-md-8 col-8 mx-auto">
                            <img
                              src="https://www.rowthtech.s3.amazonaws.com/image+165.svg"
                              className=" icons_widthFinance"
                              alt="rowthtech_img"
                              loading="lazy"

                            />
                          </div>
                        </div>
                        <p className="mt-3 mt-md-3 pt-md-2 text-center">
                          Risk Handling & Analysis
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className=" col-12 show_mobile mb-5">
                    <p className="pt-4 text-capitalize">
                      Portfolio management software integrates investments, risk
                      analysis, stock trading apps & fund management, all in a
                      single, streamlined platform
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="container-fluid  pb-md-0">
          <div className="row mx-auto ">
            <div
              className=" col-11 mx-auto show_desktop my-md-3"
              style={{ border: "1px solid black" }}
            ></div>
          </div>
        </div>

        <section className=" finace3 containerfor1600p pt-md-0 pb-md-3 my-md-3 pt-2 show_desktop">
          <div className=" text-center heading_ParentFontcontent_Finance">
            <h2>
              Solutions for
              <span className="borderport ms-2">
                Portfolio Management Software
              </span>
            </h2>
            <div className="row mx-auto">
              <div className="col-11 col-md-10 mx-auto">
                <p className="text-capitalize pt-4 pt-md-2">
                  Rowthtech custom financial planning software solutions
                  streamline day-to-day processes, including <br></br>invoicing,
                  payment processing, audit archiving, report generation
                </p>
              </div>
            </div>
          </div>
          <div className="container-l">
            <div className="  custom-container">
              <div className=" row py-5 mt-3 py-md-0 my-md-4 mx-auto">
                <div className="col-5 col-md-5 d-flex align-items-baseline mx-auto px-4 px-md-0 ">
                  <img
                    src={image169}
                    className="width leftImg_finance"
                    alt="rowthtech_img"
                    loading="lazy"

                  />
                </div>

                <div className="col-7 mx-md-auto col-md-6 finace4 ">
                  <div className="row mx-auto">
                    <div className="col-12 ">
                      <div className="row mb-4 align-items-center  mx-auto d-flex justify-content-evenly">
                        <div className="col-1 pt-2 p-md-0">
                          <img
                            src="https://www.rowthtech.s3.amazonaws.com/image+170.svg"
                            className="width1"
                            alt="rowthtech_img"
                            loading="lazy"

                          />
                        </div>
                        <div className="col-10 mx-auto heading_ParentFontcontent_Finance ">
                          <h3 className="Portfolio-headings">Development</h3>
                          <p className="text-capitalize pe-md-5 ">
                            Automated Invoicing, payment processing, audit
                            archiving & report generation with our specific
                            financial planning software solutions.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="col-12">
                      <div className="row mb-4 align-items-center  mx-auto d-flex justify-content-evenly">
                        <div className="col-1 pt-4  p-md-0">
                          <img
                            src="https://www.rowthtech.s3.amazonaws.com/image+171.svg"
                            className="width1"
                            alt="rowthtech_img"
                            loading="lazy"

                          />
                        </div>
                        <div className="col-10 mx-auto heading_ParentFontcontent_Finance">
                          <h3 className="Portfolio-headings">
                            Financial Planning Software
                          </h3>
                          <p className="text-capitalize pe-md-5 ">
                            Build scalable financial planning systems that set
                            up remote operations & data sharing and provide
                            connections to mission-critical data.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="col-12  ">
                      <div className="row mb-4 align-items-center d-flex  mx-auto justify-content-evenly">
                        <div className="col-1   p-md-0">
                          <img
                            src="https://www.rowthtech.s3.amazonaws.com/image+172.svg"
                            className="width1"
                            alt="rowthtech_img"
                            loading="lazy"

                          />
                        </div>
                        <div className="col-10 mx-auto heading_ParentFontcontent_Finance ">
                          <h3 className="Portfolio-headings">
                            Algorithms for Financial Strategy
                          </h3>
                          <p className=" text-capitalize pe-md-5 ">
                            Allocation of funds and measurement of cash flow by
                            using programmable business logic protocols using
                            automated rule engines and manual restraints.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className=" show_desktop ">
          <section className=" container-l mb-md-4">
            <div className=" mx-5 mx-md-0">
              <div className=" finace5 mx-5   py-md-4 mb-md-4">
                <div className="row align-items-center mx-auto custom-container ">
                  <div className="col-5 mx-md-auto">
                    <img
                      src={image177}
                      className="width custom_width_finance"
                      alt="rowthtech_img"
                      loading="lazy"

                    />
                  </div>

                  <div className="col-md-6 mx-md-auto col-7 py-md-4  ">
                    <div className="row mx-auto">
                      <div className="col-12  col-md-12 heading_ParentFontcontent_Finance">
                        <h5
                          className="text-capitalize position-relative d-inline-block"
                          id="hi"
                        >
                          Custom Tax Measure Software
                          <br /> Development
                        </h5>
                      </div>
                      <div className="col-12 col-md-12 heading_ParentFontcontent_Finance">
                        <p className="pt-5 pt-md-4">
                          Tax Measure Software solutions from ESI help
                          individuals & businesses prepare, calculate, and
                          report personal & corporate taxes.
                        </p>
                      </div>

                      <div className="col-12 col-md-12 heading_ParentFontcontent_Finance finance6 mx-md-auto py-md-2">
                        <div className="row mt-4 d-flex justify-content-around">
                          <div className="col-1 ps-md-0">
                            <img
                              src="https://www.rowthtech.s3.amazonaws.com/image+178.svg"
                              alt="rowthtech_img"
                              className="tcaps"
                              loading="lazy"

                            />
                          </div>
                          <div className="col-10 my-auto ">
                            <p className="text-uppercase">
                              Tax Calculator Apps
                            </p>
                          </div>
                        </div>

                        <div className="row my-md-4 d-flex justify-content-around">
                          <div className="col-1 ps-md-0">
                            <img
                              src="https://www.rowthtech.s3.amazonaws.com/image+179.svg"
                              alt="rowthtech_img"
                              className="tcaps"
                              loading="lazy"

                            />
                          </div>
                          <div className="col-10 my-auto">
                            <p className="text-uppercase">
                              Tax Forms Software Integration
                            </p>
                          </div>
                        </div>

                        <div className="row d-flex  mt-md-4  justify-content-around">
                          <div className="col-1 ps-md-0">
                            <img
                              src="https://www.rowthtech.s3.amazonaws.com/image+180.svg"
                              alt="rowthtech_img"
                              className="tcaps"
                              loading="lazy"

                            />
                          </div>
                          <div className="col-10 my-auto">
                            <p className="text-uppercase">
                              Tax Software for Small, SMEs, & Enterprises
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Finance;
