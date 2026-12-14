import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useDebounce } from "use-debounce";
import "./Blog.css";
import "./ReadMore/ReadMore.css";
import Spinner from "react-bootstrap/Spinner";
import axios from "axios";
import { Container, Row, Col } from "react-bootstrap";
import HtmlContent from "./texttohtml";
import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import { Link, useNavigate } from "react-router-dom";
import { erroeImg } from "../../static content/images";
import config from "../../config";
import BlogCard from "./BlogCard";
// import { blogsImage } from "../../Assets/image";

const Blog = React.memo(() => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [data, setData] = useState("Category");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const baseUrl = config.REACT_APP_API_URL;
  const [loadMore, setLoadMore] = useState(false);
  const itemsPerPage = 10;
  const [debouncedCategory] = useDebounce(category, 500);

  const fetchBlogs = async (page = 1, append = false, categoryFilter = category) => {
    setLoading(true);
    try {
      const response = await axios.get(`${baseUrl}seo-blogs?user=true`, {
        params: {
          page,
          limit: itemsPerPage,
          searchL: '',
          category: categoryFilter,
          status: 'published',
        },
      });
      if (append) {
        setBlogs(prev => [...prev, ...response.data.data]);
      } else {
        setBlogs(response.data.data);
      }
      setTotalItems(response.data.pagination.totalItems);
    } catch (error) {
      console.error('Error fetching blogs:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${baseUrl}getCategory?status=true`);
      setCategories(response.data.response);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const changeCaterogy = (item) => {
    if (item._id) {
      setCategory(item._id);
    } else {
      setCategory("");
    }
    setData(item.name);
    setCurrentPage(1);
  };

  const loadMoreContent = async () => {
    if (totalItems > blogs?.length) {
      setLoadMore(true);
      const nextPage = currentPage + 1;
      await fetchBlogs(nextPage, true);
      setCurrentPage(nextPage);
      setLoadMore(false);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
    fetchBlogs(1, false, debouncedCategory);
    fetchCategories();
  }, [debouncedCategory]);

  return (
    <>
      <Helmet>
        <title>Tech Insights & Development Blog | Rowthtech</title>
        <meta name="description" content="Explore Rowthtech's blog for the latest insights on software development, mobile apps, web technologies, and digital transformation trends." />
        <meta property="og:title" content="Tech Insights & Development Blog | Rowthtech" />
        <meta property="og:description" content="Explore Rowthtech's blog for the latest insights on software development, mobile apps, web technologies, and digital transformation trends." />
        <meta property="og:image" content="https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png" />
        <meta property="og:url" content="https://www.rowthtech.com/blog" />
        <meta property="og:url" content="https://www.rowthtech.com/blog" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tech Insights & Development Blog | Rowthtech" />
        <meta name="twitter:description" content="Explore Rowthtech's blog for the latest insights on software development, mobile apps, web technologies, and digital transformation trends." />
        <meta name="twitter:image" content="https://www.rowthtech.com/static/media/logo.654b257855163abe795d.png" />
      </Helmet>
      <Container fluid className="px-0 pt-5 mt-md-2 mt-0">
        <div className="blog_banner_wrapper">
          <div className="blog_banner_overlay">
            <div className="blog_banner_content">
              <span className="blog_banner_tag">Rowthtech Insights</span>
              <h1 className="blog_banner_title">Tech Blog & Insights</h1>
              <p className="blog_banner_sub">Explore the latest in software development, AI, healthcare tech, and digital innovation.</p>
            </div>
          </div>
        </div>
      </Container>

      <Container className="mt-md-3 mt-3 container_main mb-md-5">
        <Row className="mx-auto d-flex justify-content-center align-items-center">
          <Col xs={12} className="">
            <div className="px-md-2">
              <Dropdown
                as={ButtonGroup}
                style={{ minWidth: "12%" }}
                className="dropDown_category"
              >
                <Button variant="dark">{data}</Button>
                <Dropdown.Toggle
                  split
                  variant="dark"
                  id="dropdown-split-basic"
                />
                <Dropdown.Menu>
                  <Dropdown.Item
                    onClick={() => changeCaterogy({ name: "Category" })}
                  >
                    All
                  </Dropdown.Item>
                  {categories.map((item) => {
                    return (
                      <>
                        <Dropdown.Item onClick={() => changeCaterogy(item)}>
                          {item.name}
                        </Dropdown.Item>
                      </>
                    );
                  })}
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </Col>


          <Col sm={12} xs={12} className="mt-md-3 mt-3 px-md-3 px-0">
            <Row className="g-3">
              {loading ? (
                <Col
                  xs={12}
                  className="h-100 w-100 d-flex flex-column justify-content-center align-items-center mt-5"
                >
                  <Spinner
                    size="lg"
                    animation="border"
                    role="status"
                    className="mt-5 pt-4"
                  >
                    <span className="visually-hidden">Loading...</span>
                  </Spinner>
                </Col>
              ) : blogs?.length > 0 ? (
                <BlogCard item={blogs[0]} variant="featured" fullWidth={true} />
              ) : (
                <Col xs={12}>
                  <div className="card border-0 shadow-sm text-center py-5">
                    <div className="card-body">
                      <img src={erroeImg} alt="No posts" loading="lazy" className="mb-4" style={{ maxWidth: '200px' }} />
                      <h5 className="card-title fw-bold mb-3">No Blog Posts Available</h5>
                      <p className="card-text text-muted">
                        We currently don't have any blog posts available. Please check back later for updates!
                      </p>
                    </div>
                  </div>
                </Col>
              )}
              {blogs?.map((item, index) => {
                if (window.innerWidth < 768 || index > 0) {
                  return (
                    <BlogCard key={index} item={item} variant="classic" />
                  );
                } else {
                  return null;
                }
              })}
            </Row>
          </Col>
          {totalItems > blogs?.length && (
            <Col
              xs={12}
              className="mt-4 d-flex justify-content-center"
            >
              <Button
                variant="dark"
                onClick={loadMoreContent}
                disabled={loadMore}
                className="px-4 py-2"
              >
                {loadMore ? (
                  <>
                    <Spinner animation="border" size="sm" className="me-2" />
                    Loading...
                  </>
                ) : (
                  "Load More Posts"
                )}
              </Button>
            </Col>
          )}
        </Row>
      </Container>
    </>
  );
});

export default Blog;
