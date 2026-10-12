
const Feedback = require("../Models/FeedbackModel");
const { Op } = require("sequelize");

// ===================== CREATE =====================
exports.createFeedback = async (req, res) => {
  try {
    const { fullName, companyName, email, rating, feedback } = req.body;

    // Validate required fields
    if (!fullName || !companyName || !email || !feedback) {
      return res.status(400).json({
        success: false,
        error: "All fields (fullName, companyName, email, feedback) are required"
      });
    }

    // Generate username from full name
    const username = `@${fullName.toLowerCase().replace(/\s/g, '_')}`;

    // Create feedback with 'inactive' status by default
    const newFeedback = await Feedback.create({
      fullName,
      companyName,
      email,
      rating: rating || "★★★★★ Excellent",
      feedback,
      username,
      status: "inactive" // Default to inactive
    });

    return res.status(201).json({
      success: true,
      message: "Feedback submitted successfully! It will be reviewed by admin.",
      data: newFeedback
    });
  } catch (error) {
    console.error("Error creating feedback:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to submit feedback"
    });
  }
};

// ===================== GET ALL =====================
exports.getAllFeedbacks = async (req, res) => {
  try {
    const { status, limit = 100, offset = 0, sortBy = "createdAt", sortOrder = "DESC" } = req.query;

    const where = {};
    if (status) {
      where.status = status;
    }

    const feedbacks = await Feedback.findAndCountAll({
      where,
      order: [[sortBy, sortOrder]],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    return res.status(200).json({
      success: true,
      data: feedbacks.rows,
      total: feedbacks.count,
      limit: parseInt(limit),
      offset: parseInt(offset)
    });
  } catch (error) {
    console.error("Error fetching feedbacks:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to fetch feedbacks"
    });
  }
};

// ===================== GET ACTIVE =====================
exports.getActiveFeedbacks = async (req, res) => {
  try {
    const { limit = 100 } = req.query;

    const feedbacks = await Feedback.findAll({
      where: { status: "active" },
      order: [["createdAt", "DESC"]],
      limit: parseInt(limit),
      attributes: ["id", "fullName", "companyName", "username", "feedback", "rating", "createdAt"]
    });

    return res.status(200).json({
      success: true,
      data: feedbacks,
      total: feedbacks.length
    });
  } catch (error) {
    console.error("Error fetching active feedbacks:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to fetch active feedbacks"
    });
  }
};

// ===================== GET BY ID =====================
exports.getFeedbackById = async (req, res) => {
  try {
    const { id } = req.params;

    const feedback = await Feedback.findByPk(id);

    if (!feedback) {
      return res.status(404).json({
        success: false,
        error: "Feedback not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: feedback
    });
  } catch (error) {
    console.error("Error fetching feedback:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to fetch feedback"
    });
  }
};

// ===================== UPDATE STATUS =====================
exports.updateFeedbackStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate status
    if (!status || !["active", "inactive"].includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid status. Must be "active" or "inactive"'
      });
    }

    const feedback = await Feedback.findByPk(id);

    if (!feedback) {
      return res.status(404).json({
        success: false,
        error: "Feedback not found"
      });
    }

    // Update status
    await feedback.update({ status });

    return res.status(200).json({
      success: true,
      message: `Feedback status updated to ${status}`,
      data: feedback
    });
  } catch (error) {
    console.error("Error updating feedback status:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to update feedback status"
    });
  }
};

// ===================== TOGGLE STATUS =====================
exports.toggleFeedbackStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const feedback = await Feedback.findByPk(id);

    if (!feedback) {
      return res.status(404).json({
        success: false,
        error: "Feedback not found"
      });
    }

    // Toggle status
    const newStatus = feedback.status === "active" ? "inactive" : "active";
    await feedback.update({ status: newStatus });

    return res.status(200).json({
      success: true,
      message: `Feedback status toggled to ${newStatus}`,
      data: feedback
    });
  } catch (error) {
    console.error("Error toggling feedback status:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to toggle feedback status"
    });
  }
};

