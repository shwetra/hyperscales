
// const Category = require("../Models/FaqCategory");
// const FAQ = require("../Models/FaqModels");

// class FAQService {
//   // Create a new FAQ
//   async createFAQ(data) {
//     try {
//       // If category is provided, check if it exists
//       if (data.category) {
//         const category = await Category.findOne({
//           where: { slug: data.category }
//         });
//         if (!category) {
//           throw new Error("Category not found");
//         }
//       }

//       const faq = await FAQ.create(data);
//       return faq;
//     } catch (error) {
//       throw error;
//     }
//   }

//   // Get all FAQs
//   async getAllFAQs(filters = {}) {
//     try {
//       const where = {};
      
//       if (filters.category) {
//         where.category = filters.category;
//       }
      
//       if (filters.status) {
//         where.status = filters.status;
//       }

//       const faqs = await FAQ.findAll({
//         where,
//         order: [["createdAt", "DESC"]],
//       });

//       return faqs;
//     } catch (error) {
//       throw error;
//     }
//   }

//   // Get FAQ by ID
//   async getFAQById(id) {
//     try {
//       const faq = await FAQ.findByPk(id);
//       if (!faq) {
//         throw new Error("FAQ not found");
//       }
//       return faq;
//     } catch (error) {
//       throw error;
//     }
//   }

//   // Update FAQ
//   async updateFAQ(id, data) {
//     try {
//       const faq = await FAQ.findByPk(id);
//       if (!faq) {
//         throw new Error("FAQ not found");
//       }

//       // If category is being updated, validate it
//       if (data.category) {
//         const category = await Category.findOne({
//           where: { slug: data.category }
//         });
//         if (!category) {
//           throw new Error("Category not found");
//         }
//       }

//       await faq.update(data);
//       return faq;
//     } catch (error) {
//       throw error;
//     }
//   }

//   // Delete FAQ
//   async deleteFAQ(id) {
//     try {
//       const faq = await FAQ.findByPk(id);
//       if (!faq) {
//         throw new Error("FAQ not found");
//       }

//       await faq.destroy();
//       return { message: "FAQ deleted successfully" };
//     } catch (error) {
//       throw error;
//     }
//   }

//   // Bulk delete FAQs
//   async bulkDeleteFAQs(ids) {
//     try {
//       const deleted = await FAQ.destroy({
//         where: {
//           id: ids,
//         },
//       });
//       return { deletedCount: deleted };
//     } catch (error) {
//       throw error;
//     }
//   }

//   // Update status (active/inactive)
//   async updateStatus(id, status) {
//     try {
//       const faq = await FAQ.findByPk(id);
//       if (!faq) {
//         throw new Error("FAQ not found");
//       }

//       await faq.update({ status });
//       return faq;
//     } catch (error) {
//       throw error;
//     }
//   }

//   // Get FAQs by category
//   async getFAQsByCategory(categorySlug) {
//     try {
//       const category = await Category.findOne({
//         where: { slug: categorySlug }
//       });

//       if (!category) {
//         throw new Error("Category not found");
//       }

//       const faqs = await FAQ.findAll({
//         where: {
//           category: categorySlug,
//           status: "active",
//         },
//         order: [["createdAt", "ASC"]],
//       });

//       return {
//         category: category.name,
//         slug: category.slug,
//         faqs,
//       };
//     } catch (error) {
//       throw error;
//     }
//   }

//   // Search FAQs
//   async searchFAQs(query) {
//     try {
//       const { Op } = require("sequelize");
      
//       const faqs = await FAQ.findAll({
//         where: {
//           [Op.or]: [
//             { question: { [Op.like]: `%${query}%` } },
//             { answer: { [Op.like]: `%${query}%` } },
//           ],
//           status: "active",
//         },
//         order: [["createdAt", "DESC"]],
//       });

//       return faqs;
//     } catch (error) {
//       throw error;
//     }
//   }
// }

// module.exports = new FAQService();




const Category = require("../Models/FaqCategory");
const FAQ = require("../Models/FaqModels");

class FAQService {
  // Create a new FAQ
  async createFAQ(data) {
    try {
      // If category is provided, check if it exists
      if (data.category) {
        const category = await Category.findOne({
          where: { slug: data.category }
        });
        if (!category) {
          throw new Error("Category not found");
        }
      }

      const faq = await FAQ.create(data);
      return faq;
    } catch (error) {
      throw error;
    }
  }

  // Get all FAQs
  async getAllFAQs(filters = {}) {
    try {
      const where = {};
      
      if (filters.category) {
        where.category = filters.category;
      }
      
      if (filters.status) {
        where.status = filters.status;
      }

      const faqs = await FAQ.findAll({
        where,
        order: [["createdAt", "DESC"]],
      });

      return faqs;
    } catch (error) {
      throw error;
    }
  }

  // Get FAQ by ID
  async getFAQById(id) {
    try {
      const faq = await FAQ.findByPk(id);
      if (!faq) {
        throw new Error("FAQ not found");
      }
      return faq;
    } catch (error) {
      throw error;
    }
  }

  // Update FAQ
  async updateFAQ(id, data) {
    try {
      const faq = await FAQ.findByPk(id);
      if (!faq) {
        throw new Error("FAQ not found");
      }

      // If category is being updated, validate it
      if (data.category) {
        const category = await Category.findOne({
          where: { slug: data.category }
        });
        if (!category) {
          throw new Error("Category not found");
        }
      }

      await faq.update(data);
      return faq;
    } catch (error) {
      throw error;
    }
  }

  // Delete FAQ
  async deleteFAQ(id) {
    try {
      const faq = await FAQ.findByPk(id);
      if (!faq) {
        throw new Error("FAQ not found");
      }

      await faq.destroy();
      return { message: "FAQ deleted successfully" };
    } catch (error) {
      throw error;
    }
  }

  // Bulk delete FAQs
  async bulkDeleteFAQs(ids) {
    try {
      const deleted = await FAQ.destroy({
        where: {
          id: ids,
        },
      });
      return { deletedCount: deleted };
    } catch (error) {
      throw error;
    }
  }

  // ✅ UPDATE STATUS METHOD - This was missing!
  async updateStatus(id, status) {
    try {
      console.log(`🔍 Looking for FAQ with ID: ${id}`);
      
      const faq = await FAQ.findByPk(id);
      if (!faq) {
        throw new Error("FAQ not found");
      }

      console.log(`✅ Found FAQ: ${faq.question}`);
      console.log(`📝 Updating status from ${faq.status} to ${status}`);

      await faq.update({ status });
      
      console.log(`✅ Status updated successfully`);
      return faq;
    } catch (error) {
      console.error("❌ Error updating FAQ status:", error);
      throw error;
    }
  }

  // Get FAQs by category
  async getFAQsByCategory(categorySlug) {
    try {
      const category = await Category.findOne({
        where: { slug: categorySlug }
      });

      if (!category) {
        throw new Error("Category not found");
      }

      const faqs = await FAQ.findAll({
        where: {
          category: categorySlug,
          status: "active",
        },
        order: [["createdAt", "ASC"]],
      });

      return {
        category: category.name,
        slug: category.slug,
        faqs,
      };
    } catch (error) {
      throw error;
    }
  }

  // Search FAQs
  async searchFAQs(query) {
    try {
      const { Op } = require("sequelize");
      
      const faqs = await FAQ.findAll({
        where: {
          [Op.or]: [
            { question: { [Op.like]: `%${query}%` } },
            { answer: { [Op.like]: `%${query}%` } },
          ],
          status: "active",
        },
        order: [["createdAt", "DESC"]],
      });

      return faqs;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = new FAQService();