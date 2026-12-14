import React, { useState, useEffect, Component } from 'react';
import { Button, Table, Modal, Form, Alert, InputGroup, Spinner, Pagination, OverlayTrigger, Tooltip } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { CreateOffersApi, getOffersApi, updateOffers, deleteOffers } from '../pages/api/Allapi';
import axios from 'axios';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { editorHeadingConfig } from '../ckeditor/editorConfig';

// Error Boundary Component
class ErrorBoundary extends Component {
    state = { hasError: false, error: null };

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, info) { }

    render() {
        if (this.state.hasError) {
            return (
                <div className="alert alert-danger m-3">
                    <h4>Something went wrong.</h4>
                    <p>{this.state.error?.message || 'An unexpected error occurred.'}</p>
                    <p>Please try refreshing the page or contact support.</p>
                    <Button variant="primary" onClick={() => window.location.reload()}>
                        Refresh
                    </Button>
                </div>
            );
        }
        return this.props.children;
    }
}

const Offers = () => {
    const [offers, setOffers] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        minAmount: '',
        maxAmount: '',
        messages: [''],
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [limit] = useState(10);
    const [editOfferId, setEditOfferId] = useState(null);
    const [deletingOfferId, setDeletingOfferId] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const requireFieldsStars = <span className="text-danger">*</span>;

    // Fetch offers with pagination
    const fetchOffers = async (page = 1) => {
        setFetchLoading(true);
        try {
            const response = await axios.get(`${getOffersApi}?page=${page}`);
            const { data, currentPage, totalPages, success } = response.data;
            if (!success) throw new Error('API response unsuccessful');
            setOffers(data);
            setCurrentPage(currentPage);
            setTotalPages(totalPages);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to fetch offers', { toastId: 'fetch-offers-error' });
        } finally {
            setFetchLoading(false);
        }
    };

    // Fetch offers on mount and when currentPage changes
    useEffect(() => {
        fetchOffers(currentPage);
    }, [currentPage]);

    const validateForm = () => {
        const newErrors = {};
        const minAmount = parseInt(formData?.minAmount);
        const maxAmount = parseInt(formData?.maxAmount);
        const validMessages = formData?.messages?.filter((msg) => msg.trim() !== '' && msg !== '<p></p>');

        if (!formData.minAmount) {
            newErrors.minAmount = 'Minimum amount is required';
        } else if (isNaN(minAmount) || minAmount <= 0) {
            newErrors.minAmount = 'Minimum amount must be a positive number';
        }

        if (!formData.maxAmount) {
            newErrors.maxAmount = 'Maximum amount is required';
        } else if (isNaN(maxAmount) || maxAmount <= 0) {
            newErrors.maxAmount = 'Maximum amount must be a positive number';
        } else if (!isNaN(minAmount) && minAmount >= maxAmount) {
            newErrors.maxAmount = 'Maximum amount must be greater than minimum amount';
        }

        if (validMessages.length === 0) {
            newErrors.messages = 'At least one message is required';
        } else {
            formData.messages.forEach((msg, index) => {
                const textContent = msg.replace(/<[^>]+>/g, '').trim();
                if (msg.trim() !== '' && msg !== '<p></p>' && (textContent.length < 1 || textContent.length > 200)) {
                    newErrors[`message_${index}`] = 'Message content must be between 1 and 200 characters';
                }
            });
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (e, index) => {
        const { name, value } = e.target;
        if (name === 'messages') {
            const newMessages = [...formData.messages];
            newMessages[index] = value;
            setFormData((prev) => ({ ...prev, messages: newMessages }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
        setErrors((prev) => ({ ...prev, [name]: null, [`message_${index}`]: null }));
    };

    const handleCKEditorChange = (index, data) => {
        const newMessages = [...formData.messages];
        newMessages[index] = data;
        setFormData((prev) => ({ ...prev, messages: newMessages }));
        setErrors((prev) => ({ ...prev, [`message_${index}`]: null }));
    };

    const addMessageField = () => {
        setFormData((prev) => ({ ...prev, messages: [...prev.messages, ''] }));
    };

    const removeMessageField = (index) => {
        const newMessages = formData.messages.filter((_, i) => i !== index);
        setFormData((prev) => ({ ...prev, messages: newMessages }));
        setErrors((prev) => {
            const newErrors = { ...prev };
            delete newErrors[`message_${index}`];
            return newErrors;
        });
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditOfferId(null);
        setFormData({ minAmount: '', maxAmount: '', messages: [''] });
        setErrors({});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setLoading(true);
        try {
            const payload = {
                minAmount: parseInt(formData.minAmount),
                maxAmount: parseInt(formData.maxAmount),
                messages: formData.messages.filter((msg) => msg.trim() !== '' && msg !== '<p></p>'),
                isActive: true,
            };
            let response;
            if (editOfferId) {
                response = await axios.put(`${updateOffers}/${editOfferId}`, payload);
                if (response.status !== 200) {
                    throw new Error(response.data?.message || 'Failed to update offer');
                }
                toast.success('Offer updated successfully!', { toastId: 'update-offer-success' });
            } else {
                response = await axios.post(CreateOffersApi, payload, {
                    headers: {
                        // Add Authorization header if needed
                    },
                });
                if (response.status !== 201) {
                    throw new Error(response.data?.message || 'Failed to create offer');
                }
                toast.success('Offer created successfully!', { toastId: 'create-offer-success' });
            }

            await fetchOffers(currentPage);
            setIsModalOpen(false);
            setEditOfferId(null);
            setFormData({ minAmount: '', maxAmount: '', messages: [''] });
            setErrors({});
        } catch (err) {
            const errorMessage = err.response?.data?.message || `Failed to ${editOfferId ? 'update' : 'create'} offer`;
            setErrors((prev) => ({ ...prev, api: errorMessage }));
            toast.error(errorMessage, { toastId: 'offer-error' });
        } finally {
            setLoading(false);
        }
    };

    const handleToggleStatus = async (offer) => {
        if (!offer || !offer._id) return;

        try {
            const updatedOffer = { ...offer, isActive: !offer.isActive };
            const response = await axios.put(`${updateOffers}/${offer._id}`, {
                isActive: updatedOffer.isActive,
            });
            if (response.status !== 200) {
                throw new Error(response.data?.message || 'Failed to update offer status');
            }
            setOffers(
                offers.map((cat) =>
                    cat._id === offer._id ? updatedOffer : cat
                )
            );
            toast.success(
                updatedOffer.isActive
                    ? 'Offer has been successfully activated!'
                    : 'Offer has been successfully deactivated.',
                { toastId: `toggle-status-${offer._id}` }
            );
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update offer status', { toastId: 'toggle-status-error' });
        }
    };


    const handleDelete = async (offerId) => {
        setDeletingOfferId(offerId);
        setShowDeleteModal(true);
    };

    const confirmDelete = async () => {
        if (!deletingOfferId) return;
        setLoading(true);
        try {
            const response = await axios.delete(`${deleteOffers}/${deletingOfferId}`);
            if (response.status !== 200) {
                throw new Error(response.data?.message || 'Failed to delete offer');
            }
            toast.success('Offer deleted successfully!', { toastId: `delete-offer-${deletingOfferId}` });
            await fetchOffers(currentPage);
            setShowDeleteModal(false);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to delete offer', { toastId: 'delete-offer-error' });
        } finally {
            setLoading(false);
            setDeletingOfferId(null);
        }
    };

    const handleEdit = (offer) => {
        setFormData({
            minAmount: offer.minAmount.toString(),
            maxAmount: offer.maxAmount.toString(),
            messages: offer.messages.length > 0 ? offer.messages : [''],
        });
        setEditOfferId(offer._id);
        setIsModalOpen(true);
    };

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages && page !== currentPage) {
            setCurrentPage(page);
        }
    };

    const truncateMessages = (messages) => {
        if (messages.length > 1 || (messages.length === 1 && messages[0].replace(/<[^>]+>/g, '').length > 50)) {
            const textContent = messages[0].replace(/<[^>]+>/g, '');
            const firstMessage = textContent.substring(0, 50);
            return `${firstMessage}...`;
        }
        return messages[0].replace(/<[^>]+>/g, '');
    };

    return (
        <ErrorBoundary>
            <div className="container-fluid ">
                <style>
                    {`
            .pagination-warning .page-link {
              color: #856404;
              background-color: #fff3cd;
              border-color: #ffeeba;
            }
            .pagination-warning .page-item.active .page-link {
              color: #fff;
              background-color: #ffc107;
              border-color: #ffc107;
            }
            .pagination-warning .page-item.disabled .page-link {
              color: #6c757d;
              background-color: #fff3cd;
              border-color: #ffeeba;
            }
            .pagination-warning .page-link:hover {
              color: #856404;
              background-color: #ffeeba;
              border-color: #ffc107;
            }
            .ck-editor__editable {
                min-height: 100px;
                max-height: 200px;
            }
          `}
                </style>
                <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} closeOnClick pauseOnHover limit={1} />
                <div className="row mb-4 border_shadow">
                    <div className="col-12 d-flex py-4 justify-content-between align-items-center">
                        <div>
                            <h5 className='fw-semibold my-0'>Offers</h5>
                        </div>
                        <div>
                            <button
                                className="buttons-rounded py-1 rounded px-2 small align-items-center border-0 text-white fw-light dashboard-buttons backgroundColor me-3"
                                onClick={() => {
                                    setEditOfferId(null);
                                    setFormData({ minAmount: '', maxAmount: '', messages: [''] });
                                    setIsModalOpen(true);
                                }}
                            >
                                Offers{' '}
                                <svg
                                    className="bi"
                                    width="16"
                                    height="16"
                                    fill="currentColor"
                                    viewBox="0 0 16 16"
                                >
                                    <path
                                        d="M8 4v8m4-4H4"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="container-fluid py-md-4">
                    <div className="row">
                        <div className="col-12">
                            {fetchLoading ? (
                                <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
                                    <Spinner animation="border" variant="warning" />
                                    <span className="ms-2">Loading offers...</span>
                                </div>
                            ) : (
                                <Table striped hover>
                                    <thead className="bg-light">
                                        <tr>
                                            <th scope="col" className="text-uppercase text-xs text-muted">
                                                #
                                            </th>
                                            <th scope="col" className="text-uppercase text-xs text-muted">
                                                Min Amount
                                            </th>
                                            <th scope="col" className="text-uppercase text-xs text-muted">
                                                Max Amount
                                            </th>
                                            <th scope="col" className="text-uppercase text-xs text-muted">
                                                Messages
                                            </th>
                                            <th scope="col" className="text-uppercase text-xs text-muted">
                                                Status
                                            </th>
                                            <th scope="col" className="text-uppercase text-xs text-muted">
                                                Action
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {offers?.map((offer, index) => (
                                            <tr key={offer?._id}>
                                                <td>{(currentPage - 1) * limit + index + 1}</td>
                                                <td>${offer?.minAmount?.toLocaleString()}</td>
                                                <td>${offer?.maxAmount?.toLocaleString()}</td>
                                                <td style={{ cursor: 'pointer' }}>
                                                    {offer?.messages?.length > 1 || (offer?.messages?.length === 1 && offer?.messages?.[0]?.replace(/<[^>]+>/g, '').length > 50) ? (
                                                        <OverlayTrigger
                                                            placement="top"
                                                            overlay={
                                                                <Tooltip id={`tooltip-${offer?._id}`}>
                                                                    <ul className="mb-0">
                                                                        {offer?.messages?.map((msg, i) => (
                                                                            <li key={i} dangerouslySetInnerHTML={{ __html: msg }} />
                                                                        ))}
                                                                    </ul>
                                                                </Tooltip>
                                                            }
                                                        >
                                                            <span dangerouslySetInnerHTML={{ __html: truncateMessages(offer?.messages) }} />
                                                        </OverlayTrigger>
                                                    ) : (
                                                        <ul className="mb-0">
                                                            {offer?.messages?.map((msg, i) => (
                                                                <li key={i} dangerouslySetInnerHTML={{ __html: msg }} />
                                                            ))}
                                                        </ul>
                                                    )}
                                                </td>
                                                <td>
                                                    {offer && typeof offer === 'object' && (
                                                        <Form.Check
                                                            type="switch"
                                                            id={`offer-toggle-${offer._id}`}
                                                            label={offer?.isActive ? 'Active' : 'Inactive'}
                                                            checked={!!offer?.isActive}
                                                            onChange={() => handleToggleStatus(offer)}
                                                            disabled={loading || deletingOfferId === offer?._id}
                                                        />
                                                    )}
                                                </td>
                                                <td>
                                                    <MdDelete
                                                        onClick={() => handleDelete(offer?._id)}
                                                        className="me-2"
                                                        disabled={loading || deletingOfferId === offer._id}
                                                        style={{ cursor: 'pointer' }}
                                                    />
                                                    <FaEdit
                                                        onClick={() => handleEdit(offer)}
                                                        disabled={loading || deletingOfferId === offer._id}
                                                        style={{ cursor: 'pointer' }}
                                                    />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </Table>
                            )}
                            {offers?.length > 10 || totalPages > 1 ? (
                                <div className="d-flex justify-content-center mt-3">
                                    <Pagination className="pagination-warning">
                                        <Pagination.First onClick={() => handlePageChange(1)} disabled={currentPage === 1} />
                                        <Pagination.Prev onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} />
                                        {[...Array(totalPages).keys()].map((page) => (
                                            <Pagination.Item
                                                key={page + 1}
                                                active={page + 1 === currentPage}
                                                onClick={() => handlePageChange(page + 1)}
                                            >
                                                {page + 1}
                                            </Pagination.Item>
                                        ))}
                                        <Pagination.Next onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} />
                                        <Pagination.Last onClick={() => handlePageChange(totalPages)} disabled={currentPage === totalPages} />
                                    </Pagination>
                                </div>
                            ) : null}
                        </div>
                    </div>
                </div>

                <Modal show={isModalOpen} onHide={handleCloseModal} centered>
                    <Modal.Header closeButton>
                        <Modal.Title>{editOfferId ? 'Edit Offer' : 'Create New Offer'}</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        {errors.api && <Alert variant="danger">{errors.api}</Alert>}
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3" controlId="minAmount">
                                <Form.Label>Min Amount {requireFieldsStars}</Form.Label>
                                <Form.Control
                                    type="number"
                                    name="minAmount"
                                    value={formData.minAmount}
                                    onChange={handleInputChange}
                                    placeholder="Enter minimum amount (e.g., 10000)"
                                    required
                                    isInvalid={!!errors.minAmount}
                                    disabled={loading}
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.minAmount}
                                </Form.Control.Feedback>
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="maxAmount">
                                <Form.Label>Max Amount {requireFieldsStars}</Form.Label>
                                <Form.Control
                                    type="number"
                                    name="maxAmount"
                                    value={formData.maxAmount}
                                    onChange={handleInputChange}
                                    placeholder="Enter maximum amount (e.g., 20000)"
                                    required
                                    isInvalid={!!errors.maxAmount}
                                    disabled={loading}
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.maxAmount}
                                </Form.Control.Feedback>
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="messages">
                                <Form.Label>Messages {requireFieldsStars}</Form.Label>
                                {formData?.messages?.map((message, index) => (
                                    <div key={index} className="mb-2">
                                        <CKEditor
                                            editor={ClassicEditor}
                                            data={message}
                                            onChange={(event, editor) => {
                                                const data = editor.getData();
                                                handleCKEditorChange(index, data);
                                            }}
                                            disabled={loading}
                                            config={{
                                                heading: editorHeadingConfig,
                                                toolbar: [
                                                  'heading', '|',
                                                  'bold', 'italic', 'link',
                                                  'bulletedList', 'numberedList', '|',
                                                  'undo', 'redo',
                                                ],
                                            }}
                                        />
                                        {errors[`message_${index}`] && (
                                            <div className="text-danger small mt-1">
                                                {errors[`message_${index}`]}
                                            </div>
                                        )}
                                        {formData?.messages?.length > 1 && (
                                            <Button
                                                variant="outline-danger"
                                                className="mt-2"
                                                onClick={() => removeMessageField(index)}
                                                disabled={loading}
                                            >
                                                Remove
                                            </Button>
                                        )}
                                    </div>
                                ))}
                                {errors.messages && (
                                    <div className="text-danger small">{errors.messages}</div>
                                )}
                                <Button
                                    variant="outline-warning"
                                    className="mt-2"
                                    onClick={addMessageField}
                                    disabled={loading}
                                >
                                    Add Another Message
                                </Button>
                            </Form.Group>
                        </Form>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button
                            variant="secondary"
                            onClick={handleCloseModal}
                            disabled={loading}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="warning"
                            onClick={handleSubmit}
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <Spinner
                                        as="span"
                                        animation="border"
                                        size="sm"
                                        role="status"
                                        aria-hidden="true"
                                        className="me-2"
                                    />
                                    {editOfferId ? 'Updating...' : 'Creating...'}
                                </>
                            ) : (
                                editOfferId ? 'Update Offer' : 'Create Offer'
                            )}

                        </Button>
                    </Modal.Footer>
                </Modal>

                <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
                    <Modal.Header closeButton>
                        <Modal.Title>Delete Offer</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        Are you sure you want to delete this offer?
                    </Modal.Body>
                    <Modal.Footer>
                        <Button
                            variant="secondary"
                            onClick={() => setShowDeleteModal(false)}
                            disabled={loading}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="danger"
                            onClick={confirmDelete}
                            disabled={loading}
                        >
                            {loading ? (
                                <Spinner
                                    as="span"
                                    animation="border"
                                    size="sm"
                                    role="status"
                                    aria-hidden="true"
                                    className="me-2"
                                />
                            ) : (
                                'Delete'
                            )}
                        </Button>
                    </Modal.Footer>
                </Modal>
            </div>
        </ErrorBoundary>
    );
};

export default Offers;
