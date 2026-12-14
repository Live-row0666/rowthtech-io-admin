import React from "react";

const SubmitButton = ({ isSubmitting }) => (
  <button
    type="submit"
    aria-label="Submit contact form"
    disabled={isSubmitting}
    className="d-flex align-items-center justify-content-between w-100 submit-btn border-0 py-md-3 py-2 mt-md-2 mt-0 mb-0 btn btn-primary"
    style={{ backgroundColor: "#00041C", opacity: isSubmitting ? 0.8 : 1 }}
  >
    <span className="btn-text fw-bold ps-2" style={{ pointerEvents: "none" }}>
      {isSubmitting ? "Submitting..." : "Submit Now"}
    </span>
    <div className="arrow-box" style={{ pointerEvents: "none" }}>
      {isSubmitting ? (
        <span
          className="spinner-border spinner-border-sm"
          role="status"
          aria-hidden="true"
          style={{ width: "18px", height: "18px" }}
        />
      ) : (
        <>
          <span className="arrow arrow1">➝</span>
          <span className="arrow arrow2">➝</span>
        </>
      )}
    </div>
  </button>
);

export default SubmitButton;
