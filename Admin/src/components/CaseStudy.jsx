import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
    Row, Col, Modal, Button, Form, Spinner, Badge, Table, OverlayTrigger, Tooltip,
} from "react-bootstrap";
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import { toast } from "react-toastify";
import Pagination from "@mui/material/Pagination";
import { GetCaseStudies, DeleteCaseStudy, NormalizeCaseStudyOrders } from "../pages/api/Allapi";
import "./blog.css";

const STATUS_VARIANTS = {
    published: "success",
    draft: "warning",
    review: "info",
    archived: "secondary",
};

/* Column widths — keeps header and cell aligned regardless of content */
const COL = {
    num: { width: "3%", textAlign: "center" },
    title: { width: "30%" },
    category: { width: "14%" },
    status: { width: "10%", textAlign: "center" },
    publish: { width: "9%", textAlign: "center" },
    actions: { width: "8%", textAlign: "center" },
};

const CaseStudy = () => {
    const navigate = useNavigate();
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [totalPages, setTotalPages] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isFixingOrder, setIsFixingOrder] = useState(false);

    const ITEMS_PER_PAGE = 20;

    /* ── Fetch ── */
    const fetchProjects = async () => {
        setLoading(true);
        setError("");
        try {
            const response = await axios.get(GetCaseStudies, {
                params: {
                    page: currentPage,
                    limit: ITEMS_PER_PAGE,
                    search: search || undefined,
                    status: statusFilter || undefined,
                    sortBy: "order",
                    sortOrder: "asc",
                },
            });
            setProjects(response.data.data || []);
            setTotalPages(response.data.pagination?.totalPages || 1);
        } catch (err) {
            console.error("[Projects] fetch error:", err);
            setError("Failed to load case studies. Please try again.");
            toast.error("Failed to load case studies", { autoClose: 2000 });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentPage, search, statusFilter]);

    /* ── Delete ── */
    const handleDelete = async () => {
        setIsDeleting(true);
        try {
            await axios.delete(`${DeleteCaseStudy}/${selectedId}`);
            toast.success("Case Study deleted successfully", { autoClose: 2000 });
            setShowDeleteModal(false);
            if (projects.length === 1 && currentPage > 1) {
                setCurrentPage((p) => p - 1);
            } else {
                fetchProjects();
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Error deleting case study", { autoClose: 2000 });
        } finally {
            setIsDeleting(false);
        }
    };

    /* ── Fix / Normalize order sequence ── */
    // const handleFixOrder = async () => {
    //     setIsFixingOrder(true);
    //     try {
    //         await axios.post(NormalizeCaseStudyOrders);
    //         toast.success("Order sequence fixed successfully", { autoClose: 2000 });
    //         fetchProjects();
    //     } catch (err) {
    //         toast.error("Failed to fix order sequence", { autoClose: 2000 });
    //     } finally {
    //         setIsFixingOrder(false);
    //     }
    // };

    /* ── Status toggle ── */
    const handleStatusToggle = async (project) => {
        const newStatus = project.status === "published" ? "draft" : "published";
        try {
            await axios.put(`${GetCaseStudies}/${project._id}`, { status: newStatus });
            setProjects((prev) =>
                prev.map((p) => p._id === project._id ? { ...p, status: newStatus } : p)
            );
            toast.success(
                `Case Study ${newStatus === "published" ? "published" : "unpublished"} successfully`,
                { autoClose: 2000 }
            );
        } catch (err) {
            toast.error("Error updating case study status", { autoClose: 2000 });
        }
    };

    /* ── Helpers ── */
    const truncate = (text, len) =>
        text && text.length > len ? text.substring(0, len) + "…" : text || "—";

    /* ── Render ── */
    return (
        <>
            {/* Header */}
            <div className="container-fluid py-md-4 border_shadow">
                <div className="row align-items-center">
                    <div className="col-md-3">
                        <h5 className="fw-semibold mb-0">Case Studies</h5>
                    </div>
                    <div className="col-md-9 d-flex flex-row justify-content-end align-items-center gap-2">
                        <Form.Select
                            style={{ width: "10rem", boxShadow: "none", fontSize: "13px" }}
                            className="px-3 small py-1"
                            value={statusFilter}
                            onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                        >
                            <option value="">All Status</option>
                            <option value="published">Published</option>
                            <option value="draft">Draft</option>
                            <option value="review">Review</option>
                            <option value="archived">Archived</option>
                        </Form.Select>

                        <input
                            type="search"
                            className="rounded border px-3 small py-1"
                            style={{ outline: "none", boxShadow: "none" }}
                            placeholder="Search case studies..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setCurrentPage(1);
                            }}
                            onFocus={(e) => {
                                e.target.style.outline = "none";
                                e.target.style.boxShadow = "none";
                            }}
                        />

                        <button
                            className="buttons-rounded py-1 rounded px-3 small border-0 text-white fw-light dashboard-buttons backgroundColor"
                            onClick={() => navigate("/casestudy/create")}
                        >
                            &#x2b; Add Case Study
                        </button>
                        {/* <button
                            className="buttons-rounded py-1 rounded px-3 small border-0 text-white fw-light dashboard-buttons"
                            style={{ backgroundColor: "#6c757d" }}
                            onClick={handleFixOrder}
                            disabled={isFixingOrder}
                            title="Fix broken/duplicate order numbers"
                        >
                            {isFixingOrder ? "Fixing…" : "Fix Order"}
                        </button> */}
                    </div>
                </div>
            </div>

            {/* Table area */}
            <div
                className="container-fluid p-3 mt-3"
                style={{ maxHeight: "72vh", minHeight: "72vh", overflowY: "auto" }}
            >
                {loading ? (
                    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "200px" }}>
                        <Spinner animation="border" variant="warning" />
                        <span className="ms-2">Loading case studies...</span>
                    </div>
                ) : error ? (
                    <div className="d-flex justify-content-center align-items-center">
                        <p className="text-danger text-center w-75 -25">{error}</p>
                    </div>
                ) : projects.length === 0 ? (
                    <h5 className="text-center py-5 text-muted">No case studies found.</h5>
                ) : (
                    <Table striped hover className="table-hover align-middle mb-0" style={{ tableLayout: "fixed", width: "100%" }}>
                        <thead>
                            <tr>
                                <th className="text-uppercase text-xs text-muted" style={COL.num}>#</th>
                                <th className="text-uppercase text-xs text-muted" style={COL.title}>Title</th>
                                <th className="text-uppercase text-xs text-muted" style={COL.category}>Category</th>
                                <th className="text-uppercase text-xs text-muted" style={COL.status}>Status</th>
                                <th className="text-uppercase text-xs text-muted" style={COL.publish}>Publish</th>
                                <th className="text-uppercase text-xs text-muted" style={COL.actions}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {projects.map((project, index) => (
                                <tr key={project._id}>

                                    {/* # */}
                                    <td className="text-center text-muted small">
                                        {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                                    </td>

                                    {/* Title — truncated with tooltip */}
                                    <td style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                        <OverlayTrigger
                                            placement="top"
                                            overlay={<Tooltip id={`title-${project._id}`}>{project.title}</Tooltip>}
                                        >
                                            <span style={{ cursor: "default" }}>{truncate(project.title, 40)}</span>
                                        </OverlayTrigger>
                                    </td>

                                    {/* Category */}
                                    <td style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                        {project.category?.name || <span className="text-muted">—</span>}
                                    </td>

                                    {/* Status */}
                                    <td className="text-center">
                                        <Badge bg={STATUS_VARIANTS[project.status] || "secondary"} style={{ fontSize: "0.7rem" }}>
                                            {project.status?.toUpperCase()}
                                        </Badge>
                                    </td>

                                    {/* Publish toggle */}
                                    <td className="text-center">
                                        <Form.Check
                                            type="switch"
                                            id={`switch-${project._id}`}
                                            checked={project.status === "published"}
                                            onChange={() => handleStatusToggle(project)}
                                            className="d-inline-block m-0"
                                            style={{ boxShadow: "none" }}
                                        />
                                    </td>

                                    {/* Actions — span wrapper prevents d-flex breaking table layout */}
                                    <td className="text-center">
                                        <span className="d-inline-flex align-items-center gap-2">
                                            <CiEdit
                                                className="hover_buttons"
                                                title="Edit"
                                                style={{ cursor: "pointer", fontSize: "1.15rem" }}
                                                onClick={() => navigate(`/casestudy/edit/${project._id}`)}
                                            />
                                            <MdDelete
                                                className="hover_buttons text-danger"
                                                title="Delete"
                                                style={{ cursor: "pointer", fontSize: "1.1rem" }}
                                                onClick={() => { setSelectedId(project._id); setShowDeleteModal(true); }}
                                            />
                                        </span>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </Table>
                )}
            </div>

            {/* Pagination */}
            {totalPages?.lenght > 1 &&
                <Row className="pb-3">
                    <Col xs={12} className="d-flex justify-content-end">
                        <Pagination
                            count={totalPages}
                            page={currentPage}
                            onChange={(_, value) => setCurrentPage(value)}
                            color="warning"
                        />
                    </Col>
                </Row>
            }

            {/* Delete modal */}
            <Modal show={showDeleteModal} centered onHide={() => setShowDeleteModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title className="fs-5">Delete Project</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    Are you sure you want to delete this project? This action cannot be undone.
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={handleDelete} disabled={isDeleting}>
                        {isDeleting ? <Spinner as="span" animation="border" size="sm" /> : "Delete"}
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
};

export default CaseStudy;
