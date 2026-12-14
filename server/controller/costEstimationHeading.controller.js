const ConstEstimationHeading = require('../models/costEstimationHeading.model');
const Label = require('../models/costEstimationLable.model');
const mongoose = require('mongoose');

exports.create = async (req, res) => {
  try {
    const { name, description, isMultiple } = req.body;
    if (!name) {
      return res.status(400).json({ status: 400, message: 'Heading name is required' });
    }
    const existinSequence = await ConstEstimationHeading.findOne().sort({ sequence: -1 }).select('sequence').lean();
    const sequence = (existinSequence ? existinSequence.sequence : 0) + 1;
    const newConstEstimationHeading = new ConstEstimationHeading({
      name,
      description,
      sequence,
      isMultiple
    });
    const savedConstEstimationHeading = await newConstEstimationHeading.save();
    res.status(201).json({ status: 201, message: 'Heading created successfully', response: savedConstEstimationHeading });
  } catch (error) {
    if (error.code === 11000) { // Duplicate key error
      if (error.keyPattern.name) {
        return res.status(400).json({ message: 'Heading with this name already exists' });
      }
      if (error.keyPattern.sequence) {
        return res.status(400).json({ message: 'Heading with this sequence already exists' });
      }
    }
    res.status(500).json({ status: 500, message: 'Error creating Heading', error: error.message });
  }
};
// Create multiple headings with descriptions
// exports.createMultiple = async (req, res) => {
//   const session = await mongoose.startSession();
//   session.startTransaction();
//   try {
//     const { headings } = req.body;
//     if (!Array.isArray(headings) || headings.length === 0) {
//       return res.status(400).json({ 
//         success: false, 
//         message: 'Headings array is required' 
//       });
//     }
//     const createdHeadings = [];
//     const sequence = await ConstEstimationHeading.countDocuments();

//     for (let i = 0; i < headings.length; i++) {
//       const { name, description } = headings[i];

//       if (!name) {
//         await session.abortTransaction();
//         return res.status(400).json({
//           success: false,
//           message: `Name is required for heading at index ${i}`
//         });
//       }

//       // Check if heading with same name already exists
//       const existingHeading = await ConstEstimationHeading.findOne({ name }).session(session);

//       if (existingHeading) {
//         // Update existing heading if needed
//         existingHeading.description = description || existingHeading.description;
//         existingHeading.isActive = true;
//         await existingHeading.save({ session });
//         createdHeadings.push(existingHeading);
//       } else {
//         // Create new heading
//         const heading = new ConstEstimationHeading({
//           name,
//           description: description || '',
//           sequence: sequence + i + 1,
//           isActive: true
//         });

//         await heading.save({ session });
//         createdHeadings.push(heading);
//       }
//     }

//     await session.commitTransaction();

//     res.status(201).json({
//       success: true,
//       message: 'Headings created/updated successfully',
//       data: createdHeadings
//     });

//   } catch (error) {
//     await session.abortTransaction();
//     console.error('Error creating multiple headings:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error creating/updating headings',
//       error: error.message
//     });
//   } finally {
//     session.endSession();
//   }
// };

// Get all categories
exports.findAll = async (req, res) => {
  try {
    const headings = await ConstEstimationHeading.find().sort({ sequence: 1 }).lean();
    res.status(200).json({ status: 200, message: 'Headings retrieved successfully', response: headings });
  } catch (error) {
    res.status(500).json({ status: 500, message: 'Error retrieving headings', error: error.message });
  }
};

// Get a single ConstEstimationHeading by ID
exports.findOne = async (req, res) => {
  try {
    const ConstEstimationHeading = await ConstEstimationHeading.findById(req.params.id);
    if (!ConstEstimationHeading) {
      return res.status(404).json({ status: 404, message: 'Heading not found' });
    }
    res.status(200).json({ status: 200, message: 'Heading retrieved successfully', response: ConstEstimationHeading });
  } catch (error) {
    res.status(500).json({ status: 500, message: 'Error retrieving Heading', error: error.message });
  }
};

// Update a ConstEstimationHeading

// exports.update = async (req, res) => {
//   try {
//     const updatedConstEstimationHeading = await ConstEstimationHeading.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true, runValidators: true }
//     );

//     if (req.body.hasOwnProperty('isActive')) {
//       await Label.updateMany({ heading: req.params.id }, { isActive: req.body.isActive });
//     }

//     if (!updatedConstEstimationHeading) {
//       return res.status(404).json({ message: 'Heading not found' });
//     }

//     res.status(200).json(updatedConstEstimationHeading);
//   } catch (error) {
//     if (error.code === 11000) {
//       return res.status(400).json({ message: '  Heading with this name already exists' });
//     }
//     res.status(500).json({ message: 'Error updating Heading', error: error.message });
//   }
// };

