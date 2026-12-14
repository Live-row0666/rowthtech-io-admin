import React, { useState, useEffect, useRef } from "react";
import { CiEdit } from "react-icons/ci";
import { MdDelete, MdAdd } from "react-icons/md";
import { MdExpandMore, MdExpandLess } from "react-icons/md";
import { Button, Modal, Form, Spinner, Dropdown, Row, Col } from "react-bootstrap";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { editorHeadingConfig } from "../ckeditor/editorConfig";
import {
  GetFaqs,
  PostFaq,
  PutFaq,
  DeleteFaq,
  ToggleStatusFaq,
  GetFaqCategories,
  PostFaqCategory,
} from "../pages/api/Allapi";
import { Pagination } from "@mui/material";

// Replace emptyForm

const getEmptyForm = () => ({
  heading: "Frequently Asked Questions",
  subheading: "",
  pageUrl: "",
  category: "",
  isActive: true,
  order: 0,

  faqs: [
    {
      question: "",
      answer: "",
    },
  ],
});
const emptyCatForm = { name: "", description: "" };

// Returns an array like [1, 2, 3, "...", 8] for smart pagination display
function getPageNumbers(current, total) {
  const delta = 1; // how many neighbors to show around current page
  const range = [];

  for (let i = 1; i <= total; i++) {
    if (
      i === 1 ||
      i === total ||
      (i >= current - delta && i <= current + delta)
    ) {
      range.push(i);
    }
  }

  const withDots = [];
  let prev = null;
  for (const page of range) {
    if (prev !== null && page - prev > 1) {
      withDots.push("...");
    }
    withDots.push(page);
    prev = page;
  }

  return withDots;
}

