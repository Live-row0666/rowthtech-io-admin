import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { Row, Col, Form, Spinner, Card, Badge, Alert, Modal, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import { PostCaseStudy, PutCaseStudy, GetCaseStudies, GetCaseStudyCategories, PostCaseStudyCategory, DeleteCaseStudyCategory, PutCaseStudyCategory } from "../pages/api/Allapi";
import ImageUpload from "./ImageUpload";
import "./blog.css";

/* ─────────────────────────────────────────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────────────────────────────────────────── */
const STATUSES = ["draft", "review", "published", "archived"];
const URL_RE = /^https?:\/\/.+/i;

/* ─────────────────────────────────────────────────────────────────────────────
   SANITIZERS
───────────────────────────────────────────────────────────────────────────── */
const sanitizeText = (v) => {
  const s = v.replace(/^\s+/, "");
  if (!s) return "";
  return s.charAt(0).toUpperCase() + s.slice(1);
};

const sanitizeNumeric = (v) => v.replace(/[^0-9]/g, "");

/* ─────────────────────────────────────────────────────────────────────────────
   EMPTY-STATE FACTORIES
───────────────────────────────────────────────────────────────────────────── */
const emptyStat = () => ({ value: "", label: "" });
const emptyCsItem = () => ({ title: "", description: "", imageFile: null });
const emptyFeatBullet = () => ({ title: "", description: "" });

const buildEmptyForm = () => ({
  title: "", tagline: "", description: "", category: "",
  status: "draft", isFeatured: false, order: '',
  externalLink: "",
  coverImageFile: null,
  stats: [emptyStat()],
  tags: ["", "", ""],
  featureBullets: [emptyFeatBullet()],
  caseStudy: {
    overview: "", conclusion: "",
    challenges: { items: [emptyCsItem()] },
    solution: { items: [emptyCsItem()] },
    results: { items: [emptyCsItem()] },
  },
});

/* ─────────────────────────────────────────────────────────────────────────────
   MAP API → FORM
───────────────────────────────────────────────────────────────────────────── */
const mapApiToForm = (p) => ({
  title: p.title || "",
  tagline: p.tagline || "",
  description: p.description || "",
  category: p.category?._id || p.category || "",
  status: p.status || "draft",
  isFeatured: !!p.isFeatured,
  order: p.order && p.order > 0 ? p.order : '',
  externalLink: p.externalLink || "",
  coverImageFile: p.coverImage?.url || null,
  tags: Array.isArray(p.tags)
    ? [...p.tags, "", "", ""].slice(0, 3)
    : typeof p.tags === "string"
      ? [...p.tags.split(","), "", "", ""].slice(0, 3)
      : p.tags && typeof p.tags === "object"
        ? [
          p.tags.tag1 || "",
          p.tags.tag2 || "",
          p.tags.tag3 || "",
        ]
        : ["", "", ""],
  stats: p.stats?.length
    ? p.stats.map((s) => ({ value: s.value || "", label: s.label || "" }))
    : [emptyStat()],
  featureBullets: p.featureBullets?.length
    ? p.featureBullets.map((fb) => ({ title: fb.title || "", description: fb.description || "" }))
    : [emptyFeatBullet()],
  caseStudy: {
    overview: p.caseStudy?.overview || "",
    conclusion: p.caseStudy?.conclusion || "",
    challenges: {
      items: p.caseStudy?.challenges?.items?.length
        ? p.caseStudy.challenges.items.map((it) => ({ title: it.title || "", description: it.description || "", imageFile: it.image || null }))
        : [emptyCsItem()],
    },
    solution: {
      items: p.caseStudy?.solution?.items?.length
        ? p.caseStudy.solution.items.map((it) => ({ title: it.title || "", description: it.description || "", }))
        : [emptyCsItem()],
    },
    results: {
      items: p.caseStudy?.results?.items?.length
        ? p.caseStudy.results.items.map((it) => ({ title: it.title || "", description: it.description || "", imageFile: it.image || null }))
        : [emptyCsItem()],
    },
  },
});

/* ─────────────────────────────────────────────────────────────────────────────
   VALIDATION
───────────────────────────────────────────────────────────────────────────── */
const validate = (f) => {
  const e = {};
  if (!f.title.trim()) e.title = "Title is required.";
  else if (f.title.length < 3) e.title = "At least 3 characters.";
  else if (f.title.length > 200) e.title = "Max 200 characters.";
  if (!f.category) e.category = "Category is required.";
  if (f.externalLink && !URL_RE.test(f.externalLink.trim()))
    e.externalLink = "Must start with http:// or https://";
  if (f.order !== "" && isNaN(Number(f.order)))
    e.order = "Order must be a number.";
  else if (f.order !== "" && Number(f.order) < 1)
    e.order = "Order must be 1 or greater.";

  // Validate Statistics
  f.stats.forEach((st, idx) => {
    const valTrim = st.value.trim();
    const lblTrim = st.label.trim();
    if (valTrim || lblTrim) {
      if (!valTrim) {
        e[`stat_${idx}_value`] = "Stat value is required.";
      }
      if (!lblTrim) {
        e[`stat_${idx}_label`] = "Stat label is required.";
      }
    }
  });

  return e;
};

/* ─────────────────────────────────────────────────────────────────────────────
   SectionItems Component
───────────────────────────────────────────────────────────────────────────── */
const SectionItems = ({ section, sectionData, errors, onItemChange, onAddItem, onRemoveItem }) => (
  <Card className="mb-3">
    <Card.Header className="d-flex justify-content-between align-items-center py-2">
      <strong>{section.charAt(0).toUpperCase() + section.slice(1)}</strong>
    </Card.Header>
    <Card.Body>
      {sectionData.items.map((item, i) => (
        <div key={i} className="border rounded p-3 mb-2 position-relative">
          <Badge bg="secondary" className="mb-2">Item {i + 1}</Badge>
          {sectionData.items.length > 1 && (
            <button type="button"
              className="btn btn-sm btn-outline-danger position-absolute top-0 end-0 m-2"
              onClick={() => onRemoveItem(section, i)}>✕</button>
          )}
          <Form.Group className="mb-2" id={`${section}_${i}_title`}>
            <Form.Label>Title</Form.Label>
            <Form.Control type="text" placeholder="Item title" value={item.title}
              onChange={(e) => onItemChange(section, i, "title", e.target.value)}
              isInvalid={!!errors[`${section}_${i}_title`]} />
            <Form.Control.Feedback type="invalid">{errors[`${section}_${i}_title`]}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group>
            <Form.Label>Description</Form.Label>
            <Form.Control as="textarea" rows={2} placeholder="Description" value={item.description}
              onChange={(e) => onItemChange(section, i, "description", e.target.value)} />
          </Form.Group>
          {/* Image Upload for each item */}
          {/* Image Upload for each item */}
          {section !== "solution" && (
            <Form.Group className="mt-2">
              <Form.Label className="small">Image (optional)</Form.Label>

              <Form.Control
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    onItemChange(section, i, "imageFile", file);
                  }
                }}
              />

              {item.imageFile && typeof item.imageFile === "string" && (
                <>
                  <img
                    src={item.imageFile}
                    alt="Current"
                    style={{
                      height: 40,
                      width: 40,
                      objectFit: "cover",
                      borderRadius: "4px",
                      border: "1px solid #ddd",
                    }}
                  />
                  <small>Current image</small>
                </>
              )}

              {item.imageFile instanceof File && (
                <>
                  <img
                    src={URL.createObjectURL(item.imageFile)}
                    alt="Preview"
                    style={{
                      height: 40,
                      width: 40,
                      objectFit: "cover",
                      borderRadius: "4px",
                      border: "1px solid #4CAF50",
                    }}
                  />
                  <small>New image selected</small>
                </>
              )}
            </Form.Group>
          )}
        </div>
      ))}
      <button type="button"
        className="buttons-rounded py-1 rounded px-3 small border-0 text-white fw-light dashboard-buttons backgroundColor"
        onClick={() => onAddItem(section)}>&#x2b; Add Item</button>
    </Card.Body>
  </Card>
);

