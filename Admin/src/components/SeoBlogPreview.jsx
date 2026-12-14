import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { Row, Col, Container, Spinner, Badge, Card } from "react-bootstrap";
import { FaCalendar, FaUser, FaTag } from "react-icons/fa";
import { toast } from 'react-toastify';
import "./blog.css";
import "./seo-blog.css";
import { Link } from "react-router-dom";
import {
  FacebookShareButton,
  LinkedinShareButton,
  TwitterShareButton,
  FacebookIcon,
  TwitterIcon,
  LinkedinIcon
} from "react-share";
import './SeoBlogPreview.css'
import './Authors.css'
import Config from "../config";

const SeoBlogPreview = () => {
  const { slug, id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [seoData, setSeoData] = useState(null);

  useEffect(() => {
    fetchBlog();
  }, [slug, id]);


  const extractPlainText = (html) => {
    const div = document.createElement('DIV');
    div.innerHTML = html;
    return div.textContent || div.innerText || "";
  };

  const trimToWords = (text, wordLimit) => {
    const words = text.split(' ');
    if (words.length > wordLimit) {
      return words.slice(0, wordLimit).join(' ') + '...';
    }
    return text;
  };

  const headingText = data?.title || "";
  const trimmedHeading = trimToWords(headingText, 20);
  const paraText = extractPlainText(data?.content || "");
  const trimmedPara = trimToWords(paraText, 20);


  const fetchBlog = async () => {
    try {
      let response;
      const API = Config.REACT_APP_API_URL || "http://localhost:8081/api/";
      if (slug) {
        // Try to fetch by slug first
        response = await axios.get(`${API}seo-blogs/preview/${slug.trim()}`);
      } else if (id) {
        // Fallback to ID if no slug
        response = await axios.get(`${API}seo-blogs/${id}`);
      } else {
        throw new Error('No identifier provided');
      }
      setData(response.data.data);
      setSeoData(response.data.seo);
      setLoading(false);
    } catch (error) {
      toast.error("Error fetching blog");
      navigate('/seo-blogs');
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
        <Spinner animation="border" variant="warning" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center mt-5">
        <h4>Blog not found</h4>
        <button
          className="buttons-rounded py-1 rounded px-3 small align-items-center border-0 text-white fw-light dashboard-buttons backgroundColor me-3"
          onClick={() => navigate('/seo-blogs')}>
          Back to SEO Blogs
        </button>
      </div>
    );
  }

  return (
    <div style={{ height: '100vh' }} className="modern-blog-container">
      {/* Main Content */}
      <Container style={{ height: '100%' }} className="blog-content-wrapper p-3">
        <Row style={{ height: '100%' }} className="justify-content-center">
          <Col style={{ height: '10%' }} xs={12} className="mb-1">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h4 className="text-black">Blog Preview</h4>
              <div className="d-flex gap-2">
                <button
                  className="buttons-rounded py-1 small rounded px-3 align-items-center border-0 text-white fw-light dashboard-buttons backgroundColor me-3"
                  onClick={() => navigate(`/seo-blog-edit/${data._id}`)}>
                  Edit Blog
                </button>
                <button
                  className="buttons-rounded py-1 small rounded px-3 align-items-center border-0 text-white fw-light dashboard-buttons bg-secondary me-3"
                  onClick={() => navigate('/seo-blogs')}>
                  Back to Blogs
                </button>
              </div>
            </div>
          </Col>
          <Col style={{ height: '90%' }} className='scroll-container' lg={12} >
            <article className="blog-article pb-0 mb-3 bg-light">
              <div className="d-md-flex d-none flex-md-row flex-column justify-content-between align-items-center ">
                <div className="breadcrumb-modern">
                  <Link to={'/seo-blogs'} className="breadcrumb-link">Blog</Link>
                  <span className="breadcrumb-separator">{`>`}</span>
                  <span className="breadcrumb-current">{trimToWords(headingText, 5)}</span>
                </div>
                <div className="d-md-flex d-none align-items-center gap-3 text-muted">
                  <small><FaCalendar /> {formatDate(data?.publishedAt || data?.createdAt)}</small>
                </div>

              </div>
              <div className="text-start">
                <h1 className="blog-title fw-semibold my-2 mb-1">{data?.title}</h1>
              </div>
              <div className="blog-image-container rounded-3">
                <img
                  className="blog-featured-image"
                  src={data?.coverImage?.url || data?.image}
                  alt={data?.coverImage?.altText || "Blog featured image"}
                />
                {/* <div className="image-overlay"></div> */}
              </div>

              {data?.author && (
                <div className="blog-author-card d-flex align-items-center gap-3 p-3 my-3 mx-auto">
                  {data.author.image && (
                    <img
                      src={data.author.image}
                      alt={data.author.name}
                      className="blog-author-avatar"
                    />
                  )}
                  <div className="text-start">
                    {data.author.name && <div className="blog-author-name fw-semibold">
                      <FaUser className="me-1" />
                      {data.author.name}
                    </div>
                    }
                    {data.author.description && (
                      <p className="blog-author-description mb-0 small text-muted">
                        {data.author.description}
                      </p>
                    )}
                  </div>
                </div>
              )}
              {data?.excerpt && (
                <header className="p-3 py-2 w-100 text-start" style={{ position: 'relative', zIndex: 1 }}>
                  <p className="small my-0 w-100 mx-0">{data?.excerpt}</p>
                </header>
              )}



              <div className="blog-content mb-1">
                <div dangerouslySetInnerHTML={{ __html: data?.content }} />
              </div>
              <div className="d-flex justify-content-start align-items-center ">
                {data?.tags && data?.tags?.length > 0 && (
                  <div className="mb-3 mt-0 d-flex gap-1 flex-wrap align-items-center">
                    {data?.tags?.map((tag, index) => (
                      <small style={{ color: '#0965FE' }}>
                        #{tag}
                      </small>
                    ))}
                  </div>
                )}
              </div>
              <div className="social-share-section py-4">
                <div className="my-1 py-0">
                  <h5 className="text-black fw-semibold my-0">Like the blog?</h5>
                  <p className="my-0 small text-black">Share it with your network!</p>
                </div>
                <div className="d-flex justify-content-center gap-4 flex-wrap py-1">
                  <FacebookShareButton
                    url={`https://www.rowthtech.com/blog/${slug}`}
                    hashtag={`${trimmedHeading}`}
                    className="social-btn facebook-btn"
                  >
                    <FacebookIcon size={30} round={true} />
                  </FacebookShareButton>
                  <TwitterShareButton
                    title={`${trimmedHeading} - ${trimmedPara}`}
                    url={`https://www.rowthtech.com/blog/${slug}`}
                    className="social-btn twitter-btn"
                  >
                    <TwitterIcon size={30} round={true} />
                  </TwitterShareButton>
                  <LinkedinShareButton
                    title={headingText}
                    summary={headingText}
                    url={`https://www.rowthtech.com/blog/${slug}`}
                    className="social-btn linkedin-btn"
                  >
                    <LinkedinIcon size={30} round={true} />
                  </LinkedinShareButton>
                </div>
              </div>
            </article>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default SeoBlogPreview;