exports.update = async (req, res) => {
  try {
    // Check for sequence conflict if sequence is being updated
    if (req.body.sequence) {
      const existingItem = await ConstEstimationHeading.findOne({
        sequence: req.body.sequence,
        _id: { $ne: req.params.id } // Exclude current document from check
      });

      if (existingItem) {
        // Swap sequences
        const currentItem = await ConstEstimationHeading.findById(req.params.id);
        if (currentItem) {
          await ConstEstimationHeading.findByIdAndUpdate(
            existingItem._id,
            { sequence: currentItem.sequence },
            { runValidators: true }
          );
        }
      }
    }
    const updatedConstEstimationHeading = await ConstEstimationHeading.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (req.body.hasOwnProperty('isActive')) {
      await Label.updateMany({ heading: req.params.id }, { isActive: req.body.isActive });
    }
    if (!updatedConstEstimationHeading) {
      return res.status(404).json({ status: 404, message: 'Heading not found' });
    }
    res.status(200).json({ status: 200, message: 'Heading updated successfully', response: updatedConstEstimationHeading });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Heading with this name already exists' });
    }
    res.status(500).json({ status: 500, message: 'Error updating Heading', error: error.message });
  }
};


// Reorder headings when one heading is moved to a new position
exports.reorderHeadings = async (req, res) => {
  const session = await ConstEstimationHeading.startSession();
  session.startTransaction();

  try {
    const { draggedId, targetId, position } = req.body;
    if (!draggedId) {
      return res.status(400).json({ status: 400, message: 'draggedId is required' });
    }
    const allHeadings = await ConstEstimationHeading.find({})
      .sort({ sequence: 1 })
      .lean();
    const draggedIndex = allHeadings.findIndex(h => h._id.toString() === draggedId);
    if (draggedIndex === -1) {
      return res.status(404).json({ status: 404, message: 'Dragged heading not found' });
    }
    const [draggedHeading] = allHeadings.splice(draggedIndex, 1);
    let targetIndex;
    if (targetId) {
      targetIndex = allHeadings.findIndex(h => h._id.toString() === targetId);
      if (targetIndex === -1) {
        return res.status(404).json({ status: 404, message: 'Target heading not found' });
      }
      if (position === 'after') {
        targetIndex += 1;
      }
    } else {
      targetIndex = position === 'after' ? allHeadings.length : 0;
    }
    allHeadings.splice(targetIndex, 0, draggedHeading);
    const bulkOps = allHeadings.map((heading, index) => ({
      updateOne: {
        filter: { _id: heading._id },
        update: { $set: { sequence: index + 1 } },
        session
      }
    }));
    await ConstEstimationHeading.bulkWrite(bulkOps, { session });
    await session.commitTransaction();
    session.endSession();
    const updatedHeadings = await ConstEstimationHeading.find({})
      .sort({ sequence: 1 })
      .lean();
    res.status(200).json({
      status: 200,
      message: 'Headings reordered successfully',
      response: updatedHeadings
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.error('Error reordering headings:', error);
    res.status(500).json({
      status: 500,
      message: 'Error reordering headings',
      error: error.message
    });
  }
};

// Get app sizes — returns the active labels under the "App Size" heading (headingOrder/sequence = 1).
// These are the Small / Medium / Large options used for per-size pricing.
exports.getAppSizes = async (req, res) => {
  try {
    // The "App Size" heading is always sequence 1 (first heading).
    // We match by sequence=1 first; fall back to a name match so it keeps working
    // even if the admin renames or reorders headings.
    const heading = await ConstEstimationHeading.findOne({
      $or: [
        { sequence: 1 },
        { name: { $regex: /^app\s*size$/i } },
      ],
    })
      .sort({ sequence: 1 }) // prefer sequence=1 when both criteria match multiple docs
      .lean();

    if (!heading) {
      return res.status(404).json({
        status: 404,
        message: 'App Size heading not found',
      });
    }

    // Fetch active labels (Small / Medium / Large) under that heading, ordered by sequence
    const appSizes = await Label.find(
      { heading: heading._id, isActive: true },
      { _id: 1, name: 1, cost: 1, hours: 1, sequence: 1, description: 1 }
    )
      .sort({ sequence: 1 })
      .lean();

    return res.status(200).json({
      status: 200,
      message: 'App sizes retrieved successfully',
      heading: {
        _id: heading._id,
        name: heading.name,
        sequence: heading.sequence,
      },
      appSizes,
    });
  } catch (error) {
    console.error('Error retrieving app sizes:', error);
    return res.status(500).json({
      status: 500,
      message: 'Error retrieving app sizes',
      error: error.message,
    });
  }
};

// Delete a Heading
exports.delete = async (req, res) => {
  try {
    const deletedHeading = await ConstEstimationHeading.findByIdAndDelete(req.params.id);
    if (!deletedHeading) {
      return res.status(404).json({ status: 404, message: 'Heading not found' });
    }
    await Label.deleteMany({ heading: req.params.id }); // Delete all labels associated with this heading
    res.status(200).json({ status: 200, message: 'Heading deleted successfully' });
  } catch (error) {
    res.status(500).json({ status: 500, message: 'Error deleting Heading', error: error.message });
  }
};
