import React, { useState, useEffect } from "react";
import { Accordion, Badge, Spinner, Form } from "react-bootstrap";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useSearchParams } from "react-router-dom";
import { GetFaqs } from "../pages/api/Allapi";

const FaqPreview = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [faqs, setFaqs] = useState([]);
  const [filterUrl, setFilterUrl] = useState(searchParams.get("pageUrl") || "");
  const [inputUrl, setInputUrl] = useState(searchParams.get("pageUrl") || "");
  const [loading, setLoading] = useState(false);

  const fetchFaqs = async (url = "") => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: 100 });
      if (url) params.append("pageUrl", url);
      const res = await axios.get(`${GetFaqs}?${params}`);
      setFaqs(res.data.response || []);
    } catch {
      toast.error("Failed to fetch FAQs", { autoClose: 2000 });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchFaqs(filterUrl); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setFilterUrl(inputUrl);
    setSearchParams(inputUrl ? { pageUrl: inputUrl } : {});
    fetchFaqs(inputUrl);
  };

  const activeFaqs = faqs.filter((f) => f.isActive);

  return (
    <>
      <div className="container-fluid py-md-4 border_shadow">
        <div className="row">
          <div className="col-12 d-flex justify-content-between align-items-center flex-wrap gap-2">
            <div>
              <h5 className="fw-semibold mb-0">FAQ Preview</h5>
              <small className="text-muted">This is how FAQs will appear on the landing site</small>
            </div>
            <div className="d-flex align-items-center gap-2">
              <Form onSubmit={handleSearch} className="d-flex gap-1">
                <Form.Control
                  size="sm"
                  type="text"
                  placeholder="Enter page URL..."
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  style={{ width: "220px" }}
                />
                <button type="submit" className="btn btn-sm btn-outline-secondary">Preview</button>
              </Form>
              <button
                className="buttons-rounded py-1 rounded px-2 small border-0 text-white fw-light dashboard-buttons backgroundColor"
                onClick={() => navigate(`/faqs${filterUrl ? `?pageUrl=${encodeURIComponent(filterUrl)}` : ''}`)}
              >
                ← Back to FAQs
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid p-4" style={{ maxWidth: "860px" }}>
        <div className="d-flex align-items-center gap-2 mb-3">
          {filterUrl && <Badge bg="warning" text="dark">{filterUrl}</Badge>}
          <Badge bg="success">{activeFaqs.length} active FAQ{activeFaqs.length !== 1 ? "s" : ""}</Badge>
        </div>

        {loading ? (
          <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "200px" }}>
            <Spinner animation="border" variant="warning" />
            <span className="ms-2">Loading preview...</span>
          </div>
        ) : activeFaqs.length === 0 ? (
          <div className="text-center text-muted py-5">
            <p className="mb-2">No active FAQs {filterUrl ? `for "${filterUrl}"` : "found"}.</p>
            <span className="text-warning" style={{ cursor: "pointer" }} onClick={() => navigate("/faqs")}>
              Go add some FAQs →
            </span>
          </div>
        ) : (
          <>
            <div className="mb-3 pb-2 border-bottom">
              <h4 className="fw-bold mb-0">Frequently Asked Questions</h4>
              <small className="text-muted">Simulated view — only active FAQs are shown</small>
            </div>
            <Accordion>
              {activeFaqs.map((faq, i) => (
                <Accordion.Item eventKey={String(i)} key={faq._id}>
                  <Accordion.Header>
                    <span>
                      {faq.subheading && <span className="d-block small text-muted fw-normal">{faq.subheading}</span>}
                      <span className="fw-semibold">{faq.question}</span>
                    </span>
                  </Accordion.Header>
                  <Accordion.Body className="text-muted">{faq.answer}</Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          </>
        )}
      </div>
    </>
  );
};

export default FaqPreview;
