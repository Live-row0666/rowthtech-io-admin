import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Col } from "react-bootstrap";
import "./BlogCard.css";
import NoImage from "../../Assets/Noimage.png";

const BlogCard = ({ item, variant = "modern", fullWidth = false }) => {
  const navigate = useNavigate();
  const [width, setWidth] = useState(window.innerWidth);

  // 📱 Responsive watcher
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ✂️ Responsive truncation for title & content
  const getTitleLength = () => {
    if (width <= 480) return 40;
    if (width <= 576) return 50;
    if (width <= 768) return 60;
    return 80;
  };

  const getExcerpt = (content) => {
    const match = content?.match(/<p>(.*?)<\/p>/);
    if (!match) return "";
    const plainText = match[1].replace(/<[^>]+>/g, "");
    return plainText.length > 100 ? plainText.substring(0, 100) + "..." : plainText;
  };

  // 📰 Featured Variant
  if (variant === "featured") {
    return (
      <Col xl={12} className="mb-4 d-none d-md-block">
        <div
          onClick={() => navigate(`/blog/${item?.slug}`)}
          className="card shadow-sm blog-card-shadow"
          style={{ cursor: "pointer", borderRadius: "20px" }}
        >
          <div className="row g-0">
            <div className="col-md-5">
              <div className="overflow-hidden  image-container2">
                <img
                  src={item?.coverImage?.url || NoImage}
                  alt={item?.coverImage?.altText || "rowthtech_img"}
                  loading="lazy"
                  className="object-fit-cover w-100 image-inner2"
                  style={{ height: "17rem" }}
                />
              </div>
            </div>
            <div className="col-md-7">
              <div className="card-body d-flex flex-column justify-content-between h-100 px-4 py-2">
                <div>
                  <h3 className="card-title fs-5 fw-bold mb-2 lh-sm">
                    {item?.title?.length > getTitleLength()
                      ? item?.title?.substring(0, getTitleLength()) + "..."
                      : item?.title}
                  </h3>
                  <div
                    className="card-text html-text"
                    dangerouslySetInnerHTML={{
                      __html: `<p>${getExcerpt(item?.content)}</p>`,
                    }}
                  />
                </div>
                <div className="mt-auto text-end">
                  <span className="readMore fw-semibold">Read More →</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Col>
    );
  }

  // ✨ Modern Variant
  if (variant === "modern") {
    return (
      <Col lg={fullWidth ? 12 : 6}>
        <Link to={`/blog/${item?.slug}`} className="article-card-link">
          <div className="modern-article-card">
            <div className="card-image-wrapper">
              <img
                src={item?.coverImage?.url || item?.imageSmall || NoImage}
                alt={item?.coverImage?.altText || "Article thumbnail"}
                className={`${fullWidth ? "h-100 w-100 object-fit-cover" : "card-image"}`}
              />
              <div className="card-overlay">
                <span className="read-more-btn">Read Article →</span>
              </div>
            </div>
            <div className="card-content">
              <h3 className="card-title">
                {item?.title?.length > getTitleLength()
                  ? item?.title?.substring(0, getTitleLength()) + "..."
                  : item?.title}
              </h3>
            </div>
          </div>
        </Link>
      </Col>
    );
  }

  // 🧩 Default Variant
  return (
    <Col lg={4} md={6} sm={12} className="mb-4">
      <div
        onClick={() => navigate(`/blog/${item?.slug}`)}
        className="card shadow-sm blog-card-hover"
        style={{ cursor: "pointer", height:"400px", borderRadius: "20px" }}
      >
        <div className="g-0 h-100 overflow-hidden">
          {/* Image */}
          <div className="image-container">
            <div
              className="image-inner"
              style={{
                backgroundImage: item?.coverImage?.url
                  ? `url(${item.coverImage.url})`
                  : `url(${NoImage})`,
              }}
            />
          </div>

          {/* Content */}
          <div>
            <div className="card-body d-flex flex-column justify-content-between h-100 py-2 p-3">
              <div>
                <h6
                  className="fw-bold mb-2"
                  style={{ height: "2.5rem", overflow: "hidden" }}
                >
                  {item?.title?.length > getTitleLength()
                    ? item?.title?.substring(0, getTitleLength()) + "..."
                    : item?.title}
                </h6>

                <div
                  className="text-muted small mb-4"
                  style={{
                    overflow: "hidden",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                  }}
                  dangerouslySetInnerHTML={{
                    __html: `<p>${getExcerpt(item?.content)}</p>`,
                  }}
                />
              </div>

              <div className="mt-4 text-end">
                <span className="text-orange fw-semibold small">Read More →</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Col>
  );
};

export default BlogCard;
