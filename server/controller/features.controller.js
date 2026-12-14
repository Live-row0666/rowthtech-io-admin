const Feature = require('../models/features.model');
const costEstimationLable = require('../models/costEstimationLable.model');

// exports.createFeature = async (req, res) => {
//     try {
//         const { featureId, details} = req.body;

//         if (!featureId || !Array.isArray(details) || details.length === 0) {
//             return res.status(400).json({ message: "Heading and details array are required" });
//         }
//         const headingExists = await costEstimationLable.findById({_id: featureId});        
//         if (!headingExists) {
//             return res.status(404).json({ message: "Heading not found" });
//         }

//         // Validate each detail
//         const invalidEntry = details.find(
//             (d) => !d.label || d.cost === undefined || d.hours === undefined
//         );
//         if (invalidEntry) {
//             return res.status(400).json({ message: "Each label must have label, cost, and hours" });
//         }

//         // Map and create all labels
//         const labelDocs = details.map((detail) => ({
//             name: detail.label,
//             feature: featureId,
//             cost: detail.cost,
//             hours: detail.hours,
//         }));

//         const insertedLabels = await Feature.insertMany(labelDocs);
//         return res.status(201).json({ message: "Labels created", data: insertedLabels });
//     } catch (error) {
//         console.error("Create Multiple Error:", error);
//         return res.status(500).json({ message: "Error creating labels", error: error.message });
//     }
// };

exports.createFeature = async (req, res) => {
    try {
        const { featureId, details } = req.body;

        if (!featureId || !Array.isArray(details) || details.length === 0) {
            return res.status(400).json({ message: "Heading and details array are required" });
        }

        const headingExists = await costEstimationLable.findById({ _id: featureId });
        if (!headingExists) {
            return res.status(404).json({ message: "Heading not found" });
        }

        // Validate each detail
        const invalidEntry = details.find(
            (d) => !d.label || d.cost === undefined || d.hours === undefined
        );
        if (invalidEntry) {
            return res.status(400).json({ message: "Each label must have label, cost, and hours" });
        }

        // Check for duplicate sequences in the request
        const sequences = details.map(d => d.sequence).filter(s => s !== undefined);
        if (new Set(sequences).size !== sequences.length) {
            return res.status(400).json({ message: "Duplicate sequence numbers in request" });
        }

        // Check if any sequence already exists in database for this feature
        if (sequences.length > 0) {
            const existingSequences = await Feature.find({
                sequence: { $in: sequences },
                feature: featureId
            });
            if (existingSequences.length > 0) {
                return res.status(400).json({ message: "Some sequence numbers already exist in this feature" });
            }
        }

        // Map and create all labels
        const labelDocs = details.map((detail) => ({
            name: detail.label,
            feature: featureId,
            cost: detail.cost,
            costPerHr: detail.costPerHr,
            hours: detail.hours,
            sequence: detail.sequence,
            description: detail.description,
            // Per app-size flat pricing (optional)
            smallPrice: detail.smallPrice || 0,
            mediumPrice: detail.mediumPrice || 0,
            largePrice: detail.largePrice || 0,
        }));

        const insertedLabels = await Feature.insertMany(labelDocs);
        return res.status(201).json({ message: "Labels created", data: insertedLabels });
    } catch (error) {
        console.error("Create Multiple Error:", error);
        if (error.code === 11000) {
            if (error.keyPattern && error.keyPattern.name) {
                return res.status(400).json({ message: "Label with this name already exists in this feature" });
            }
            if (error.keyPattern && error.keyPattern.sequence) {
                return res.status(400).json({ message: "Label with this sequence already exists" });
            }
        }
        return res.status(500).json({ message: "Error creating labels", error: error.message });
    }
};

exports.findAll = async (req, res) => {
    try {
        const { feature } = req.query;
        let query = {};

        if (feature) {
            query.feature = feature;
        }
        const features = await Feature.find(query).populate('feature');
        res.status(200).json(features);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving features', error: error.message });
    }
};


// exports.update = async (req, res) => {
//     try {
//         const { name, feature, cost, hours, description, isActive, heading ,sequence} = req.body; // <-- added heading
//         console.log('req.body', req.body);

//         // If feature is being updated, verify it exists
//         if (feature) {
//             const featureExists = await Feature.findById(feature);
//             if (!featureExists) {
//                 return res.status(404).json({ message: 'Feature not found' });
//             }
//         }

//         const updatedFeature = await Feature.findByIdAndUpdate(
//             req.params.id,
//             { name, heading, cost, hours, description, isActive },
//             { new: true, runValidators: true }
//         ).populate('feature');

//         if (!updatedFeature) {
//             return res.status(404).json({ message: 'Feature not found' });
//         }

//         res.status(200).json(updatedFeature);
//     } catch (error) {
//         if (error.code === 11000) {
//             return res.status(400).json({ message: 'Feature with this name already exists in this category' });
//         }
//         res.status(500).json({ message: 'Error updating label', error: error.message });
//     }
// };



exports.update = async (req, res) => {
    try {
        const { name, feature, cost, costPerHr, hours, description, isActive, heading, sequence } = req.body;
        // If feature is being updated, verify it exists
        if (feature) {
            const featureExists = await Feature.findById(feature);
            if (!featureExists) {
                return res.status(404).json({ message: 'Feature not found' });
            }
        }

        // Handle sequence update if sequence is provided
        if (sequence !== undefined) {
            // Get the current feature to know its existing sequence
            const currentFeature = await Feature.findById(req.params.id);
            if (!currentFeature) {
                return res.status(404).json({ message: 'Feature not found' });
            }

            // Find if there's already a feature with the new sequence number
            const existingFeatureWithSequence = await Feature.findOne({
                sequence,
                _id: { $ne: req.params.id } // Exclude current feature from search
            });

            if (existingFeatureWithSequence) {
                // Swap the sequences - set the other feature to the current feature's sequence
                await Feature.findByIdAndUpdate(
                    existingFeatureWithSequence._id,
                    { sequence: currentFeature.sequence },
                    { new: true }
                );
            }
        }

        // Prepare update data
        const updateData = {
            name,
            heading,
            cost,
            costPerHr,
            hours,
            description,
            isActive,
            // Per app-size flat pricing
            smallPrice: req.body.smallPrice,
            mediumPrice: req.body.mediumPrice,
            largePrice: req.body.largePrice,
        };

        // Only add sequence to update if it was provided
        if (sequence !== undefined) {
            updateData.sequence = sequence;
        }

        // Perform the update
        const updatedFeature = await Feature.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        ).populate('feature');

        if (!updatedFeature) {
            return res.status(404).json({ message: 'Feature not found' });
        }

        res.status(200).json(updatedFeature);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Feature with this name already exists in this category' });
        }
        res.status(500).json({ message: 'Error updating label', error: error.message });
    }
};

exports.delete = async (req, res) => {
    try {
        const deletedFeature = await Feature.findByIdAndDelete(req.params.id);

        if (!deletedFeature) {
            return res.status(404).json({ message: 'Feature not found' });
        }

        res.status(200).json({ message: 'Feature deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting label', error: error.message });
    }
};

exports.labelFeatures = async (req, res) => {
    try {
        const { featureId } = req.params;
        const existingFeature = await Feature.find({ feature: featureId });
        if (!existingFeature) {
            return res.status(404).json({ message: 'Feature not found', status: 404 });
        }
        res.status(200).json({ message: 'success', data: existingFeature, status: 200 });
    } catch (error) {
        console.log('error', error);
        res.status(500).json({ message: 'Error fetching features', error: error.message, status: 500 });
    }
};