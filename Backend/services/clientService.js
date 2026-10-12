const Client = require("../Models/ClientModel");
const R2Service = require("./r2.service");

class ClientService {
 
  static async createClient(data, file) {
    try {
      const imageUrl = await R2Service.uploadFile(
        file.buffer,
        file.originalname,
        "clients"
      );

      const client = await Client.create({
        image: imageUrl,
        name: data.name,
        alt: data.alt || data.name,
        website: data.website || null,
        display_order: data.display_order || 0,
        status: data.status || "active",
      });

      return client;
    } catch (error) {
      console.error("Error creating client:", error);
      throw new Error("Failed to create client");
    }
  }


  static async getAllClients() {
    try {
      const clients = await Client.findAll({
        order: [
          ["display_order", "ASC"],
          ["createdAt", "DESC"],
        ],
      });
      return clients;
    } catch (error) {
      console.error("Error fetching clients:", error);
      throw new Error("Failed to fetch clients");
    }
  }


  static async getActiveClients() {
    try {
      const clients = await Client.findAll({
        where: { status: "active" },
        order: [
          ["display_order", "ASC"],
          ["createdAt", "DESC"],
        ],
      });
      return clients;
    } catch (error) {
      console.error("Error fetching active clients:", error);
      throw new Error("Failed to fetch active clients");
    }
  }

  
  static async getClientById(id) {
    try {
      const client = await Client.findByPk(id);
      if (!client) {
        throw new Error("Client not found");
      }
      return client;
    } catch (error) {
      console.error("Error fetching client:", error);
      throw new Error("Failed to fetch client");
    }
  }

  
  static async updateClient(id, data, file = null) {
    try {
      const client = await Client.findByPk(id);
      if (!client) {
        throw new Error("Client not found");
      }

      if (file) {
        await R2Service.deleteFile(client.image);
        const imageUrl = await R2Service.uploadFile(
          file.buffer,
          file.originalname,
          "clients"
        );
        data.image = imageUrl;
      }

      if (data.name && !data.alt) {
        data.alt = data.name;
      }

      await client.update(data);
      return client;
    } catch (error) {
      console.error("Error updating client:", error);
      throw new Error("Failed to update client");
    }
  }


  static async deleteClient(id) {
    try {
      const client = await Client.findByPk(id);
      if (!client) {
        throw new Error("Client not found");
      }

      // Delete image from R2
      await R2Service.deleteFile(client.image);

      await client.destroy();
      return { message: "Client deleted successfully" };
    } catch (error) {
      console.error("Error deleting client:", error);
      throw new Error("Failed to delete client");
    }
  }

 
  static async toggleStatus(id) {
    try {
      const client = await Client.findByPk(id);
      if (!client) {
        throw new Error("Client not found");
      }

      const newStatus = client.status === "active" ? "inactive" : "active";
      await client.update({ status: newStatus });
      return client;
    } catch (error) {
      console.error("Error toggling client status:", error);
      throw new Error("Failed to toggle client status");
    }
  }

 
  static async updateDisplayOrder(id, displayOrder) {
    try {
      const client = await Client.findByPk(id);
      if (!client) {
        throw new Error("Client not found");
      }

      await client.update({ display_order: displayOrder });
      return client;
    } catch (error) {
      console.error("Error updating display order:", error);
      throw new Error("Failed to update display order");
    }
  }


  static async bulkUpdateDisplayOrder(clients) {
    try {
      const updates = clients.map((item) => ({
        id: item.id,
        display_order: item.display_order,
      }));

      const results = await Promise.all(
        updates.map(async ({ id, display_order }) => {
          const client = await Client.findByPk(id);
          if (client) {
            await client.update({ display_order });
            return { id, success: true };
          }
          return { id, success: false, error: "Client not found" };
        })
      );

      return results;
    } catch (error) {
      console.error("Error bulk updating display orders:", error);
      throw new Error("Failed to bulk update display orders");
    }
  }
}

module.exports = ClientService;