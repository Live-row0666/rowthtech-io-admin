
import React, { useState, useEffect, useRef } from 'react';
import { Button } from "react-bootstrap";
import { FaArrowRightLong, FaArrowUp } from "react-icons/fa6";
import { MdOutlineKeyboardDoubleArrowUp, MdOutlineKeyboardDoubleArrowDown } from "react-icons/md";

const team = [
  'Project Manager', 'UI/UX Designer', 'Backend Developer',
  'Tech lead', 'QA', 'Frontend Developer',
];

const SidebarSummary = ({
  steps = [],
  selections = {},
  selectedFeatures = {},
  totalCost = 0,
  totalHours = 0,
  setShowModal,
  costCalculationData
}) => {
  const [showDetails, setShowDetails] = useState(false);
  const [isFixed, setIsFixed] = useState(false);
  const [isOpenSummary, setIsOpenSummary] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const calculationData = costCalculationData || {};
  const sheetRef = useRef(null);
  const handleRef = useRef(null);

  const summaryTree = [];
  steps.forEach((step) => {
    const selectedOptions = Array.isArray(selections[step.key]) ? selections[step.key] : [];
    if (selectedOptions.length === 0) return;

    selectedOptions.forEach((selectedOption) => {
      const option = step.options.find((opt) => opt.value === selectedOption.value);
      if (!option) return;

      const selectedFeaturesForOption = (option.features || []).filter((f) => {
        const featureKey = `${selectedOption.value}-${f.name.toLowerCase().replace(/\s+/g, '-')}`;
        return !!selectedFeatures[featureKey];
      });

      summaryTree.push({
        stepLabel: step.label,
        label: option.label,
        cost: option.cost || 0,
        hours: option.hours || 0,
        features: selectedFeaturesForOption.map((f) => ({
          name: f.name,
          cost: f.cost || 0,
          hours: f.hours || 0,
        })),
      });
    });
  });

  const hasSummaryData = summaryTree.length > 0;

  const validateSelection = () => {
    if (!selectedFeatures || Object.keys(selectedFeatures).length === 0) {
      setErrorMsg("⚠️ Please complete your selections to get a quote.");
      setTimeout(() => setErrorMsg(false), 4000);
      return false;
    }
    let selectedIds = [];
    if (Array.isArray(selectedFeatures)) {
      selectedIds = selectedFeatures.map((f) => String(f._id));
    } else if (typeof selectedFeatures === "object") {
      selectedIds = Object.values(selectedFeatures).map((f) => String(f._id));
    }
    for (const key in selectedFeatures) {
      const label = selectedFeatures[key];

      if (label.labels && label.labels.length > 0) {
        for (const lbl of label.labels) {
          if (lbl.features && lbl.features.length > 0) {
            const featureIds = lbl.features.map((f) => String(f._id));
            const hasMatch = selectedIds.some((id) => featureIds.includes(id));
            if (!hasMatch) {
              setErrorMsg(`⚠️ Please complete your selections to get a quote. "${lbl.label}"`);
              setTimeout(() => setErrorMsg(false), 3000);
              return false;
            }
          }
        }
      }
    }

    return true;
  };

  useEffect(() => {
    const handleScroll = () => {
      const sidebar = document.querySelector('.custom-card');
      if (!sidebar) return;

      const sidebarRect = sidebar.getBoundingClientRect();
      if (sidebarRect.top <= 20) {
        setIsFixed(true);
      } else {
        setIsFixed(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handle = handleRef.current;
    if (!handle) return;

    let xDown = null;
    let yDown = null;
    let lastY = null;
    let isVertical = false;

    const THRESHOLD = 40;
    const MIN_VERTICAL = 8;

    const handleTouchStart = (evt) => {
      if (evt.touches.length !== 1) return;
      const t = evt.touches[0];
      xDown = t.clientX;
      yDown = t.clientY;
      lastY = yDown;
      isVertical = false;
    };

    const handleTouchMove = (evt) => {
      if (xDown === null || yDown === null) return;
      if (evt.touches.length !== 1) return;

      const t = evt.touches[0];
      const xUp = t.clientX;
      const yUp = t.clientY;

      const xDiff = xDown - xUp;
      const yDiff = yDown - yUp;

      if (!isVertical) {
        if (Math.abs(yDiff) > Math.abs(xDiff) && Math.abs(yDiff) > MIN_VERTICAL) {
          isVertical = true;
        } else {
          return;
        }
      }

      evt.preventDefault();
      lastY = yUp;
    };

    const handleTouchEnd = () => {
      if (xDown === null || yDown === null) {
        xDown = yDown = lastY = null;
        isVertical = false;
        return;
      }

      const endY = lastY ?? yDown;
      const totalY = yDown - endY;
      if (Math.abs(totalY) >= THRESHOLD) {
        setIsOpenSummary(prev => !prev);
      }

      xDown = null;
      yDown = null;
      lastY = null;
      isVertical = false;
    };

    handle.addEventListener("touchstart", handleTouchStart, { passive: true });
    handle.addEventListener("touchmove", handleTouchMove, { passive: false });
    handle.addEventListener("touchend", handleTouchEnd);
    handle.addEventListener("touchcancel", handleTouchEnd);

    return () => {
      handle.removeEventListener("touchstart", handleTouchStart);
      handle.removeEventListener("touchmove", handleTouchMove);
      handle.removeEventListener("touchend", handleTouchEnd);
      handle.removeEventListener("touchcancel", handleTouchEnd);
    };
  }, []);

  return (
    <div
      ref={sheetRef}
      className={`${isOpenSummary && hasSummaryData ? 'open-summary-card shadow ' : 'custom-card'} pt-1 border px-0 d-flex position-fixed-btn flex-column justify-content-start ${isFixed ? 'fixed-sidebar' : ''}`}
      style={{
        borderRadius: 12,
        transform: `translateY(${isOpenSummary ? "0%" : "0%"})`,
        maxHeight: isOpenSummary && hasSummaryData ? '90vh' : 'auto',
      }}
    >
      {/* Total Cost */}
      <div className={`px-4 pb-1 border-bottom mt-md-2  mb-2 d-flex justify-content-between align-items-end ${(!isOpenSummary || !hasSummaryData) ? 'hidden' : ''}`} style={{ cursor: window.innerWidth < 768 ? 'pointer' : 'default' }}>
        <div>
          <div className="fw-bold main-heading-manage pt-0 " style={{ color: '#0A1744', letterSpacing: '1.2px' }}>Total Costpay</div>
          <div className="text-secondary mt-md-2 main-heading-manage" style={{ fontWeight: "500", letterSpacing: '1.2px', color: '#0A1744' }}>Time to Build</div>
        </div>

        <div
          ref={handleRef}
          className="open-summary d-md-none text-center d-block mb-5 m-0 mb-0 "
          onClick={() => { if (hasSummaryData) setIsOpenSummary(prev => !prev); }}
        >
          {hasSummaryData && (
            <div className="handle-bar mb-0 m-0 shadow-sm">
              <div className="arrow-icon">
                {isOpenSummary ? <MdOutlineKeyboardDoubleArrowDown size={20} /> : <MdOutlineKeyboardDoubleArrowUp size={20} />}
              </div>
            </div>
          )}
        </div>
        <div className="text-end pt-0">
          <div className="fw-bold total-cost-value main-heading-manage" style={{ color: '#0A1744', lineHeight: 1 }}>
            ${calculationData?.totalCost?.toLocaleString() || 0}
          </div>
          <div className="text-secondary mt-md-2 main-heading-manage" style={{ fontWeight: "500" }}>
            {calculationData?.totalHours || 0}h ({calculationData?.totalWeeks || 0} weeks)
          </div>
        </div>
      </div>

      {/* Desktop View */}
      <div className="px-4 pt-2 d-none d-md-block" style={{ maxHeight: 325, overflowY: 'auto' }}>
        {[...new Set(summaryTree.map(item => item.stepLabel))].map((stepLabel, stepIdx) => {
          const items = summaryTree.filter(i => i.stepLabel === stepLabel);

          const featureLabelStyle = {
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "1.2px",
            color: "#0A1744",
            textAlign: "start",
          };

          const normalLabelStyle = {
            fontSize: 15,
            color: "#0A1744",
          };

          return (
            <div key={stepIdx} className="mb-4 pb-2 border-bottom">
              {stepLabel.toLowerCase() !== "industry type" && (
                <div
                  className="fw-bold mb-2"
                  style={{ fontSize: 18, fontWeight: 600, color: '#0A1744', letterSpacing: '1.2px' }}
                >
                  {stepLabel}
                </div>
              )}
              {items.map((item, idx) => (
                <div key={idx} className="mb-2">
                  <div className="d-flex justify-content-between">
                    <div className="text-start" style={item.features.length ? featureLabelStyle : normalLabelStyle}>
                      {item.label}
                    </div>
                    {!item.features.length && (
                      <div className="d-flex" style={{ fontSize: 14, color: "#0A1744" }}>
                        <div style={{ width: 100, textAlign: "right" }}>${item.cost}</div>
                        <div style={{ width: 70, textAlign: "right" }}>{item.hours}h</div>
                      </div>
                    )}
                  </div>
                  {item.features.map((f, i) => (
                    <div key={i} className="d-flex justify-content-between align-items-center mt-1 mb-2">
                      <div className="text-start" style={{ fontSize: 15, margin: 0, padding: 0 }}>
                        {f.name}
                      </div>
                      {!f.features && (
                        <div className="d-flex" style={{ fontSize: 14, color: "#0A1744" }}>
                          <div style={{ width: 100, textAlign: "right" }}>${f.cost}</div>
                          <div style={{ width: 70, textAlign: "right" }}>{f.hours}h</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          );
        })}
      </div>
      {/* Mobile View */}
      {isOpenSummary &&
        <div className={`px-4  pt-2 d-block d-md-none ${(!isOpenSummary || !hasSummaryData) ? 'hidden' : ''}`} style={{ maxHeight: 230, overflowY: "auto" }}>
          {[...new Set(summaryTree.map(item => item.stepLabel))].map((stepLabel, stepIdx) => {
            const items = summaryTree.filter(i => i.stepLabel === stepLabel);

            const featureLabelStyle = {
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "1.2px",
              color: "#0A1744",
            };

            const normalLabelStyle = {
              fontSize: 15,
              color: "#0A1744",
            };
            return (
              <div key={stepIdx} className="mb-4 pb-2 border-bottom">

                {items.map((item, idx) => (
                  <div key={idx} className="mb-2">
                    <div className="d-flex justify-content-between">
                      <div className='d-flex gap-2 ' style={item.features.length ? featureLabelStyle : normalLabelStyle}>
                        {stepLabel.toLowerCase() !== "industry type" && (
                          <div
                            className="fw-bold main-heading-manage   ps-0 text-start"
                            style={{ letterSpacing: "1.2px", color: '#0A1744' }}
                          >
                            {stepLabel}
                          </div>
                        )} <span className='pt-1 ' style={{ fontSize: "10px" }}>({item.label})</span>
                      </div>
                      {!item.features.length && (
                        <div className="d-flex main-heading-manage" style={{ fontWeight: "500", color: "#0A1744" }}>
                          <div style={{ width: 100, textAlign: "right" }}>${item.cost}</div>
                          <div style={{ width: 70, textAlign: "right" }}>{item.hours}h</div>
                        </div>
                      )}
                    </div>
                    {item.features.map((f, i) => (
                      <div key={i} className="d-flex justify-content-between align-items-center mt-1 mb-2">
                        <div className="text-start main-heading-manage pe-3" style={{ fontWeight: "500", margin: 0, padding: 0 }}>
                          {f.name}
                        </div>
                        {!f.features && (
                          <div className="d-flex main-heading-manage" style={{ fontWeight: "500", color: "#0A1744" }}>
                            <div style={{ width: 100, textAlign: "right" }}>${f.cost}</div>
                            <div style={{ width: 70, textAlign: "right" }}>{f.hours}h</div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      }

      <div className="d-lg-block d-none mb-2 d-flex flex-column bottom-0 w-100 px-3 mt-4 mt-md-4">
        <div className="position-relative w-100">
          <Button
            style={{
              letterSpacing: "0.7px",
              height: "56px",
              lineHeight: "56px",
              padding: ".875rem 1.25rem",
            }}
            className="d-flex align-items-center justify-content-between w-100 submit-btn add_btn_format py-2 pe-3"
            onClick={() => {
              if (validateSelection()) {
                setShowModal(true);
              }
            }}
          >
            <span className="btn-text">Request Quote</span>
            <div className="arrow-box rounded-pill bg-white" style={{ color: "#192392" }}>
              <span className="arrow arrow1"><FaArrowRightLong /></span>
              <span className="arrow arrow2"><FaArrowRightLong /></span>
            </div>
          </Button>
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
              ></div>
            </div>
          )}
        </div>
      </div>

      <div className="d-md-none d-block position-relative w-100 px-1 mt-4" style={{ transform: 'translate(0px, -32px)', marginBottom: isOpenSummary ? "0rem" : "0rem" }}>
        {errorMsg && (
          <div
            className="position-absolute bg-white border shadow-sm px-3 py-2 rounded"
            style={{
              bottom: "110%",
              left: "50%",
              transform: "translateX(-50%)",
              color: "black",
              fontSize: "14px",
              zIndex: 1000,
              whiteSpace: "nowrap",
              pointerEvents: "none",
            }}
          >
            {errorMsg}
            <div
              style={{
                position: "absolute",
                bottom: "-6px",
                left: "50%",
                transform: "translateX(-50%)",
                width: 0,
                height: 0,
                borderLeft: "6px solid transparent",
                borderRight: "6px solid transparent",
                borderTop: "6px solid white",
              }}
            ></div>
          </div>
        )}

        <Button
          style={{
            letterSpacing: '0.7px',
          }}
          className="d-flex align-items-center justify-content-between w-100 submit-btn add_btn_format py-2 pe-3"
          onClick={() => {
            if (validateSelection()) {
              setShowModal(true);
            }
          }}
        >
          <span className="btn-text">Request Quote </span>
          <div className="arrow-box rounded-3 bg-white" style={{ color: "#192392" }}>
            <span className="arrow arrow1"><FaArrowRightLong /></span>
            <span className="arrow arrow2"><FaArrowRightLong /></span>
          </div>
        </Button>
      </div>

      <div className="px-4 py-2 d-none d-md-block mt-3" style={{ background: '#F1FCFF', borderRadius: '0 0 12px 12px' }}>
        <div className="fw-bold mb-1" style={{ color: '#0A1744', fontSize: 18 }}>Your Team</div>
        <div className="row">
          <div className="col-6">
            {team.slice(0, 3).map((role) => (
              <div key={role} className="d-flex align-items-center" style={{ fontSize: 13, color: '#0A1744', letterSpacing: '1.1px' }}>
                <span style={{ color: '#192392', marginRight: 8, fontSize: 18 }}><i className="bi bi-check2-circle"></i></span> {role}
              </div>
            ))}
          </div>
          <div className="col-6">
            {team.slice(3).map((role) => (
              <div key={role} className="d-flex align-items-center" style={{ fontSize: 13, color: '#0A1744', letterSpacing: '1.1px' }}>
                <span style={{ color: '#192392', marginRight: 8, fontSize: 18 }}><i className="bi bi-check2-circle"></i></span> {role}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SidebarSummary;
