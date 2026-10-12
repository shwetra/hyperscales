const { Op } = require("sequelize");
const R2Service = require("./r2.service");
const { BlogCategory, Blog } = require("../Models");

class BlogService {
  
  static async createBlog(data, file) {
    try {
      let imageUrl = null;

      // Upload image to R2 if file exists
      if (file) {
        imageUrl = await R2Service.uploadFile(
          file.buffer,
          file.originalname,
          "blogs" // folder name
        );
      }

      // Generate slug if not provided
      if (!data.slug) {
        data.slug = this.generateSlug(data.title);
      }

      // Set published date if status is published
      if (data.status === "published") {
        data.publishedAt = new Date();
      }

      const blogData = {
        ...data,
        image: imageUrl,
      };

      const blog = await Blog.create(blogData);

      // Fetch blog with category
      return await Blog.findByPk(blog.id, {
        include: [
          {
            model: BlogCategory,
            as: "category",
            attributes: ["id", "name", "slug"],
          },
        ],
      });
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get all blogs with filters
   */
  static async getAllBlogs(filters = {}) {
    try {
      const where = {};

      if (filters.categoryId) {
        where.categoryId = filters.categoryId;
      }

      if (filters.status) {
        where.status = filters.status;
      }

      if (filters.search) {
        where[Op.or] = [
          { title: { [Op.like]: `%${filters.search}%` } },
          { description: { [Op.like]: `%${filters.search}%` } },
          { content: { [Op.like]: `%${filters.search}%` } },
        ];
      }

      const blogs = await Blog.findAll({
        where,
        include: [
          {
            model: BlogCategory,
            as: "category",
            attributes: ["id", "name", "slug"],
          },
        ],
        order: [["createdAt", "DESC"]],
      });

      return blogs;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get published blogs (for frontend)
   */
  static async getPublishedBlogs() {
    try {
      const blogs = await Blog.findAll({
        where: { status: "published" },
        include: [
          {
            model: BlogCategory,
            as: "category",
            attributes: ["id", "name", "slug"],
          },
        ],
        order: [["publishedAt", "DESC"]],
      });

      return blogs;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get blog by ID
   */
  static async getBlogById(id) {
    try {
      const blog = await Blog.findByPk(id, {
        include: [
          {
            model: BlogCategory,
            as: "category",
            attributes: ["id", "name", "slug"],
          },
        ],
      });

      if (!blog) {
        throw new Error("Blog not found");
      }

      // Increment views
      await blog.increment("views");

      return blog;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get blog by slug
   */
  static async getBlogBySlug(slug) {
    try {
      const blog = await Blog.findOne({
        where: { slug },
        include: [
          {
            model: BlogCategory,
            as: "category",
            attributes: ["id", "name", "slug"],
          },
        ],
      });

      if (!blog) {
        throw new Error("Blog not found");
      }

      // Increment views
      await blog.increment("views");

      return blog;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Update blog with image upload
   */
  static async updateBlog(id, data, file) {
    try {
      const blog = await Blog.findByPk(id);
      if (!blog) {
        throw new Error("Blog not found");
      }

      // Handle image upload
      if (file) {
        // Delete old image from R2 if exists
        if (blog.image) {
          await R2Service.deleteFile(blog.image);
        }
        // Upload new image
        const imageUrl = await R2Service.uploadFile(
          file.buffer,
          file.originalname,
          "blogs"
        );
        data.image = imageUrl;
      }

      // Generate slug if title is updated and slug not provided
      if (data.title && !data.slug) {
        data.slug = this.generateSlug(data.title);
      }

      // Update published date if status changes to published
      if (data.status === "published" && blog.status !== "published") {
        data.publishedAt = new Date();
      }

      await blog.update(data);

      // Fetch updated blog with category
      return await Blog.findByPk(id, {
        include: [
          {
            model: BlogCategory,
            as: "category",
            attributes: ["id", "name", "slug"],
          },
        ],
      });
    } catch (error) {
      throw error;
    }
  }

  /**
   * Delete blog
   */
  static async deleteBlog(id) {
    try {
      const blog = await Blog.findByPk(id);
      if (!blog) {
        throw new Error("Blog not found");
      }

      // Delete image from R2 if exists
      if (blog.image) {
        await R2Service.deleteFile(blog.image);
      }

      await blog.destroy();
      return { message: "Blog deleted successfully" };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Toggle blog status
   */
  static async toggleStatus(id) {
    try {
      const blog = await Blog.findByPk(id);
      if (!blog) {
        throw new Error("Blog not found");
      }

      const newStatus = blog.status === "published" ? "draft" : "published";
      const updateData = { status: newStatus };

      // Set published date if publishing
      if (newStatus === "published") {
        updateData.publishedAt = new Date();
      }

      await blog.update(updateData);

      // Fetch updated blog with category
      return await Blog.findByPk(id, {
        include: [
          {
            model: BlogCategory,
            as: "category",
            attributes: ["id", "name", "slug"],
          },
        ],
      });
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get related blogs
   */
  static async getRelatedBlogs(blogId, categoryId, limit = 3) {
    try {
      const relatedBlogs = await Blog.findAll({
        where: {
          categoryId: categoryId,
          id: { [Op.ne]: blogId },
          status: "published",
        },
        include: [
          {
            model: BlogCategory,
            as: "category",
            attributes: ["id", "name", "slug"],
          },
        ],
        order: [["publishedAt", "DESC"]],
        limit: limit,
      });

      return relatedBlogs;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get blogs by category slug
   */
  static async getBlogsByCategorySlug(categorySlug) {
    try {
      const category = await BlogCategory.findOne({
        where: { slug: categorySlug },
      });

      if (!category) {
        throw new Error("Category not found");
      }

      const blogs = await Blog.findAll({
        where: {
          categoryId: category.id,
          status: "published",
        },
        include: [
          {
            model: BlogCategory,
            as: "category",
            attributes: ["id", "name", "slug"],
          },
        ],
        order: [["publishedAt", "DESC"]],
      });

      return {
        category,
        blogs,
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Generate slug helper
   */
  static generateSlug(title) {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }
}

module.exports = BlogService;