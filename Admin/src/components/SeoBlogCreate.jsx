import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Row, Col, Form, Button, Spinner, Card, Badge, Alert, OverlayTrigger, Tooltip } from "react-bootstrap";
import { toast } from 'react-toastify';
import CKEditorComponent from './CKEditorComponent';
import { GetAuthors } from "../pages/api/Allapi";
import "./blog.css";
import "./seo-blog.css";
import Config from "../config";
const SeoBlogCreate = () => {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [authorsLoading, setAuthorsLoading] = useState(false);
  const [seoScore, setSeoScore] = useState(null);
  const [isHidden, setIsHidden] = useState(false);
  const [submissionType, setSubmissionType] = useState(null)
  const API = Config.REACT_APP_API_URL;

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    content: "",
    excerpt: "",
    author: "",
    category: "",
    tags: [],
    status: null,

    coverImage: null,
    seoMetadata: {
      metaTitle: "",
      metaDescription: "",
      keywords: [],
      focusKeyword: "",

    }
  });
  const [manuallyEdited, setManuallyEdited] = useState({
    metaTitle: false,
    metaDescription: false
  });
  const [errors, setErrors] = useState({});
  const editorRef = useRef(null);

  useEffect(() => {
    fetchCategories();
    fetchAuthors();
  }, []);

  const fetchAuthors = async () => {
    setAuthorsLoading(true);
    try {
      const response = await axios.get(`${GetAuthors}?isActive=true&limit=100`);
      setAuthors(response.data.response || []);
    } catch (error) {
      console.error("Error fetching authors:", error);
      toast.error("Failed to load authors", { autoClose: 2000 });
    } finally {
      setAuthorsLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API}getCategory?status=true`);
      setCategories(response.data.response);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const calculateSEOScore = (data) => {
    let score = 0;
    const checks = [];

    if (data.title) {
      score += 15;
      checks.push({ type: 'Title', status: 'good', message: 'Title is present' });
    } else {
      checks.push({ type: 'Title', status: 'warning', message: 'Title should be added' });
    }

    const metaDesc = data.seoMetadata?.metaDescription || data.excerpt;
    if (metaDesc) {
      score += 15;
      checks.push({ type: 'Meta Description', status: 'good', message: 'Meta description is present' });
    } else {
      checks.push({ type: 'Meta Description', status: 'warning', message: 'Meta description should be added' });
    }

    const wordCount = data.content ? data.content.replace(/<[^>]*>/g, '').split(/\s+/).filter(word => word).length : 0;
    if (wordCount > 0) {
      score += 20;
      checks.push({ type: 'Content', status: 'good', message: `Content has ${wordCount} words` });
    } else {
      checks.push({ type: 'Content', status: 'warning', message: 'Content should be added' });
    }

    if (data.seoMetadata?.focusKeyword) {
      score += 15;
      checks.push({ type: 'Focus Keyword', status: 'good', message: 'Focus keyword is set' });
    } else {
      checks.push({ type: 'Focus Keyword', status: 'warning', message: 'Focus keyword should be set' });
    }

    if (data.coverImage) {
      score += 10;
      checks.push({ type: 'Cover Image', status: 'good', message: 'Cover image is present' });
    } else {
      checks.push({ type: 'Cover Image', status: 'warning', message: 'Cover image is recommended' });
    }

    if (data.tags && data.tags.length > 0) {
      score += 10;
      checks.push({ type: 'Tags', status: 'good', message: 'Tags are added' });
    } else {
      checks.push({ type: 'Tags', status: 'warning', message: 'Tags should be added' });
    }

    if (data.category) {
      score += 5;
      checks.push({ type: 'Category', status: 'good', message: 'Category is assigned' });
    } else {
      checks.push({ type: 'Category', status: 'warning', message: 'Category should be assigned' });
    }

    if (data.slug) {
      score += 10;
      checks.push({ type: 'URL Slug', status: 'good', message: 'URL slug is present' });
    } else {
      checks.push({ type: 'URL Slug', status: 'warning', message: 'URL slug should be added' });
    }

    setSeoScore({
      score: Math.min(score, 100),
      checks,
      grade: score >= 80 ? 'A' : score >= 60 ? 'B' : score >= 40 ? 'C' : 'D'
    });
  };

  const handleChange = (e) => {
    const { name, value, files, type, checked } = e.target;
    let newFormData = { ...formData };
    if (name === "coverImage") {
      const file = files[0];
      if (file) {
        if (!file.type.startsWith("image/")) {
          setErrors(prev => ({ ...prev, coverImage: "Only image files are allowed" }));
          return;
        }

        newFormData.coverImage = file;
        setErrors(prev => ({ ...prev, coverImage: "" }));
      } else {
        newFormData.coverImage = null;
      }

      setFormData(newFormData);
      calculateSEOScore(newFormData);
      return;
    } else if (name === "title") {
      const slug = value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      newFormData.title = value;
      newFormData.slug = slug;

      // Only auto-populate metaTitle if not manually edited
      if (!manuallyEdited.metaTitle) {
        newFormData.seoMetadata = {
          ...newFormData.seoMetadata,
          metaTitle: value
        };
      }
    } else if (name === "slug") {
      // Remove spaces and convert to lowercase with hyphens
      const cleanSlug = value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').replace(/(^-|-$)/g, '');
      newFormData.slug = cleanSlug;
    } else if (name === "excerpt") {
      newFormData.excerpt = value;

      // Only auto-populate metaDescription if not manually edited
      if (!manuallyEdited.metaDescription) {
        newFormData.seoMetadata = {
          ...newFormData.seoMetadata,
          metaDescription: value
        };
      }
    } else if (name === "tags") {
      newFormData.tags = value.split(',').map(tag => tag.trim()).filter(tag => tag);
    } else if (name.startsWith("seoMetadata.")) {
      const field = name.split('.')[1];

      // Mark as manually edited
      if (field === 'metaTitle' || field === 'metaDescription') {
        setManuallyEdited(prev => ({ ...prev, [field]: true }));
      }

      if (field === "keywords") {
        newFormData.seoMetadata = {
          ...newFormData.seoMetadata,
          keywords: value.split(',').map(keyword => keyword.trim()).filter(keyword => keyword)
        };
      } else if (field === "focusKeyword") {
        // Remove spaces from focus keyword
        const cleanKeyword = value.replace(/\s+/g, '');
        newFormData.seoMetadata = {
          ...newFormData.seoMetadata,
          [field]: cleanKeyword
        };
      } else {
        newFormData.seoMetadata = {
          ...newFormData.seoMetadata,
          [field]: value
        };
      }
    } else if (type === "checkbox") {
      newFormData[name] = checked;
    } else {
      newFormData[name] = value;
    }

    setFormData(newFormData);

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }

    // Recalculate SEO score immediately for relevant fields
    if (['title', 'excerpt', 'content', 'tags', 'category', 'coverImage'].includes(name) || name.startsWith('seoMetadata.')) {
      calculateSEOScore(newFormData);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const contentHtml = editorRef.current?.getData() || formData.content;
    if (!formData.title.trim()) newErrors.title = "Title is required";
    // if (!formData.excerpt.trim()) newErrors.excerpt = "Excerpt is required";
    if (!contentHtml.trim()) newErrors.content = "Content is required";
    if (!formData.author.trim()) newErrors.author = "Author is required";
    if (!formData.category.trim()) newErrors.category = "Category is required";

    setErrors(newErrors);

    // Scroll to first error
    if (Object.keys(newErrors).length > 0) {
      const firstErrorField = Object.keys(newErrors)[0];
      let element = document.getElementById(firstErrorField);

      // Special handling for content field (CKEditor)
      if (firstErrorField === 'content') {
        element = document.querySelector('.ck-editor');
      }

      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (element.focus) element.focus();
      }
    }

    return Object.keys(newErrors).length === 0;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    formData.status = submissionType;
    setSaving(true);
    const data = new FormData();

    // Always read live HTML from CKEditor (preserves <i>/<em>/<strong> etc.)
    const contentHtml = editorRef.current?.getData() || formData.content;
    data.append('content', contentHtml);

    Object.keys(formData).forEach(key => {
      if (key === 'content') return;
      if (key === 'coverImage' && formData[key]) {
        const coverImg = formData[key].file || formData[key];
        if (coverImg instanceof File) {
          data.append('coverImage', coverImg);
        }
      } else if (key === 'seoMetadata') {
        data.append('seoMetadata', JSON.stringify(formData[key]));
      } else if (key === 'tags') {
        data.append('tags', JSON.stringify(formData[key]));
      } else {
        data.append(key, formData[key]);
      }
    });


    try {
      const response = await axios.post(`${API}seo-blogs`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("SEO Blog created successfully!");
      navigate('/seo-blogs');
    } catch (error) {
      const errorMessage = error.response?.data?.message;
      const validationErrors = error.response?.data?.validationErrors || error.response?.data?.errors;
      const details = error.response?.data?.details;

      if (errorMessage === "SEO Validation failed" || errorMessage?.includes("SEO")) {
        if (validationErrors && validationErrors.length > 0) {
          toast.error(
            <div>
              <strong>Validation Failed</strong>
              <br />Please fix:
              <ul style={{ margin: '8px 0', paddingLeft: '20px' }}>
                {validationErrors.map((error, index) => (
                  <li key={index} style={{ fontSize: '12px' }}>{error}</li>
                ))}
              </ul>
            </div>,
            { autoClose: 10000 }
          );
        } else if (details) {
          toast.error(
            <div>
              <strong>Validation Failed</strong>
              <br />{details}
            </div>,
            { autoClose: 8000 }
          );
        } else {
          toast.error(`Validation failed: ${errorMessage}`);
        }
      } else {
        toast.error(errorMessage || "Error creating blog");
      }
    } finally {
      setSaving(false);
    }
  };

  const getSEOScoreColor = (score) => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'danger';
  };

  return (
    // <div className="container-fluid mx-auto px-0">
    <Row className="mx-auto mx-sm-0 bg-white " style={{ borderRadius: "15px" }}>
      <Col xs={12} className="pb-3 pe-0" style={{ height: '100vh' }}>
        <div style={{ height: '5%', overflow: 'hidden' }} className="d-flex  justify-content-between align-items-center mb-2">
          <h6 className="text-black my-0">New Blog</h6>
          <div>
            {seoScore && (
              <button
                className="buttons-rounded py-1 rounded px-2 small align-items-center border-0 text-white fw-light dashboard-buttons backgroundColor me-3"
                onClick={() => setIsHidden(!isHidden)}>
                {isHidden ? 'Show SEO Score' : 'Hide SEO Score'}
              </button>
            )}
            <button
              className="buttons-rounded py-1 rounded px-2 small align-items-center border-0 text-white fw-light dashboard-buttons bg-secondary me-3"
              onClick={() => navigate('/seo-blogs')}>
              Back to Blogs
            </button>
          </div>
        </div>

        <Row className="" style={{ height: '95%' }}>
          <Col style={{ height: '100%' }} lg={seoScore && !isHidden ? 9 : 12}>
            <Form style={{ height: '100%' }} onSubmit={handleSubmit}>
              <div className="py-2 pt-0 scroll-container" style={{ height: '94%' }}>
                <Card className="mb-4">
                  <Card.Header>
                    <h6 className="mb-0">Basic Information</h6>
                  </Card.Header>
                  <Card.Body>
                    <Row>
                      <Col md={8}>
                        <Form.Group controlId="title" className="mb-3">
                          <Form.Label>
                            Title <span className="text-danger">*</span>
                            <i title="Recommended: 30-60 characters for optimal SEO" className="bi bi-info-circle-fill ms-1 text-muted" style={{ fontSize: '12px', cursor: 'help' }}></i>
                          </Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Enter blog title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            onKeyDown={handleKeyDown}
                            isInvalid={!!errors.title}
                          />
                          <Form.Control.Feedback type="invalid">{errors.title}</Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col md={4}>
                        <Form.Group controlId="slug" className="mb-3">
                          <Form.Label>Slug</Form.Label>
                          <Form.Control
                            type="text"
                            name="slug"
                            onKeyDown={handleKeyDown}
                            value={formData.slug}
                            onChange={handleChange}
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group controlId="excerpt" className="mb-3">
                      <Form.Label>
                        Excerpt
                        <i title="Recommended: 120-160 characters for meta description" className="bi bi-info-circle-fill ms-1 text-muted" style={{ fontSize: '12px', cursor: 'help' }}></i>
                      </Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        placeholder="Brief description of your blog post"
                        name="excerpt"
                        value={formData.excerpt}
                        onChange={handleChange}
                        isInvalid={!!errors.excerpt}
                      />
                      <Form.Control.Feedback type="invalid">{errors.excerpt}</Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group controlId="content" className="mb-3">
                      <Form.Label>Content <span className="text-danger">*</span></Form.Label>
                      <CKEditorComponent
                        ref={editorRef}
                        content={formData.content}
                        onChange={(data) => {
                          setFormData((prev) => {
                            const newFormData = { ...prev, content: data };
                            calculateSEOScore(newFormData);
                            return newFormData;
                          });
                        }}
                      />
                      <Form.Text className="text-muted">
                        Word count: {formData.content.replace(/<[^>]*>/g, '').split(/\s+/).filter(word => word).length}
                      </Form.Text>
                      {!formData?.content?.length && (
                        errors.content && <div className="text-danger small mt-1">{errors.content}</div>
                      )}
                    </Form.Group>

                    <Row>
                      <Col md={6}>
                        <Form.Group controlId="author" className="mb-3">
                          <Form.Label>Author <span className="text-danger">*</span></Form.Label>
                          <Form.Control
                            as="select"
                            name="author"
                            value={formData.author}
                            onChange={handleChange}
                            isInvalid={!!errors.author}
                            disabled={authorsLoading}
                          >
                            <option value="">
                              {authorsLoading
                                ? "Loading authors..."
                                : authors.length === 0
                                  ? "No authors available"
                                  : "Select Author"}
                            </option>
                            {authors.map((author) => (
                              <option key={author._id} value={author._id}>
                                {author.name}
                              </option>
                            ))}
                          </Form.Control>
                          <Form.Control.Feedback type="invalid">{errors.author}</Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group controlId="category" className="mb-3">
                          <Form.Label>Category <span className="text-danger">*</span></Form.Label>
                          <Form.Control
                            as="select"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            isInvalid={!!errors.category}
                          >
                            <option value="">Select category</option>
                            {categories.map(category => (
                              <option key={category._id} value={category._id}>
                                {category.name}
                              </option>
                            ))}
                          </Form.Control>
                          <Form.Control.Feedback type="invalid">{errors.category}</Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group controlId="tags" className="mb-3">
                      <Form.Label>Tags</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="react, javascript, web development"
                        name="tags"
                        value={formData.tagsInput || ""}
                        onChange={(e) => setFormData({ ...formData, tagsInput: e.target.value })}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === ",") {
                            e.preventDefault();
                            const input = formData.tagsInput?.trim();
                            if (input) {
                              // Split by comma and process each tag
                              const newTags = input.split(',').map(tag => tag.trim().replace(/\s+/g, '')).filter(tag => tag && !formData.tags.includes(tag));
                              if (newTags.length > 0) {
                                setFormData({
                                  ...formData,
                                  tags: [...formData.tags, ...newTags],
                                  tagsInput: ""
                                });
                                calculateSEOScore({ ...formData, tags: [...formData.tags, ...newTags] });
                              } else {
                                setFormData({ ...formData, tagsInput: "" });
                              }
                            }
                          }
                        }}
                        onBlur={(e) => {
                          const input = e.target.value.trim();
                          if (input) {
                            // Handle paste with multiple comma-separated tags
                            const newTags = input.split(',').map(tag => tag.trim().replace(/\s+/g, '')).filter(tag => tag && !formData.tags.includes(tag));
                            if (newTags.length > 0) {
                              setFormData({
                                ...formData,
                                tags: [...formData.tags, ...newTags],
                                tagsInput: ""
                              });
                              calculateSEOScore({ ...formData, tags: [...formData.tags, ...newTags] });
                            } else {
                              setFormData({ ...formData, tagsInput: "" });
                            }
                          }
                        }}
                      />
                      <Form.Text className="text-muted">
                        Current tags:{" "}
                        {formData.tags.length > 0
                          ? formData.tags.map((tag, i) => (
                            <Badge key={i} bg="secondary" className="me-1" style={{ cursor: 'pointer' }} onClick={() => {
                              const newTags = formData.tags.filter((_, index) => index !== i);
                              setFormData({ ...formData, tags: newTags });
                              calculateSEOScore({ ...formData, tags: newTags });
                            }}>
                              {tag} ×
                            </Badge>
                          ))
                          : "None"}
                      </Form.Text>
                    </Form.Group>

                    <Form.Group controlId="coverImage" className="mb-3">
                      <Form.Label>
                        Cover Image
                      </Form.Label>
                      <Form.Control
                        type="file"
                        name="coverImage"
                        onChange={handleChange}
                        accept="image/*"
                        isInvalid={!!errors.coverImage}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.coverImage}
                      </Form.Control.Feedback>
                    </Form.Group>

                    {/* <Row>
                      <Col md={6}>
                        <Form.Group controlId="status" className="mb-3">
                          <Form.Label>Status</Form.Label>
                          <Form.Control
                            as="select"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                          >
                            <option value="draft">Draft</option>
                            <option value="published">Published</option>
                            <option value="archived">Archived</option>
                          </Form.Control>
                        </Form.Group>
                      </Col>

                    </Row> */}
                  </Card.Body>
                </Card>

                <Card className="mb-4">
                  <Card.Header>
                    <h6 className="mb-0">SEO Settings</h6>
                  </Card.Header>
                  <Card.Body>
                    <Form.Group controlId="metaTitle" className="mb-3">
                      <Form.Label>
                        Meta Title
                        <i title="Recommended: 30-60 characters for search engines" className="bi bi-info-circle-fill ms-1 text-muted" style={{ fontSize: '12px', cursor: 'help' }}></i>
                      </Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="SEO title for search engines"
                        name="seoMetadata.metaTitle"
                        value={formData.seoMetadata.metaTitle}
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}
                      />
                    </Form.Group>

                    <Form.Group controlId="metaDescription" className="mb-3">
                      <Form.Label>
                        Meta Description
                        <i title="Recommended: 120-160 characters for search results" className="bi bi-info-circle-fill ms-1 text-muted" style={{ fontSize: '12px', cursor: 'help' }}></i>
                      </Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={2}
                        placeholder="SEO description for search engines"
                        name="seoMetadata.metaDescription"
                        value={formData.seoMetadata.metaDescription}
                        onChange={handleChange}
                      />
                    </Form.Group>

                    <Row>
                      <Col md={6}>
                        <Form.Group controlId="focusKeyword" className="mb-3">
                          <Form.Label>Focus Keyword</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Main SEO keyword"
                            name="seoMetadata.focusKeyword"
                            value={formData.seoMetadata.focusKeyword}
                            onChange={handleChange}
                            onKeyDown={handleKeyDown}
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>

                      </Col>
                    </Row>

                    <Form.Group controlId="keywords" className="mb-3">
                      <Form.Label>Keywords</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="SEO, optimization, blog, content marketing"
                        name="seoMetadata.keywords"
                        value={formData.keywordsInput || ""}
                        onChange={(e) => setFormData({ ...formData, keywordsInput: e.target.value })}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === ",") {
                            e.preventDefault();
                            const input = formData.keywordsInput?.trim();
                            if (input) {
                              // Split by comma and process each keyword
                              const newKeywords = input.split(',').map(keyword => keyword.trim().replace(/\s+/g, '')).filter(keyword => keyword && !formData.seoMetadata.keywords.includes(keyword));
                              if (newKeywords.length > 0) {
                                setFormData({
                                  ...formData,
                                  seoMetadata: {
                                    ...formData.seoMetadata,
                                    keywords: [...formData.seoMetadata.keywords, ...newKeywords]
                                  },
                                  keywordsInput: ""
                                });
                              } else {
                                setFormData({ ...formData, keywordsInput: "" });
                              }
                            }
                          }
                        }}
                        onBlur={(e) => {
                          const input = e.target.value.trim();
                          if (input) {
                            // Handle paste with multiple comma-separated keywords
                            const newKeywords = input.split(',').map(keyword => keyword.trim().replace(/\s+/g, '')).filter(keyword => keyword && !formData.seoMetadata.keywords.includes(keyword));
                            if (newKeywords.length > 0) {
                              setFormData({
                                ...formData,
                                seoMetadata: {
                                  ...formData.seoMetadata,
                                  keywords: [...formData.seoMetadata.keywords, ...newKeywords]
                                },
                                keywordsInput: ""
                              });
                            } else {
                              setFormData({ ...formData, keywordsInput: "" });
                            }
                          }
                        }}
                      />
                      <Form.Text className="text-muted">
                        Current keywords:{" "}
                        {formData.seoMetadata.keywords.length > 0
                          ? formData.seoMetadata.keywords.map((keyword, i) => (
                            <Badge key={i} bg="info" className="me-1" style={{ cursor: 'pointer' }} onClick={() => {
                              const newKeywords = formData.seoMetadata.keywords.filter((_, index) => index !== i);
                              setFormData({
                                ...formData,
                                seoMetadata: { ...formData.seoMetadata, keywords: newKeywords }
                              });
                            }}>
                              {keyword} ×
                            </Badge>
                          ))
                          : "None"}
                      </Form.Text>
                    </Form.Group>
                  </Card.Body>
                </Card>

              </div>
              <div style={{ height: '6%', overflow: 'hidden' }} className="d-flex py-2  justify-content-end gap-2">
                <button onClick={() => setSubmissionType('draft')} type="submit" className="buttons-rounded py-1 rounded px-3 small align-items-center border-0 text-white fw-light dashboard-buttons backgroundColor">Save</button>
                <button
                  onClick={() => setSubmissionType('published')}
                  className="buttons-rounded py-1 rounded px-3 small align-items-center border-0 text-white fw-light dashboard-buttons backgroundColor" type="submit" disabled={saving}>
                  {saving ? <Spinner as="span" animation="border" size="sm" className="me-2" /> : null}
                  Save & Publish
                </button>
              </div>
            </Form>
          </Col>

          {seoScore && !isHidden && (
            <Col lg={3} >
              <Card className="sticky-top">
                <Card.Header className="d-flex justify-content-between align-items-center">
                  <h6 className="mb-0">SEO Analysis</h6>
                  <Badge bg={getSEOScoreColor(seoScore.score)} className="fs-6">
                    {seoScore.score}% (Grade {seoScore.grade})
                  </Badge>
                </Card.Header>
                <Card.Body>
                  {seoScore.checks.map((check, index) => (
                    <div key={index} className="mb-2">
                      <div className="d-flex justify-content-between align-items-center">
                        <small className="fw-bold">{check.type}</small>
                        <Badge bg={check.status === 'good' ? 'success' : 'warning'} className="small">
                          {check.status === 'good' ? '✓' : '!'}
                        </Badge>
                      </div>
                      <small className="text-muted">{check.message}</small>
                    </div>
                  ))}
                </Card.Body>
              </Card>
            </Col>
          )}
        </Row>
      </Col>
    </Row>
    // </div>
  );
};

export default SeoBlogCreate;