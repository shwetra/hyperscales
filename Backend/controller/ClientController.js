const ClientService = require("../services/clientService");

class ClientController {
  
  static async createClient(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Image file is required",
        });
      }

      const client = await ClientService.createClient(req.body, req.file);

      res.status(201).json({
        success: true,
        message: "Client created successfully",
        data: client,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to create client",
      });
    }
  }

  
  static async getAllClients(req, res) {
    try {
      const clients = await ClientService.getAllClients();

      res.status(200).json({
        success: true,
        data: clients,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch clients",
      });
    }
  }

  
  static async getActiveClients(req, res) {
    try {
      const clients = await ClientService.getActiveClients();

      res.status(200).json({
        success: true,
        data: clients,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch active clients",
      });
    }
  }

  
  static async getClientById(req, res) {
    try {
      const { id } = req.params;
      const client = await ClientService.getClientById(id);

      res.status(200).json({
        success: true,
        data: client,
      });
    } catch (error) {
      const statusCode = error.message === "Client not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to fetch client",
      });
    }
  }

  
  static async updateClient(req, res) {
    try {
      const { id } = req.params;
      const client = await ClientService.updateClient(
        id,
        req.body,
        req.file || null
      );

      res.status(200).json({
        success: true,
        message: "Client updated successfully",
        data: client,
      });
    } catch (error) {
      const statusCode = error.message === "Client not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to update client",
      });
    }
  }

  static async deleteClient(req, res) {
    try {
      const { id } = req.params;
      const result = await ClientService.deleteClient(id);

      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      const statusCode = error.message === "Client not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to delete client",
      });
    }
  }


  static async toggleStatus(req, res) {
    try {
      const { id } = req.params;
      const client = await ClientService.toggleStatus(id);

      res.status(200).json({
        success: true,
        message: `Client status updated to ${client.status}`,
        data: client,
      });
    } catch (error) {
      const statusCode = error.message === "Client not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to toggle client status",
      });
    }
  }

  
  static async updateDisplayOrder(req, res) {
    try {
      const { id } = req.params;
      const { display_order } = req.body;

      if (display_order === undefined) {
        return res.status(400).json({
          success: false,
          message: "display_order is required",
        });
      }

      const client = await ClientService.updateDisplayOrder(id, display_order);

      res.status(200).json({
        success: true,
        message: "Client display order updated successfully",
        data: client,
      });
    } catch (error) {
      const statusCode = error.message === "Client not found" ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || "Failed to update display order",
      });
    }
  }

 
  static async bulkUpdateDisplayOrder(req, res) {
    try {
      const { clients } = req.body;

      if (!clients || !Array.isArray(clients)) {
        return res.status(400).json({
          success: false,
          message: "Clients array is required",
        });
      }

      const result = await ClientService.bulkUpdateDisplayOrder(clients);

      res.status(200).json({
        success: true,
        message: "Client display orders updated successfully",
        data: result,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to update display orders",
      });
    }
  }
}

module.exports = ClientController;