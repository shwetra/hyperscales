const BlogService = require("../services/blogService");

class BlogController {
  /**
   * Create a new blog
   */
  static async createBlog(req, res) {
    try {
      // Check if file exists
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Blog image is required",
        });
      }

      const blog = await BlogService.createBlog(req.body, req.file);

      res.status(201).json({
        success: true,
        message: "Blog created successfully",
        data: blog,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to create blog",
      });
    }
  }

  /**
   * Get all blogs
   */
  static async getAllBlogs(req, res) {
    try {
      const { categoryId, status, search } = req.query;
      const blogs = await BlogService.getAllBlogs({ categoryId, status, search });

      res.status(200).json({
        success: true,
        count: blogs.length,
        data: blogs,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch blogs",
      });
    }
  }

  /**
   * Get published blogs (frontend)
   */
  static async getPublishedBlogs(req, res) {
    try {
      const blogs = await BlogService.getPublishedBlogs();

      res.status(200).json({
        success: true,
        count: blogs.length,
        data: blogs,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch published blogs",
      });
    }
  }

  /**
   * Get blog by ID
   */
  static async getBlogById(req, res) {
    try {
      const { id } = req.params;
      const blog = await BlogService.getBlogById(id);

      res.status(200).json({
        success: true,
        data: blog,
      });
    } catch (error) {
      const statusCode = error.message === "Blog not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to fetch blog",
      });
    }
  }

  /**
   * Get blog by slug
   */
  static async getBlogBySlug(req, res) {
    try {
      const { slug } = req.params;
      const blog = await BlogService.getBlogBySlug(slug);

      res.status(200).json({
        success: true,
        data: blog,
      });
    } catch (error) {
      const statusCode = error.message === "Blog not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to fetch blog",
      });
    }
  }

  /**
   * Update blog
   */
  static async updateBlog(req, res) {
    try {
      const { id } = req.params;
      const blog = await BlogService.updateBlog(
        id,
        req.body,
        req.file || null
      );

      res.status(200).json({
        success: true,
        message: "Blog updated successfully",
        data: blog,
      });
    } catch (error) {
      const statusCode = error.message === "Blog not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to update blog",
      });
    }
  }

  /**
   * Delete blog
   */
  static async deleteBlog(req, res) {
    try {
      const { id } = req.params;
      const result = await BlogService.deleteBlog(id);

      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      const statusCode = error.message === "Blog not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to delete blog",
      });
    }
  }

  /**
   * Toggle blog status
   */
  static async toggleStatus(req, res) {
    try {
      const { id } = req.params;
      const blog = await BlogService.toggleStatus(id);

      res.status(200).json({
        success: true,
        message: `Blog status updated to ${blog.status}`,
        data: blog,
      });
    } catch (error) {
      const statusCode = error.message === "Blog not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to toggle blog status",
      });
    }
  }

  /**
   * Get related blogs
   */
  static async getRelatedBlogs(req, res) {
    try {
      const { id } = req.params;
      const { limit } = req.query;

      const blog = await BlogService.getBlogById(id);
      const relatedBlogs = await BlogService.getRelatedBlogs(
        id,
        blog.categoryId,
        limit || 3
      );

      res.status(200).json({
        success: true,
        count: relatedBlogs.length,
        data: relatedBlogs,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch related blogs",
      });
    }
  }

  /**
   * Get blogs by category slug
   */
  static async getBlogsByCategory(req, res) {
    try {
      const { categorySlug } = req.params;
      const result = await BlogService.getBlogsByCategorySlug(categorySlug);

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      const statusCode = error.message === "Category not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to fetch blogs by category",
      });
    }
  }
}

module.exports = BlogController;