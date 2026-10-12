// const faqService = require("../services/faqService");

// class FAQController {
//   // Create FAQ
//   async create(req, res) {
//     try {
//       const faq = await faqService.createFAQ(req.body);
//       res.status(201).json({
//         success: true,
//         message: "FAQ created successfully",
//         data: faq,
//       });
//     } catch (error) {
//       res.status(400).json({
//         success: false,
//         message: error.message,
//       });
//     }
//   }

//   // Get all FAQs
//   async getAll(req, res) {
//     try {
//       const { category, status } = req.query;
//       const faqs = await faqService.getAllFAQs({ category, status });
//       res.status(200).json({
//         success: true,
//         count: faqs.length,
//         data: faqs,
//       });
//     } catch (error) {
//       res.status(400).json({
//         success: false,
//         message: error.message,
//       });
//     }
//   }

//   // Get FAQ by ID
//   async getById(req, res) {
//     try {
//       const faq = await faqService.getFAQById(req.params.id);
//       res.status(200).json({
//         success: true,
//         data: faq,
//       });
//     } catch (error) {
//       res.status(404).json({
//         success: false,
//         message: error.message,
//       });
//     }
//   }

//   // Update FAQ
//   async update(req, res) {
//     try {
//       const faq = await faqService.updateFAQ(req.params.id, req.body);
//       res.status(200).json({
//         success: true,
//         message: "FAQ updated successfully",
//         data: faq,
//       });
//     } catch (error) {
//       res.status(400).json({
//         success: false,
//         message: error.message,
//       });
//     }
//   }

//   // Delete FAQ
//   async delete(req, res) {
//     try {
//       const result = await faqService.deleteFAQ(req.params.id);
//       res.status(200).json({
//         success: true,
//         message: result.message,
//       });
//     } catch (error) {
//       res.status(404).json({
//         success: false,
//         message: error.message,
//       });
//     }
//   }

//   // Bulk delete FAQs
//   async bulkDelete(req, res) {
//     try {
//       const { ids } = req.body;
//       if (!ids || !Array.isArray(ids)) {
//         return res.status(400).json({
//           success: false,
//           message: "Please provide an array of IDs",
//         });
//       }

//       const result = await faqService.bulkDeleteFAQs(ids);
//       res.status(200).json({
//         success: true,
//         message: `${result.deletedCount} FAQs deleted successfully`,
//       });
//     } catch (error) {
//       res.status(400).json({
//         success: false,
//         message: error.message,
//       });
//     }
//   }

//   // Update status
//   async updateStatus(req, res) {
//     try {
//       const { id } = req.params;
//       const { status } = req.body;

//       if (!["active", "inactive"].includes(status)) {
//         return res.status(400).json({
//           success: false,
//           message: "Status must be 'active' or 'inactive'",
//         });
//       }

//       const faq = await faqService.updateStatus(id, status);
//       res.status(200).json({
//         success: true,
//         message: `FAQ status updated to ${status}`,
//         data: faq,
//       });
//     } catch (error) {
//       res.status(404).json({
//         success: false,
//         message: error.message,
//       });
//     }
//   }

//   // Get FAQs by category
//   async getByCategory(req, res) {
//     try {
//       const { categorySlug } = req.params;
//       const result = await faqService.getFAQsByCategory(categorySlug);
//       res.status(200).json({
//         success: true,
//         data: result,
//       });
//     } catch (error) {
//       res.status(404).json({
//         success: false,
//         message: error.message,
//       });
//     }
//   }

//   // Search FAQs
//   async search(req, res) {
//     try {
//       const { q } = req.query;
//       if (!q) {
//         return res.status(400).json({
//           success: false,
//           message: "Search query is required",
//         });
//       }

//       const faqs = await faqService.searchFAQs(q);
//       res.status(200).json({
//         success: true,
//         count: faqs.length,
//         data: faqs,
//       });
//     } catch (error) {
//       res.status(400).json({
//         success: false,
//         message: error.message,
//       });
//     }
//   }
// }

// module.exports = new FAQController();




const faqService = require("../services/faqService");

class FAQController {
  // Create FAQ
  async create(req, res) {
    try {
      const faq = await faqService.createFAQ(req.body);
      res.status(201).json({
        success: true,
        message: "FAQ created successfully",
        data: faq,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Get all FAQs
  async getAll(req, res) {
    try {
      const { category, status } = req.query;
      const faqs = await faqService.getAllFAQs({ category, status });
      res.status(200).json({
        success: true,
        count: faqs.length,
        data: faqs,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Get FAQ by ID
  async getById(req, res) {
    try {
      const faq = await faqService.getFAQById(req.params.id);
      res.status(200).json({
        success: true,
        data: faq,
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Update FAQ
  async update(req, res) {
    try {
      const faq = await faqService.updateFAQ(req.params.id, req.body);
      res.status(200).json({
        success: true,
        message: "FAQ updated successfully",
        data: faq,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Delete FAQ
  async delete(req, res) {
    try {
      const result = await faqService.deleteFAQ(req.params.id);
      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Bulk delete FAQs
  async bulkDelete(req, res) {
    try {
      const { ids } = req.body;
      if (!ids || !Array.isArray(ids)) {
        return res.status(400).json({
          success: false,
          message: "Please provide an array of IDs",
        });
      }

      const result = await faqService.bulkDeleteFAQs(ids);
      res.status(200).json({
        success: true,
        message: `${result.deletedCount} FAQs deleted successfully`,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ✅ Update status - Fixed to handle undefined body
  async updateStatus(req, res) {
    try {
      const { id } = req.params;
      
      // Check if req.body exists and has status
      if (!req.body || typeof req.body !== 'object') {
        return res.status(400).json({
          success: false,
          message: "Request body is required",
        });
      }

      const { status } = req.body;
      
      // Check if status is provided
      if (!status) {
        return res.status(400).json({
          success: false,
          message: "Status is required. Please provide 'active' or 'inactive'",
        });
      }

      console.log(`📝 Updating FAQ ${id} status to:`, status);

      // Validate status value
      if (!["active", "inactive"].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid status. Must be 'active' or 'inactive'",
        });
      }

      const faq = await faqService.updateStatus(id, status);
      
      console.log(`✅ FAQ ${id} status updated successfully`);
      
      res.status(200).json({
        success: true,
        message: `FAQ status updated to ${status}`,
        data: faq,
      });
    } catch (error) {
      console.error("❌ Error updating FAQ status:", error);
      const statusCode = error.message === "FAQ not found" ? 404 : 400;
      res.status(statusCode).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Get FAQs by category
  async getByCategory(req, res) {
    try {
      const { categorySlug } = req.params;
      const result = await faqService.getFAQsByCategory(categorySlug);
      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Search FAQs
  async search(req, res) {
    try {
      const { q } = req.query;
      if (!q) {
        return res.status(400).json({
          success: false,
          message: "Search query is required",
        });
      }

      const faqs = await faqService.searchFAQs(q);
      res.status(200).json({
        success: true,
        count: faqs.length,
        data: faqs,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new FAQController();