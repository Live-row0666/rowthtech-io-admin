import React, { useState, useEffect } from "react";
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import { Table, Button, Modal, Form, Spinner } from "react-bootstrap";
import axios from "axios";
import { toast } from "react-toastify";
import { GetFaqTypes, PostFaqType, PutFaqType, DeleteFaqType, ToggleStatusFaqType } from "../pages/api/Allapi";

const emptyForm = { name: "", description: "", status: true };

const FaqType = () => {
  const [faqTypes, setFaqTypes] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [current, setCurrent] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);

  const fetchData = async () => {
    setFetchLoading(true);
    try {
      const res = await axios.get(`${GetFaqTypes}?limit=100`);
      setFaqTypes(res.data.response);
    } catch {
      toast.error("Failed to fetch FAQ types", { autoClose: 2000 });
    } finally {
      setFetchLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const validate = (data) => {
    const errs = {};
    if (!data.name?.trim() || data.name.trim().length < 2) errs.name = "Name must be at least 2 characters.";
    if (!data.description?.trim() || data.description.trim().length < 3) errs.description = "Description must be at least 3 characters.";
    return errs;
  };

  const handleAdd = () => { setModalType("Add"); setCurrent(emptyForm); setErrors({}); setShowModal(true); };
  const handleEdit = (item) => { setModalType("Edit"); setCurrent(item); setErrors({}); setShowModal(true); };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const updated = { ...current, [name]: type === "checkbox" ? checked : value };
    setCurrent(updated);
    setErrors(validate(updated));
  };

  const handleSave = async () => {
    const validationErrors = validate(current);
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }
    setIsSaving(true);
    try {
      if (modalType === "Add") {
        await axios.post(PostFaqType, current);
        toast.success("FAQ Type created successfully", { autoClose: 2000 });
      } else {
        await axios.put(`${PutFaqType}/${current._id}`, current);
        toast.success("FAQ Type updated successfully", { autoClose: 2000 });
      }
      fetchData();
      setShowModal(false);
    } catch {
      toast.error("Error saving FAQ type", { autoClose: 2000 });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await axios.delete(`${DeleteFaqType}/${deleteId}`);
      setFaqTypes(faqTypes.filter((f) => f._id !== deleteId));
      setShowDeleteModal(false);
      toast.success("FAQ Type deleted", { autoClose: 2000 });
    } catch {
      toast.error("Error deleting FAQ type", { autoClose: 2000 });
    } finally {
      setIsDeleting(false);
    }
  };

  const handleToggleStatus = async (item) => {
    try {
      await axios.patch(`${ToggleStatusFaqType}/${item._id}/status`, { status: !item.status });
      setFaqTypes(faqTypes.map((f) => f._id === item._id ? { ...f, status: !f.status } : f));
      toast.success(`FAQ Type ${!item.status ? "activated" : "deactivated"}`, { autoClose: 2000 });
    } catch {
      toast.error("Error updating status", { autoClose: 2000 });
    }
  };

  return (
    <>
      <div className="container-fluid py-md-4 border_shadow">
        <div className="row">
          <div className="col-12 d-flex justify-content-between align-items-center">
            <div>
              <h5 className="fw-semibold mb-0">FAQ Types</h5>
              <small className="text-muted">Manage FAQ categories (e.g. "Home Page", "Pricing", "Services")</small>
            </div>
            <button
              className="buttons-rounded py-1 rounded px-2 small border-0 text-white fw-light dashboard-buttons backgroundColor me-3"
              onClick={handleAdd}
            >
              &#x2b; Add FAQ Type
            </button>
          </div>
        </div>
      </div>

      <div className="container-fluid p-3 mt-3">
        {fetchLoading ? (
          <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "200px" }}>
            <Spinner animation="border" variant="warning" />
            <span className="ms-2">Loading FAQ types...</span>
          </div>
        ) : (
          <Table striped className="table table-hover">
            <thead>
              <tr>
                <th className="text-uppercase text-xs text-muted">#</th>
                <th className="text-uppercase text-xs text-muted">Name</th>
                <th className="text-uppercase text-xs text-muted">Description</th>
                <th className="text-uppercase text-xs text-muted">Status</th>
                <th className="text-uppercase text-xs text-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {faqTypes?.map((item, index) => (
                <tr key={item._id}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.description}</td>
                  <td>
                    <Form.Check
                      type="switch"
                      id={`status-${item._id}`}
                      checked={item.status}
                      onChange={() => handleToggleStatus(item)}
                    />
                  </td>
                  <td>
                    <CiEdit className="hover_buttons" onClick={() => handleEdit(item)} />
                    &nbsp;&nbsp;&nbsp;
                    <MdDelete className="hover_buttons" onClick={() => { setDeleteId(item._id); setShowDeleteModal(true); }} />
                  </td>
                </tr>
              ))}
              {faqTypes?.length === 0 && (
                <tr><td colSpan={5} className="text-center text-muted py-4">No FAQ types yet. Add one to get started.</td></tr>
              )}
            </tbody>
          </Table>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{modalType} FAQ Type</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Name <sup className="text-danger">*</sup></Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={current.name}
                placeholder="e.g. Home Page, Pricing, Services"
                onChange={handleChange}
                isInvalid={!!errors.name}
              />
              <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description <sup className="text-danger">*</sup></Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                name="description"
                value={current.description}
                placeholder="Brief description of this FAQ category"
                onChange={handleChange}
                isInvalid={!!errors.description}
              />
              <Form.Control.Feedback type="invalid">{errors.description}</Form.Control.Feedback>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="" className="w-25 bg-warning" onClick={handleSave} disabled={isSaving}>
            {isSaving ? <Spinner as="span" animation="border" size="sm" /> : "Save"}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Delete FAQ Type</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete this FAQ type? All FAQs under it may lose their category.</Modal.Body>
        <Modal.Footer>
          <Button variant="danger" className="w-25" onClick={handleDelete} disabled={isDeleting}>
            {isDeleting ? <Spinner as="span" animation="border" size="sm" /> : "Delete"}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default FaqType;
