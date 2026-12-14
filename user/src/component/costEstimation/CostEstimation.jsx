import React, { useState, useEffect } from "react";
import Select from "react-select";
import "../../styles/modal.css";
import Header from "./Header";
import OptionSelector from "./OptionSelector";
import SidebarSummary from "./SidebarSummary";
import ProgressBar from "./ProgressBar";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { Modal, Button } from "react-bootstrap";
import thankyou from "../../Assets/thankyou.png";
import { ImArrowUpRight2 } from "react-icons/im";
import { Helmet } from "react-helmet-async";
import { toast } from "react-toastify";

function CostEstimation() {
  const [steps, setSteps] = useState([]);
  const [formValues, setFormValues] = useState({});
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedFeatures, setSelectedFeatures] = useState({});
  const [showOptions, setShowOptions] = useState(null);
  const [totalCost, setTotalCost] = useState(0);
  const [totalHours, setTotalHours] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [popup, setPopup] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [formErrors, setFormErrors] = useState({
    name: "",
    email: "",
    phoneNumber: "",
  });
  const [phoneError, setPhoneError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [buttonDisabled, setButtonDisabled] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    country: "",
    countryCode: "+91",
    flag: "https://flagcdn.com/w20/in.png",
  });
  const [countryCodes, setCountryCodes] = useState([]);
  const [nameError, setNameError] = useState("");
  const [costCalculationData, setCostCalculationData] = useState({
    totalCost: 0,
    totalHours: 0,
  });
  const [progress, setProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  // Fetch country codes
  useEffect(() => {
    const fetchCountryCodes = async () => {
      try {
        const response = await axios.get(
          "https://restcountries.com/v3.1/all?fields=name,idd,flags"
        );
        const countries = response.data
          .map((country) => {
            const code = country.idd?.root
              ? country.idd.suffixes && country.idd.suffixes.length > 0
                ? `${country.idd.root}${country.idd.suffixes[0]}`
                : country.idd.root
              : null;
            return code
              ? { code, country: country.name.common, flag: country.flags?.png }
              : null;
          })
          .filter(Boolean)
          .sort((a, b) => a.country.localeCompare(b.country));

        setCountryCodes(countries);
        const defaultCountry = countries.find(
          (item) => item.code === "+91" && item.country === "India"
        );
        if (defaultCountry) {
          setUserInfo((prev) => ({
            ...prev,
            countryCode: defaultCountry.code,
            country: defaultCountry.country,
            flag: defaultCountry.flag,
          }));
        }
      } catch (error) {
        console.error("Error fetching country codes:", error);
        setCountryCodes([
          {
            code: "+1",
            country: "United States",
            flag: "https://flagcdn.com/w20/us.png",
          },
          {
            code: "+44",
            country: "United Kingdom",
            flag: "https://flagcdn.com/w20/gb.png",
          },
          {
            code: "+91",
            country: "India",
            flag: "https://flagcdn.com/w20/in.png",
          },
          {
            code: "+86",
            country: "China",
            flag: "https://flagcdn.com/w20/cn.png",
          },
          {
            code: "+81",
            country: "Japan",
            flag: "https://flagcdn.com/w20/jp.png",
          },
        ]);
      }
    };
    fetchCountryCodes();
  }, []);

  // Fetch steps
  useEffect(() => {
    const fetchSteps = async () => {
      try {
        const { data } = await axios.get(
          "https://www.rowthtech.com/api/cost-estimation-labels-grouped"
        );
        const transformedSteps = data.map((group, index) => ({
          key: `step${index}`,
          label: group?.headingName,
          isMultiple: group?.isMultiple || false,
          headingId: group?.headingId,
          headingOrder: group?.headingOrder,
          component: OptionSelector,
          options: group?.labels?.flatMap((label) => [
            {
              label: label?.name,
              value: label?.name.toLowerCase().replace(/\s+/g, "-"),
              cost: label?.cost,
              hours: label?.hours,
              _id: label?._id,
              sequence: label?.sequence,
              features: label?.features || [],
              description: label?.description,
            },
            ...(label?.features?.map((feature) => ({
              label: feature?.name,
              value: feature?.name.toLowerCase().replace(/\s+/g, "-"),
              cost: feature?.cost,
              hours: feature?.hours,
              id: feature?.feature,
              featureId: feature?._id,
              description: feature?.description,
            })) || []),
          ]),
        }));
        setSteps(transformedSteps);
      } catch (err) {
        console.error("Error fetching steps:", err);
      }
    };
    fetchSteps();
  }, []);

  // Calculate total cost and hours
  useEffect(() => {
    let cost = 0;
    let hours = 0;
    Object.entries(formValues).forEach(([key, selectedArray]) => {
      if (Array.isArray(selectedArray)) {
        selectedArray.forEach((selectedOption) => {
          cost += selectedOption.cost || 0;
          hours += selectedOption.hours || 0;
        });
      }
    });
    Object.entries(selectedFeatures).forEach(([key, featureData]) => {
      if (featureData?._id && featureData?.name) {
        cost += featureData.cost || 0;
        hours += featureData.hours || 0;
      }
    });
    setTotalCost(cost);
    setTotalHours(hours);
  }, [formValues, selectedFeatures]);

  // Update progress
  useEffect(() => {
    if (steps.length === 0) return;
    const completedSteps = steps.filter(
      (step) => formValues[step.key]?.length > 0
    ).length;
    const newProgress = Math.round((completedSteps / steps.length) * 100);
    setProgress(newProgress);
  }, [formValues, steps]);

  // Handle scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 280);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Helper functions
  const getPrerequisiteSteps = () => ({
    prerequisiteKeys: steps
      .filter((step) => step.headingOrder <= 2)
      .map((step) => step.key),
    dependentKeys: steps
      .filter((step) => step.headingOrder > 2)
      .map((step) => step.key),
  });

  const hasPrerequisiteSelection = () => {
    const { prerequisiteKeys } = getPrerequisiteSteps();
    return prerequisiteKeys.every((key) => (formValues[key] || []).length > 0);
  };

  const hasAppSizeSelection = () => {
    const appSizeStep = steps.find((step) => step.headingOrder === 1);
    return appSizeStep && (formValues[appSizeStep.key] || []).length > 0;
  };

  const handleValueChange = (key, value) => {
    const currentStep = steps.find((step) => step.key === key);
    if (!currentStep) return;

    if (window.innerWidth > 768) {
      if (currentStep.headingOrder === 2 && !hasAppSizeSelection()) {
        toast.warn("Please select an App Size before choosing a Platform.");
        return;
      }
      if (currentStep.headingOrder > 2 && !hasPrerequisiteSelection()) {
        toast.warn(
          "Please select an App Size and a Platform before proceeding."
        );
        return;
      }
    }

    const currentOptions = currentStep.options || [];
    const selectedOptions = Array.isArray(value)
      ? value
        .map((val) => currentOptions.find((option) => option.value === val))
        .filter(Boolean)
      : [currentOptions.find((option) => option.value === value)].filter(
        Boolean
      );

    const { dependentKeys } = getPrerequisiteSteps();
    if (dependentKeys.includes(key) && !hasPrerequisiteSelection()) {
      setErrorMsg(
        "⚠️ Please select at least one option from both 'App Size' and 'Platform' first"
      );
      setTimeout(() => setErrorMsg(""), 3000);
      return;
    }

    setFormValues((prev) => {
      let updated = { ...prev, [key]: selectedOptions };
      if (currentStep.headingOrder === 1) {
        steps
          .filter((step) => step.headingOrder > 1)
          .forEach((step) => delete updated[step.key]);
      } else if (
        currentStep.headingOrder === 2 &&
        selectedOptions.length === 0
      ) {
        steps
          .filter((step) => step.headingOrder > 2)
          .forEach((step) => delete updated[step.key]);
      }
      return updated;
    });

    setSelectedFeatures((prev) => {
      let updated = { ...prev };
      if (currentStep.headingOrder === 1) {
        updated = Object.fromEntries(
          Object.entries(updated).filter(([_, feature]) => {
            const step = steps.find((s) => s.headingId === feature.headingId);
            return step && step.headingOrder === 1;
          })
        );
      } else if (
        currentStep.headingOrder === 2 &&
        selectedOptions.length === 0
      ) {
        updated = Object.fromEntries(
          Object.entries(updated).filter(([_, feature]) => {
            const step = steps.find((s) => s.headingId === feature.headingId);
            return step && step.headingOrder <= 2;
          })
        );
      }

      selectedOptions.forEach((option) => {
        if (option?.label) {
          const featureKey = `${currentStep.headingId}-${option.value}`;
          updated[featureKey] = {
            headingId: currentStep.headingId,
            headingName: currentStep.label,
            labels: [{ ...option, features: option.features || [] }],
            labelNames: [option.label],
            cost: option.cost || 0,
            hours: option.hours || 0,
            featuresCost:
              option.features?.reduce((sum, f) => sum + (f.cost || 0), 0) || 0,
            featuresHours:
              option.features?.reduce((sum, f) => sum + (f.hours || 0), 0) || 0,
          };
        }
      });

      return updated;
    });
  };

  const handleRequestQuote = () => {
    if (validateSelection()) setShowModal(true);
  };

  const formatSelectionsForAPI = (selectedFeatures) => {
    const groupedSelections = {};
    const selectedFeatureIds = new Set(
      Object.values(selectedFeatures)
        .filter((feature) => feature._id && feature.name)
        .map((feature) => feature._id)
    );

    Object.values(selectedFeatures).forEach((feature) => {
      if (feature._id && feature.name) return;
      if (!feature.headingId || !feature.labels) return;
      if (!groupedSelections[feature.headingId]) {
        groupedSelections[feature.headingId] = {
          headingId: feature.headingId,
          headingName: feature.headingName,
          labels: [],
        };
      }
      feature.labels.forEach((label) => {
        const labelToAdd = { labelId: label._id, labelName: label.label };
        if (label.features?.length > 0) {
          const selectedLabelFeatures = label.features.filter((f) =>
            selectedFeatureIds.has(f._id)
          );
          if (selectedLabelFeatures.length > 0) {
            labelToAdd.features = selectedLabelFeatures.map((f) => f._id);
            labelToAdd.featureNames = selectedLabelFeatures.map((f) => f.name);
          }
        }
        groupedSelections[feature.headingId].labels.push(labelToAdd);
      });
    });
    return Object.values(groupedSelections).filter(
      (heading) => heading.labels.length > 0
    );
  };

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {
      name: !userInfo.name.trim() ? "Name is required" : "",
      phoneNumber: !userInfo.phoneNumber.trim()
        ? "Phone number is required"
        : !/^[6-9]\d{9}$/.test(userInfo.phoneNumber)
          ? "Phone number must be 10 digits"
          : "",
      email: !userInfo.email.trim()
        ? "Email is required"
        : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userInfo.email)
          ? "Invalid email format"
          : "",
    };

    setFormErrors(newErrors);
    if (Object.values(newErrors).some((error) => error)) return;

    setFormLoading(true);
    try {
      const formattedSelections = formatSelectionsForAPI(selectedFeatures);
      const fullPhoneNumber = `${userInfo.countryCode
        }${userInfo.phoneNumber.replace(/^0+/, "")}`;
      const payload = {
        userName: userInfo.name,
        userEmail: userInfo.email,
        countryCode: userInfo.countryCode,
        country: userInfo.country,
        phoneNumber: fullPhoneNumber,
        selections: formattedSelections,
      };

      const response = await axios.post(
        "https://www.rowthtech.com/api/cost-estimation/selections",
        payload
      );
      if (response?.data?.status === 201 || response?.status === 201) {
        setFormLoading(false);
        setPopup(true);
        setFormValues({});
        setSelectedFeatures({});
        setCurrentStep(0);
        setShowOptions(null);
        setButtonDisabled(true);
        handleModalClose();
        setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);
      }
    } catch (error) {
      setErrorMsg(error?.response?.data?.message || "An error occurred");
      setTimeout(() => setErrorMsg(""), 3000);
      setFormLoading(false);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setUserInfo({
      name: "",
      email: "",
      phoneNumber: "",
      country: "",
      countryCode: "+91",
      flag: "https://flagcdn.com/w20/in.png",
    });
    setFormErrors({ name: "", email: "", phoneNumber: "" });
    setPhoneError("");
    setNameError("");
  };

  const validateSelection = () => {
    if (!selectedFeatures || Object.keys(selectedFeatures).length === 0) {
      setErrorMsg("⚠️ Please complete your selections to get a quote.");
      setTimeout(() => setErrorMsg(""), 3000);
      return false;
    }
    for (const key in selectedFeatures) {
      const label = selectedFeatures[key];
      if (label.labels?.length > 0) {
        for (const lbl of label.labels) {
          if (lbl.features?.length > 0) {
            const featureIds = lbl.features.map((f) => String(f._id));
            const selectedFeatureIds = Object.values(selectedFeatures)
              .filter((f) => f._id)
              .map((f) => String(f._id));
            if (!selectedFeatureIds.some((id) => featureIds.includes(id))) {
              setErrorMsg(
                `⚠️ Please complete your selections to get a quote. "${lbl.label}"`
              );
              setTimeout(() => setErrorMsg(""), 3000);
              return false;
            }
          }
        }
      }
    }
    return true;
  };

  // Cost and hours calculation
  useEffect(() => {
    if (!selectedFeatures) return;

    // Detect the App Size step (headingOrder === 1)
    const appSizeStep = steps.find((step) => step.headingOrder === 1);
    const appSizeHeadingId = appSizeStep?.headingId || "";

    // Split labels: App Size labels always use default cost; all others use size-aware pricing
    const appSizeLabelIds = [];
    const otherLabelIds = [];

    Object.values(selectedFeatures)
      .filter((item) => Array.isArray(item?.labels))
      .forEach((item) => {
        item.labels.forEach((lbl) => {
          if (item.headingId === appSizeHeadingId) {
            appSizeLabelIds.push(lbl._id);
          } else {
            otherLabelIds.push(lbl._id);
          }
        });
      });

    const directFeatures = Object.values(selectedFeatures).filter(
      (item) => item?._id && item?.name
    );

    // Detect selected app size → "small" | "medium" | "large"
    const appSizeLabel = appSizeStep
      ? (formValues[appSizeStep.key]?.[0]?.label || "")
      : "";
    const appSize = appSizeLabel.toLowerCase().includes("small")
      ? "small"
      : appSizeLabel.toLowerCase().includes("medium")
        ? "medium"
        : appSizeLabel.toLowerCase().includes("large")
          ? "large"
          : "";

    const payload = {
      appSizeLabelIds,           // always use default cost (no size multiplier)
      labelIds: otherLabelIds,   // size-aware: sizePrice × hours
      featureIds: directFeatures.map((f) => f._id),
      ...(appSize && { appSize }),
    };

    const hasData =
      payload.labelIds.length ||
      payload.featureIds.length ||
      payload.appSizeLabelIds.length;

    // Reset immediately so the sidebar doesn't flash stale values while fetching
    if (!hasData) {
      setCostCalculationData({ totalCost: 0, totalHours: 0 });
      return;
    }
    setCostCalculationData({ totalCost: 0, totalHours: 0 });

    const calculateTotalCostAndHours = async () => {
      try {
        const response = await fetch(
          "https://www.rowthtech.com/api/cost-estimation/calculateTotalCostAndHours",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );
        if (!response.ok)
          throw new Error("Failed to calculate total cost and hours");
        const data = await response.json();
        setCostCalculationData(data?.data || { totalCost: 0, totalHours: 0 });
      } catch (error) {
        console.error("Error calculating total:", error);
        setCostCalculationData({ totalCost: 0, totalHours: 0 });
      }
    };

    calculateTotalCostAndHours();
  }, [selectedFeatures, steps, formValues]);

  return (
    <>
      <Helmet>
        <title>
          App Development Cost Calculator | Estimate Price - Rowthtech
        </title>
        <meta
          name="description"
          content="Estimate your mobile app development cost with Rowthtech’s App Cost Calculator. Get instant price insights for iOS, Android, and cross-platform apps."
        />
      </Helmet>
      <div className="">
        <Header />
        {steps.length > 0 ? (
          <>
            <div className="main_div">
              <div className="px-md-5 px-0 mx-md-5 mx-2 mobile-work">
                <div className="row mb-4">
                  <div className="col-12">
                    <div className="d-flex justify-content-between align-items-center mb-2"></div>
                    <ProgressBar progress={progress} />
                  </div>
                </div>
                <div className="row">
                  <div className="col-12 col-md-8 ps-md-5 ps-2 pb-5 mobile-height">
                    <div className="custom-car d-flex flex-column d-none d-md-block">
                      <div className="step-content flex-grow-1">
                        {steps.map((step) => (
                          <OptionSelector
                            key={step.key}
                            label={step.label}
                            step={step}
                            options={step.options}
                            value={
                              formValues[step.key]?.map((opt) => opt.value) ||
                              []
                            }
                            onChange={(val) => handleValueChange(step.key, val)}
                            selectedFeatures={selectedFeatures}
                            onFeatureChange={setSelectedFeatures}
                            setShowOptions={setShowOptions}
                            showOptions={showOptions}
                            isDisabled={
                              step.headingOrder > 2 &&
                              !hasPrerequisiteSelection()
                            }
                          />
                        ))}
                      </div>

                      <div className="d-flex justify-content-center justify-content-md-end mb-4 mb-md-0">
                        <div
                          className="d-flex justify-content-center justify-content-md-start add_btn_format_circle_hover position-relative mt-3"
                          onClick={handleRequestQuote}
                        >
                          <button className="ps-3 add_btn_format ms-4 ms-md-0 fw-semibold py-2 rounded-pill ">
                            Submit Quote Request
                          </button>
                          {errorMsg && (
                            <div
                              className="position-absolute bg-white border shadow-sm px-3 py-2 rounded"
                              style={{
                                top: "110%",
                                left: "50%",
                                transform: "translateX(-50%)",
                                color: "black",
                                fontSize: "14px",
                                zIndex: 1000,
                                whiteSpace: "nowrap",
                              }}
                            >
                              {errorMsg}
                              <div
                                style={{
                                  position: "absolute",
                                  top: "-6px",
                                  left: "50%",
                                  transform: "translateX(-50%)",
                                  width: 0,
                                  height: 0,
                                  borderLeft: "6px solid transparent",
                                  borderRight: "6px solid transparent",
                                  borderBottom: "6px solid white",
                                }}
                              />
                            </div>
                          )}
                          <div className="d-flex align-items-center justify-content-center add_btn_format_circle">
                            <ImArrowUpRight2 className="fw-bold arrow_icon" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="custom-car d-flex flex-column d-block d-md-none d-lg-none">
                      <div className="step-content flex-grow-1">
                        {steps.length > 0 && (
                          <OptionSelector
                            key={steps[currentStep].key}
                            label={steps[currentStep].label}
                            step={steps[currentStep]}
                            options={steps[currentStep].options}
                            value={
                              formValues[steps[currentStep].key]?.map(
                                (opt) => opt.value
                              ) || []
                            }
                            onChange={(val) =>
                              handleValueChange(steps[currentStep].key, val)
                            }
                            selectedFeatures={selectedFeatures}
                            onFeatureChange={setSelectedFeatures}
                            setShowOptions={setShowOptions}
                            showOptions={showOptions}
                            onButtonDisabledChange={setButtonDisabled}
                            isDisabled={
                              steps[currentStep].headingOrder > 2 &&
                              !hasPrerequisiteSelection()
                            }
                          />
                        )}
                      </div>
                      <div className="d-flex justify-content-end mb-5 mt-3">
                        {currentStep !== 0 && (
                          <button
                            style={{
                              width: "85px",
                              height: "43px",
                              fontSize: "10px",
                            }}
                            className="px-3 text-white border-0 ms-4 bg-secondary fw-semibold py-2 text-center rounded-pill"
                            onClick={() => setCurrentStep((prev) => prev - 1)}
                          >
                            Back
                          </button>
                        )}

                        <div className="position-relative d-inline-block">
                          <div
                            className="d-flex justify-content-end  add_btn_format_circle_hover mb-5"
                            onClick={() => {
                              if (
                                currentStep < 2 &&
                                !formValues[steps[currentStep]?.key]?.length
                              ) {
                                return;
                              }

                              if (currentStep === steps.length - 1) {
                                handleRequestQuote();
                              } else {
                                setCurrentStep((prev) => prev + 1);
                              }
                            }}
                            style={{
                              pointerEvents:
                                buttonDisabled ||
                                  (currentStep < 2 &&
                                    !formValues[steps[currentStep]?.key]?.length)
                                  ? "none"
                                  : "auto",
                              opacity:
                                buttonDisabled ||
                                  (currentStep < 2 &&
                                    !formValues[steps[currentStep]?.key]?.length)
                                  ? 0.5
                                  : 1,
                            }}
                          >
                            <button
                              style={{ width: "85px", height: "43px" }}
                              className="ps-3 add_btn_format focus-next bg-dark ms-3 fw-semibold py-2 rounded-pill"
                            >
                              {currentStep === steps.length - 1
                                ? "Submit"
                                : "Next"}
                            </button>

                            <div
                              className="d-flex align-items-center bg-dark justify-content-center add_btn_format_circle"
                              style={{ width: "38px", height: "43px" }}
                            >
                              <ImArrowUpRight2 className="fw-bold arrow_icon" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="col-12 col-md-4 pe-md-5 pe-2"
                    style={{
                      position: "fixed",
                      top: isScrolled ? "10%" : "52%",
                      alignSelf: "flex-start",
                      right: 0,
                      transition: "top 0.2s ease",
                    }}
                  >
                    <SidebarSummary
                      steps={steps}
                      selections={formValues}
                      selectedFeatures={selectedFeatures}
                      totalCost={totalCost}
                      totalHours={totalHours}
                      setShowModal={setShowModal}
                      costCalculationData={costCalculationData}
                    />
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="d-flex justify-content-center align-items-center py-5">
            {/* <p className="text-muted">No step data available</p> */}
          </div>
        )}

        {showModal && (
          <div
            className="modal-overlay p-0"
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1000,
              padding: "20px",
            }}
          >
            <div
              className="modal-content"
              style={{
                backgroundColor: "white",
                borderRadius: "12px",
                padding: "30px",
                maxWidth: "500px",
                width: "100%",
                maxHeight: "90vh",
                overflowY: "auto",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
              }}
            >
              <div
                className="modal-header"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "25px",
                }}
              >
                <h3
                  style={{
                    color: "#0A1744",
                    margin: 0,
                    fontSize: "24px",
                    fontWeight: "600",
                  }}
                >
                  Request Quote
                </h3>
                <button
                  onClick={handleModalClose}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: "24px",
                    cursor: "pointer",
                    color: "#666",
                    padding: "0",
                    width: "30px",
                    height: "30px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  ×
                </button>
              </div>
              <div className="modal-body">
                <div className="mb-4">
                  <h4
                    style={{
                      color: "#0A1744",
                      marginBottom: "20px",
                      fontSize: "18px",
                    }}
                  >
                    Quote Summary
                  </h4>
                  <div
                    style={{
                      backgroundColor: "#f8f9fa",
                      padding: "15px",
                      borderRadius: "8px",
                      marginBottom: "20px",
                    }}
                  >
                    <div className="d-flex justify-content-between mb-2">
                      <span style={{ fontWeight: "600" }}>Total Cost:</span>
                      <span style={{ fontWeight: "600", color: "#FFA800" }}>
                        ${costCalculationData.totalCost.toLocaleString()}
                      </span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span style={{ fontWeight: "600" }}>Estimated Time:</span>
                      <span
                        className="estimated_time"
                        style={{ fontWeight: "600", color: "#FFA800" }}
                      >
                        {costCalculationData.totalHours.toLocaleString()}h (
                        {Math.ceil(costCalculationData.totalHours / 40) || 0}{" "}
                        weeks)
                      </span>
                    </div>
                  </div>
                </div>
                <form onSubmit={handleModalSubmit}>
                  <div className="mb-3">
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "600",
                        color: "#0A1744",
                      }}
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={userInfo.name}
                      name="name"
                      onChange={(e) => {
                        const value = e.target.value;
                        setUserInfo({ ...userInfo, name: value });
                        setNameError(
                          value.trim()
                            ? ""
                            : "Full Name cannot be empty or spaces only."
                        );
                      }}
                      style={{
                        width: "100%",
                        padding: "12px",
                        border:
                          nameError || formErrors.name
                            ? "2px solid red"
                            : "1px solid #ddd",
                        borderRadius: "6px",
                        fontSize: "16px",
                      }}
                      placeholder="Enter your full name"
                      className="form-control"
                    />
                    {(nameError || formErrors.name) && (
                      <p
                        style={{
                          color: "red",
                          marginTop: "4px",
                          fontSize: "14px",
                        }}
                      >
                        {nameError || formErrors.name}
                      </p>
                    )}
                  </div>
                  <div className="mb-3">
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "600",
                        color: "#0A1744",
                      }}
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={userInfo.email}
                      onChange={(e) =>
                        setUserInfo({ ...userInfo, email: e.target.value })
                      }
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: formErrors.email
                          ? "2px solid red"
                          : "1px solid #ddd",
                        borderRadius: "6px",
                        fontSize: "16px",
                      }}
                      placeholder="Enter your email address"
                      className="form-control"
                    />
                    {formErrors.email && (
                      <p
                        style={{
                          color: "red",
                          marginTop: "4px",
                          fontSize: "14px",
                        }}
                      >
                        {formErrors.email}
                      </p>
                    )}
                  </div>
                  <div className="mb-3">
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "600",
                        color: "#0A1744",
                      }}
                    >
                      Phone Number *
                    </label>
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <div style={{ width: "140px", marginRight: "8px" }}>
                        <Select
                          className="custom-select"
                          value={
                            countryCodes.find(
                              (cc) => cc.code === userInfo.countryCode
                            ) || null
                          }
                          onChange={(selected) =>
                            selected &&
                            setUserInfo({
                              ...userInfo,
                              countryCode: selected.code,
                              country: selected.country,
                              flag: selected.flag,
                            })
                          }
                          options={countryCodes}
                          getOptionLabel={(option) => (
                            <div
                              style={{ display: "flex", alignItems: "center" }}
                            >
                              <img
                                src={option.flag}
                                alt=""
                                style={{
                                  width: "20px",
                                  height: "15px",
                                  marginRight: "8px",
                                  objectFit: "cover",
                                }}
                              />
                              {option.code}
                            </div>
                          )}
                          getOptionValue={(option) => option.code}
                          styles={{
                            control: (base) => ({
                              ...base,
                              minHeight: "46px",
                              borderColor: "#ddd",
                              "&:hover": { borderColor: "#aaa" },
                            }),
                            option: (base) => ({
                              ...base,
                              display: "flex",
                              alignItems: "center",
                              fontSize: "14px",
                              padding: "8px 12px",
                            }),
                            singleValue: (base) => ({
                              ...base,
                              display: "flex",
                              alignItems: "center",
                            }),
                          }}
                          isSearchable
                          placeholder="+1"
                          menuPlacement="auto"
                          menuPosition="fixed"
                        />
                      </div>
                      <div style={{ flex: 1 }}>
                        <input
                          className="phn-input form-control"
                          type="tel"
                          value={userInfo.phoneNumber}
                          onChange={(e) => {
                            const value = e.target.value.replace(/[^0-9]/g, "");
                            setUserInfo({ ...userInfo, phoneNumber: value });
                            setPhoneError(
                              value
                                ? /^[0-9]+$/.test(value)
                                  ? ""
                                  : "Phone Number must contain only digits."
                                : ""
                            );
                          }}
                          style={{
                            width: "100%",
                            padding: "12px",
                            border:
                              phoneError || formErrors.phoneNumber
                                ? "2px solid red"
                                : "1px solid #ddd",
                            borderRadius: "6px",
                            fontSize: "14px",
                            height: "46px",
                          }}
                          placeholder="Enter phone number"
                        />
                      </div>
                    </div>
                    {(phoneError || formErrors.phoneNumber) && (
                      <p
                        style={{
                          color: "red",
                          marginTop: "4px",
                          fontSize: "14px",
                        }}
                      >
                        {phoneError || formErrors.phoneNumber}
                      </p>
                    )}
                  </div>
                  <div className="mb-4">
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "600",
                        color: "#0A1744",
                      }}
                    >
                      Country *
                    </label>
                    <input
                      type="text"
                      value={userInfo.country}
                      onChange={(e) => {
                        const value = e.target.value;
                        const matchedCountry = countryCodes.find(
                          (item) =>
                            item.country.toLowerCase() === value.toLowerCase()
                        );
                        setUserInfo((prev) => ({
                          ...prev,
                          country: value,
                          countryCode: matchedCountry?.code || "",
                          flag: matchedCountry?.flag || "",
                        }));
                      }}
                      className="form-control"
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: "1px solid #ddd",
                        borderRadius: "6px",
                        fontSize: "16px",
                        backgroundColor: "#fff",
                      }}
                      placeholder="Enter your country"
                    />
                  </div>
                  <div className="d-flex gap-3 mt-3">
                    <button
                      type="button"
                      onClick={handleModalClose}
                      disabled={formLoading}
                      style={{
                        flex: 1,
                        padding: "12px",
                        border: "1px solid #ddd",
                        borderRadius: "6px",
                        backgroundColor: "#f8f9fa",
                        color: "#666",
                        fontSize: "13px",
                        fontWeight: "600",
                        cursor: "pointer",
                      }}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={formLoading}
                      className="btn text-nowrap"
                      style={{
                        flex: 1,
                        padding: "12px",
                        border: "none",
                        borderRadius: "6px",
                        backgroundColor: "#FFA800",
                        color: "white",
                        fontSize: "13px",
                        fontWeight: "600",
                        cursor: "pointer",
                      }}
                    >
                      {formLoading ? (
                        <div className="d-flex justify-content-center">
                          <div className="spinner-border" role="status">
                            <span className="visually-hidden">Loading...</span>
                          </div>
                        </div>
                      ) : (
                        "Submit Quote Request"
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
        <Modal
          show={popup}
          onHide={() => setPopup(false)}
          centered
          backdrop="static"
          keyboard={false}
          dialogClassName="thank-you-modal"
        >
          <Modal.Body className="text-center py-5">
            <div>
              <img
                src={thankyou}
                alt="Thank You"
                style={{ width: "80px", height: "80px" }}
                className="mb-3"
              />
              <h4
                className="fw-bold"
                style={{ color: "#27ae60", fontFamily: "Roboto" }}
              >
                Thank You!
              </h4>
              <p className="text-dark fs-6 mb-1">
                Your request has been submitted successfully.
              </p>
              <p className="text-muted fs-6 mb-4">
                Our team will review your request and get back to you shortly.
              </p>
              <div className="mt-3">
                <button
                  className="text-start add_btn_format-next ms-md-0 fw-semibold text-center"
                  onClick={() => setPopup(false)}
                >
                  Okay
                </button>
              </div>
            </div>
          </Modal.Body>
        </Modal>
      </div>
    </>
  );
}

export default CostEstimation;