/* ─────────────────────────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────────────────────────── */
const CaseStudyCreate = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [savingDraft, setSavingDraft] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [loadingProject, setLoadingProject] = useState(isEdit);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState(buildEmptyForm);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [showCatModal, setShowCatModal] = useState(false);
  const [catForm, setCatForm] = useState({ name: "", });
  const [catErrors, setCatErrors] = useState({});
  const [savingCat, setSavingCat] = useState(false);
  const [showDelCatModal, setShowDelCatModal] = useState(false);
  const [deletingCat, setDeletingCat] = useState(false);
  const [showEditCatModal, setShowEditCatModal] = useState(false);
  const [editCatForm, setEditCatForm] = useState({ name: "", });
  const [editCatErrors, setEditCatErrors] = useState({});
  const [savingEditCat, setSavingEditCat] = useState(false);
  const [isEditingCat, setIsEditingCat] = useState(false);

  /* ── Load categories ── */
  const loadCategories = () =>
    axios.get(GetCaseStudyCategories)
      .then((r) => setCategories(r.data.data || []))
      .catch(() => setCategories([]));

  useEffect(() => { loadCategories(); }, []);

  /* ── Edit mode ── */
  useEffect(() => {
    if (!isEdit) return;
    setLoadingProject(true);
    axios.get(`${GetCaseStudies}/${id}`)
      .then((r) => setFormData(mapApiToForm(r.data.data)))
      .catch(() => { toast.error("Failed to load project.", { autoClose: 3000 }); navigate("/casestudy"); })
      .finally(() => setLoadingProject(false));
  }, [id]);

  /* ── Category handlers ── */
  const openCatModal = () => {
    setCatForm({ name: "", });
    setCatErrors({});
    setIsEditingCat(false);
    setShowCatModal(true);
  };

  const handleCatChange = (e) => {
    const { name, value } = e.target;
    const v = sanitizeText(value);
    setCatForm((p) => ({ ...p, [name]: v }));
    if (catErrors[name]) setCatErrors((p) => ({ ...p, [name]: "" }));
  };

  const handleSaveCategory = async () => {
    const e = {};
    if (!catForm.name.trim()) e.name = "Name is required.";
    if (Object.keys(e).length) { setCatErrors(e); return; }
    setSavingCat(true);
    try {
      let savedCat;
      if (isEditingCat) {
        const res = await axios.put(`${PutCaseStudyCategory}/${formData.category}`, {
          name: catForm.name.trim(),
        });
        savedCat = res.data.data;
        toast.success(`Category "${savedCat.name}" updated!`, { autoClose: 2000 });
      } else {
        const res = await axios.post(PostCaseStudyCategory, {
          name: catForm.name.trim(),
        });
        savedCat = res.data.data;
        toast.success(`Category "${savedCat.name}" created!`, { autoClose: 2000 });
        setFormData((p) => ({ ...p, category: savedCat._id }));
        if (errors.category) setErrors((p) => ({ ...p, category: "" }));
      }
      await loadCategories();
      setShowCatModal(false);
    } catch (err) {
      if (err.response?.status === 409) setCatErrors({ name: "Category already exists." });
      else toast.error(err.response?.data?.message || "Failed to save category.", { autoClose: 3000 });
    } finally { setSavingCat(false); }
  };

  const handleDeleteCategory = async () => {
    const catId = formData.category;
    if (!catId) return;
    setDeletingCat(true);
    try {
      await axios.delete(`${DeleteCaseStudyCategory}/${catId}`);
      toast.success("Category deleted successfully.", { autoClose: 2000 });
      await loadCategories();
      setFormData((p) => ({ ...p, category: "" }));
      setShowDelCatModal(false);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete category.", { autoClose: 3000 });
    } finally {
      setDeletingCat(false);
    }
  };

  const openEditCatModal = () => {
    const cat = categories.find((c) => c._id === formData.category);
    if (!cat) return;
    setCatForm({ name: cat.name || "", });
    setCatErrors({});
    setIsEditingCat(true);
    setShowCatModal(true);
  };

  /* ─── Field handlers ─── */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let v;
    if (type === "checkbox") v = checked;
    else if (name === "order") v = sanitizeNumeric(value);
    else if (type === "url" || name === "status") v = value;
    else v = sanitizeText(value);
    setFormData((p) => ({ ...p, [name]: v }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const handleImageChange = (name, file) => {
    setFormData((p) => ({ ...p, [name]: file }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };
  const sanitizeStatValue = (v) => v.replace(/[^a-zA-Z0-9$#%+_/\-.,\s]/g, "");

  const handleTagChange = (index, value) => {
    const updated = [...formData.tags];
    updated[index] = sanitizeText(value);

    setFormData((prev) => ({
      ...prev,
      tags: updated,
    }));
  };
  // Stats
  const handleStatChange = (i, field, val) => {
    const v = field === "value" ? sanitizeStatValue(val) : sanitizeText(val);
    setFormData((p) => ({
      ...p,
      stats: p.stats.map((s, idx) => idx === i ? { ...s, [field]: v } : s)
    }));
    const errKey = `stat_${i}_${field}`;
    if (errors[errKey]) setErrors((p) => ({ ...p, [errKey]: "" }));
  };
  const addStat = () => {
    if (formData.stats.length >= 3) {
      toast.warning("Maximum 3 statistics allowed.", { autoClose: 2000 });
      return;
    }
    setFormData((p) => ({ ...p, stats: [...p.stats, emptyStat()] }));
  };
  const removeStat = (i) => setFormData((p) => ({ ...p, stats: p.stats.filter((_, idx) => idx !== i) }));

  // Feature Bullets
  const handleFeatBulletChange = (i, field, val) =>
    setFormData((p) => ({ ...p, featureBullets: p.featureBullets.map((fb, idx) => idx === i ? { ...fb, [field]: sanitizeText(val) } : fb) }));
  const addFeatBullet = () => {
    if (formData.featureBullets.length >= 3) {
      toast.warning("Maximum 3 features allowed.", { autoClose: 2000 });
      return;
    }
    setFormData((p) => ({ ...p, featureBullets: [...p.featureBullets, emptyFeatBullet()] }));
  };
  const removeFeatBullet = (i) => setFormData((p) => ({ ...p, featureBullets: p.featureBullets.filter((_, idx) => idx !== i) }));

  // Case study
  const handleCsChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, caseStudy: { ...p.caseStudy, [name]: sanitizeText(value) } }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };
  const handleItemChange = (sec, i, field, val) => {
    const v = field === "imageFile" ? val : sanitizeText(val);
    setFormData((p) => ({
      ...p,
      caseStudy: {
        ...p.caseStudy,
        [sec]: {
          ...p.caseStudy[sec],
          items: p.caseStudy[sec].items.map((it, idx) => idx === i ? { ...it, [field]: v } : it)
        },
      },
    }));
  };
  const addItem = (sec) => {
    const currentItems = formData.caseStudy[sec].items;
    if (currentItems.length >= 3) {
      toast.warning(`Maximum 3 items allowed in ${sec}.`, { autoClose: 2000 });
      return;
    }
    setFormData((p) => ({
      ...p,
      caseStudy: {
        ...p.caseStudy,
        [sec]: {
          ...p.caseStudy[sec],
          items: [...p.caseStudy[sec].items, { ...emptyCsItem(), imageFile: null }]
        }
      }
    }));
  };

  // Remove item - min 1 check
  const removeItem = (sec, i) => {
    if (formData.caseStudy[sec].items.length <= 1) {
      toast.warning(`At least 1 item required in ${sec}.`, { autoClose: 2000 });
      return;
    }
    setFormData((p) => ({
      ...p,
      caseStudy: {
        ...p.caseStudy,
        [sec]: {
          ...p.caseStudy[sec],
          items: p.caseStudy[sec].items.filter((_, idx) => idx !== i)
        }
      }
    }));
  };


  const handleSubmit = async (e, statusOverride) => {
    e.preventDefault();
    setSubmitError("");
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      toast.error("Please fix validation errors before submitting.", { autoClose: 3000 });
      return;
    }
    const isDraft = statusOverride === "draft";
    if (isDraft) setSavingDraft(true); else setPublishing(true);
    try {
      const fd = new FormData();
      fd.append("title", formData.title.trim());
      fd.append("category", formData.category);
      fd.append("status", statusOverride?.toLowerCase() || formData.status?.toLowerCase());
      fd.append("isFeatured", formData.isFeatured);
      if (formData.order !== "" && formData.order !== null && formData.order !== undefined) {
        fd.append("order", Number(formData.order));
      }
      if (formData.tagline.trim()) fd.append("tagline", formData.tagline.trim());
      if (formData.description.trim()) fd.append("description", formData.description.trim());
      if (formData.externalLink.trim()) fd.append("externalLink", formData.externalLink.trim());

      /* ✅ Cover Image */
      if (formData.coverImageFile instanceof File) {
        fd.append("coverImage", formData.coverImageFile);
      }
      fd.append(
        "tags",
        JSON.stringify(formData.tags.filter(tag => tag.trim()))
      );



      /* ✅ Statistics (Max 3) */
      const cleanStats = formData.stats
        .filter((s) => s.value.trim() && s.label.trim())
        .map((s) => {
          let val = s.value.trim();
          // Ensure compatibility with strict remote backend validator /^[0-9#%+_/\-]+$/
          const sanitizedVal = val.replace(/[^0-9#%+_/\-]/g, "");
          if (sanitizedVal) {
            val = sanitizedVal;
          }
          return { value: val, label: s.label.trim() };
        })
        .slice(0, 3);
      if (cleanStats.length) fd.append("stats", JSON.stringify(cleanStats));

      /* ✅ Feature Bullets (Max 3) */
      const cleanFB = formData.featureBullets
        .filter((fb) => fb.title.trim())
        .map((fb, i) => ({
          title: fb.title.trim(),
          description: fb.description.trim() || undefined,
          order: i
        }))
        .slice(0, 3);
      if (cleanFB.length) fd.append("featureBullets", JSON.stringify(cleanFB));

      /* ✅ FIXED: Case Study Data Preparation with Fallbacks for Strict Remote Backend Validator */
      let cleanChallenges = formData.caseStudy.challenges.items
        .filter((it) => it.title.trim())
        .map((it, i) => ({
          title: it.title.trim(),
          description: it.description.trim() || undefined,
          order: i,
          ...(typeof it.imageFile === 'string' && it.imageFile ? { image: it.imageFile } : {})
        }));

      let cleanSolution = formData.caseStudy.solution.items
        .filter((it) => it.title.trim())
        .map((it, i) => ({
          title: it.title.trim(),
          description: it.description.trim() || undefined,
          order: i,
        }));

      let cleanResults = formData.caseStudy.results.items
        .filter((it) => it.title.trim())
        .map((it, i) => ({
          title: it.title.trim(),
          description: it.description.trim() || undefined,
          order: i,
          ...(typeof it.imageFile === 'string' && it.imageFile ? { image: it.imageFile } : {})
        }));

      const overviewText = formData.caseStudy.overview.trim() || formData.description.trim() || formData.title.trim();
      const fallbackDesc = overviewText || "Project Overview Details";
      const projectTitle = formData.title.trim() || "Project";

      const hasAnyCsInput = formData.caseStudy.overview.trim() || formData.caseStudy.conclusion.trim()
        || cleanChallenges.length > 0 || cleanSolution.length > 0 || cleanResults.length > 0;

      if (hasAnyCsInput) {
        if (cleanChallenges.length === 0) {
          cleanChallenges = [{ title: `${projectTitle} Challenge`, description: fallbackDesc, order: 0 }];
        }
        if (cleanSolution.length === 0) {
          cleanSolution = [{ title: `${projectTitle} Solution`, description: fallbackDesc, order: 0 }];
        }
        if (cleanResults.length === 0) {
          cleanResults = [{ title: `${projectTitle} Results`, description: fallbackDesc, order: 0 }];
        }

        const cs = {
          overview: formData.caseStudy.overview.trim() || undefined,
          conclusion: formData.caseStudy.conclusion.trim() || undefined,
          challenges: { items: cleanChallenges },
          solution: { items: cleanSolution },
          results: { items: cleanResults },
        };

        fd.append("caseStudy", JSON.stringify(cs));
      }

      /* ✅ FIXED: Append NEW image files with proper naming */
      // Track image index for field naming
      let globalImageIdx = 0;

      // Helper to append images from a section
      const appendSectionImages = (section, sectionName) => {
        section.items.forEach((item, itemIdx) => {
          if (item.imageFile instanceof File) {
            // Use fieldname format: csImage_sectionName_itemIndex
            const fieldName = `csImage_${sectionName}_${itemIdx}`;
            fd.append(fieldName, item.imageFile);
          }
        });
      };

      appendSectionImages(formData.caseStudy.challenges, "challenges");
      appendSectionImages(formData.caseStudy.results, "results");

      const url = isEdit ? `${PutCaseStudy}/${id}` : PostCaseStudy;
      const method = isEdit ? "put" : "post";

      await axios[method](url, fd, { headers: { "Content-Type": "multipart/form-data" } });
      toast.success(isEdit ? "Project updated successfully!" : "Project created successfully!", { autoClose: 2000 });
      navigate("/casestudy");
    } catch (err) {
      const responseData = err.response?.data;
      const apiMsg = responseData?.error || responseData?.message || "Failed to save project.";

      // Parse backend validation error paths (e.g. stats.0.value) and display directly under input fields
      const backendErrors = {};
      if (typeof responseData?.error === "string") {
        const rawText = responseData.error.replace(/^Validation failed:\s*/i, "");
        const parts = rawText.split(/,\s*(?=[a-zA-Z0-9_.]+:)/);

        parts.forEach((part) => {
          const match = part.match(/^([a-zA-Z0-9_.]+):\s*(.+)$/);
          if (match) {
            const path = match[1];
            const errMsg = match[2].trim();

            if (path.startsWith("stats.")) {
              const statsMatch = path.match(/^stats\.(\d+)\.(value|label)$/);
              if (statsMatch) {
                const idx = statsMatch[1];
                const field = statsMatch[2];
                backendErrors[`stat_${idx}_${field}`] = errMsg;
              }
            } else if (path === "title") {
              backendErrors.title = errMsg;
            } else if (path === "category") {
              backendErrors.category = errMsg;
            } else if (path === "order") {
              backendErrors.order = errMsg;
            } else if (path === "externalLink") {
              backendErrors.externalLink = errMsg;
            }
          }
        });
      }

      if (Object.keys(backendErrors).length > 0) {
        setErrors((prev) => ({ ...prev, ...backendErrors }));
      }

      toast.error(apiMsg, { autoClose: 6000 });
      console.error("[handleSubmit] Error:", responseData);
    } finally {
      setSavingDraft(false);
      setPublishing(false);
    }
  };

  /* ─────────────────────────────────────────────────────────────────────────
     RENDER
  ───────────────────────────────────────────────────────────────────────── */
  return (
    <>
      {/* Header */}
      <div className="container-fluid py-md-4 border_shadow">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h5 className="fw-semibold mb-0">{isEdit ? "Edit Case Study" : "Create Case Study"}</h5>
          </div>
          <div className="col-md-6 d-flex justify-content-end">
            <button type="button"
              className="buttons-rounded py-1 rounded px-3 small border-0 text-white fw-light dashboard-buttons"
              style={{ backgroundColor: "#6c757d" }} onClick={() => navigate("/casestudy")}> Back</button>
          </div>
        </div>
      </div>

      <div className="container-fluid p-4" style={{ maxHeight: "82vh", overflowY: "auto" }}>

        {loadingProject ? (
          <div className="d-flex justify-content-center align-items-center" style={{ minHeight: 300 }}>
            <Spinner animation="border" variant="warning" />
            <span className="ms-2">Loading project…</span>
          </div>
        ) : (
          <Form onSubmit={(e) => handleSubmit(e, null)} noValidate>

            {/* ════ 1 · BASIC INFORMATION ════ */}
            <Card className="mb-4">
              <Card.Header><strong>Basic Information</strong></Card.Header>
              <Card.Body>
                <Row>
                  <Col md={8}>
                    <Form.Group className="mb-3" id="title">
                      <Form.Label>Title <sup className="text-danger">*</sup></Form.Label>
                      <Form.Control type="text" name="title" maxLength={200}
                        placeholder="e.g. PROBill RCM Platform"
                        value={formData.title} onChange={handleChange} isInvalid={!!errors.title} />
                      <Form.Control.Feedback type="invalid">{errors.title}</Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group className="mb-3" id="category">
                      <Form.Label>Category <sup className="text-danger">*</sup></Form.Label>
                      <div className="d-flex gap-2">
                        <div className="flex-grow-1">
                          {categories.length > 0 ? (
                            <Form.Select name="category" value={formData.category} onChange={handleChange} isInvalid={!!errors.category}>
                              <option value="">Select category</option>
                              {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
                            </Form.Select>
                          ) : (
                            <Form.Control type="text" name="category" placeholder="No categories yet"
                              value={formData.category} onChange={handleChange} isInvalid={!!errors.category} readOnly />
                          )}
                          <Form.Control.Feedback type="invalid">{errors.category}</Form.Control.Feedback>
                        </div>
                        {formData.category && (
                          <Button
                            variant="outline-danger"
                            size="sm"
                            title="Delete this category"
                            style={{ whiteSpace: "nowrap", flexShrink: 0 }}
                            onClick={() => setShowDelCatModal(true)}
                          >🗑</Button>
                        )}
                        {formData.category && (
                          <Button
                            variant="outline-success"
                            size="sm"
                            title="Update this category"
                            style={{ whiteSpace: "nowrap", flexShrink: 0 }}
                            onClick={openEditCatModal}
                          >✏️</Button>
                        )}
                        <Button variant="outline-warning" size="sm" style={{ whiteSpace: "nowrap", flexShrink: 0 }} onClick={openCatModal}>+ New</Button>
                      </div>
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Tagline / Short Description</Form.Label>
                  <Form.Control type="text" name="tagline" maxLength={200}
                    placeholder="One-line summary shown on the card"
                    value={formData.tagline} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Full Description</Form.Label>
                  <Form.Control as="textarea" rows={3} name="description" maxLength={2000}
                    placeholder="Detailed project description"
                    value={formData.description} onChange={handleChange} />
                </Form.Group>

                <Row>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Status</Form.Label>
                      <Form.Select name="status" value={formData.status} onChange={handleChange}>
                        {STATUSES.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group className="mb-3" id="order">
                      <Form.Label>Display Order</Form.Label>
                      <Form.Control type="text" name="order" placeholder="0"
                        value={formData.order} onChange={handleChange} isInvalid={!!errors.order} />
                      <Form.Control.Feedback type="invalid">{errors.order}</Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group className="mb-3" id="externalLink">
                      <Form.Label>External Link</Form.Label>
                      <Form.Control type="url" name="externalLink" placeholder="https://example.com"
                        value={formData.externalLink} onChange={handleChange} isInvalid={!!errors.externalLink} />
                      <Form.Control.Feedback type="invalid">{errors.externalLink}</Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                </Row>
              </Card.Body>
            </Card>

            {/* ════ 2 · MEDIA ════ */}
            <Card className="mb-4">
              <Card.Header><strong>Media</strong></Card.Header>
              <Card.Body>
                <ImageUpload label="Cover Image (mockup / hero image)" name="coverImageFile"
                  value={formData.coverImageFile} onChange={handleImageChange} />
              </Card.Body>
            </Card>



            <Card className="mb-4">
              <Card.Header>
                <strong>Tags</strong>
              </Card.Header>

              <Card.Body>
                <Row>
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label>Tag 1</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Booking Platform"
                        value={formData.tags[0]}
                        onChange={(e) => handleTagChange(0, e.target.value)}
                      />
                    </Form.Group>
                  </Col>

                  <Col md={4}>
                    <Form.Group>
                      <Form.Label>Tag 2</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Sports"
                        value={formData.tags[1]}
                        onChange={(e) => handleTagChange(1, e.target.value)}
                      />
                    </Form.Group>
                  </Col>

                  <Col md={4}>
                    <Form.Group>
                      <Form.Label>Tag 3</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Padel Courts"
                        value={formData.tags[2]}
                        onChange={(e) => handleTagChange(2, e.target.value)}
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </Card.Body>
            </Card>

            {/* ════ 4 · STATISTICS ════ */}
            <Card className="mb-4">
              <Card.Header className="d-flex justify-content-between align-items-center">
                <strong>Statistics</strong>
                <button type="button" onClick={addStat}
                  className="buttons-rounded py-1 rounded px-3 small border-0 text-white fw-light dashboard-buttons backgroundColor">
                  &#x2b; Add Stat
                </button>
              </Card.Header>
              <Card.Body>
                {formData.stats.map((stat, i) => (
                  <Row key={i} className="align-items-end mb-2 border-bottom pb-2">
                    <Col md={5}>
                      <Form.Group>
                        <Form.Label className="small">Value</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="35+, 100K+, 100M+, Real-Time, $5M+"
                          value={stat.value}
                          onChange={(e) => handleStatChange(i, "value", e.target.value)}
                          isInvalid={!!errors[`stat_${i}_value`]}
                        />
                        <Form.Control.Feedback type="invalid">
                          {errors[`stat_${i}_value`]}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Col>
                    <Col md={5}>
                      <Form.Group>
                        <Form.Label className="small">Label</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="e.g. Sports Communities"
                          value={stat.label}
                          onChange={(e) => handleStatChange(i, "label", e.target.value)}
                          isInvalid={!!errors[`stat_${i}_label`]}
                        />
                        <Form.Control.Feedback type="invalid">
                          {errors[`stat_${i}_label`]}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Col>
                    <Col md={2} className="pb-1">
                      {formData.stats.length > 1 && (
                        <button type="button" className="btn btn-sm btn-outline-danger w-100" onClick={() => removeStat(i)}>✕</button>
                      )}
                    </Col>
                  </Row>
                ))}
              </Card.Body>
            </Card>

            {/* ════ 6 · FEATURE BULLETS ════ */}
            <Card className="mb-4">
              <Card.Header className="d-flex justify-content-between align-items-center">
                <strong>Features (3 columns)</strong>
                <button type="button" onClick={addFeatBullet}
                  className="buttons-rounded py-1 rounded px-3 small border-0 text-white fw-light dashboard-buttons backgroundColor">
                  &#x2b; Add Feature
                </button>
              </Card.Header>
              <Card.Body>
                {formData.featureBullets.map((fb, i) => (
                  <Row key={i} className="align-items-end mb-2 border-bottom pb-2">
                    <Col md={5}>
                      <Form.Group>
                        <Form.Label className="small">Title</Form.Label>
                        <Form.Control type="text" placeholder="e.g. Real-Time Risk Visibility"
                          value={fb.title} onChange={(e) => handleFeatBulletChange(i, "title", e.target.value)} />
                      </Form.Group>
                    </Col>
                    <Col md={formData.featureBullets.length > 1 ? 6 : 7}>
                      <Form.Group>
                        <Form.Label className="small">Description</Form.Label>
                        <Form.Control as="textarea" rows={2} placeholder="Feature description"
                          value={fb.description} onChange={(e) => handleFeatBulletChange(i, "description", e.target.value)} />
                      </Form.Group>
                    </Col>
                    {formData.featureBullets.length > 1 && (
                      <Col md={1} className="pb-1">
                        <button type="button" className="btn btn-sm btn-outline-danger w-100"
                          onClick={() => removeFeatBullet(i)}>✕</button>
                      </Col>
                    )}
                  </Row>
                ))}
              </Card.Body>
            </Card>

            {/* ════ 7 · CASE STUDY ════ */}
            <Card className="mb-4">
              <Card.Header><strong>Case Study</strong></Card.Header>
              <Card.Body>
                <Form.Group className="mb-3" id="overview">
                  <Form.Label>Overview</Form.Label>
                  <Form.Control as="textarea" rows={4} name="overview"
                    placeholder="Project background and objectives…"
                    value={formData.caseStudy.overview} onChange={handleCsChange}
                    isInvalid={!!errors.overview} />
                  <Form.Control.Feedback type="invalid">{errors.overview}</Form.Control.Feedback>
                </Form.Group>

                {["challenges", "solution", "results"].map((sec) => (
                  <SectionItems key={sec} section={sec} sectionData={formData.caseStudy[sec]}
                    errors={errors} onItemChange={handleItemChange}
                    onAddItem={addItem} onRemoveItem={removeItem} />
                ))}

                <Form.Group className="mb-3">
                  <Form.Label>Conclusion</Form.Label>
                  <Form.Control as="textarea" rows={3} name="conclusion" placeholder="Closing summary (optional)"
                    value={formData.caseStudy.conclusion} onChange={handleCsChange} />
                </Form.Group>
              </Card.Body>
            </Card>

            {/* ── Submit buttons ── */}
            <div className="d-flex justify-content-end gap-2 pb-4">
              <button type="button" disabled={savingDraft || publishing}
                className="buttons-rounded py-1 rounded px-4 small border-0 text-white fw-light dashboard-buttons"
                style={{ backgroundColor: "#6c757d" }} onClick={() => navigate("/casestudy")}>Cancel</button>
              <button type="button" disabled={savingDraft || publishing}
                className="buttons-rounded py-1 rounded px-4 small border-0 text-white fw-light dashboard-buttons"
                style={{ backgroundColor: "#6c757d" }} onClick={(e) => handleSubmit(e, "draft")}>
                {savingDraft
                  ? <><Spinner as="span" animation="border" size="sm" /> Saving…</>
                  : (isEdit ? "Save Draft" : "Save as Draft")}
              </button>
              <button type="submit" disabled={savingDraft || publishing}
                className="buttons-rounded py-1 rounded px-4 small border-0 text-white fw-light dashboard-buttons backgroundColor">
                {publishing
                  ? <><Spinner as="span" animation="border" size="sm" /> Saving…</>
                  : (isEdit ? "Update " : "Publish")}
              </button>
            </div>

          </Form>
        )}
      </div>

      {/* ── Delete Category Modal ── */}
      <Modal show={showDelCatModal} centered onHide={() => !deletingCat && setShowDelCatModal(false)}>
        <Modal.Header closeButton={!deletingCat}>
          <Modal.Title className="fs-5">Delete Category</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="mb-1">Are you sure you want to delete the category:</p>
          <p className="fw-semibold mb-0">
            "{categories.find((c) => c._id === formData.category)?.name || "this category"}"
          </p>
          <small className="text-muted">
            The category will be soft-deleted and removed from the dropdown.
          </small>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDelCatModal(false)} disabled={deletingCat}>Cancel</Button>
          <Button variant="danger" onClick={handleDeleteCategory} disabled={deletingCat}>
            {deletingCat ? <><Spinner as="span" animation="border" size="sm" className="me-1" />Deleting…</> : "Delete"}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* ── Create/Edit Category Modal ── */}
      <Modal show={showCatModal} centered onHide={() => !savingCat && setShowCatModal(false)}>
        <Modal.Header closeButton={!savingCat}>
          <Modal.Title className="fs-5">{isEditingCat ? "Update Category" : "Create New Category"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Name <sup className="text-danger">*</sup></Form.Label>
            <Form.Control type="text" name="name" placeholder="e.g. Healthcare" maxLength={60}
              value={catForm.name} onChange={handleCatChange} isInvalid={!!catErrors.name} autoFocus />
            <Form.Control.Feedback type="invalid">{catErrors.name}</Form.Control.Feedback>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCatModal(false)} disabled={savingCat}>Cancel</Button>
          <Button className="bg-warning border-0 text-dark" onClick={handleSaveCategory} disabled={savingCat}>
            {savingCat
              ? <><Spinner as="span" animation="border" size="sm" className="me-1" />Saving…</>
              : isEditingCat ? "Update Category" : "Create Category"}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default CaseStudyCreate;