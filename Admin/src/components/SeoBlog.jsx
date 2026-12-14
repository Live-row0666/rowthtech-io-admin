import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Row, Col, Modal, Button, Form, Spinner, InputGroup, Badge, Tab, Tabs } from "react-bootstrap";
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import "./blog.css";
import "./seo-blog.css";
import { toast } from 'react-toastify';
import Pagination from '@mui/material/Pagination';
import { IoEye } from "react-icons/io5";
import Config from "../config";


const SeoBlog = () => {
  const API = Config.REACT_APP_API_URL;
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [productpagecount, setProductpagecount] = useState(1);
  const [categories, setCategories] = useState([]);
  const [searchcat, setSearchcat] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const [showDeleteModal, setShowDeleteModal] = useState(false);


  const [selectedBlogId, setSelectedBlogId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  // const [activeTab, setActiveTab] = useState('all');
  const itemsPerPage = 10;
  const navigate = useNavigate();

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API}getCategory?status=true`);
      setCategories(response.data.response);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`${API}seo-blogs`, {
          params: {
            page: currentPage,
            limit: itemsPerPage,
            search,
            category: searchcat,
            status: statusFilter,
            // featured: activeTab === 'featured' ? true : undefined
          },
        });
        setBlogs(response.data.data);
        setProductpagecount(response.data.pagination.totalPages);
        setLoading(false);
      } catch (error) {
        setError("Error fetching blogs");
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [currentPage, search, searchcat, statusFilter]);

  const handleShowDeleteModal = (id) => {
    setSelectedBlogId(id);
    setShowDeleteModal(true);
  };

  const handleCloseDeleteModal = () => setShowDeleteModal(false);

  const handleStatusToggle = async (blog) => {
    const newStatus = blog.status === 'published' ? 'draft' : 'published';
    try {
      await axios.put(`${API}seo-blogs/${blog._id}`, { status: newStatus });
      setBlogs(prevBlogs =>
        prevBlogs.map(b =>
          b._id === blog._id ? { ...b, status: newStatus } : b
        )
      );
      toast.success(`Blog ${newStatus === 'published' ? 'published' : 'unpublished'} successfully!`);
    } catch (error) {
      toast.error("Error updating blog status");
    }
  };



  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await axios.delete(`${API}seo-blogs/${selectedBlogId}`);
      setBlogs(blogs.filter(blog => blog._id !== selectedBlogId));
      toast.success("Blog deleted successfully!");
      handleCloseDeleteModal();
    } catch (error) {
      toast.error("Error deleting blog");
    } finally {
      setIsDeleting(false);
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      published: 'success',
      draft: 'warning',
      archived: 'secondary',
      scheduled: 'info'
    };
    return <Badge bg={variants[status] || 'secondary'}>{status.toUpperCase()}</Badge>;
  };

  return (
    <>
      <div className="container-fluid bg-white mx-auto px-0">
        <Row className="mx-auto mx-sm-0 bg-white" style={{ borderRadius: "15px" }}>
          <Col xs={12} className=" ">
            <Row className="d-flex py-4 align-items-center justify-content-between border_shadow">
              <div className="col-md-3">
                <h5 className="fw-semibold mb-0">Blogs</h5>
              </div>
              <div className="col-xxl-9 col-9 d-flex flex-row justify-content-end align-items-center">
                <Form.Select style={{ width: '10rem' }} className="mx-2 px-3 small py-1" onChange={(e) => setStatusFilter(e.target.value)} value={statusFilter}>
                  <option value="">All</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </Form.Select>
                <Form.Select style={{ width: '13rem' }} className=" mx-2 px-3 small py-1" onChange={(e) => setSearchcat(e.target.value)} value={searchcat}>
                  <option value="">All Categories</option>
                  {categories?.map(category => (
                    <option key={category._id} value={category._id}>{category.name}</option>
                  ))}
                </Form.Select>
                <input
                  type="search"
                  className="rounded border px-3 small py-1"
                  placeholder="Search blogs..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button
                  onClick={() => navigate('/seo-blog-create')}
                  className="buttons-rounded ms-3 py-1 rounded px-3 small align-items-center border-0 text-white fw-light dashboard-buttons backgroundColor me-3"
                >
                  + Add Blog
                </button>
              </div>
            </Row>

            {/* <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k)} className="mt-3">
              <Tab eventKey="all" title="All Blogs" />
              <Tab eventKey="featured" title="Featured" />
            </Tabs> */}
          </Col>

          <Col md={12} className="mt-md-4 px-0" style={{ maxHeight: '78vh', minHeight: '78vh', overflowY: 'scroll' }}>
            {loading ? (
              <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
                <Spinner animation="border" variant="warning" />
              </div>
            ) : error ? (
              <p className="text-danger text-center">{error}</p>
            ) : (
              <>
                {blogs.length === 0 ? (
                  <h5 className="text-center py-5">No blogs found.</h5>
                ) : (
                  <Row className="mx-md-0">
                    {blogs?.map((item, index) => (
                      <Col xl={4} lg={4} md={6} sm={12} className="mb-3 blog_card px-2" key={index}>
                        <div className="card h-100">
                          <div className="position-relative">
                            <img
                              src={item?.coverImage?.url || '/placeholder.jpg'}
                              alt={item?.coverImage?.altText || item?.title}
                              className="card-img-top"
                              style={{ height: 'auto', objectFit: 'cover' }}
                            />
                            <div className="position-absolute top-0 end-0 m-2">
                              {getStatusBadge(item?.status)}
                            </div>
                          </div>
                          <div className="card-body pb-1 d-flex flex-column">
                            <Link
                              className="text-decoration-none fw-semibold text-dark"
                              to={`/seo-blog-preview/${item?.slug}/${item?._id}`}
                            >
                              {item?.title}
                            </Link>
                            {/* <small className="text-muted mb-2">/{item?.slug}</small> */}
                            {/* <p className="card-text small flex-grow-1 text-secondary">{item?.excerpt?.substring(0, 150)}...</p> */}
                            <div
                              className="card-text small flex-grow-1 text-secondary"
                              dangerouslySetInnerHTML={{ __html: `<p>${item?.content?.match(/<p>(.*?)<\/p>/)?.[1]?.substring(0, 300)}...</p>` }} />                            <div className="d-flex justify-content-between align-items-center my-1">
                              <div className="d-flex align-items-center gap-2 flex-wrap">
                              </div>
                              <div className="d-flex align-items-center gap-2">
                                <IoEye
                                  onClick={() => navigate(`/seo-blog-preview/${item?.slug}/${item?._id}`)}
                                  className="text-secondary cursor-pointer" />
                                <CiEdit
                                  className="text-secondary cursor-pointer"
                                  onClick={() => navigate(`/seo-blog-edit/${item?._id}`)}
                                  title="Edit"
                                  style={{ cursor: 'pointer' }}
                                />
                                <MdDelete
                                  className="text-danger cursor-pointer"
                                  onClick={() => handleShowDeleteModal(item?._id)}
                                  title="Delete"
                                  style={{ cursor: 'pointer' }}
                                />
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    checked={item?.status === 'published'}
                                    onChange={() => handleStatusToggle(item)}
                                    title="Publish/Unpublish"
                                    style={{ cursor: 'pointer' }}

                                  />
                                </div>
                              </div>
                            </div>
                            {/* <div className="d-flex justify-content-between align-items-center">
                              <Link
                                to={`/seo-blog-preview/${item?._id}`}
                                className="btn btn-outline-primary btn-sm"
                              >
                                Preview
                              </Link>
                            
                            </div> */}
                          </div>
                        </div>
                      </Col>
                    ))}
                  </Row>
                )}
              </>
            )}
          </Col>
        </Row>
        <Row className="mx-auto mx-sm-0 pb-3">
          <Col xs={12} className="d-flex justify-content-end">
            <Pagination
              count={productpagecount}
              page={currentPage}
              onChange={(event, value) => setCurrentPage(value)}
              color="warning"
            />
          </Col>
        </Row>
      </div>



      {/* Delete Modal */}
      <Modal show={showDeleteModal} centered onHide={handleCloseDeleteModal}>
        <Modal.Header>
          <Modal.Title className="fs-5">Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Are you sure you want to delete this blog? This action cannot be undone.</p>
        </Modal.Body>
        <Modal.Footer className="d-flex justify-content-end align-items-center">
          <button
            className="buttons-rounded py-1 rounded px-3 small align-items-center border-0 text-white fw-light dashboard-buttons backgroundColor" onClick={handleCloseDeleteModal}>
            Cancel
          </button>
          <button
            className="buttons-rounded py-1 rounded px-3 small align-items-center border-0 text-white fw-light dashboard-buttons backgroundColor"
            onClick={handleDelete} disabled={isDeleting}>
            {isDeleting ? <Spinner as="span" animation="border" size="sm" /> : 'Delete'}
          </button>
        </Modal.Footer>
      </Modal>


    </>
  );
};

export default SeoBlog;