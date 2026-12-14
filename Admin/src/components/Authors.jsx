import React, { useState, useEffect, useRef } from "react";
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa";
import { Table, Button, Modal, Form, OverlayTrigger, Tooltip, Spinner, Row, Col } from "react-bootstrap";
import { Pagination } from "@mui/material";
import axios from "axios";
import { toast } from "react-toastify";
import {
  GetAuthors,
  PostAuthor,
  PutAuthor,
  DeleteAuthor,
} from "../pages/api/Allapi";
import "./Authors.css";

const emptyForm = {
  name: "",
  description: "",
  linkedin: "",
  image: null,
  existingImage: "",
};

const LIMIT = 15;

const Authors = () => {
  const [authors, setAuthors] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [current, setCurrent] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState("");
  const fileInputRef = useRef(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const fetchAuthors = async (page = 1) => {
    setFetchLoading(true);
    try {
      const params = new URLSearchParams({ limit: LIMIT, page });
      const response = await axios.get(`${GetAuthors}?${params}`);
      setAuthors(response.data.response || []);
      setTotalPages(Number(response.data.totalPages) || 1);
      setTotalItems(Number(response.data.totalItems) || 0);
      setCurrentPage(Number(response.data.currentPage) || Number(page));
    } catch (error) {
      console.error("Error fetching authors:", error);
      toast.error("Failed to fetch authors", { autoClose: 2000 });
    } finally {
      setFetchLoading(false);
    }
  };

  useEffect(() => {
    fetchAuthors(1);
  }, []);

  const resetImagePreview = () => {
    if (imagePreview && imagePreview.startsWith("blob:")) URL.revokeObjectURL(imagePreview);
    setImagePreview("");
  };

  const handleAdd = () => {
    setModalType("Add");
    setCurrent({ name: "", description: "", linkedin: "", image: null, existingImage: "" });
    setErrors({});
    resetImagePreview();
    setShowModal(true);
  };

  const handleEdit = (author) => {
    setModalType("Edit");
    setCurrent({
      _id: author._id,
      name: author.name || "",
      description: author.description || "",
      linkedin: author.linkedin || "",
      image: null,
      existingImage: author.image || "",
    });
    setErrors({});
    resetImagePreview();
    setImagePreview(author.image || "");
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    setIsDeleting(true);
    try {
      await axios.delete(`${DeleteAuthor}/${id}`);
      toast.success("Author deleted successfully", { autoClose: 2000 });
      setShowDeleteModal(false);

      // If this was the last item on the current page (and not page 1),
      // step back a page so we don't land on an empty page.
      const isLastItemOnPage = authors.length === 1 && currentPage > 1;
      const nextPage = isLastItemOnPage ? currentPage - 1 : currentPage;
      fetchAuthors(nextPage);
    } catch (error) {
      const message = error.response?.data?.message || "Error deleting author";
      toast.error(message, { autoClose: 2500 });
    } finally {
      setIsDeleting(false);
    }
  };

  // Light client-side LinkedIn URL check — server validation remains the source of truth.
  const isValidLinkedinUrl = (value) => {
    if (!value.trim()) return true; // optional field
    try {
      const url = new URL(value.trim());
      return /^https?:$/.test(url.protocol) && /linkedin\.com$/i.test(url.hostname.replace(/^www\./, ""));
    } catch {
      return false;
    }
  };

  const validateForm = (data = current) => {
    const nextErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = "Name must be at least 2 characters";
    }
    if (!data.description.trim() || data.description.trim().length < 3) {
      nextErrors.description = "Description must be at least 3 characters";
    }
    if (data.linkedin && !isValidLinkedinUrl(data.linkedin)) {
      nextErrors.linkedin = "Please enter a valid LinkedIn URL";
    }
    if (modalType === "Add" && !data.image) {
      nextErrors.image = "Profile image is required";
    }
    return nextErrors;
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({ ...prev, image: "Please upload a valid image file" }));
      return;
    }
    if (imagePreview && imagePreview.startsWith("blob:")) URL.revokeObjectURL(imagePreview);
    setCurrent((prev) => ({ ...prev, image: file }));
    setImagePreview(URL.createObjectURL(file));
    setErrors((prev) => ({ ...prev, image: "" }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...current, [name]: value };
    setCurrent(updated);
    setErrors(validateForm(updated));
  };

  const handleSave = async () => {
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSaving(true);
    try {
      const formData = new FormData();
      formData.append("name", current.name.trim());
      formData.append("description", current.description.trim());
      formData.append("linkedin", current.linkedin.trim());
      if (current.image) formData.append("image", current.image);

      if (modalType === "Add") {
        await axios.post(PostAuthor, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Author added successfully", { autoClose: 2000 });
        // New author created — go back to page 1 so the fresh item is visible
        // (change this to fetchAuthors(totalPages) if your backend appends new
        // items to the end of the list instead of the beginning).
        fetchAuthors(1);
      } else {
        await axios.put(`${PutAuthor}/${current._id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Author updated successfully", { autoClose: 2000 });
        fetchAuthors(currentPage);
      }

      setShowModal(false);
      resetImagePreview();
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      const message = error.response?.data?.message || "Error saving author";
      toast.error(message, { autoClose: 2500 });
    } finally {
      setIsSaving(false);
    }
  };

  const truncateText = (text, number) => {
    if (!text) return "";
    if (text.length <= number) return text;
    return `${text.substring(0, number)}...`;
  };

  const formatDate = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const closeModal = () => {
    setShowModal(false);
    resetImagePreview();
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <>
      <div className="container-fluid py-md-4 border_shadow">
        <div className="row">
          <div className="col-12 d-flex justify-content-between align-items-center">
            <h5 className="fw-semibold mb-0">Authors</h5>
            <button
              className="buttons-rounded py-1 rounded px-2 small align-items-center border-0 text-white fw-light dashboard-buttons backgroundColor me-3 authors-add-btn"
              onClick={handleAdd}
              type="button"
            >
              &#x2b; Add Author
            </button>
          </div>
        </div>
      </div>

      <div className="container-fluid p-3 mt-3">
        <div className="row">
          <div className="col-12">
            {fetchLoading ? (
              <div className="d-flex justify-content-center align-items-center authors-loading">
                <Spinner animation="border" variant="warning" />
                <span className="ms-2">Loading authors...</span>
              </div>
            ) : (
              <Table striped className="table table-hover authors-table">
                <thead>
                  <tr>
                    <th className="text-uppercase text-xs text-muted">#</th>
                    <th className="text-uppercase text-xs text-muted">Profile Image</th>
                    <th className="text-uppercase text-xs text-muted">Name</th>
                    <th className="text-uppercase text-xs text-muted">Description</th>
                    <th className="text-uppercase text-xs text-muted">LinkedIn</th>
                    <th className="text-uppercase text-xs text-muted">Created Date</th>
                    <th className="text-uppercase text-xs text-muted">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {authors.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center text-muted py-4">
                        No authors available
                      </td>
                    </tr>
                  ) : (
                    authors.map((author, index) => (
                      <tr key={author._id}>
                        <td>{(currentPage - 1) * LIMIT + index + 1}</td>
                        <td>
                          <img
                            src={author.image}
                            alt={author.name}
                            className="authors-table-avatar"
                          />
                        </td>
                        <td>{truncateText(author.name, 30)}</td>
                        <td>
                          <OverlayTrigger
                            placement="top"
                            overlay={
                              <Tooltip id={`author-desc-${author._id}`}>
                                {author.description}
                              </Tooltip>
                            }
                          >
                            <span>{truncateText(author.description, 50)}</span>
                          </OverlayTrigger>
                        </td>
                        <td>
                          {author.linkedin ? (
                            <a
                              href={author.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={author.linkedin}
                            >
                              <FaLinkedin size={20} className="text-primary" />
                            </a>
                          ) : (
                            <span className="text-muted small">—</span>
                          )}
                        </td>
                        <td>{formatDate(author.createdAt)}</td>
                        <td>
                          <CiEdit
                            className="hover_buttons text-success"
                            onClick={() => handleEdit(author)}
                          />
                          &nbsp;&nbsp;
                          <MdDelete
                            className="hover_buttons text-danger"
                            onClick={() => {
                              setDeleteId(author._id);
                              setShowDeleteModal(true);
                            }}
                          />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>
            )}

            {!fetchLoading && totalPages > 1 && (
              <Row className="mx-auto mx-sm-0 pb-3">
                <Col xs={12} className="d-flex justify-content-end">
                  <Pagination
                    count={totalPages}
                    page={currentPage}
                    onChange={(event, value) => fetchAuthors(value)}
                    color="warning"
                  />
                </Col>
              </Row>
            )}
          </div>
        </div>
      </div>

      <Modal show={showModal} onHide={closeModal}>
        <Modal.Header closeButton>
          <Modal.Title>{modalType} Author</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>
                Name <sup className="text-danger">*</sup>
              </Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={current.name}
                placeholder="Enter author name"
                onChange={handleChange}
                isInvalid={!!errors.name}
              />
              <Form.Control.Feedback type="invalid">
                {errors.name}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>
                Profile Image{" "}
                {modalType === "Add" && <sup className="text-danger">*</sup>}
              </Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleImageChange}
                isInvalid={!!errors.image}
              />
              <Form.Control.Feedback type="invalid">{errors.image}</Form.Control.Feedback>
              {imagePreview && (
                <div className="authors-image-preview mt-2">
                  <img src={imagePreview} alt="Preview" />
                </div>
              )}
              {modalType === "Edit" && !current.image && (
                <Form.Text className="text-muted">Leave empty to keep the current image</Form.Text>
              )}
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description <sup className="text-danger">*</sup></Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={current.description}
                placeholder="Enter author description"
                onChange={handleChange}
                isInvalid={!!errors.description}
              />
              <Form.Control.Feedback type="invalid">{errors.description}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>LinkedIn</Form.Label>
              <Form.Control
                type="url"
                name="linkedin"
                value={current.linkedin}
                placeholder="https://www.linkedin.com/in/username"
                onChange={handleChange}
                isInvalid={!!errors.linkedin}
              />
              <Form.Control.Feedback type="invalid">{errors.linkedin}</Form.Control.Feedback>
              <Form.Text className="text-muted">Paste the author's LinkedIn profile URL (optional)</Form.Text>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={closeModal} disabled={isSaving}>
            Cancel
          </Button>
          <Button
            className="bg-warning border-0"
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? (
              <Spinner animation="border" size="sm" />
            ) : (
              modalType === "Edit" ? "Update" : "Save"
            )}
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Delete Author</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete this author?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={() => handleDelete(deleteId)}
            disabled={isDeleting}
          >
            {isDeleting ? (
              <Spinner animation="border" size="sm" />
            ) : (
              "Delete"
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Authors;