// ===================== BULK STATUS UPDATE =====================
exports.bulkUpdateStatus = async (req, res) => {
  try {
    const { ids, status } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        error: "Please provide an array of feedback IDs"
      });
    }

    if (!status || !["active", "inactive"].includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid status. Must be "active" or "inactive"'
      });
    }

    const [updatedCount] = await Feedback.update(
      { status },
      {
        where: {
          id: {
            [Op.in]: ids
          }
        }
      }
    );

    return res.status(200).json({
      success: true,
      message: `${updatedCount} feedbacks updated to ${status}`,
      updatedCount
    });
  } catch (error) {
    console.error("Error bulk updating feedbacks:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to bulk update feedbacks"
    });
  }
};

// ===================== UPDATE FEEDBACK =====================
exports.updateFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    const { fullName, companyName, email, rating, feedback } = req.body;

    const existingFeedback = await Feedback.findByPk(id);

    if (!existingFeedback) {
      return res.status(404).json({
        success: false,
        error: "Feedback not found"
      });
    }

    // Update only provided fields
    const updateData = {};
    if (fullName) {
      updateData.fullName = fullName;
      updateData.username = `@${fullName.toLowerCase().replace(/\s/g, '_')}`;
    }
    if (companyName) updateData.companyName = companyName;
    if (email) updateData.email = email;
    if (rating) updateData.rating = rating;
    if (feedback) updateData.feedback = feedback;

    await existingFeedback.update(updateData);

    return res.status(200).json({
      success: true,
      message: "Feedback updated successfully",
      data: existingFeedback
    });
  } catch (error) {
    console.error("Error updating feedback:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to update feedback"
    });
  }
};

// ===================== DELETE =====================
exports.deleteFeedback = async (req, res) => {
  try {
    const { id } = req.params;

    const feedback = await Feedback.findByPk(id);

    if (!feedback) {
      return res.status(404).json({
        success: false,
        error: "Feedback not found"
      });
    }

    await feedback.destroy();

    return res.status(200).json({
      success: true,
      message: "Feedback deleted successfully"
    });
  } catch (error) {
    console.error("Error deleting feedback:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to delete feedback"
    });
  }
};

// ===================== BULK DELETE =====================
exports.bulkDeleteFeedbacks = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        error: "Please provide an array of feedback IDs"
      });
    }

    const deletedCount = await Feedback.destroy({
      where: {
        id: {
          [Op.in]: ids
        }
      }
    });

    return res.status(200).json({
      success: true,
      message: `${deletedCount} feedbacks deleted successfully`,
      deletedCount
    });
  } catch (error) {
    console.error("Error bulk deleting feedbacks:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to bulk delete feedbacks"
    });
  }
};

// ===================== GET STATISTICS =====================
exports.getFeedbackStats = async (req, res) => {
  try {
    const total = await Feedback.count();
    const active = await Feedback.count({ where: { status: "active" } });
    const inactive = await Feedback.count({ where: { status: "inactive" } });

    // Get rating distribution
    const ratingDistribution = await Feedback.findAll({
      attributes: [
        "rating",
        [Feedback.sequelize.fn("COUNT", Feedback.sequelize.col("id")), "count"]
      ],
      group: ["rating"],
      raw: true
    });

    // Get recent submissions (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const recentCount = await Feedback.count({
      where: {
        createdAt: {
          [Op.gte]: sevenDaysAgo
        }
      }
    });

    return res.status(200).json({
      success: true,
      data: {
        total,
        active,
        inactive,
        recentSubmissions: recentCount,
        ratingDistribution
      }
    });
  } catch (error) {
    console.error("Error fetching feedback stats:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to fetch feedback statistics"
    });
  }
};

// ===================== SEARCH =====================
exports.searchFeedbacks = async (req, res) => {
  try {
    const { query, status, limit = 20 } = req.query;

    if (!query) {
      return res.status(400).json({
        success: false,
        error: "Search query is required"
      });
    }

    const where = {
      [Op.or]: [
        { fullName: { [Op.like]: `%${query}%` } },
        { companyName: { [Op.like]: `%${query}%` } },
        { email: { [Op.like]: `%${query}%` } },
        { feedback: { [Op.like]: `%${query}%` } }
      ]
    };

    if (status) {
      where.status = status;
    }

    const feedbacks = await Feedback.findAll({
      where,
      limit: parseInt(limit),
      order: [["createdAt", "DESC"]]
    });

    return res.status(200).json({
      success: true,
      data: feedbacks,
      total: feedbacks.length
    });
  } catch (error) {
    console.error("Error searching feedbacks:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to search feedbacks"
    });
  }
};