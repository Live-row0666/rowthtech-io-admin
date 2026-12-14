import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import "./food&beverages.css";
import { food10, food13, food14, food2, food5, food6, food8, food9, mobilefoodimg } from "../../static content/images";
function Food() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Helmet>
        <title>Food & Beverage Software Development Services | Rowthtech</title>
        <meta name="description" content="Rowthtech provides custom food and beverage software development services including inventory management, distribution systems, menu management, and cost analysis solutions." />
      </Helmet>
      <div className="main-body pt-5">
        <section className="banner_section container-fluid pt-4">
          <div className="food container-md-xl  my-4">
            <div className="row mx-auto">
              <div className="col-12 my-md-2">
                <div className="row mx-auto custom-container">
                  <div className="col-12 d-md-flex heading_ParentFont_food justify-content-between">
                    <div className="col-md-7 col-12 d-none d-md-block ps-md-0">
                      <h2 className="banner-heading61 text-uppercase m-0">
                        Food & Beverages Software
                      </h2>
                      <h2 className="banner-heading61 text-uppercase">
                        <span className="org_tex33"> Development services</span>
                      </h2>
                    </div>
                    <div className="col-md-5 col-12 mx-auto d-none d-md-flex flex-column align-items-end ">
                      <p className="sub_banner_heading text-capitalize mb-0">
                        Digital Strategy Custom-built for
                      </p>
                      <p className="sub_banner_heading text-capitalize mb-0">
                        Your Business Get Developers
                      </p>
                    </div>

                    <div className="col-12 d-md-none d-block ">
                      <h2 className="banner-heading61 text-uppercase m-0 ">
                        Food & Beverages Software
                      </h2>
                      <h2 className="banner-heading61 text-uppercase ">
                        <span className="org_tex333">Development services</span>
                      </h2>
                    </div>
                    <div className="col-11  d-md-none  mt-4 d-block">
                      <p className="sub_banner_heading text-capitalize mb-0 ">
                        Digital Strategy Custom-built for Your Business Get
                        Developers
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="Banner mx-md-3 my-md-0 mt-2">
          <div className="row mx-auto">
            <div className="col-12 px-md-0">
              <div className="row mx-auto">
                <div className="col-12 px-0 min_hieght_aviod">
                  <img
                    className="width show_desktop mt-4 mt-md-2"
                    src={food14}
                    alt="rowthtech_img"
                    loading="lazy"

                  />
                  <img
                    className="width show_mobile"
                    src={mobilefoodimg}
                    alt="rowthtech_img"
                    loading="lazy"

                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="sec_25 containerFor1600px">
          <div className="row mx-auto py-md-3   py-3 px-2 px-md-0  my-md-3">
            <div className="d-none d-md-block heading approch  heading_ParentFont_food text-center col-12 ">
              <h3 className=" mb-0 d-flex align-items-center justify-content-center ">
                <span className="py-md-1 px-md-3">
                  ROWTHTECH SOLUTIONS APPROACH
                </span>
              </h3>
              <h2 className="mt-md-3">
                Food & Beverage Service Management Software
              </h2>
            </div>
            <div
              className=" d-block d-md-none approch ps-md-0
             col-12 "
            >
              <h2>
                <span className=" me-3 py-1 px-2">
                  ROWTHTECH SOLUTIONS APPROACH
                </span>
              </h2>
              <div className="headings fw_600 text-trunca mobile_headText py-2">
                Food & Beverage Service Management Software
              </div>
            </div>
            <div className="row mx-auto my-md-2  heading_ParentFont_food d-flex justify-content-center">
              <div className="col-md-9 mx-auto col-12 px-0">
                <p className="mt-md-0 mb-0 para_HeadingText px-md-0 px-0 text-capitalize text-md-center">
                  We develop food service ordering software solutions built to
                  facilitate menu, inventory, food cost, kitchen, catering,
                  report tracking, and more.
                </p>
              </div>
            </div>
          </div>

          <div className="container-fluid pb-md-2 px-md-0 background_color_food py-md-5">
            <div className="row mx-auto   mb-4 mb-md-0  pb-3 border-0 rectanglefood position-relative">
              <div className="col-md-5 col-12 d-flex justify-content-center">
                <div className=" d-flex position-relative col-11 px-0 col-md-7  align-self-center">
                  <img
                    className="width left_imageWork object_fit"
                    src={food2}
                    alt="rowthtech_img"
                    loading="lazy"

                  />
                </div>
              </div>
              <div className=" col-md-7 col-12 px-md-0">
                <div className="row mx-auto rectanglefood22 heading_ParentFont_food position-relative ">
                  <div className="col-md-12 col-11 mx-auto pt-md-0 pt-5 px-md-0 pe-md-5">
                    <div className="row  align-md-items-center">
                      <div className="col-md-2 col-3 pt-md-2 text-center">
                        <img
                          className="mob_width"
                          src="https://www.rowthtech.s3.amazonaws.com/food3.png"
                          alt="rowthtech_img"
                          loading="lazy"

                        />
                      </div>
                      <div className="col-md-10 col-9">
                        <div className="row">
                          <div className="col-md-12 col-11 foodheading px-md-0">
                            <h3 className=" mb-0">
                              Food & Beverage Service Software
                            </h3>
                            <p className="text-capitalize pt-2 pt-md-1">
                              Integrated with POS systems, operations & asset
                              management, and built-in business intelligence
                              (BI) analytics modules for visualizing KPIs in
                              actionable charts and graphics.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-12 col-11 mx-auto my-md-3 my-4  px-md-0 pe-md-5">
                    <div className="row  align-md-items-center">
                      <div className="col-md-2 col-3 pt-md-2 text-center">
                        <img
                          className="mob_width"
                          src="https://www.rowthtech.s3.amazonaws.com/food4.png"
                          alt="rowthtech_img"
                          loading="lazy"

                        />
                      </div>
                      <div className="col-md-10 col-9">
                        <div className="row">
                          <div className="col-md-12 col-11 foodheading px-md-0">
                            <h3 className=" mb-0">
                              Restaurant Menu Management Software
                            </h3>
                            <p className="text-capitalize pt-2 pt-md-1">
                              Integrates with POS system and includes rapid
                              updates to restaurant listings & delivery apps,
                              plus menu performance analysis for specialty
                              restaurants, healthcare facilities, and schools.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-12 col-11 mx-auto px-md-0 pe-md-5">
                    <div className="row  md-0 align-md-items-center pb-4 pb-md-0">
                      <div className="col-md-2 col-3 pt-md-2 text-center">
                        <img
                          className="mob_width"
                          src={food5}
                          alt="rowthtech_img"
                          loading="lazy"

                        />
                      </div>
                      <div className="col-md-10 col-9">
                        <div className="row">
                          <div className="col-md-12 col-11 foodheading px-md-0">
                            <h3 className=" mb-0">
                              Food Cost Analysis Software
                            </h3>
                            <p className="text-capitalize pt-2 pt-md-1 pb-md-0">
                              Customizable applications that analyze food costs,
                              offer purchasing recommendations, and automate
                              replenishment orders, enabling more savings by
                              tracking ingredient prices.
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

          <div className="food33 contain containerFor1600px  ">
            <div className="col-12  mx-auto mt-md-3">
              <div className="row mx-auto ">
                <div className="col-md-12 col  d-md-flex px-4 px-md-3">
                  <div className="col-md-5 col-12 electronic ">
                    <div className="row mx-auto heading_ParentFont_food">
                      <div className="col-10  px-0 ms-md-5">
                        <h5 className="m-auto ms-md-0">
                          Food & Beverage <br />
                          <span className="org_tex333">
                            Distribution Software
                          </span>
                        </h5>
                      </div>
                    </div>
                    <div className="row my-md-3  mx-auto">
                      <div className=" col-12 pt-4 ps-3 show_desktop">
                        <img
                          className=" left_imageWork object_fit"
                          src={food9}
                          alt="rowthtech_img"
                          loading="lazy"

                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-7 col-12 box_size pe-4 heading_ParentFont_food text-capitalize">
                    <div className="col-12 mx-auto">
                      <div className="col-md-12 col-12  py-md-0 py-3  px-md-4 ms-md-0   box_size text-capitalize">
                        <p>
                          Custom food distribution software streamlines
                          inventory management, enables quick & easy order
                          generation, and significantly improves customer
                          communications.
                        </p>
                      </div>
                    </div>
                    <div className="row my-0  mx-auto ">
                      <div className=" col-md-12 show_mobile col-12 mx-auto px-0 mb-5 ">
                        <img
                          className="width mb-4 pb-2"
                          src={food9}
                          alt="rowthtech_img"
                          loading="lazy"

                        />
                      </div>
                    </div>

                    <div className="row my-md-4 mt-3 pt-md-1 pb-md-2  mx-auto rectfood4 position-relative">
                      <div className="col-md-12 col-11 mx-auto mt-md-0 ">
                        <div className="row d-flex justify-content-evenly">
                          <div className="col-md-1 col-2 px-0 text-center pt-md-2">
                            <img
                              className="mob_width "
                              src={food6}
                              alt="rowthtech_img"
                              loading="lazy"

                            />
                          </div>
                          <div className="col-md-10 col-9 foodsheading">
                            <h2 className="text-capitalize m-0 ">
                              Food Delivery Dispatch Solutions
                            </h2>
                            <h3 className="inner_phara_content21 m-0 pt-2 pt-md-1">
                              Develop PM dashboards with built-in asset
                              management modules and integrated ticker symbol
                              databases, trade algorithms, historical data
                              analysis tools, and more.
                            </h3>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-12 col-11 mx-auto my-md-3 my-5 py-md-3">
                        <div className="row d-flex justify-content-evenly">
                          <div className="col-md-1 col-2 px-0 text-center pt-md-2">
                            <img
                              className="mob_width"
                              src="https://www.rowthtech.s3.amazonaws.com/food7.png"
                              alt="rowthtech_img"
                              loading="lazy"

                            />
                          </div>
                          <div className="col-md-10 col-9 foodsheading">
                            <h2 className="text-capitalize m-0 ">
                              Specialty & Grocery Distribution
                            </h2>
                            <h3 className="inner_phara_content21 pt-md-1 pt-2">
                              Program data entry forms and tools for standard
                              investment files QIF, OFX, QFX, and CSV, plus
                              accounts from TD Ameritrade, E*Trade, Vanguard,
                              and other major brokerages.
                            </h3>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-12 col-11 mx-auto mt-md-4 mb-md-5 mb-4">
                        <div className="row d-flex justify-content-evenly">
                          <div className="col-md-1 col-2 px-0 text-center pt-md-2">
                            <img
                              className="mob_width"
                              src={food8}
                              alt="rowthtech_img"
                              loading="lazy"

                            />
                          </div>
                          <div className="col-md-10 col-9 foodsheading">
                            <h2 className="text-capitalize m-0 ">
                              Wholesale Food Distribution Software
                            </h2>
                            <h3 className="inner_phara_content21 pt-2 mb-3 pt-md-1">
                              Offer third-party risk mitigation solutions that
                              include multi-factor risk modeling and stress
                              scenario testing to identify and assess high-risk
                              financial investments and contingencies.
                            </h3>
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

        <div className="row  mx-auto d-none d-md-block">
          <div
            className=" col-11 show_desktop mx-auto  mb-5 "
            style={{ border: "1px solid black" }}
          ></div>
        </div>
        <div className="row mx-auto d-md-none d-block pt-3 pb-2">
          <div
            className=" col-11  show_mobile mx-auto  my-4 "
            style={{ border: "1px solid #888888" }}
          ></div>
        </div>

        <div className="food34 contain containerFor1600px pt-md-0 mb-md-0 pb-md-4">
          <div className="col-md-12 col-11 mx-auto mt-md-0 ">
            <div className="row mx-auto  heading_ParentFont_food ">
              <div className="col-md-12 col d-md-flex px-1 px-md-3">
                <div className="col-md-5 col-12 electronic ">
                  <div className="row mx-auto">
                    <div className="col-md-12 col-12  ps-5 show_desktop">
                      <h5 className="m-auto ms-md-0">
                        Food & beverages Inventory
                        <span className="org_tex33"> Management</span> Software
                      </h5>
                    </div>
                    <div className="col-md-10 col-12  px-0 show_mobile mb-3">
                      <h5 className="m-auto ms-md-0">
                        Food & Beverages Inventory
                      </h5>
                      <h5 className="m-auto ms-md-0">
                        <span className="org_tex333">Management Software</span>
                      </h5>
                    </div>
                  </div>
                  <div className="row my-md-3 mx-auto">
                    <div className=" col-12 show_desktop">
                      <img
                        className=" left_imageWork object_fit mt-3"
                        src={food10}
                        alt="rowthtech_img"
                        loading="lazy"

                      />
                    </div>
                  </div>
                </div>
                <div className="col-md-7 col-12 box_size  text-capitalize">
                  <div className="col-12 mx-auto">
                    <div className="col-md-12 col-12    px-md-4 my-2   box_size text-capitalize mb-md-5 ">
                      <p>
                        Custom food & beverage inventory management solutions
                        offer detailed SKU information for lot tracking,
                        inventory & shipment visibility, seamless EDI
                        connectivity, and more.
                      </p>
                    </div>
                  </div>
                  <div className="row  ">
                    <div className=" col-11 px-0 show_mobile">
                      <img
                        className="width"
                        src={food10}
                        alt="rowthtech_img"
                        loading="lazy"

                      />
                    </div>
                  </div>

                  <div className="row my-md-0 mt-md-0  mt-3 mb-5 pb-4 heading_ParentFont_food py-md-0 mx-auto rectfood2 position-relative">
                    <div className="col-12 mt-md-0 mb-md-4 mt-4 pt-md-5 pt-4 px-md-0 px-4">
                      <div className="row d-flex justify-content-evenly mx-auto">
                        <div className="col-md-1 col-2 px-0 text-center pt-md-2">
                          <img
                            className="mob_width "
                            src="https://www.rowthtech.s3.amazonaws.com/food11.png"
                            alt="rowthtech_img"
                            loading="lazy"

                          />
                        </div>
                        <div className="col-md-10 col-10 foodsheading">
                          <h2 className="text-capitalize m-0 ">
                            Food Inventory & Warehouse Management
                          </h2>
                          <h3 className="inner_phara_content12 m-0 pt-1">
                            Facilitates document management (bill of lading,
                            proof of vendor compliance, & certifications), and
                            full visibility & control over IMS & WMS with
                            integrated ASRS modules.
                          </h3>
                        </div>
                      </div>
                    </div>
                    <div className="col-12 my-md-5 my-4 py-md-3 py-3 px-md-0 px-4">
                      <div className="row d-flex justify-content-evenly mx-auto">
                        <div className="col-md-1 col-2 px-0 text-center pt-md-2">
                          <img
                            className="mob_width"
                            src="https://www.rowthtech.s3.amazonaws.com/food12.png"
                            alt="rowthtech_img"
                            loading="lazy"

                          />
                        </div>
                        <div className="col-md-10 col-10 foodsheading">
                          <h2 className="text-capitalize m-0 ">
                            Food Warehouse Shipping & Receiving
                          </h2>
                          <h3 className="inner_phara_content12 pt-1">
                            Develop logistics software using SAP WMS and Oracle
                            WMS with Quickbooks integrations to provide invoice
                            EDI solutions for bills of lading, invoices, packing
                            lists, etc.
                          </h3>
                        </div>
                      </div>
                    </div>
                    <div className="col-12 mt-md-4 mb-md-5 px-md-0 px-4">
                      <div className="row d-flex justify-content-evenly mx-auto">
                        <div className="col-md-1 col-2 px-0 text-center pt-md-2">
                          <img
                            className="mob_width"
                            src={food13}
                            alt="rowthtech_img"
                            loading="lazy"

                          />
                        </div>
                        <div className="col-md-10 col-10 foodsheading">
                          <h2 className="text-capitalize m-0  pe-3 pe-md-0">
                            Food Waste Tracking Systems
                          </h2>
                          <h3 className="inner_phara_content12 pt-1">
                            Implement waste tracking modules to avoid profit
                            loss related to poor food quality control, warehouse
                            slotting, spillover, theft, shelf life expiration,
                            overstock, and more.
                          </h3>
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
    </>
  );
}

export default Food;
