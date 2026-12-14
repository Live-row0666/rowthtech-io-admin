import React, { useState, useEffect } from "react";
import {
  Form,
  Button,
  Spinner,
  Row,
  Col,
  Modal,
  InputGroup,
  Table,
  OverlayTrigger,
  Tooltip,
} from "react-bootstrap";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import {
  GetCostEstimationLabels,
  AddFeature,
  GetFeatures,
  UpdateFeature,
  DeleteFeature,
  GetAppSizesApi,
} from "../pages/api/Allapi";
import { CiEdit } from "react-icons/ci";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { BsPlusCircle } from "react-icons/bs";
import { MdDelete } from "react-icons/md";
import { BiArrowBack } from "react-icons/bi";

const AddMultipleDetailsForm = () => {
  const { headingId, name } = useParams();
  const navigate = useNavigate();
  const [details, setDetails] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [currentDetail, setCurrentDetail] = useState({
    label: "",
    description: "",
    costPerHr: "",
    hours: "",
    // Per app-size flat pricing
    smallPrice: "",
    mediumPrice: "",
    largePrice: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editDetailId, setEditDetailId] = useState(null);
  const [isDisabled, setIsDisabled] = useState(false);
  const [showFeatureModal, setShowFeatureModal] = useState(false);
  const [selectedLabelId, setSelectedLabelId] = useState(null);
  const [features, setFeatures] = useState([
    {
      label: "", description: "", costPerHr: "", hours: "",
      smallPrice: "", mediumPrice: "", largePrice: "",
    },
  ]);
  const [featureErrors, setFeatureErrors] = useState([]);
  const [labelFeatures, setLabelFeatures] = useState({});
  const [showFeaturesForLabel, setShowFeaturesForLabel] = useState({});
  const [editFeatureId, setEditFeatureId] = useState(null);
  const [showDeleteFeatureModal, setShowDeleteFeatureModal] = useState(false);
  const [featureToDelete, setFeatureToDelete] = useState(null);
  // State for label delete confirmation modal
  const [showDeleteLabelModal, setShowDeleteLabelModal] = useState(false);
  const [labelToDelete, setLabelToDelete] = useState(null);
  // App sizes fetched from API (Small / Medium / Large — or whatever the admin has configured)
  const [appSizes, setAppSizes] = useState([]);
  const [appSizesLoading, setAppSizesLoading] = useState(false);

  useEffect(() => {
    fetchExistingLabels();
    fetchAllFeatures();
  }, [headingId]);

  // Fetch app sizes once on mount (only needed when not on the App Size heading itself)
  useEffect(() => {
    if (name?.toLowerCase() === "app size") return;
    const fetchAppSizes = async () => {
      setAppSizesLoading(true);
      try {
        const res = await axios.get(GetAppSizesApi);
        setAppSizes(res.data?.appSizes || []);
      } catch (err) {
        console.error("Failed to fetch app sizes:", err);
        // Fallback to hardcoded sizes so the form stays usable
        setAppSizes([
          { _id: "small", name: "Small", color: "#198754", emoji: "🟢" },
          { _id: "medium", name: "Medium", color: "#fd7e14", emoji: "🟠" },
          { _id: "large", name: "Large", color: "#dc3545", emoji: "🔴" },
        ]);
      } finally {
        setAppSizesLoading(false);
      }
    };
    fetchAppSizes();
  }, [name]);

  useEffect(() => {
    const isLabelNo = currentDetail.label.toLowerCase() === "no";
    setIsDisabled(isLabelNo);
    if (isLabelNo) {
      setCurrentDetail((prev) => ({ ...prev, hours: "", costPerHr: "" }));
    }
  }, [currentDetail.label]);

  const fetchExistingLabels = async () => {
    setFetchLoading(true);
    try {
      const res = await axios.get(
        `${GetCostEstimationLabels}?headingId=${headingId}`
      );
      if (res.data?.length > 0) {
        const formatted = res?.data?.map((item) => ({
          _id: item._id,
          label: item.name,
          description: item.description || "",
          cost: item.cost,
          costPerHr: item.costPerHr || (item.hours ? item.cost / item.hours : 0),
          hours: item.hours,
          // Per app-size flat pricing
          smallPrice: item.smallPrice || 0,
          mediumPrice: item.mediumPrice || 0,
          largePrice: item.largePrice || 0,
          features: item.features || [],
        }));
        setDetails(formatted);

        const featuresMap = {};
        formatted.forEach((item) => {
          if (item._id && item.features && item?.features?.length > 0) {
            featuresMap[item._id] = item.features;
          }
        });
        setLabelFeatures(featuresMap);
      }
    } catch (err) {
      console.error("Error fetching existing labels:", err);
      toast.error("Failed to fetch labels", { autoClose: 2000 });
    } finally {
      setFetchLoading(false);
    }
  };

  const fetchFeaturesForLabel = async (labelId) => {
    try {
      const response = await axios.get(`${GetFeatures}?feature=${labelId}`);
      return response.data || [];
    } catch (err) {
      return [];
    }
  };

  const fetchAllFeatures = async () => {
    setFetchLoading(true);
    try {
      const labelsResponse = await axios.get(
        `${GetCostEstimationLabels}?headingId=${headingId}`
      );

      if (!labelsResponse.data || labelsResponse.data.length === 0) {
        return;
      }

      const labelIds = labelsResponse?.data?.map((label) => label._id);
      const featuresMap = {};
      labelIds.forEach((labelId) => {
        featuresMap[labelId] = [];
      });

      for (const labelId of labelIds) {
        try {
          const features = await fetchFeaturesForLabel(labelId);
          if (Array.isArray(features) && features.length > 0) {
            featuresMap[labelId] = features;
          }
        } catch (error) { }
      }
      setLabelFeatures(featuresMap);
    } catch (err) {
      toast.error("Failed to fetch features", { autoClose: 2000 });
    } finally {
      setFetchLoading(false);
    }
  };

  const handleDetailChange = (e) => {
    const { name, value } = e.target;
    if ((name === "hours" || name === "costPerHr") && isDisabled) {
      return;
    }
    setCurrentDetail((prev) => ({ ...prev, [name]: value }));
  };

  const validateDetail = () => {
    const e = {};
    if (!currentDetail.label || currentDetail.label.length < 2)
      e.label = "Label is required";
    if (!isDisabled) {
      if (currentDetail.costPerHr === "" || isNaN(currentDetail.costPerHr))
        e.costPerHr = "Cost per hour is required";
      // Hours only required for the App Size heading
      if (name?.toLowerCase() === "app size") {
        if (currentDetail.hours === "" || isNaN(currentDetail.hours))
          e.hours = "Hours is required";
      }
    }
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateDetail();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setLoading(true);
    try {
      const totalAmount = isDisabled
        ? 0
        : parseFloat(currentDetail.hours || 0) *
        parseFloat(currentDetail.costPerHr || 0) || 0;

      const sizePayload = {
        smallPrice: isDisabled ? 0 : parseFloat(currentDetail.smallPrice || 0),
        mediumPrice: isDisabled ? 0 : parseFloat(currentDetail.mediumPrice || 0),
        largePrice: isDisabled ? 0 : parseFloat(currentDetail.largePrice || 0),
      };

      if (isEditing) {
        await axios.put(`${GetCostEstimationLabels}/${editDetailId}`, {
          name: currentDetail.label,
          description: currentDetail.description,
          cost: totalAmount,
          costPerHr: isDisabled ? 0 : parseFloat(currentDetail.costPerHr || 0),
          hours: isDisabled ? 0 : parseFloat(currentDetail.hours || 0),
          ...sizePayload,
        });
        toast.success("Detail updated successfully");
      } else {
        await axios.post(GetCostEstimationLabels, {
          headingId,
          details: [
            {
              label: currentDetail.label,
              description: currentDetail.description,
              cost: totalAmount,
              costPerHr: isDisabled ? 0 : parseFloat(currentDetail.costPerHr || 0),
              hours: isDisabled ? 0 : parseFloat(currentDetail.hours || 0),
              ...sizePayload,
            },
          ],
        });
        toast.success("Detail added successfully");
      }
      setCurrentDetail({
        label: "",
        description: "",
        costPerHr: "",
        hours: "",
      });
      setErrors({});
      setShowDetailModal(false);
      setIsEditing(false);
      setEditDetailId(null);
      fetchExistingLabels();
    } catch (error) {
      console.error(error);
      toast.error(
        isEditing ? "Failed to update detail" : "Failed to add detail"
      );
    } finally {
      setLoading(false);
    }
  };

  const openDetailModal = (detail = null) => {
    if (detail) {
      setCurrentDetail({
        label: detail.label,
        description: detail.description || "",
        costPerHr: detail.costPerHr !== null && detail.costPerHr !== undefined ? detail.costPerHr : "",
        hours: detail.hours !== null && detail.hours !== undefined ? detail.hours : "",
        smallPrice: detail.smallPrice || "",
        mediumPrice: detail.mediumPrice || "",
        largePrice: detail.largePrice || "",
      });
      setEditDetailId(detail._id);
      setIsEditing(true);
    } else {
      setCurrentDetail({
        label: "",
        description: "",
        costPerHr: "",
        hours: "",
        smallPrice: "",
        mediumPrice: "",
        largePrice: "",
      });
      setIsEditing(false);
      setEditDetailId(null);
    }
    setErrors({});
    setShowDetailModal(true);
  };

  const removeDetailRow = async (detailId) => {
    setLabelToDelete(detailId);
    setShowDeleteLabelModal(true);
  };

  const confirmDeleteLabel = async () => {
    if (!labelToDelete) return;

    setLoading(true);
    try {
      await axios.delete(`${GetCostEstimationLabels}/${labelToDelete}`);
      toast.success("Detail deleted successfully");
      fetchExistingLabels();
    } catch (error) {
      console.error("Error deleting detail:", error);
      toast.error("Failed to delete detail");
    } finally {
      setLoading(false);
      setShowDeleteLabelModal(false);
      setLabelToDelete(null);
    }
  };

  const openFeatureModal = async (labelId, isAddNew = true) => {
    setSelectedLabelId(labelId);
    setEditFeatureId(null);
    const emptyFeature = { label: "", description: "", costPerHr: "", hours: "", smallPrice: "", mediumPrice: "", largePrice: "" };
    if (isAddNew) {
      setFeatures([emptyFeature]);
    } else {
      const latestFeatures = await fetchFeaturesForLabel(labelId);
      if (latestFeatures && latestFeatures.length > 0) {
        setFeatures(latestFeatures.map((f) => ({
          label: f.name,
          description: f.description || "",
          costPerHr: f.hours ? f.cost / f.hours : 0,
          hours: f.hours,
          _id: f._id,
          smallPrice: f.smallPrice || "",
          mediumPrice: f.mediumPrice || "",
          largePrice: f.largePrice || "",
        })));
      } else {
        setFeatures([emptyFeature]);
      }
    }
    setFeatureErrors([]);
    setShowFeatureModal(true);
  };

  const toggleShowFeatures = (labelId) => {
    if (showFeaturesForLabel[labelId]) {
      setShowFeaturesForLabel({});
    } else {
      setShowFeaturesForLabel({ [labelId]: true });
    }

    if (!labelFeatures[labelId]) {
      setLabelFeatures((prev) => ({
        ...prev,
        [labelId]: [],
      }));
    }
  };

  const handleBackClick = () => {
    navigate("/cost-estimation");
  };

  const handleDeleteFeature = async (featureId, labelId) => {
    setFeatureToDelete({ featureId, labelId });
    setShowDeleteFeatureModal(true);
  };

  const confirmDeleteFeature = async () => {
    if (!featureToDelete) return;

    setLoading(true);
    try {
      await axios.delete(`${DeleteFeature}/${featureToDelete.featureId}`);
      const updatedFeatures = await fetchFeaturesForLabel(
        featureToDelete.labelId
      );
      setLabelFeatures((prev) => ({
        ...prev,
        [featureToDelete.labelId]: updatedFeatures,
      }));
      toast.success("Feature deleted successfully");
    } catch (error) {
      console.error("Error deleting feature:", error);
      toast.error("Failed to delete feature");
    } finally {
      setLoading(false);
      setShowDeleteFeatureModal(false);
      setFeatureToDelete(null);
    }
  };

  const handleEditFeature = async (feature, labelId) => {
    setSelectedLabelId(labelId);
    setEditFeatureId(feature._id);
    setFeatures([
      {
        label: feature.name,
        description: feature.description,
        costPerHr: feature.hours ? feature.cost / feature.hours : 0,
        hours: feature.hours,
        _id: feature._id,
        smallPrice: feature.smallPrice || "",
        mediumPrice: feature.mediumPrice || "",
        largePrice: feature.largePrice || "",
      },
    ]);
    setShowFeatureModal(true);
  };

  const handleUpdateFeature = async () => {
    const validation = validateFeatures();
    const hasError = validation.some((e) => Object.keys(e).length > 0);

    if (hasError) {
      setFeatureErrors(validation);
      return;
    }

    setLoading(true);
    try {
      const feature = features[0];
      const totalCost =
        parseFloat(feature.hours || 0) * parseFloat(feature.costPerHr || 0) ||
        0;
      await axios.put(`${UpdateFeature}/${editFeatureId}`, {
        name: feature.label,
        description: feature.description,
        cost: totalCost,
        costPerHr: parseFloat(feature.costPerHr || 0),
        hours: parseFloat(feature.hours || 0),
        smallPrice: parseFloat(feature.smallPrice || 0),
        mediumPrice: parseFloat(feature.mediumPrice || 0),
        largePrice: parseFloat(feature.largePrice || 0),
      });
      const updatedFeatures = await fetchFeaturesForLabel(selectedLabelId);
      setLabelFeatures((prev) => ({
        ...prev,
        [selectedLabelId]: updatedFeatures,
      }));
      toast.success("Feature updated successfully");
      setShowFeatureModal(false);
      setEditFeatureId(null);
    } catch (error) {
      console.error("Error updating feature:", error);
      toast.error("Failed to update feature");
    } finally {
      setLoading(false);
    }
  };

  const handleFeatureChange = (index, e) => {
    const { name, value } = e.target;
    const updatedFeatures = [...features];
    updatedFeatures[index][name] = value;
    setFeatures(updatedFeatures);
  };

  const addFeatureRow = () => {
    setFeatures([
      ...features,
      { label: "", description: "", costPerHr: "", hours: "", smallPrice: "", mediumPrice: "", largePrice: "" },
    ]);
  };

  const removeFeatureRow = (index) => {
    const updated = [...features];
    updated.splice(index, 1);
    setFeatures(updated);
  };

  const validateFeatures = () => {
    return features?.map((item) => {
      const e = {};
      if (!item.label || item.label.length < 2) e.label = "Label is required";
      if (item.costPerHr === "" || isNaN(item.costPerHr))
        e.costPerHr = "Cost per hour is required";
      // Hours only required for the App Size heading
      if (name?.toLowerCase() === "app size") {
        if (item.hours === "" || isNaN(item.hours)) e.hours = "Hours is required";
      }
      return e;
    });
  };

  const handleFeatureSubmit = async () => {
    const validation = validateFeatures();
    const hasError = validation.some((e) => Object.keys(e).length > 0);

    if (hasError) {
      setFeatureErrors(validation);
      return;
    }

    setLoading(true);
    try {
      if (editFeatureId) {
        await handleUpdateFeature();
        return;
      }
      const formattedFeatures = features?.map((feature) => ({
        label: feature.label,
        description: feature.description,
        cost: parseFloat(feature.hours || 0) * parseFloat(feature.costPerHr || 0) || 0,
        costPerHr: parseFloat(feature.costPerHr || 0),
        hours: parseFloat(feature.hours || 0),
        smallPrice: parseFloat(feature.smallPrice || 0),
        mediumPrice: parseFloat(feature.mediumPrice || 0),
        largePrice: parseFloat(feature.largePrice || 0),
      }));
      await axios.post(AddFeature, {
        featureId: selectedLabelId,
        details: formattedFeatures,
      });

      const updatedFeatures = await fetchFeaturesForLabel(selectedLabelId);
      setLabelFeatures((prev) => ({
        ...prev,
        [selectedLabelId]: updatedFeatures,
      }));

      setShowFeaturesForLabel((prev) => ({
        ...prev,
        [selectedLabelId]: true,
      }));

      toast.success("Features added successfully");
      setShowFeatureModal(false);
    } catch (error) {
      console.error(error);
      toast.error("Failed to add features");
    } finally {
      setLoading(false);
    }
  };

  const truncateText = (text, length) => {
    if (text?.length <= length) return text;
    return text?.substring(0, length) + "...";
  };

  // Map an app-size name (e.g. "Small") to the price field key stored on each label/feature.
  // Falls back to `${name.toLowerCase()}Price` so any future size the admin adds will work
  // as long as the DB field follows the same pattern.
  const sizeNameToPriceKey = (sizeName) => `${sizeName.toLowerCase()}Price`;

  return (
    <>
      < style>
        {`
          .nested-table {
            width: 100%;
            background-color: #f8f9fa;
            border-collapse: collapse;
          }
          .nested-table td {
            padding: 10px;
            border: none;
          }
          .nested-feature-row {
            display: flex;
            flex-wrap: wrap;
            max-height: 220px;
            overflow-y: auto;
            gap: 10px;
            padding-right: 10px;
            padding-bottom: 10px;
            scrollbar-width: thin;
            scrollbar-color: #888 #f8f9fa;
          }
          .nested-feature-row::-webkit-scrollbar {
            width: 8px;
          }
          .nested-table-row間で          .nested-table-row::-webkit-scrollbar-track {
            background: #f8f9fa;
          }
          .nested-table-row::-webkit-scrollbar-thumb {
            background: #888;
            border-radius: 4px;
          }
          .nested-table-row::-webkit-scrollbar-thumb:hover {
            background: #555;
          }
          .feature-card {
            width: calc(20% - 10px);
            min-width: 200px;
            max-width: 300px;
          }
        `}
      </style>
      <div className="container-fluid py-md-4 border_shadow">
        <div className="row">
          <div className="col-12 d-flex justify-content-between align-items-center">
            <div>
              <h4>
                Add Cost Estimation Details For <b>{name}</b>
              </h4>
              <Button
                style={{ width: "90px" }}
                variant="secondary"
                className="me-2"
                onClick={handleBackClick}
              >
                <BiArrowBack className="me-1" /> Back
              </Button>
            </div>
            <div>
              <Button
                style={{ border: "none" }}
                className="bg-warning px-4 py-2"
                onClick={() => openDetailModal()}
              >
                + Add Label
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div
        className="container-fluid px-3 pb-3 pt-0 mt-3"
        style={{ height: "80vh", overflowY: "scroll" }}
      >
        <div className="row">
          <div className="col-12">
            {fetchLoading ? (
              <div
                className="d-flex justify-content-center align-items-center"
                style={{ minHeight: "200px" }}>
                <Spinner animation="border" variant="warning" />
                <span className="ms-2">Loading details...</span>
              </div>
            ) : (
              <Table striped className="table table-hover">
                <thead className="thead-dark sticky-top">
                  <tr>
                    <th className="text-uppercase text-xs text-muted">#</th>
                    <th className="text-uppercase text-xs text-muted">Label</th>
                    <th className="text-uppercase text-xs text-muted">Description</th>
                    {name?.toLowerCase() === "app size" && (
                      <th className="text-uppercase text-xs text-muted">Hours</th>
                    )}
                    <th className="text-uppercase text-xs text-muted">Cost ($/Hr)</th>
                    {name?.toLowerCase() === "app size" && (
                      <th className="text-uppercase text-xs text-muted">Total Amount</th>
                    )}
                    <th className="text-uppercase text-xs text-muted">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {details?.map((detail, index) => (
                    <React.Fragment key={detail._id || index}>
                      <tr
                        draggable
                        onClick={() => toggleShowFeatures(detail?._id)}>
                        <td>{index + 1}</td>
                        <td className="cursor_pointer text-decoration-none text-dark">
                          {detail?.label}
                        </td>
                        <td style={{ minWidth: "150px", maxWidth: "200px" }}>
                          <OverlayTrigger
                            placement="top"
                            className="cursor_pointer"
                            overlay={
                              <Tooltip
                                id={`tooltip-desc-${detail._id || index}`}
                                className="custom-tooltip"
                              >
                                {detail.description || "No description"}
                              </Tooltip>
                            }
                          >
                            <span>
                              {detail.description
                                ? detail.description.length > 30
                                  ? detail.description.substring(0, 30) + "..."
                                  : detail.description
                                : "No description"}
                            </span>
                          </OverlayTrigger>
                        </td>
                        {name?.toLowerCase() === "app size" && (
                          <td style={{ minWidth: "100%", maxWidth: "100%" }}>
                            <OverlayTrigger
                              placement="top"
                              className="cursor_pointer"
                              overlay={
                                <Tooltip
                                  id={`tooltip-hours-${detail._id || index}`}
                                  className="custom-tooltip"
                                >
                                  {detail.hours}
                                </Tooltip>
                              }
                            >
                              <span>{detail.hours}</span>
                            </OverlayTrigger>
                          </td>
                        )}
                        <td style={{ minWidth: "100%", maxWidth: "100%" }}>
                          <OverlayTrigger
                            placement="top"
                            className="cursor_pointer"
                            overlay={
                              <Tooltip
                                id={`tooltip-costperhr-${detail._id || index}`}
                                className="custom-tooltip"
                              >
                                ${Number(detail.costPerHr || 0).toFixed(2)}
                              </Tooltip>
                            }
                          >
                            <span>${Number(detail.costPerHr || 0).toFixed(2)}</span>
                          </OverlayTrigger>
                        </td>
                        {name?.toLowerCase() === "app size" && (
                          <td style={{ minWidth: "100%", maxWidth: "100%" }}>
                            <OverlayTrigger
                              placement="top"
                              className="cursor_pointer"
                              overlay={
                                <Tooltip
                                  id={`tooltip-total-${detail._id || index}`}
                                  className="custom-tooltip"
                                >
                                  ${Number(detail.cost || 0).toFixed(2)}
                                </Tooltip>
                              }
                            >
                              <span>${Number(detail.cost || 0).toFixed(2)}</span>
                            </OverlayTrigger>
                          </td>
                        )}
                        <td>
                          <CiEdit
                            className="text-dark fs-5 cursor-pointer me-2"
                            onClick={() => openDetailModal(detail)}
                            title="Edit Detail"
                            style={{ cursor: "pointer" }}
                          />
                          <MdDelete
                            className="me-2"
                            onClick={() => removeDetailRow(detail._id)}
                            title="Remove Detail"
                            style={{ cursor: "pointer" }}
                          />
                          {detail._id && (
                            <>
                              <BsPlusCircle
                                className="text-dark fs-5 cursor-pointer me-2"
                                onClick={() =>
                                  openFeatureModal(detail?._id, true)
                                }
                                title="Add Feature"
                                style={{ cursor: "pointer" }}
                              />
                              {showFeaturesForLabel[detail?._id] ? (
                                <FaEyeSlash
                                  className="text-dark fs-5 cursor-pointer"
                                  onClick={() =>
                                    toggleShowFeatures(detail?._id)
                                  }
                                  title="Hide Features"
                                  style={{ cursor: "pointer" }}
                                />
                              ) : (
                                <FaEye
                                  className="text-dark fs-5 cursor-pointer"
                                  onClick={() =>
                                    toggleShowFeatures(detail?._id)
                                  }
                                  title="Show Features"
                                  style={{ cursor: "pointer" }}
                                />
                              )}
                            </>
                          )}
                        </td>
                      </tr>
                      {detail?._id && showFeaturesForLabel[detail?._id] && (
                        <tr>
                          <td colSpan="6">
                            <div className="p-3">
                              <h6 className="mb-2">
                                Features for {detail.label}:
                              </h6>
                              {labelFeatures[detail?._id] &&
                                Array.isArray(labelFeatures[detail?._id]) &&
                                labelFeatures[detail?._id].length > 0 ? (
                                <div className="nested-feature-row">
                                  {labelFeatures[detail?._id]?.map(
                                    (feature, idx) => (
                                      <div key={idx} className="feature-card">
                                        <div className="p-3 bg-white border rounded shadow-sm d-flex flex-column gap-2">
                                          <div className="d-flex justify-content-between align-items-start">
                                            <h5 className="mb-1 fw-semibold text-dark fs-6">
                                              {feature?.name}
                                            </h5>
                                            <div className="d-flex align-items-center gap-2">
                                              <i
                                                className="bi bi-pencil-square text-secondary fs-5 cursor-pointer"
                                                onClick={() =>
                                                  handleEditFeature(
                                                    feature,
                                                    detail?._id
                                                  )
                                                }
                                                title="Edit Feature"
                                                style={{ cursor: "pointer" }}
                                              ></i>
                                              <i
                                                className="bi bi-trash text-danger fs-5 cursor-pointer"
                                                onClick={() =>
                                                  handleDeleteFeature(
                                                    feature?._id,
                                                    detail?._id
                                                  )
                                                }
                                                title="Delete Feature"
                                                style={{ cursor: "pointer" }}
                                              ></i>
                                            </div>
                                          </div>
                                          {feature?.description && (
                                            <div className="text-muted small mb-2">
                                              {feature.description}
                                            </div>
                                          )}
                                          <div className="text-muted small">
                                            <span>
                                              💰 Cost:{" "}
                                              <strong>${feature?.cost}</strong>
                                            </span>
                                            <span className="ms-3">
                                              ⏱ Hours:{" "}
                                              <strong>{feature?.hours}</strong>
                                            </span>
                                          </div>
                                        </div>
                                      </div>
                                    )
                                  )}
                                </div>
                              ) : (
                                <div className="text-muted">
                                  No features added yet. Click the + button to
                                  add features.
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </Table>
            )}
          </div>
        </div>
      </div>
      <Modal
        show={showDetailModal}
        onHide={() => setShowDetailModal(false)}
        size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{isEditing ? "Edit Detail" : "Add Detail"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Label</Form.Label>
                  <Form.Control
                    type="text"
                    name="label"
                    value={currentDetail.label}
                    onChange={handleDetailChange}
                    isInvalid={!!errors.label}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.label}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Description</Form.Label>
                  <Form.Control
                    type="text"
                    name="description"
                    value={currentDetail.description}
                    onChange={handleDetailChange}
                    placeholder="Enter description"
                  />
                </Form.Group>
              </Col>
            </Row>

            {/* Default / fallback pricing */}
            <hr className="my-3" />
            <h6 className="text-muted mb-2">Default Pricing (Fallback)</h6>
            <Row>
              {name?.toLowerCase() === "app size" && (
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Hours</Form.Label>
                    <Form.Control
                      type="number"
                      name="hours"
                      value={isDisabled ? "" : currentDetail.hours}
                      onChange={handleDetailChange}
                      isInvalid={!!errors.hours}
                      disabled={isDisabled}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.hours}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
              )}
              <Col md={name?.toLowerCase() === "app size" ? 6 : 12}>
                <Form.Group>
                  <Form.Label>Cost ($/Hr)</Form.Label>
                  <InputGroup>
                    <InputGroup.Text>$</InputGroup.Text>
                    <Form.Control
                      type="number"
                      name="costPerHr"
                      value={isDisabled ? "" : currentDetail.costPerHr}
                      onChange={handleDetailChange}
                      isInvalid={!!errors.costPerHr}
                      disabled={isDisabled}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.costPerHr}
                    </Form.Control.Feedback>
                  </InputGroup>
                </Form.Group>
              </Col>
              {/* Total Amount — only shown for the App Size heading (default cost is what gets displayed) */}
              {name?.toLowerCase() === "app size" && (
                <Col md={12} className="mt-3">
                  <Form.Group>
                    <Form.Label>Total Amount ($)</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>$</InputGroup.Text>
                      <Form.Control
                        type="number"
                        value={
                          isDisabled
                            ? 0
                            : parseFloat(currentDetail.hours || 0) *
                            parseFloat(currentDetail.costPerHr || 0) || 0
                        }
                        readOnly
                      />
                    </InputGroup>
                  </Form.Group>
                </Col>
              )}
            </Row>

            {/* Per app-size pricing — hidden for the App Size heading itself */}
            {name?.toLowerCase() !== "app size" && (
              <>
                <hr className="my-3" />
                <h6 className="text-muted mb-2">Per App Size Pricing <small className="text-info">(overrides default when app size is selected)</small></h6>

                {/* All App Cards in Same Row */}
                {appSizesLoading ? (
                  <div className="d-flex align-items-center gap-2 py-2">
                    <Spinner size="sm" animation="border" variant="secondary" />
                    <span className="text-muted small">Loading app sizes…</span>
                  </div>
                ) : (
                  <Row className="g-3 mb-3">
                    {appSizes.map((appSize, idx) => {
                      const priceKey = sizeNameToPriceKey(appSize.name);
                      return (
                        <Col key={appSize._id} md={4}>
                          <div className=" p mt-1 h-100 ">
                            <p className="mb-2 fw-semibold text-dark">
                              {appSize.name} App
                            </p>
                            <Form.Group>
                              <InputGroup>
                                <InputGroup.Text>$</InputGroup.Text>
                                <Form.Control
                                  type="number"
                                  name={priceKey}
                                  value={isDisabled ? "" : (currentDetail[priceKey] ?? "")}
                                  onChange={handleDetailChange}
                                  disabled={isDisabled}
                                  placeholder="0"
                                />
                              </InputGroup>
                            </Form.Group>
                          </div>
                        </Col>
                      );
                    })}
                  </Row>
                )}
              </>
            )}

            <div className="d-flex justify-content-end mt-3">
              <Button
                className="bg-warning"
                variant=""
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Spinner size="sm" animation="border" /> Saving...
                  </>
                ) : isEditing ? (
                  "Update Detail"
                ) : (
                  "Add Detail"
                )}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      <Modal
        show={showFeatureModal}
        onHide={() => setShowFeatureModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {editFeatureId ? "Edit Feature" : "Add Features"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form
            onSubmit={(e) => {
              e.preventDefault();
              handleFeatureSubmit();
            }}
          >
            {features?.map((feature, index) => (
              <div key={index} className="border p-3 mb-3 bg-light rounded">
                <Row>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label>Label</Form.Label>
                      <Form.Control
                        type="text"
                        name="label"
                        value={feature.label}
                        onChange={(e) => handleFeatureChange(index, e)}
                        isInvalid={!!featureErrors[index]?.label}
                      />
                      <Form.Control.Feedback type="invalid">
                        {featureErrors[index]?.label}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label>Description</Form.Label>
                      <Form.Control
                        type="text"
                        name="description"
                        value={feature.description || ""}
                        onChange={(e) => handleFeatureChange(index, e)}
                        placeholder="Enter description"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                {/* Default pricing */}
                <hr className="my-2" />
                <p className="mb-2 text-muted small fw-semibold">Default Pricing</p>
                <Row>
                  {name?.toLowerCase() === "app size" && (
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Hours</Form.Label>
                        <Form.Control
                          type="number"
                          name="hours"
                          value={feature.hours}
                          onChange={(e) => handleFeatureChange(index, e)}
                          isInvalid={!!featureErrors[index]?.hours}
                        />
                        <Form.Control.Feedback type="invalid">
                          {featureErrors[index]?.hours}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Col>
                  )}
                  <Col md={name?.toLowerCase() === "app size" ? 6 : 12}>
                    <Form.Group>
                      <Form.Label>Cost ($/Hr)</Form.Label>
                      <InputGroup>
                        <InputGroup.Text>$</InputGroup.Text>
                        <Form.Control
                          type="number"
                          name="costPerHr"
                          value={feature.costPerHr}
                          onChange={(e) => handleFeatureChange(index, e)}
                          isInvalid={!!featureErrors[index]?.costPerHr}
                        />
                        <Form.Control.Feedback type="invalid">
                          {featureErrors[index]?.costPerHr}
                        </Form.Control.Feedback>
                      </InputGroup>
                    </Form.Group>
                  </Col>
                  {/* Total — only shown for the App Size heading */}
                  {name?.toLowerCase() === "app size" && (
                    <Col md={12} className="mt-3">
                      <Form.Group>
                        <Form.Label>Total ($)</Form.Label>
                        <InputGroup>
                          <InputGroup.Text>$</InputGroup.Text>
                          <Form.Control
                            type="number"
                            value={
                              parseFloat(feature.hours || 0) *
                              parseFloat(feature.costPerHr || 0) || 0
                            }
                            readOnly
                          />
                        </InputGroup>
                      </Form.Group>
                    </Col>
                  )}
                </Row>

                {/* Per app-size pricing — hidden for the App Size heading */}
                {name?.toLowerCase() !== "app size" && (
                  <>
                    <hr className="my-2" />
                    <p className="mb-2 text-muted small fw-semibold">Per App Size Pricing</p>
                    {appSizesLoading ? (
                      <div className="d-flex align-items-center gap-2 py-1">
                        <Spinner size="sm" animation="border" variant="secondary" />
                        <span className="text-muted small">Loading app sizes…</span>
                      </div>
                    ) : (
                      <Row className="g-3 mb-2">
                        {appSizes.map((appSize, idx) => {
                          const priceKey = sizeNameToPriceKey(appSize.name);
                          return (
                            <Col key={appSize._id} md={4}>
                              <div className=" p-2 h-100 bg-light">
                                <p className="mb-2 small fw-semibold text-dark">{appSize.name}</p>
                                <Form.Group>
                                  <InputGroup size="sm">
                                    <InputGroup.Text>$</InputGroup.Text>
                                    <Form.Control
                                      type="number"
                                      name={priceKey}
                                      value={feature[priceKey] ?? ""}
                                      onChange={(e) => handleFeatureChange(index, e)}
                                      placeholder="0"
                                    />
                                  </InputGroup>
                                </Form.Group>
                              </div>
                            </Col>
                          );
                        })}
                      </Row>
                    )}
                  </>
                )}

                {!editFeatureId && (
                  <div className="d-flex justify-content-end mt-2">
                    {features.length > 1 && (
                      <Button
                        variant="danger"
                        onClick={() => removeFeatureRow(index)}
                        className="me-2"
                      >
                        Remove
                      </Button>
                    )}
                    <Button
                      variant=""
                      onClick={addFeatureRow}
                      className="bg-warning"
                      title="Add another feature"
                    >
                      +
                    </Button>
                  </div>
                )}
              </div>
            ))}
            <div className="d-flex justify-content-end mt-3">
              <Button
                variant=""
                className="bg-warning"
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Spinner size="sm" animation="border" /> Saving...
                  </>
                ) : editFeatureId ? (
                  "Update Feature"
                ) : (
                  "Add Features"
                )}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      <Modal
        show={showDeleteFeatureModal}
        onHide={() => setShowDeleteFeatureModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Confirm Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete this feature?</Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowDeleteFeatureModal(false)}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={confirmDeleteFeature}
            disabled={loading}
          >
            {loading ? (
              <>
                <Spinner size="sm" animation="border" /> Deleting...
              </>
            ) : (
              "Delete"
            )}
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal
        show={showDeleteLabelModal}
        onHide={() => setShowDeleteLabelModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Confirm Label Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete this label?</Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowDeleteLabelModal(false)}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={confirmDeleteLabel}
            disabled={loading}
          >
            {loading ? (
              <>
                <Spinner size="sm" animation="border" /> Deleting...
              </>
            ) : (
              "Delete"
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AddMultipleDetailsForm;
  