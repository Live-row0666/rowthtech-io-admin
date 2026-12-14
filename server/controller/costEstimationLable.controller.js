const Label = require("../models/costEstimationLable.model");
const costEstimationHeadingModel = require("../models/costEstimationHeading.model");
const featureModel = require("../models/features.model");
const CostEstimationSelection = require("../models/costEstimationSelection.model");
const CostEstimationLead = require("../models/costEstimationLead.model");
const { sendSelectionNotification, sendLeadNotification } = require("../utils/emailService");

// Create multiple labels under a heading
exports.createMultiple = async (req, res) => {
  const session = await Label.startSession();
  session.startTransaction();

  try {
    const { headingId, details } = req.body;

    if (!headingId || !Array.isArray(details) || details.length === 0) {
      return res
        .status(400)
        .json({ message: "Heading and details array are required" });
    }

    // Check heading exists
    const headingExists = await costEstimationHeadingModel.findById(headingId);
    if (!headingExists) {
      return res.status(404).json({ message: "Heading not found" });
    }

    // Get existing sequences and labels
    const existingLabels = await Label.find({ heading: headingId }).session(
      session
    );
    const existingSequences = existingLabels.map((l) => l.sequence);
    const existingNames = new Set(
      existingLabels.map((l) => l.name.toLowerCase())
    );

    // Process new labels
    const newLabels = [];
    for (const detail of details) {
      if (
        !detail.label ||
        detail.cost === undefined ||
        detail.hours === undefined ||
        detail.costPerHr === undefined
      ) {
        await session.abortTransaction();
        return res
          .status(400)
          .json({ message: "Each label must have label, cost, and hours" });
      }

      if (existingNames.has(detail.label.toLowerCase())) {
        await session.abortTransaction();
        return res
          .status(400)
          .json({ message: `Label '${detail.label}' already exists` });
      }

      if (detail.sequence && existingSequences.includes(detail.sequence)) {
        await session.abortTransaction();
        return res
          .status(400)
          .json({ message: `Sequence ${detail.sequence} already exists` });
      }

      const sequence =
        detail.sequence ||
        (existingSequences.length > 0 ? Math.max(...existingSequences) + 1 : 1);
      existingSequences.push(sequence);
      existingNames.add(detail.label.toLowerCase());

      newLabels.push({
        name: detail.label,
        heading: headingId,
        cost: detail.cost,
        costPerHr: detail.costPerHr,
        hours: detail.hours,
        // Per app-size flat pricing (optional)
        smallPrice: detail.smallPrice || 0,
        mediumPrice: detail.mediumPrice || 0,
        largePrice: detail.largePrice || 0,
        sequence,
        isActive: detail.isActive !== false,
        description: detail.description,
      });
    }

    const insertedLabels = await Label.insertMany(newLabels, { session });
    await session.commitTransaction();
    session.endSession();

    return res.status(201).json({
      message: "Labels created successfully",
      data: insertedLabels,
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession;

    console.error("Create Multiple Error:", error);
    if (error.code === 11000) {
      if (error.keyPattern && error.keyPattern.name) {
        return res.status(400).json({
          message: "Label with this name already exists in this heading",
        });
      }
      if (error.keyPattern && error.keyPattern.sequence) {
        return res.status(400).json({
          message: "Label with this sequence already exists in this heading",
        });
      }
    }
    return res.status(500).json({
      message: "Error creating labels",
      error: error.message,
    });
  }
};

// Get all labels
exports.findAll = async (req, res) => {
  try {
    const { headingId } = req.query;
    let query = {};

    if (headingId) {
      query.heading = headingId;
    }

    const labels = await Label.find(query);
    res.status(200).json(labels);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error retrieving labels", error: error.message });
  }
};

// Get a single label by ID
exports.findOne = async (req, res) => {
  try {
    const label = await Label.findById(req.params.id).populate(
      "heading",
      "name"
    );

    if (!label) {
      return res.status(404).json({ message: "Label not found" });
    }

    res.status(200).json(label);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error retrieving label", error: error.message });
  }
};

// Update a label
exports.update = async (req, res) => {
  try {
    const {
      name,
      heading,
      cost,
      hours,
      description,
      isActive,
      sequence,
      costPerHr,
    } = req.body;

    // If heading is being updated, verify it exists
    if (heading) {
      const headingExists = await costEstimationHeadingModel.findById(heading);
      if (!headingExists) {
        return res.status(404).json({ message: "Heading not found" });
      }
    }

    // If sequence is being updated, handle the swap logic
    if (sequence !== undefined) {
      // Find the label that currently has this sequence number
      const labelWithTargetSequence = await Label.findOne({
        sequence: sequence,
        _id: { $ne: req.params.id }, // Exclude the current label being updated
      });

      if (labelWithTargetSequence) {
        // Get the current sequence of the label being updated
        const currentLabel = await Label.findById(req.params.id);
        const currentSequence = currentLabel.sequence;

        // Swap the sequences
        await Label.findByIdAndUpdate(
          labelWithTargetSequence._id,
          { sequence: currentSequence },
          { runValidators: true }
        );
      }
    }
    const updatedLabel = await Label.findByIdAndUpdate(
      req.params.id,
      {
        name,
        heading,
        cost,
        hours,
        description,
        isActive,
        sequence,
        costPerHr,
        // Per app-size flat pricing
        smallPrice: req.body.smallPrice,
        mediumPrice: req.body.mediumPrice,
        largePrice: req.body.largePrice,
      },
      { new: true, runValidators: true }
    ).populate("heading", "name");

    if (!updatedLabel) {
      return res.status(404).json({ message: "Label not found" });
    }

    res.status(200).json(updatedLabel);
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(400)
        .json({
          message: "Label with this name already exists in this category",
        });
    }
    res
      .status(500)
      .json({ message: "Error updating label", error: error.message });
  }
};

// Delete a label
exports.delete = async (req, res) => {
  try {
    const deletedLabel = await Label.findByIdAndDelete(req.params.id);

    if (!deletedLabel) {
      return res.status(404).json({ message: "Label not found" });
    }

    res.status(200).json({ message: "Label deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting label", error: error.message });
  }
};

exports.getGroupedByHeading = async (req, res) => {
  try {
    const grouped = await Label.aggregate([
      {
        $match: { isActive: true },
      },
      {
        $group: {
          _id: "$heading",
          labels: { $push: "$$ROOT" },
        },
      },
      {
        $lookup: {
          from: "costestimationheadings", // collection name for headings
          localField: "_id",
          foreignField: "_id",
          as: "headingInfo",
        },
      },
      {
        $unwind: "$headingInfo",
      },
      // New: Lookup features for each label
      {
        $lookup: {
          from: "featuretables", // collection name for features
          localField: "labels._id",
          foreignField: "feature",
          as: "features",
        },
      },
      {
        $project: {
          headingId: "$_id",
          headingName: "$headingInfo.name",
          headingOrder: "$headingInfo.sequence",
          isMultiple: "$headingInfo.isMultiple",
          labels: {
            $map: {
              input: "$labels",
              as: "label",
              in: {
                $mergeObjects: [
                  "$$label",
                  {
                    features: {
                      $filter: {
                        input: "$features",
                        as: "feature",
                        cond: { $eq: ["$$feature.feature", "$$label._id"] },
                      },
                    },
                  },
                ],
              },
            },
          },
          _id: 0,
        },
      },
      {
        $sort: { headingOrder: 1 },
      },
    ]);

    res.status(200).json(grouped);
  } catch (error) {
    console.error("Error grouping labels by heading:", error);
    res
      .status(500)
      .json({ message: "Failed to group labels", error: error.message });
  }
};

// Calculate total cost of selected labels
const weekBands = [
  { min: 0, max: 40, weeks: "0-1" },
  { min: 41, max: 100, weeks: "1-2" },
  { min: 101, max: 160, weeks: "2-3" },
  { min: 161, max: 220, weeks: "3-4" },
  { min: 221, max: 300, weeks: "4-5" },
  { min: 301, max: 370, weeks: "5-6" },
  { min: 371, max: 500, weeks: "6-7" },
  { min: 501, max: 600, weeks: "7-8" },
  { min: 601, max: 700, weeks: "8-9" },
  { min: 701, max: 1000, weeks: "9-10" },
  { min: 1001, max: 1200, weeks: "10-12" },
  { min: 1201, max: 1400, weeks: "12-13" },
  { min: 1401, max: 1800, weeks: "13-15" },
  { min: 1801, max: 2000, weeks: "15-18" },
  { min: 2001, max: Infinity, weeks: "20-22" }
];

// Utility function
function calculateWeeks(hours) {
  for (let band of weekBands) {
    if (hours >= band.min && hours <= band.max) {
      return band.weeks;
    }
  }
  return null;
}

// Controller
exports.calculateTotalCostAndHours = async (req, res) => {
  try {
    const { labelIds, featureIds, appSize, appSizeLabelIds } = req.body;

    const hasAny =
      (Array.isArray(labelIds) && labelIds.length > 0) ||
      (Array.isArray(featureIds) && featureIds.length > 0) ||
      (Array.isArray(appSizeLabelIds) && appSizeLabelIds.length > 0);

    if (!hasAny) {
      return res.status(400).json({
        success: false,
        message: "Label IDs or Feature IDs array is required",
      });
    }

    const size = (appSize || "").toLowerCase();

    // ─── Fetch all three groups from DB ────────────────────────────────────
    const [appSizeLabels, labels, features] = await Promise.all([
      // App Size labels — need hours to use as the multiplier for other items
      Label.find({ _id: { $in: appSizeLabelIds || [] } })
        .select("cost hours name"),

      // Regular labels — size-aware pricing
      Label.find({ _id: { $in: labelIds || [] } })
        .select("cost hours name costPerHr smallPrice mediumPrice largePrice"),

      // Features — size-aware pricing
      featureModel.find({ _id: { $in: featureIds || [] } })
        .select("cost hours name costPerHr smallPrice mediumPrice largePrice"),
    ]);

    if (appSizeLabels.length === 0 && labels.length === 0 && features.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No labels or features found with the provided IDs",
      });
    }

    // ─── Derive the App Size hours so we can use them as the multiplier ───
    // The selected App Size label (Small/Medium/Large) carries the canonical
    // number of hours for that tier. Every other label/feature uses:
    //   cost = sizePrice × appSizeHours
    // If no App Size was selected (or its hours are 0) we fall back to the
    // item's own hours field, which preserves backward-compatibility.
    const appSizeHours = appSizeLabels.reduce((sum, l) => sum + (l.hours || 0), 0);

    // Pricing helpers
    const getDefaultCostAndHours = (item) => ({
      cost: item.cost || 0,
      hours: item.hours || 0,
    });

    const getSizePriceAndHours = (item) => {
      // Prefer App Size hours as multiplier; fall back to item's own hours
      const hoursMultiplier = appSizeHours > 0 ? appSizeHours : (item.hours || 0);

      if (size === "small" && item.smallPrice > 0) {
        return {
          cost: parseFloat((item.smallPrice * hoursMultiplier).toFixed(2)),
          hours: hoursMultiplier,
        };
      }
      if (size === "medium" && item.mediumPrice > 0) {
        return {
          cost: parseFloat((item.mediumPrice * hoursMultiplier).toFixed(2)),
          hours: hoursMultiplier,
        };
      }
      if (size === "large" && item.largePrice > 0) {
        return {
          cost: parseFloat((item.largePrice * hoursMultiplier).toFixed(2)),
          hours: hoursMultiplier,
        };
      }
      // Fallback: use costPerHr × appSizeHours if available
      if (item.costPerHr > 0) {
        return {
          cost: parseFloat((item.costPerHr * hoursMultiplier).toFixed(2)),
          hours: hoursMultiplier,
        };
      }
      // Last resort: use the item's stored default cost + its own hours
      return { cost: item.cost || 0, hours: item.hours || 0 };
    };

    // ─── Accumulate totals ─────────────────────────────────────────────────
    let totalCost = 0;
    let totalHours = 0;

    // App Size labels — always stored default cost (they define the tier)
    const appSizeLabelDetails = appSizeLabels.map((label) => {
      const { cost, hours } = getDefaultCostAndHours(label);
      totalCost += cost;
      totalHours += hours;
      return { id: label._id, type: "appSizeLabel", name: label.name, cost, hours };
    });

    // Regular labels — size-aware pricing
    const labelDetails = labels.map((label) => {
      const { cost, hours } = getSizePriceAndHours(label);
      totalCost += cost;
      totalHours += hours;
      return { id: label._id, type: "label", name: label.name, cost, hours };
    });

    // Features — size-aware pricing
    const featureDetails = features.map((feature) => {
      const { cost, hours } = getSizePriceAndHours(feature);
      totalCost += cost;
      totalHours += hours;
      return { id: feature._id, type: "feature", name: feature.name, cost, hours };
    });

    const totalWeeks = calculateWeeks(totalHours);

    return res.status(200).json({
      success: true,
      data: {
        totalCost,
        totalHours,
        totalWeeks,
        selectedAppSizeLabels: appSizeLabelDetails,
        selectedLabels: labelDetails,
        selectedFeatures: featureDetails,
        count: appSizeLabelDetails.length + labelDetails.length + featureDetails.length,
        appSize: size || "default",
      },
    });
  } catch (error) {
    console.error("Error calculating total cost:", error);
    return res.status(500).json({
      success: false,
      message: "Error calculating total cost",
      error: error.message,
    });
  }
};// Save selected headings and labels
// @route   POST /api/cost-estimation/selections
// @desc    Save user's selection of headings and labels
// @access  Public
exports.saveSelections = async (req, res) => {

  try {
    const { userName, userEmail, selections } = req.body;
    // Validate input — only email and at least one selection are required
    if (!userEmail || !Array.isArray(selections) || selections.length === 0) {
      console.warn("⚠️  Validation failed — missing email or empty selections");
      return res.status(400).json({
        success: false,
        message: "Email and at least one selection are required",
      });
    }

    // ── Separate App Size labels from the rest ───────────────────────────
    // The payload includes headingName so we can identify App Size without
    // an extra DB query. App Size heading has sequence === 1.
    const appSizeLabelIds = [];
    const otherLabelIds = [];
    const allFeatureIds = [];

    // We also need the headingIds to look up sequence from DB
    const headingIdSet = new Set(selections.map((s) => s.headingId));

    selections.forEach((selection, si) => {
      if (!selection.labels || !Array.isArray(selection.labels)) return;

      selection.labels.forEach((label, li) => {
        if (!label.labelId) return;

        // We'll resolve which bucket each label goes to after fetching headings
        // For now collect all into a map keyed by labelId → headingId
        if (label.features && Array.isArray(label.features)) {
          label.features.forEach((fId) => allFeatureIds.push(fId));
        }
      });
    });

    // Fetch headings so we know which one has sequence === 1 (App Size)
    const headings = await costEstimationHeadingModel.find({
      _id: { $in: Array.from(headingIdSet) },
    }).select("_id sequence");

    const appSizeHeadingId = (headings.find((h) => h.sequence === 1)?._id || "").toString();

    // Now bucket label IDs
    const labelIdToHeadingId = {};
    selections.forEach((selection) => {
      (selection.labels || []).forEach((label) => {
        if (label.labelId) labelIdToHeadingId[label.labelId] = selection.headingId;
      });
    });

    Object.entries(labelIdToHeadingId).forEach(([labelId, headingId]) => {
      if (headingId === appSizeHeadingId) {
        appSizeLabelIds.push(labelId);
      } else {
        otherLabelIds.push(labelId);
      }
    });


    // Fetch all three groups from DB
    const [appSizeLabels, otherLabels, features] = await Promise.all([
      Label.find({ _id: { $in: appSizeLabelIds } }).select("cost hours name"),
      Label.find({ _id: { $in: otherLabelIds } }).select("cost hours name costPerHr smallPrice mediumPrice largePrice"),
      allFeatureIds.length > 0
        ? featureModel.find({ _id: { $in: allFeatureIds } }).select("cost hours name costPerHr smallPrice mediumPrice largePrice")
        : Promise.resolve([]),
    ]);

    // ── Determine app size tier for pricing ─────────────────────────────
    const appSizeHours = appSizeLabels.reduce((sum, l) => sum + (l.hours || 0), 0);
    const appSizeName = (appSizeLabels[0]?.name || "").toLowerCase();
    const size = appSizeName.includes("small") ? "small"
      : appSizeName.includes("medium") ? "medium"
        : appSizeName.includes("large") ? "large"
          : "";

    // Pricing helpers — mirrors calculateTotalCostAndHours exactly
    const getDefaultCostAndHours = (item) => ({
      cost: item.cost || 0,
      hours: item.hours || 0,
    });

    const getSizePriceAndHours = (item) => {
      const hoursMultiplier = appSizeHours > 0 ? appSizeHours : (item.hours || 0);
      if (size === "small" && item.smallPrice > 0)
        return { cost: parseFloat((item.smallPrice * hoursMultiplier).toFixed(2)), hours: hoursMultiplier };
      if (size === "medium" && item.mediumPrice > 0)
        return { cost: parseFloat((item.mediumPrice * hoursMultiplier).toFixed(2)), hours: hoursMultiplier };
      if (size === "large" && item.largePrice > 0)
        return { cost: parseFloat((item.largePrice * hoursMultiplier).toFixed(2)), hours: hoursMultiplier };
      // Fallback: use costPerHr × appSizeHours if available
      if (item.costPerHr > 0)
        return { cost: parseFloat((item.costPerHr * hoursMultiplier).toFixed(2)), hours: hoursMultiplier };
      // Last resort: use the item's stored default cost + its own hours
      return { cost: item.cost || 0, hours: item.hours || 0 };
    };

    // ── Accumulate totals + build itemized breakdown ────────────────────
    let totalCost = 0;
    let totalHours = 0;

    // Maps _id → { name, cost, hours } for quick lookup when building email
    const itemCostMap = {};

    // Build a set of label IDs whose sub-features were actually selected.
    // When a label has selected features, its own cost is replaced by the
    // sum of the selected features — so we must NOT add the parent cost.
    const labelsWithSelectedFeatures = new Set();
    selections.forEach((selection) => {
      (selection.labels || []).forEach((label) => {
        if (label.features && label.features.length > 0) {
          labelsWithSelectedFeatures.add(String(label.labelId));
        }
      });
    });

    appSizeLabels.forEach((l) => {
      const { cost, hours } = getDefaultCostAndHours(l);
      totalCost += cost; totalHours += hours;
      itemCostMap[String(l._id)] = { name: l.name, cost, hours };
    });

    otherLabels.forEach((l) => {
      const id = String(l._id);
      const { cost, hours } = getSizePriceAndHours(l);
      if (labelsWithSelectedFeatures.has(id)) {
        // Parent cost is covered by its selected features — skip it from total
        itemCostMap[id] = { name: l.name, cost: 0, hours: 0 };
      } else {
        totalCost += cost; totalHours += hours;
        itemCostMap[id] = { name: l.name, cost, hours };
      }
    });

    features.forEach((f) => {
      const { cost, hours } = getSizePriceAndHours(f);
      totalCost += cost; totalHours += hours;
      itemCostMap[String(f._id)] = { name: f.name, cost, hours };
    });

    // ── Persist the selection ────────────────────────────────────────────
    const selectionDoc = new CostEstimationSelection({
      userName: userName || "",
      userEmail,
      totalCost,
      totalHours,
      selections: selections.map((selection) => ({
        heading: selection.headingId,
        headingName: selection.headingName,
        labels: selection.labels.map((label) => ({
          labelId: label.labelId,
          labelName: label.labelName || "",
          features: label.features || [],
          featureNames: label.featureNames || [],
        })),
      })),
    });

    await selectionDoc.save();
    // ── Send email (non-blocking — request succeeds even if email fails) ─
    // Flatten itemCostMap to { labelId: cost } for the email template
    const emailItemCosts = {};
    Object.entries(itemCostMap).forEach(([id, data]) => {
      emailItemCosts[id] = data.cost;
    });
    sendSelectionNotification(
      { name: userName || userEmail.split("@")[0], email: userEmail },
      selectionDoc.selections,
      totalCost,
      totalHours,
      emailItemCosts
    ).then((emailResult) => {
      if (emailResult.success) {
        console.log("✅  Email sent successfully");
      } else {
        console.error("❌  Email failed:", emailResult.error?.message || emailResult.error);
      }
    }).catch((err) => {
      console.error("❌  Email threw:", err.message);
    });

    return res.status(201).json({
      status: 201,
      success: true,
      message: "Selections saved successfully",
      data: {
        selectionId: selectionDoc._id,
        totalCost,
        totalHours,
      },
    });
  } catch (error) {
    console.error("\n❌  Error in saveSelections:", error.message);
    console.error(error.stack);
    return res.status(500).json({
      status: 500,
      success: false,
      message: "Error saving selections",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// ─── Save lead (partial selections captured at "Reveal quote" click) ──────────
// @route   POST /api/cost-estimation/lead
// @desc    Capture a lead when user reveals quote mid-wizard; send internal notification only
// @access  Public
exports.saveLead = async (req, res) => {

  try {
    const { userName, userEmail, selections = [], stepsCompleted = 0 } = req.body;

    if (!userEmail) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }

    // ── Cost calculation (mirrors saveSelections exactly) ────────────────
    const headingIdSet = new Set((selections || []).map((s) => s.headingId).filter(Boolean));

    const allFeatureIds = [];
    selections.forEach((selection) => {
      (selection.labels || []).forEach((label) => {
        if (label.features && Array.isArray(label.features)) {
          label.features.forEach((fId) => allFeatureIds.push(fId));
        }
      });
    });

    // Fetch headings to identify App Size (sequence === 1)
    const headings = headingIdSet.size > 0
      ? await costEstimationHeadingModel.find({ _id: { $in: Array.from(headingIdSet) } }).select("_id sequence")
      : [];

    const appSizeHeadingId = (headings.find((h) => h.sequence === 1)?._id || "").toString();

    const labelIdToHeadingId = {};
    selections.forEach((selection) => {
      (selection.labels || []).forEach((label) => {
        if (label.labelId) labelIdToHeadingId[label.labelId] = selection.headingId;
      });
    });

    const appSizeLabelIds = [];
    const otherLabelIds = [];
    Object.entries(labelIdToHeadingId).forEach(([labelId, headingId]) => {
      if (headingId === appSizeHeadingId) appSizeLabelIds.push(labelId);
      else otherLabelIds.push(labelId);
    });

    const [appSizeLabels, otherLabels, features] = await Promise.all([
      appSizeLabelIds.length > 0
        ? Label.find({ _id: { $in: appSizeLabelIds } }).select("cost hours name")
        : Promise.resolve([]),
      otherLabelIds.length > 0
        ? Label.find({ _id: { $in: otherLabelIds } }).select("cost hours name costPerHr smallPrice mediumPrice largePrice")
        : Promise.resolve([]),
      allFeatureIds.length > 0
        ? featureModel.find({ _id: { $in: allFeatureIds } }).select("cost hours name costPerHr smallPrice mediumPrice largePrice")
        : Promise.resolve([]),
    ]);

    const appSizeHours = appSizeLabels.reduce((sum, l) => sum + (l.hours || 0), 0);
    const appSizeName = (appSizeLabels[0]?.name || "").toLowerCase();
    const size = appSizeName.includes("small") ? "small"
      : appSizeName.includes("medium") ? "medium"
        : appSizeName.includes("large") ? "large"
          : "";

    const getDefaultCostAndHours = (item) => ({ cost: item.cost || 0, hours: item.hours || 0 });

    const getSizePriceAndHours = (item) => {
      const hoursMultiplier = appSizeHours > 0 ? appSizeHours : (item.hours || 0);
      if (size === "small" && item.smallPrice > 0)
        return { cost: parseFloat((item.smallPrice * hoursMultiplier).toFixed(2)), hours: hoursMultiplier };
      if (size === "medium" && item.mediumPrice > 0)
        return { cost: parseFloat((item.mediumPrice * hoursMultiplier).toFixed(2)), hours: hoursMultiplier };
      if (size === "large" && item.largePrice > 0)
        return { cost: parseFloat((item.largePrice * hoursMultiplier).toFixed(2)), hours: hoursMultiplier };
      if (item.costPerHr > 0)
        return { cost: parseFloat((item.costPerHr * hoursMultiplier).toFixed(2)), hours: hoursMultiplier };
      return { cost: item.cost || 0, hours: item.hours || 0 };
    };

    let totalCost = 0;
    let totalHours = 0;
    const itemCostMap = {};

    const labelsWithSelectedFeatures = new Set();
    selections.forEach((selection) => {
      (selection.labels || []).forEach((label) => {
        if (label.features && label.features.length > 0) {
          labelsWithSelectedFeatures.add(String(label.labelId));
        }
      });
    });

    appSizeLabels.forEach((l) => {
      const { cost, hours } = getDefaultCostAndHours(l);
      totalCost += cost; totalHours += hours;
      itemCostMap[String(l._id)] = { name: l.name, cost, hours };
    });

    otherLabels.forEach((l) => {
      const id = String(l._id);
      const { cost, hours } = getSizePriceAndHours(l);
      if (labelsWithSelectedFeatures.has(id)) {
        itemCostMap[id] = { name: l.name, cost: 0, hours: 0 };
      } else {
        totalCost += cost; totalHours += hours;
        itemCostMap[id] = { name: l.name, cost, hours };
      }
    });

    features.forEach((f) => {
      const { cost, hours } = getSizePriceAndHours(f);
      totalCost += cost; totalHours += hours;
      itemCostMap[String(f._id)] = { name: f.name, cost, hours };
    });

    // ── Persist lead ─────────────────────────────────────────────────────
    const leadDoc = new CostEstimationLead({
      userName: userName || "",
      userEmail,
      totalCost,
      totalHours,
      stepsCompleted,
      selections: selections.map((selection) => ({
        heading: selection.headingId,
        headingName: selection.headingName,
        labels: (selection.labels || []).map((label) => ({
          labelId: label.labelId,
          labelName: label.labelName || "",
          features: label.features || [],
          featureNames: label.featureNames || [],
        })),
      })),
    });

    await leadDoc.save();
    // ── Send internal notification (non-blocking) ────────────────────────
    const emailItemCosts = {};
    Object.entries(itemCostMap).forEach(([id, data]) => { emailItemCosts[id] = data.cost; });

    sendLeadNotification(
      { name: userName || userEmail.split("@")[0], email: userEmail },
      leadDoc.selections,
      totalCost,
      totalHours,
      emailItemCosts
    ).then((r) => {
      if (r.success) console.log("✅  Lead email sent");
      else console.error("❌  Lead email failed:", r.error?.message || r.error);
    }).catch((err) => console.error("❌  Lead email threw:", err.message));

    return res.status(201).json({
      status: 201,
      success: true,
      message: "Lead saved successfully",
      data: { leadId: leadDoc._id, totalCost, totalHours },
    });
  } catch (error) {
    console.error("\n❌  Error in saveLead:", error.message);
    return res.status(500).json({
      status: 500,
      success: false,
      message: "Error saving lead",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};
