import React, { useEffect, useState, useRef } from 'react';
import { Tooltip } from 'bootstrap';

const OptionSelector = ({
  value = [],
  onChange,
  label,
  options,
  step,
  selectedFeatures = {},
  onFeatureChange = () => { },
  setShowOptions,
  showOptions,
  allSteps = [],
  allValues = {},
  onStepChange = () => { },
  onButtonDisabledChange = () => { }
}) => {
  const featuresRef = useRef(null);
  const tooltipRef = useRef(null);
  const [activeOptionWithFeatures, setActiveOptionWithFeatures] = useState({});
  const [selectedWithFeatures, setSelectedWithFeatures] = useState(null);
  const [prevSelectedWithFeatures, setPrevSelectedWithFeatures] = useState(null);
  const [prevValue, setPrevValue] = useState(value);
  const isSingleSelect = !step?.isMultiple;
  const sortedOptions = options.slice().sort((a, b) => (a.sequence ?? 0) - (b.sequence ?? 0));
  const mainOptions = sortedOptions.filter((opt) => !opt.id);
  const featureOptions = sortedOptions.filter((opt) => opt.id);
  const [selectedFeaturesKeys, setSelectedFeaturesKeys] = useState([]);
  const [buttonDisabled, setButtonDisabled] = useState(true);

  const handleSelect = (selectedValue, index) => {
    const selectedOption = options.find((opt) => opt.value === selectedValue);
    if (!selectedOption) return;

    const hasFeatures = selectedOption.features?.length > 0;
    if (!value.includes(selectedValue)) {
      setButtonDisabled(hasFeatures);
    }
    const isSelected = value.includes(selectedValue);
    let newValue;

    if (isSingleSelect) {
      newValue = isSelected ? [] : [selectedValue];
    } else {
      newValue = isSelected
        ? value.filter((v) => v !== selectedValue)
        : [...value, selectedValue];
    }

    onChange(newValue);

    if (isSelected && selectedOption.features?.length > 0) {
      onFeatureChange((prev) => {
        const updated = { ...prev };
        const prefix = `${selectedOption.value}-`;
        Object.keys(updated).forEach((key) => {
          if (key.startsWith(prefix)) {
            delete updated[key];
          }
        });
        return updated;
      });
      if (selectedWithFeatures && selectedWithFeatures.value === selectedOption.value) {
        setSelectedWithFeatures(null);
        setShowOptions(null);
      }
    } else if (!isSelected && selectedOption.features?.length > 0) {
      setPrevSelectedWithFeatures(selectedWithFeatures);
      setSelectedWithFeatures(selectedOption);
      setShowOptions(selectedOption);
      setTimeout(() => {
        if (featuresRef.current) {
          featuresRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
            inline: 'nearest'
          });
        }
      }, 200);
    } else if (isSingleSelect && !selectedOption.features?.length && !isSelected) {
      setSelectedWithFeatures(null);
      setShowOptions(null);
    }
  };

  useEffect(() => {
    const el = document.querySelector('.mobile-height');
    if (el) {
      el.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }
  }, []);




  useEffect(() => {
    onButtonDisabledChange(buttonDisabled);
  }, [buttonDisabled, selectedFeaturesKeys]);

  useEffect(() => {
    if (selectedFeaturesKeys.length > 0) {
      setButtonDisabled(false);
    }
  }, [selectedFeaturesKeys]);

  const handleFeatureSelect = (featureValue) => {
    const feature = selectedWithFeatures?.features?.find(
      (f) => f.name.toLowerCase().replace(/\s+/g, '-') === featureValue?.value
    );
    if (!feature) return;

    const featureKey = `${selectedWithFeatures.value}-${feature.name.toLowerCase().replace(/\s+/g, '-')}`;

    onFeatureChange((prev) => {
      const updated = { ...prev };
      let isAdding = true;

      if (updated[featureKey]) {
        delete updated[featureKey];
        isAdding = false;
      } else {
        updated[featureKey] = {
          _id: feature._id,
          name: feature.name,
          cost: feature.cost,
          hours: feature.hours,
        };
      }

      const selectedKeys = Object.keys(updated).filter(key => key.startsWith(selectedWithFeatures.value + '-'));
      setSelectedFeaturesKeys(selectedKeys);
      setButtonDisabled(selectedKeys.length === 0);

      return updated;
    });
  };

  useEffect(() => {
    if (prevSelectedWithFeatures && prevSelectedWithFeatures.features?.length > 0) {
      onFeatureChange((prev) => {
        const updated = { ...prev };
        const prefix = `${prevSelectedWithFeatures.value}-`;
        Object.keys(updated).forEach((key) => {
          if (key.startsWith(prefix)) {
            delete updated[key];
          }
        });
        return updated;
      });
    }
  }, [selectedWithFeatures, onFeatureChange]);

  useEffect(() => {
    if (isSingleSelect) {
      if (prevValue.length > 0 && value.length > 0 && prevValue[0] !== value[0]) {
        const previousOption = options.find((opt) => opt.value === prevValue[0]);
        if (previousOption && previousOption.features?.length > 0) {
          onFeatureChange((prev) => {
            const updated = { ...prev };
            const prefix = `${previousOption.value}-`;
            Object.keys(updated).forEach((key) => {
              if (key.startsWith(prefix)) {
                delete updated[key];
              }
            });
            return updated;
          });
        }
      }
    }
    setPrevValue(value);
  }, [value, options, isSingleSelect, onFeatureChange]);

  useEffect(() => {
    const activeOptionWithFeatures = options.find(
      (opt) => value.includes(opt.value) && opt.features?.length > 0
    );
    setSelectedWithFeatures(activeOptionWithFeatures || null);
    setShowOptions(activeOptionWithFeatures || null);

    if (activeOptionWithFeatures) {
      const prefix = `${activeOptionWithFeatures.value}-`;
      const selectedKeys = Object.keys(selectedFeatures).filter(key => key.startsWith(prefix));
      setSelectedFeaturesKeys(selectedKeys);
      setButtonDisabled(selectedKeys.length === 0);
    } else {
      setSelectedFeaturesKeys([]);
      setButtonDisabled(false);
    }
  }, [value, options, selectedFeatures]);

  const optionRef = useRef(null);

  useEffect(() => {
    if (optionRef.current) {
      const children = optionRef.current.querySelectorAll('.col-6, .col-sm-4, .col-md-3, .col-lg-4');
      const rows = new Set();
      children.forEach((child) => {
        rows.add(child.offsetTop);
      });
    }
  }, [mainOptions, value]);

  useEffect(() => {
    const tooltipTriggerList = document.querySelectorAll('.custom-tooltip[data-bs-toggle="tooltip"]');
    tooltipTriggerList.forEach((tooltipTriggerEl) => {
      new Tooltip(tooltipTriggerEl, {
        trigger: 'hover',
        placement: 'top',
        container: 'body',
        boundary: 'window',
        customClass: 'dark-square-tooltip',
      });
    });

    return () => {
      tooltipTriggerList.forEach((tooltipTriggerEl) => {
        const tooltipInstance = Tooltip.getInstance(tooltipTriggerEl);
        if (tooltipInstance) tooltipInstance.dispose();
      });
    };
  }, [options]);
  useEffect(() => {
    const tooltipTriggerList = document.querySelectorAll('.custom-tooltip[data-bs-toggle="tooltip"]');
    tooltipTriggerList.forEach((tooltipTriggerEl) => {
      new Tooltip(tooltipTriggerEl, {
        trigger: 'hover',
        placement: 'top',
        container: 'body',
        boundary: 'window',
        customClass: 'dark-square-tooltip',
      });
    });

    return () => {
      tooltipTriggerList.forEach((tooltipTriggerEl) => {
        const tooltipInstance = Tooltip.getInstance(tooltipTriggerEl);
        if (tooltipInstance) tooltipInstance.dispose();
      });
    };
  }, [featureOptions]);


  return (
    <>
      <div className="mb-4">
        <div className="main-options-section mb-4" style={{ height: 'auto' }} ref={optionRef}>
          <div
            className="custom-label mb-2 mt-3"
            style={{
              fontSize: 'clamp(16px, 3.5vw, 18px)',
              color: '#0A1744',
              textAlign: 'center',
              marginBottom: '20px',
              fontSize: '23px',
            }}
          >
            {label}
          </div>
          <div className="row g-3 g-md-3">
            {mainOptions.map((opt, index) => (
              <div className="col-6 col-md-4" key={opt.value}>
                <button
                  type="button"
                  className={`btn w-100 fw-medium custom-btn  ${value.includes(opt.value) ? 'custom-selected' : 'custom-unselected'}`}
                  style={{
                    height: 'clamp(60px, 10vw, 60px)',
                    borderRadius: '8px',
                    border: value.includes(opt.value) ? '2px solid #192392' : '1px solid #e8e8e8',
                    backgroundColor: value.includes(opt.value) ? '#F1FCFF' : '#fff',
                    transition: 'all 0.2s ease',
                    boxShadow: value.includes(opt.value)
                      ? '0 2px 8px rgba(255, 168, 0, 0.15)'
                      : '0 1px 3px rgba(0,0,0,0.08)',
                    transform: value.includes(opt.value) ? 'translateY(-1px)' : 'translateY(0)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: '8px 6px',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                  onClick={() => handleSelect(opt.value, index)}
                >
                  <i
                    className="bi bi-info-circle custom-tooltip"
                    style={{
                      position: 'absolute',
                      top: '2px',
                      right: '3px',
                      fontSize: '14px',
                      color: '#999',
                      cursor: 'pointer',
                      zIndex: 1,
                    }}
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    title={opt.description || 'No description available'}
                  ></i>
                  {value.includes(opt.value) && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '0',
                        left: '0',
                        right: '0',
                        height: '3px',
                      }}
                    />
                  )}
                  <div
                    className="d-flex flex-column align-items-center justify-content-center px-3"
                    style={{ height: '100%' }}
                  >
                    <span
                      className="btn-label"
                      style={{
                        fontSize: 'clamp(11px, 2vw, 16px)',
                        fontWeight: '400',
                        color: value.includes(opt.value) ? '#0A1744' : '#555',
                        textAlign: 'center',
                        lineHeight: '1.2',
                        marginBottom: value.includes(opt.value) ? '4px' : '0',
                        letterSpacing: '0.7px',
                        fontWeight: '450',
                      }}
                    >
                      {opt.label}
                    </span>
                  </div>
                </button>
              </div>
            ))}

          </div>
        </div>

        {selectedWithFeatures?.features?.length > 0 && (
          <div ref={featuresRef} className="features-section">
            <div
              className="custom-label mb-2 mt-3 fw-bold"
              style={{
                fontSize: 'clamp(13px, 2.5vw, 15px)',
                color: '#666',
                textAlign: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                marginBottom: '15px',
                flexWrap: 'wrap',
              }}
            >
              <span
                style={{
                  fontSize: 'clamp(14px, 2.8vw, 16px)',
                  color: '#FFA800',
                  borderRadius: '50%',
                  width: 'clamp(24px, 4.5vw, 28px)',
                  height: 'clamp(24px, 4.5vw, 28px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              ></span>
              <span className='mt-0 mb-0'
                style={{ flex: '1 1 auto', minWidth: '180px', color: 'black', fontSize: '23px' }}
              >
                Features for {selectedWithFeatures.label}
              </span>
            </div>
            <div style={{ padding: '10px 0' }}>
              <div className="row g-2 g-md-3">
                {featureOptions.map((opt) => {
                  if (selectedWithFeatures._id === opt.id) {
                    const feature = selectedWithFeatures.features.find(
                      (f) => f.name.toLowerCase().replace(/\s+/g, '-') === opt.value
                    );
                    const featureKey = `${selectedWithFeatures.value}-${feature.name.toLowerCase().replace(/\s+/g, '-')}`;
                    const isFeatureSelected = selectedFeatures[featureKey];
                    return (
                      <div className="col-6 col-sm-4 col-md-3 col-lg-4" key={opt.value}>
                        <button
                          type="button"
                          className={`btn w-100 fw-medium custom-btn ${isFeatureSelected ? 'custom-selected' : 'custom-unselected'}`}
                          style={{
                            height: 'clamp(60px, 8vw, 60px)',
                            fontSize: 'clamp(10px, 1.8vw, 12px)',
                            borderRadius: '6px',
                            border: isFeatureSelected ? '2px solid #FFA800' : '1px solid #e8e8e8',
                            backgroundColor: isFeatureSelected ? '#FFF8E1' : '#fff',
                            transition: 'all 0.2s ease',
                            boxShadow: isFeatureSelected
                              ? '0 2px 6px rgba(255, 168, 0, 0.15)'
                              : '0 1px 2px rgba(0,0,0,0.06)',
                            transform: isFeatureSelected ? 'translateY(-1px)' : 'translateY(0)',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            padding: '6px 4px',
                            position: 'relative',
                            overflow: 'hidden',
                          }}
                          onClick={() => handleFeatureSelect(opt)}
                        >
                          <i
                            className="bi bi-info-circle custom-tooltip"
                            style={{
                              position: 'absolute',
                              top: '2px',
                              right: '3px',
                              fontSize: '14px',
                              color: '#999',
                              cursor: 'pointer',
                              zIndex: 1,
                            }}
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            title={opt.description || 'No description available'}
                          ></i>
                          {value.includes(opt.value) && (
                            <div
                              style={{
                                position: 'absolute',
                                top: '0',
                                left: '0',
                                right: '0',
                                height: '3px',
                              }}
                            />
                          )}
                          <div
                            className="d-flex flex-column align-items-center justify-content-center px-3"
                            style={{ height: '100%', gap: '6px' }}
                          >
                            <span
                              className="btn-label"
                              style={{
                                fontSize: 'clamp(10px, 1.8vw, 16px)',
                                fontWeight: '450',
                                color: isFeatureSelected ? '#0A1744' : '#555',
                                textAlign: 'center',
                                lineHeight: '1.2',
                                letterSpacing: '0.7px',
                              }}
                            >
                              {opt.label}
                            </span>
                          </div>
                        </button>
                      </div>
                    );
                  }
                  return null;
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default OptionSelector;