const Faq = () => {
  const navigate = useNavigate();
  const [faqs, setFaqs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filterUrl, setFilterUrl] = useState("");
  const [appliedUrl, setAppliedUrl] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [current, setCurrent] = useState(getEmptyForm());
  const [resetKey, setResetKey] = useState(0);
  const [errors, setErrors] = useState({});
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [savingAction, setSavingAction] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(null);
  const [faqCategories, setFaqCategories] = useState([]);
  const [catSearch, setCatSearch] = useState("");
  const [catDropdownOpen, setCatDropdownOpen] = useState(false);
  const catDropdownRef = useRef(null);
  const [showCatModal, setShowCatModal] = useState(false);
  const [newCat, setNewCat] = useState(emptyCatForm);
  const [catErrors, setCatErrors] = useState({});
  const [isSavingCat, setIsSavingCat] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const LIMIT = 15;

  const fetchFaqCategories = async () => {
    try {
      const res = await axios.get(GetFaqCategories);
      setFaqCategories(res.data.response || []);
    } catch {
      toast.error("Failed to fetch FAQ categories", { autoClose: 2000 });
    }
  };

  // debug: track modal visibility changes
  useEffect(() => {
    try {
      console.log("showModal changed:", showModal);
    } catch (e) {
      // ignore
    }
  }, [showModal]);

  const fetchFaqs = async (url = "", category = "", page = 1) => {
    setFetchLoading(true);
    try {
      const params = new URLSearchParams({ limit: LIMIT, page });
      if (url) params.append("pageUrl", url);
      if (category) params.append("category", category);
      const res = await axios.get(`${GetFaqs}?${params}`);
      setFaqs(res.data.response || []);
      setCategories(res.data.categories || []);
      setTotalPages(Number(res.data.totalPages) || 1);
      setTotalItems(Number(res.data.totalItems) || 0);
      setCurrentPage(Number(res.data.currentPage) || Number(page));
    } catch {
      toast.error("Failed to fetch FAQs", { autoClose: 2000 });
    } finally {
      setFetchLoading(false);
    }
  };

  useEffect(() => {
    fetchFaqs();
    fetchFaqCategories();
  }, []);

  // close cat dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (catDropdownRef.current && !catDropdownRef.current.contains(e.target))
        setCatDropdownOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Replace validate function

  const validate = (data) => {
    const errs = {};

    if (!data.pageUrl?.trim()) {
      errs.pageUrl = "Page URL is required.";
    }

    data.faqs.forEach((faq, index) => {
      if (!faq.question?.trim() || faq.question.trim().length < 5) {
        errs[`question_${index}`] = "Question must be at least 5 characters.";
      }

      if (!faq.answer?.trim() || faq.answer.trim().length < 5) {
        errs[`answer_${index}`] = "Answer must be at least 5 characters.";
      }
    });

    return errs;
  };

  const handleAdd = () => {
    setModalType("Add");
    setCurrent({ ...getEmptyForm(), pageUrl: filterUrl || "" });
    setErrors({});
    setResetKey((prev) => prev + 1);
    setShowModal(true);
  };

  // Replace handleEdit

  const handleEdit = (item) => {
    setModalType("Edit");
    setCurrent({
      ...item,
      faqs: item.faqs?.length
        ? item.faqs
        : [{ question: item.question || "", answer: item.answer || "" }],
    });
    setErrors({});
    setResetKey((prev) => prev + 1);
    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const updated = {
      ...current,
      [name]: type === "checkbox" ? checked : value,
    };
    setCurrent(updated);

    if (errors[name] && String(value).trim().length >= 1) {
      setErrors((prev) => {
        const newErrs = { ...prev };
        delete newErrs[name];
        return newErrs;
      });
    }
  };

  const closeFaqModal = () => {
    setShowModal(false);
    setCurrent(getEmptyForm());
    setErrors({});
    setCatSearch("");
    setResetKey((prev) => prev + 1);
  };

  const handleSave = async (addAnother = false) => {
    const validationErrors = validate(current);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSavingAction(addAnother ? "addAnother" : "exit");
    setIsSaving(true);

    const payload = {
      heading: current.heading,
      subheading: current.subheading,
      pageUrl: current.pageUrl,
      category: current.category,
      isActive: current.isActive,
      order: current.order,
      faqs: current.faqs,
    };

    try {
      if (modalType === "Add") {
        const response = await axios.post(PostFaq, payload);
        toast.success("FAQ created successfully", { autoClose: 2000 });
        if (addAnother) {
          setCurrent(getEmptyForm());
          setErrors({});
          setCatSearch("");
          setResetKey((prev) => prev + 1);
        } else {
          closeFaqModal();
        }
        fetchFaqs(filterUrl); // refresh in background, don't await
      } else {
        const response = await axios.put(`${PutFaq}/${current._id}`, payload);
        toast.success("FAQ updated successfully", { autoClose: 2000 });
        closeFaqModal();
        fetchFaqs(filterUrl); // refresh in background
      }
    } catch (error) {
      const msg = error?.response?.data?.message || "Error saving FAQ";
      toast.error(msg, { autoClose: 4000 });
    } finally {
      setIsSaving(false);
      setSavingAction(null);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await axios.delete(`${DeleteFaq}/${deleteId}`);
      setShowDeleteModal(false);
      toast.success("FAQ deleted", { autoClose: 2000 });
      fetchFaqs(appliedUrl, filterCategory, currentPage);
    } catch (error) {
      const msg = error?.response?.data?.message || "Error deleting FAQ";
      toast.error(msg, { autoClose: 4000 });
    } finally {
      setIsDeleting(false);
    }
  };

  const handleToggleStatus = async (item) => {
    try {
      await axios.patch(`${ToggleStatusFaq}/${item._id}/status`, {
        isActive: !item.isActive,
      });
      setFaqs(
        faqs?.map((f) =>
          f._id === item._id ? { ...f, isActive: !f.isActive } : f,
        ),
      );
      toast.success(`FAQ ${!item.isActive ? "activated" : "deactivated"}`, {
        autoClose: 2000,
      });
    } catch (error) {
      const msg = error?.response?.data?.message || "Error updating status";
      toast.error(msg, { autoClose: 4000 });
    }
  };

  const handleFilterSearch = (e) => {
    e.preventDefault();
    setAppliedUrl(filterUrl);
    setFilterCategory("");
    setCurrentPage(1);
    fetchFaqs(filterUrl, "", 1);
  };

  const validateCatName = (name) => {
    const words = name.trim().split(/\s+/);
    if (words.length > 2) return "Max 2 words allowed.";
    for (const word of words) {
      if (word.length > 12) return `"${word}" exceeds 12 characters.`;
    }
    return null;
  };

  const handleSaveCat = async () => {
    const nameErr = validateCatName(newCat.name || "");
    if (!newCat.name?.trim() || newCat.name.trim().length < 2) {
      setCatErrors({ name: "Name must be at least 2 characters." });
      return;
    }
    if (nameErr) {
      setCatErrors({ name: nameErr });
      return;
    }
    setIsSavingCat(true);
    try {
      const res = await axios.post(PostFaqCategory, newCat);
      if (res.status === 202) {
        toast.warn("Category already exists — it has been selected.", {
          autoClose: 3000,
        });
      } else {
        toast.success("Category created", { autoClose: 2000 });
      }
      const created = res.data.faqCategory;
      await fetchFaqCategories();
      setCurrent((prev) => ({ ...prev, category: created.name }));
      setShowCatModal(false);
    } catch (error) {
      const msg = error?.response?.data?.message || "Error creating category";
      toast.error(msg, { autoClose: 4000 });
    } finally {
      setIsSavingCat(false);
    }
  };

  // Add these handlers inside component

  const handleFaqChange = (index, field, value) => {
    const updatedFaqs = current.faqs.map((f, i) =>
      i === index ? { ...f, [field]: value } : f
    );

    const updatedCurrent = {
      ...current,
      faqs: updatedFaqs,
    };

    setCurrent(updatedCurrent);

    const errKey = `${field}_${index}`;
    const cleanVal = String(value || "").replace(/<[^>]*>/g, "").trim();
    if (errors[errKey] && cleanVal.length >= 1) {
      setErrors((prev) => {
        const newErrs = { ...prev };
        delete newErrs[errKey];
        return newErrs;
      });
    }
  };

  const addFaqField = () => {
    setCurrent((prev) => ({
      
      ...prev,
      faqs: [
        ...prev.faqs,
        {
          question: "",
          answer: "",
        },
      ],
    }));
  };

  const removeFaqField = (index) => {
    const updatedFaqs = current.faqs.filter((_, i) => i !== index);

    setCurrent({
      ...current,
      faqs: updatedFaqs,
    });
  };

  const truncate = (text, len) =>
    text?.length > len ? text.substring(0, len) + "..." : text;

  const displayedFaqs = faqs;

  return (
    <>
      {/* Header */}
      <div className="container-fluid py-md-4 border_shadow">
        <div className="row">
          <div className="col-12 d-flex justify-content-between align-items-center flex-wrap gap-2">
            <div>
              <h5 className="fw-semibold mb-0">FAQs</h5>
              <small className="text-muted">
                Manage frequently asked questions for different pages
              </small>
            </div>
            <div className="d-flex align-items-center gap-2">
              <Form onSubmit={handleFilterSearch} className="d-flex gap-1">
                <Form.Control
                  size="sm"
                  type="text"
                  placeholder="Filter by page URL..."
                  value={filterUrl}
                  onChange={(e) => setFilterUrl(e.target.value)}
                  style={{ width: "220px" }}
                />
                <button
                  type="submit"
                  className="btn btn-sm btn-outline-secondary"
                >
                  Go
                </button>
                {filterUrl && (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => {
                      setFilterUrl("");
                      setAppliedUrl("");
                      setFilterCategory("");
                      setCurrentPage(1);
                      fetchFaqs("", "", 1);
                    }}
                  >
                    ✕
                  </button>
                )}
              </Form>
              {appliedUrl && categories.length > 0 && (
                <Form.Select
                  size="sm"
                  value={filterCategory}
                  onChange={(e) => {
                    setFilterCategory(e.target.value);
                    setCurrentPage(1);
                    fetchFaqs(appliedUrl, e.target.value, 1);
                  }}
                  style={{ width: "160px" }}
                >
                  <option value="">All Categories</option>
                  {categories?.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </Form.Select>
              )}
              {/* <button
                style={{ background: '#fff', border: '1px solid #f9a004', color: '#f9a004' }}
                onClick={() => navigate(`/faq-preview${filterUrl ? `?pageUrl=${encodeURIComponent(filterUrl)}` : ''}`)}
              >
                👁 Preview
              </button> */}
              <button
                className="buttons-rounded py-1 rounded px-2 small border-0 text-white fw-light dashboard-buttons backgroundColor"
                onClick={handleAdd}
              >
                &#x2b; Add FAQ
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="container-fluid px-3 pb-3">
        {fetchLoading ? (
          <div
            className="d-flex justify-content-center align-items-center"
            style={{ minHeight: "200px" }}
          >
            <Spinner animation="border" variant="warning" />
            <span className="ms-2">Loading FAQs...</span>
          </div>
        ) : (<>
          <div style={{ height: "80vh", overflowY: "auto" }}>
            <table
              className="table mb-0"
              style={{ borderCollapse: "collapse" }}
            >
              <thead
                style={{
                  position: "sticky",
                  top: 0,
                  background: "#fff",
                  zIndex: 1,
                }}
              >
                <tr style={{ borderBottom: "1px solid #e9ecef" }}>
                  <th
                    className="text-muted fw-normal small py-3 ps-2"
                    style={{ width: "25%" }}
                  >
                    Heading
                  </th>
                  <th
                    className="text-muted fw-normal small py-3 ps-2"
                    style={{ width: "25%" }}
                  >
                    Subheading
                  </th>
                  <th
                    className="text-muted fw-normal small py-3"
                    style={{ width: "35%" }}
                  >
                    Question
                  </th>
                  <th className="text-muted fw-normal small py-3">Page URL</th>
                  <th className="text-muted fw-normal small py-3">Category</th>
                  <th className="text-muted fw-normal small py-3">Status</th>
                  <th className="py-3" style={{ width: "48px" }}></th>
                </tr>
              </thead>
              <tbody>
                {faqs?.map((faq, index) => (
                  <tr
                    key={faq._id}
                    style={{ borderBottom: "1px solid #f0f0f0" }}
                  >
                    <td className="py-3 ps-2">
                      <div
                        className="fw-semibold small"
                        style={{ color: "#1a1a1a" }}
                      >
                        {truncate(faq.heading, 50) || "—"}
                      </div>
                    </td>
                    <td className="py-3 ps-2">
                      <div
                        className="fw-semibold small"
                        style={{ color: "#1a1a1a" }}
                      >
                        {truncate(faq.subheading, 50) || "—"}
                      </div>
                    </td>
                    <td className="py-3">
                      <div
                        className="fw-semibold small"
                        style={{ cursor: "pointer", color: "#1a1a1a" }}
                        onClick={() =>
                          setPreviewOpen(
                            previewOpen === faq._id ? null : faq._id,
                          )
                        }
                      >
                        {truncate(faq.question, 70)}
                        {previewOpen === faq._id ? (
                          <MdExpandLess className="ms-1 text-warning" />
                        ) : (
                          <MdExpandMore className="ms-1 text-muted" />
                        )}
                      </div>
                      {previewOpen === faq._id && (
                        <div
                          className="mt-2 p-2 rounded small text-muted"
                          style={{
                            background: "#fffbf0",
                            border: "1px solid #f9a00430",
                          }}
                        >
                          {faq.answer}
                        </div>
                      )}
                    </td>
                    <td className="py-3 small text-muted">
                      {faq.pageUrl || "—"}
                    </td>
                    <td className="py-3 small text-muted">
                      {faq.category || "—"}
                    </td>
                    <td className="py-3">
                      <Form.Check
                        type="switch"
                        id={`active-${faq._id}`}
                        checked={faq.isActive}
                        onChange={() => handleToggleStatus(faq)}
                      />
                    </td>
                    <td className="py-3">
                      <Dropdown align="end">
                        <Dropdown.Toggle
                          as="button"
                          className="btn btn-sm btn-light border-0 px-2 py-0"
                          style={{ background: "transparent" }}
                        >
                          <span
                            style={{
                              fontSize: "18px",
                              letterSpacing: "2px",
                              color: "#888",
                            }}
                          >
                            ···
                          </span>
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item onClick={() => handleEdit(faq)}>
                            <CiEdit className="me-2" /> Edit
                          </Dropdown.Item>
                          <Dropdown.Item
                            className="text-danger"
                            onClick={() => {
                              setDeleteId(faq._id);
                              setShowDeleteModal(true);
                            }}
                          >
                            <MdDelete className="me-2" /> Delete
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </td>
                  </tr>
                ))}
                {faqs.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center text-muted py-5">
                      No FAQs found.{" "}
                      {filterCategory && (
                        <span>Try clearing the category filter or </span>
                      )}
                      <span
                        className="text-warning"
                        style={{ cursor: "pointer" }}
                        onClick={handleAdd}
                      >
                        Add one now.
                      </span>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {!fetchLoading && totalPages > 1 && (
            <Row className="mx-auto mx-sm-0 pb-3">
              <Col xs={12} className="d-flex justify-content-end">
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={(event, value) => {
                    setCurrentPage(value);
                    fetchFaqs(appliedUrl, filterCategory, value);
                  }}
                  color="warning"
                />
              </Col>
            </Row>
          )}
        </>
        )}
      </div>


      {/* Add/Edit Modal */}
      <Modal show={showModal} onHide={closeFaqModal} size="lg" animation={false}>
        <Modal.Header closeButton>
          <Modal.Title>{modalType} FAQ</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>
                Page URL <sup className="text-danger">*</sup>
              </Form.Label>
              <Form.Control
                type="text"
                name="pageUrl"
                value={current.pageUrl}
                placeholder="e.g. /healthcare, /services, /pricing"
                onChange={handleChange}
                isInvalid={!!errors.pageUrl}
              />
              <Form.Control.Feedback type="invalid">
                {errors.pageUrl}
              </Form.Control.Feedback>
              <Form.Text className="text-muted">
                The page this FAQ will appear on
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Heading</Form.Label>
              <Form.Control
                type="text"
                name="heading"
                value={current.heading || ""}
                placeholder="e.g. Frequently Asked Questions"
                onChange={handleChange}
              />
              <Form.Text className="text-muted">
                Optional heading for grouping or display on the site
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Subheading</Form.Label>
              <Form.Control
                type="text"
                name="subheading"
                value={current.subheading || ""}
                placeholder="e.g. Frequently Asked Questions"
                onChange={handleChange}
              />
              <Form.Text className="text-muted">
                Optional subheading for grouping or display on the site
              </Form.Text>
            </Form.Group>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h6 className="fw-bold mb-0">FAQs</h6>
                <small className="text-muted">Add questions and answers for this page</small>
              </div>

              <div>
                <span
                  className="badge bg-warning text-dark"
                  style={{
                    fontSize: "12px",
                    padding: "7px 10px",
                    borderRadius: "8px",
                  }}
                >
                  {current.faqs.length} Added
                </span>
              </div>
            </div>

            {current.faqs?.map((faq, index) => (
              <div
                key={index}
                className="border rounded-4 p-3 mb-3"
                style={{
                  background: "#fff",
                  border: "1px solid #ececec",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.03)",
                }}
              >
                {/* TOP HEADER */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <div
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        background: "#fff3cd",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: "600",
                        color: "#856404",
                        fontSize: "14px",
                      }}
                    >
                      {index + 1}
                    </div>

                    <div>
                      <h6 className="mb-0 fw-semibold">FAQ #{index + 1}</h6>

                      <small className="text-muted">
                        Add question and answer
                      </small>
                    </div>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="d-flex gap-2">
                    {/* ADD */}
                    {index === current.faqs.length - 1 && (
                      <Button
                        variant="warning"
                        size="sm"
                        onClick={addFaqField}
                        style={{
                          borderRadius: "10px",
                          fontWeight: 600,
                          padding: "6px 14px",
                          color: "#fff",
                        }}
                      >
                        + Add
                      </Button>
                    )}

                    {/* REMOVE */}
                    {current.faqs.length > 1 && (
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => removeFaqField(index)}
                        style={{
                          borderRadius: "10px",
                          padding: "6px 14px",
                          fontWeight: 500,
                        }}
                      >
                        Remove
                      </Button>
                    )}
                  </div>
                </div>

                {/* QUESTION */}
                <Form.Group className="mb-3">
                  <Form.Label
                    className="fw-semibold mb-2"
                    style={{
                      fontSize: "14px",
                    }}
                  >
                    Question <sup className="text-danger">*</sup>
                  </Form.Label>

                  <Form.Control
                    type="text"
                    placeholder="Example: What services do you offer?"
                    value={faq.question}
                    onChange={(e) =>
                      handleFaqChange(index, "question", e.target.value)
                    }
                    isInvalid={!!errors[`question_${index}`]}
                    style={{
                      borderRadius: "12px",
                      padding: "12px 14px",
                      fontSize: "14px",
                      border: "1px solid #dee2e6",
                    }}
                  />

                  <Form.Control.Feedback type="invalid">
                    {errors[`question_${index}`]}
                  </Form.Control.Feedback>
                </Form.Group>

                {/* ANSWER */}
                <Form.Group>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <Form.Label
                      className="fw-semibold mb-0"
                      style={{
                        fontSize: "14px",
                      }}
                    >
                      Answer <sup className="text-danger">*</sup>
                    </Form.Label>

                    <small className="text-muted">
                      You can paste website links here
                    </small>
                  </div>

                  <div style={{ border: !!errors[`answer_${index}`] ? "2px solid #dc3545" : "1px solid #dee2e6", borderRadius: "12px", overflow: "hidden" }}>
                    <CKEditor
                      key={`ckeditor-${resetKey}-${index}`}
                      editor={ClassicEditor}
                      data={faq.answer || ""}
                      onChange={(event, editor) => {
                        const data = editor.getData();
                        handleFaqChange(index, "answer", data);
                      }}
                      config={{
                        heading: editorHeadingConfig,
                        toolbar: [
                          "heading", "|",
                          "bold", "italic", "link",
                          "bulletedList", "numberedList", "|",
                          "blockQuote", "undo", "redo",
                        ],
                      }}
                    />
                  </div>

                  {errors[`answer_${index}`] && (
                    <div style={{ color: "#dc3545", fontSize: "14px", marginTop: "5px" }}>
                      {errors[`answer_${index}`]}
                    </div>
                  )}

                  <div className="mt-2">
                    <small className="text-muted">
                      Rich text editor with support for links, lists, and formatting
                    </small>
                  </div>
                </Form.Group>
              </div>
            ))}
            <div className="row">
              <div className="col-md-4">
                <Form.Group className="mb-3">
                  <Form.Label>Category</Form.Label>
                  <div
                    className="d-flex gap-1"
                    ref={catDropdownRef}
                    style={{ position: "relative" }}
                  >
                    <div style={{ flex: 1, position: "relative" }}>
                      <Form.Control
                        size="sm"
                        type="text"
                        placeholder="Search category..."
                        value={catSearch || current.category}
                        onFocus={() => {
                          setCatSearch("");
                          setCatDropdownOpen(true);
                        }}
                        onChange={(e) => {
                          setCatSearch(e.target.value);
                          setCatDropdownOpen(true);
                        }}
                        autoComplete="off"
                      />
                      {catDropdownOpen && (
                        <div
                          style={{
                            position: "absolute",
                            top: "100%",
                            left: 0,
                            right: 0,
                            background: "#fff",
                            border: "1px solid #dee2e6",
                            borderRadius: "4px",
                            zIndex: 1050,
                            maxHeight: "180px",
                            overflowY: "auto",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                          }}
                        >
                          {faqCategories
                            .filter((c) =>
                              c.name
                                .toLowerCase()
                                .includes((catSearch || "").toLowerCase()),
                            )
                            ?.map((c) => (
                              <div
                                key={c._id}
                                style={{
                                  padding: "7px 12px",
                                  cursor: "pointer",
                                  fontSize: "13px",
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                                className="dropdown-item-hover"
                                onMouseDown={() => {
                                  setCurrent((prev) => ({
                                    ...prev,
                                    category: c.name,
                                  }));
                                  setCatSearch("");
                                  setCatDropdownOpen(false);
                                }}
                              >
                                <span>{c.name}</span>
                                {c.usageCount > 0 && (
                                  <span
                                    className="text-muted"
                                    style={{ fontSize: "10px" }}
                                  >
                                    {c.usageCount} uses
                                  </span>
                                )}
                              </div>
                            ))}
                          {faqCategories.filter((c) =>
                            c.name
                              .toLowerCase()
                              .includes((catSearch || "").toLowerCase()),
                          ).length === 0 && (
                              <div
                                style={{
                                  padding: "7px 12px",
                                  fontSize: "13px",
                                  color: "#999",
                                }}
                              >
                                No match found
                              </div>
                            )}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      className="btn btn-outline-warning"
                      onClick={() => {
                        setNewCat(emptyCatForm);
                        setCatErrors({});
                        setShowCatModal(true);
                      }}
                      title="Create new category"
                      style={{ width: "38px", padding: "0", flexShrink: 0 }}
                    >
                      <MdAdd size={20} />
                    </button>
                  </div>
                  <Form.Text className="text-muted">
                    Max 4 categories per page
                  </Form.Text>
                </Form.Group>
              </div>
              <div className="col-md-4">
                <Form.Group className="mb-3">
                  <Form.Label>Display Order</Form.Label>
                  <Form.Control
                    type="number"
                    name="order"
                    value={current.order}
                    min={0}
                    onChange={handleChange}
                  />
                  <Form.Text className="text-muted">
                    Lower = shown first
                  </Form.Text>
                </Form.Group>
              </div>
              <div className="col-md-4 d-flex align-items-center pt-3">
                <Form.Check
                  type="switch"
                  id="isActive-switch"
                  name="isActive"
                  label="Active (visible on site)"
                  checked={current.isActive}
                  onChange={handleChange}
                />
              </div>
            </div>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          {modalType === "Add" ? (
            <div className="d-flex gap-2">
              <Button
                type="button"
                variant="outline-secondary"
                style={{ minWidth: "130px", whiteSpace: "nowrap" }}
                onClick={() => handleSave(false)}
                disabled={isSaving}
              >
                {savingAction === "exit" ? (
                  <Spinner as="span" animation="border" size="sm" />
                ) : (
                  "Save & Exit"
                )}
              </Button>
              <Button
                type="button"
                variant=""
                className="bg-warning"
                style={{ minWidth: "165px", whiteSpace: "nowrap" }}
                onClick={() => handleSave(true)}
                disabled={isSaving}
              >
                {savingAction === "addAnother" ? (
                  <Spinner as="span" animation="border" size="sm" />
                ) : (
                  "Save & Add Another"
                )}
              </Button>
            </div>
          ) : (
            <Button
              type="button"
              variant=""
              className="w-25 bg-warning"
              onClick={() => handleSave(false)}
              disabled={isSaving}
            >
              {savingAction === "exit" ? (
                <Spinner as="span" animation="border" size="sm" />
              ) : (
                "Update"
              )}
            </Button>
          )}
        </Modal.Footer>
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Delete FAQ</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete this FAQ?</Modal.Body>
        <Modal.Footer>
          <Button
            variant="danger"
            className="w-25"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? (
              <Spinner as="span" animation="border" size="sm" />
            ) : (
              "Delete"
            )}
          </Button>
        </Modal.Footer>
      </Modal>
      {/* Quick Add Category Modal */}
      <Modal
        show={showCatModal}
        onHide={() => setShowCatModal(false)}
        centered
        size="sm"
      >
        <Modal.Header closeButton className="py-2 px-3">
          <Modal.Title style={{ fontSize: "15px", fontWeight: "600" }}>
            New FAQ Category
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="px-3 py-2">
          <Form>
            <Form.Group className="mb-2">
              <Form.Label className="small mb-1">
                Name <sup className="text-danger">*</sup>
              </Form.Label>
              <Form.Control
                size="sm"
                type="text"
                value={newCat.name}
                placeholder="e.g. General, Billing, Technical"
                onChange={(e) => {
                  setNewCat({ ...newCat, name: e.target.value });
                  setCatErrors({});
                }}
                isInvalid={!!catErrors.name}
              />
              <Form.Control.Feedback type="invalid" className="small">
                {catErrors.name}
              </Form.Control.Feedback>
            </Form.Group>
            <Form.Group> 
              <Form.Label className="small mb-1">Description</Form.Label>
              <Form.Control
                size="sm"
                as="textarea"
                rows={2}
                value={newCat.description}
                placeholder="Optional description"
                onChange={(e) =>
                  setNewCat({ ...newCat, description: e.target.value })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer className="py-2 px-3 d-flex justify-content-end gap-2">
          <button
            type="button"
            className="btn btn-sm btn-light border"
            onClick={() => setShowCatModal(false)}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-sm btn-warning fw-semibold"
            onClick={handleSaveCat}
            disabled={isSavingCat}
          >
            {isSavingCat ? (
              <Spinner as="span" animation="border" size="sm" />
            ) : (
              "Create & Select"
            )}
          </button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Faq;
