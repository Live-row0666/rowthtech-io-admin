import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import "./ReadMore.css";
import "../Blog.css";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";
import config from "../../../config";
import { Container, Row, Col, Badge } from "react-bootstrap";
import {
  FacebookShareButton,
  LinkedinShareButton,
  TwitterShareButton,
  FacebookIcon,
  TwitterIcon,
  LinkedinIcon,
} from "react-share";
import { FaCalendar } from "react-icons/fa";

const ReadMore = () => {
  const baseUrl = config.REACT_APP_API_URL;
  const { slug } = useParams();
  const [data, setData] = useState();
  const [randomBlogs, setRandomBlogs] = useState([]);

  useEffect(() => {
    fetchData();
    fetchRandomBlogs();
  }, [slug]);



  const fetchData = async () => {
    try {
      const trimmedSlug = slug?.trim();
      const response = await axios.get(
        `${baseUrl}seo-blogs/slug/${trimmedSlug}`
      );
      setData(response.data.data);
    } catch (error) {
      console.error("Error fetching blog:", error);
    }
  };

  const fetchRandomBlogs = async () => {
    try {
      const trimmedSlug = slug?.trim();
      const response = await axios.get(
        `${baseUrl}seo-blogs/slug/${trimmedSlug}/related`
      );
      setRandomBlogs(response.data.data || []);
    } catch (error) {
      console.error("Error fetching related blogs:", error);
    }
  };

  const extractPlainText = (html) => {
    const div = document.createElement("DIV");
    div.innerHTML = html;
    return div.textContent || div.innerText || "";
  };

  const trimToWords = (text, wordLimit) => {
    const words = text.split(" ");
    if (words.length > wordLimit) {
      return words.slice(0, wordLimit).join(" ") + "...";
    }
    return text;
  };

  const headingText = data?.title || "";
  const trimmedHeading = trimToWords(headingText, 20);
  const paraText = extractPlainText(data?.content || "");
  const trimmedPara = trimToWords(paraText, 20);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };
  const seo = data?.seoMetadata;
  const metaTitle = seo?.metaTitle || data?.title || "RowthTech";
  const metaDescription = seo?.metaDescription || "";
  const coverImage = data?.coverImage?.url || "";
  const canonicalUrl = slug
    ? `https://www.rowthtech.com/blog/${slug}`
    : "https://www.rowthtech.com/";
  return (
    <div className="modern-blog-container mt-5">
      {slug && (
        <Helmet>
          <title>{metaTitle} | RowthTech</title>
          <meta name="description" content={metaDescription} />

          {seo?.keywords?.length > 0 && (
            <meta name="keywords" content={seo.keywords.join(", ")} />
          )}

          <link rel="canonical" href={canonicalUrl} />

          {/* Open Graph */}
          <meta property="og:title" content={seo?.ogTitle || metaTitle} />
          <meta property="og:description" content={seo?.ogDescription || metaDescription} />
          <meta property="og:image" content={coverImage} />
          <meta property="og:url" content={canonicalUrl} />
          <meta property="og:type" content="article" />

          {/* Twitter */}
          <meta name="twitter:card" content={seo?.twitterCard || "summary_large_image"} />
          <meta name="twitter:title" content={seo?.ogTitle || metaTitle} />
          <meta name="twitter:description" content={seo?.ogDescription || metaDescription} />
          <meta name="twitter:image" content={coverImage} />
        </Helmet>
      )}
      {/* Main Content */}
      <Container className="blog-content-wrapper p-3 mt-5">
        <Row className="justify-content-center">
          <Col lg={8} md={10} className="mt-4">
            <article className="blog-article pb-0 mb-3">
              <div className="d-md-flex d-none flex-md-row flex-column justify-content-between align-items-center ">
                <div className="breadcrumb-modern">
                  <Link to={"/"} className="breadcrumb-link ">
                    Home
                  </Link>
                  <span className="breadcrumb-separator">{`>`}</span>
                  <Link to={"/blog"} className="breadcrumb-link">
                    Blog
                  </Link>
                  <span className="breadcrumb-separator">{`>`}</span>
                  <span className="breadcrumb-current">
                    {trimToWords(headingText, 5)}
                  </span>
                </div>
                <div className="d-md-flex d-none align-items-center gap-3 text-muted">
                  <small>
                    <FaCalendar />{" "}
                    {formatDate(data?.publishedAt || data?.createdAt)}
                  </small>
                </div>
              </div>
              <div className="blog-image-container rounded-3">
                <img
                  className="blog-featured-image"
                  src={data?.coverImage?.url || data?.image}
                  alt={data?.coverImage?.altText || "Blog featured image"}
                />
                {/* <div className="image-overlay"></div> */}
              </div>
              <div className="text-start">
                <h3 className="blog-title fw-semibold my-2 mb-1">
                  {data?.title}
                </h3>
              </div>
              {data?.excerpt && (
                <header
                  className="p-3 py-2 w-100 text-start"
                  style={{ position: "relative", zIndex: 1 }}
                >
                  <p className="small my-0 w-100 mx-0">{data?.excerpt}</p>
                </header>
              )}

              <div className="blog-content mb-1">
                <div dangerouslySetInnerHTML={{ __html: data?.content }} />
              </div>
              <div className="d-flex justify-content-start align-items-center ">
                {data?.tags && data?.tags?.length > 0 && (
                  <div className="mb-3 mt-0 d-flex flex-wrap gap-1 align-items-center">
                    {data?.tags?.map((tag, index) => (
                      <small
                        onClick={() =>
                          window.open(
                            "https://www.google.com/search?q=" +
                            encodeURIComponent(`#${tag}`),
                            "_blank"
                          )
                        }
                        style={{ color: "#0965FE", cursor: "pointer" }}
                      >
                        #{tag}
                      </small>
                    ))}
                  </div>
                )}
              </div>
              <div className="social-share-section py-4">
                <div className="my-1 py-0">
                  <h5 className="text-black fw-semibold my-0">
                    Like the blog?
                  </h5>
                  <p className="my-0 small text-black">
                    Share it with your network!
                  </p>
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
          {/* <Col lg={4} md={2}></Col> */}
        </Row>

        {/* Related Articles */}
        {/* {randomBlogs?.length > 0 && (
          <section className="related-articles">
            <div className="section-header my-4 mt-3">
              <h5 className="fw-semibold my-0">Insights You'll Find Useful</h5>
            </div>
            <Row className="g-4">
              {randomBlogs?.map((item, index) => (
                <BlogCard key={index} item={item} variant="classic" />
              ))}
            </Row>
          </section>
        )} */}
      </Container>
    </div>
  );
};

export default ReadMore;
