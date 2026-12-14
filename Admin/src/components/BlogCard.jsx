import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Badge, Col } from "react-bootstrap";
import "./BlogCard.css";
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";

const BlogCard = ({ item, variant = "modern", fullWidth = false, handleShowDeleteModal, handleStatusToggle }) => {
    const navigate = useNavigate();
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const getImageSrc = () => {
        return item?.coverImage?.url || item?.imageSmall || '/api/placeholder/400/300';
    };

    const getImageAlt = () => {
        return item?.coverImage?.altText || item?.title || "Blog image";
    };

    const extractTextFromHtml = (html, maxLength) => {
        if (!html) return '';
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = html;
        const text = tempDiv.textContent || tempDiv.innerText || '';
        return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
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

    const getResponsiveContentLength = () => {
        if (windowWidth <= 480) return 100;
        if (windowWidth <= 576) return 120;
        if (windowWidth <= 768) return 140;
        if (windowWidth <= 992) return 160;
        return 180;
    };

    const getTitleLength = () => {
        if (windowWidth <= 480) return 40;
        if (windowWidth <= 576) return 50;
        if (windowWidth <= 768) return 60;
        return 80;
    };

    if (variant === "featured") {
        return (
            <Col xl={12} className="mb-4 d-none d-md-block">
                <div
                    onClick={() => navigate(`/blog/${item?.slug}`)}
                    className="card shadow-sm blog-card-shadow"
                    style={{ cursor: 'pointer' }}
                >
                    <div className="row g-0">
                        <div className="col-md-5">
                            <div className="overflow-hidden rounded-start">
                                <img
                                    src={getImageSrc()}
                                    alt={getImageAlt()}
                                    loading="lazy"
                                    className="object-fit-cover w-100"
                                    style={{ height: '15rem', textAlign: 'left' }}
                                    onError={(e) => {
                                        e.target.src = '/api/placeholder/400/300';
                                    }}
                                />
                            </div>
                        </div>
                        <div className="col-md-7">
                            <div className="card-body d-flex flex-column justify-content-between h-100 px-4 py-2">
                                <div>
                                    <h3 className="card-title fs-5 fw-bold mb-2 lh-sm">
                                        {item?.title?.length > getTitleLength() ? item?.title?.substring(0, getTitleLength()) + '...' : item?.title}
                                    </h3>
                                    <p className="card-text">
                                        {extractTextFromHtml(item?.content, 150)}
                                    </p>
                                </div>
                                <div className="mt-auto text-end">
                                    <span className="readMore fw-semibold">
                                        Read More →
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Col>
        );
    }

    if (variant === "modern") {
        return (
            <Col lg={fullWidth ? 12 : 6}>
                <Link to={`/blog/${item?.slug}`} className="article-card-link">
                    <div className="modern-article-card">
                        <div className="card-image-wrapper">
                            <img
                                src={getImageSrc()}
                                alt={getImageAlt()}
                                className={`${fullWidth ? 'h-100  w-100 object-fit-cover' : 'card-image'}`}
                                onError={(e) => {
                                    e.target.src = '/api/placeholder/400/300';
                                }}
                            />
                            <div className="card-overlay">
                                <span className="read-more-btn">Read Article →</span>
                            </div>
                        </div>
                        <div className="card-content">
                            <h3 className="card-title">
                                {item?.title?.length > getTitleLength() ? item?.title?.substring(0, getTitleLength()) + '...' : item?.title}
                            </h3>
                        </div>
                    </div>
                </Link>
            </Col>
        );
    }

    return (
        <Col sm={12} className="mb-4">
            <div
                onClick={() => navigate(`/blog/${item?.slug}`)}
                className="card blog-card-shadow shadow-sm classic-blog-card"
                style={{ cursor: 'pointer', height: '200px' }}
            >
                <div className="row g-0 h-100">
                    <div className="col-md-4 col-12">
                        <div className="position-relative overflow-hidden rounded-start h-100">
                            <img
                                src={getImageSrc()}
                                alt={getImageAlt()}
                                loading="lazy"
                                className="w-100 h-100 custom-img object-position-start"
                                onError={(e) => {
                                    e.target.src = '/api/placeholder/400/300';
                                }}
                            />
                        </div>
                    </div>
                    <div className="col-md-8 col-12">
                        <div className="card-body d-flex flex-column justify-content-between h-100 py-2 p-3">
                            <div>
                                <h6 className="card-title fw-bold mb-2 lh-sm" style={{ height: '2.5rem', overflow: 'hidden' }}>
                                    {item?.title?.length > getTitleLength() ? item?.title?.substring(0, getTitleLength()) + '...' : item?.title}
                                </h6>
                                <p className="html-text">
                                    {extractTextFromHtml(item?.content, getResponsiveContentLength())}
                                </p>
                            </div>
                            <div className="d-flex align-items-center justify-content-between gap-2">
                                <div className="top-0 end-0 m-2">
                                    {getStatusBadge(item?.status)}
                                </div>
                                <div className="text-nowrap d-flex align-items-center gap-2">
                                    <CiEdit
                                        className="text-secondary cursor-pointer"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            navigate(`/seo-blog-edit/${item?._id}`);
                                        }}
                                        title="Edit"
                                    />
                                    <MdDelete
                                        className="text-danger cursor-pointer"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleShowDeleteModal(item?._id);
                                        }}
                                        title="Delete"
                                    />
                                    <div className="form-check form-switch">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            checked={item?.status === 'published'}
                                            onChange={(e) => {
                                                e.stopPropagation();
                                                handleStatusToggle(item);
                                            }}
                                            title="Publish/Unpublish"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Col>
    );
};

export default BlogCard;