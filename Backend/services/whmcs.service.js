const axios = require("axios");
const logger = require("./logger.service");

class WhmcsService {
  static async apiRequest(action, params = {}) {
    try {
      logger(`📡 WHMCS API: ${action}`, { params });

      const response = await axios.post(
        process.env.WHMCS_URL,
        new URLSearchParams({
          action,
          identifier: process.env.WHMCS_IDENTIFIER,
          secret: process.env.WHMCS_SECRET,
          responsetype: "json",
          ...params,
        }),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );

      logger(`✅ WHMCS ${action} success`, { 
        result: response.data.result 
      });

      return response.data;
    } catch (error) {
      logger(`❌ WHMCS ${action} failed`, null, error);
      if (error.response) {
        logger(`❌ WHMCS ${action} response error`, { 
          data: error.response.data 
        });
      }
      throw new Error(
        error.response?.data?.message || error.message || "WHMCS API Error"
      );
    }
  }

  static serializePhpArray(obj) {
    if (!obj || Object.keys(obj).length === 0) {
      return 'a:0:{}';
    }
    let serialized = 'a:' + Object.keys(obj).length + ':{';
    for (const [key, value] of Object.entries(obj)) {
      serialized += 'i:' + key + ';';
      if (typeof value === 'string') {
        serialized += 's:' + value.length + ':"' + value + '";';
      } else {
        serialized += 'i:' + value + ';';
      }
    }
    serialized += '}';
    return serialized;
  }

  // ============================================
  // AUTH & CLIENT METHODS
  // ============================================

  static async addClient(clientData) {
    return await this.apiRequest("AddClient", {
      firstname: clientData.firstname,
      lastname: clientData.lastname,
      email: clientData.email,
      password2: clientData.password,
      companyname: clientData.companyname || "",
      address1: clientData.address1 || "N/A",
      address2: clientData.address2 || "",
      city: clientData.city || "N/A",
      state: clientData.state || "N/A",
      postcode: clientData.postcode || "00000",
      country: clientData.country || "US",
      phonenumber: clientData.phonenumber || "0000000000",
      currency: clientData.currency || 1,
      noemail: true,
      skipvalidation: true,
    });
  }

  static async validateLogin(email, password) {
    return await this.apiRequest("ValidateLogin", {
      email: email,
      password2: password,
    });
  }

  static async getClientDetails(clientId) {
    return await this.apiRequest("GetClientsDetails", {
      clientid: clientId,
    });
  }

//   static async updateClient(clientId, data) {
//     return await this.apiRequest("UpdateClient", {
//       clientid: clientId,
//       firstname: data.firstname,
//       lastname: data.lastname,
//       companyname: data.companyname,
//       phonenumber: data.phonenumber,
//       address1: data.address1,
//       address2: data.address2,
//       city: data.city,
//       state: data.state,
//       postcode: data.postcode,
//       country: data.country,
//     });
//   }


static async updateClient(clientId, data) {
  // Step 1: Get current client data
  const currentClient = await this.apiRequest("GetClientsDetails", {
    clientid: clientId,
    stats: false
  });

  if (currentClient.result !== "success") {
    return currentClient;
  }

  // Step 2: Merge current data with updates
  const mergedData = {
    clientid: clientId,

    firstname: data.firstname ?? currentClient.client.firstname,
    lastname: data.lastname ?? currentClient.client.lastname,
    companyname: data.companyname ?? currentClient.client.companyname,
    phonenumber: data.phonenumber ?? currentClient.client.phonenumber,
    address1: data.address1 ?? currentClient.client.address1,
    address2: data.address2 ?? currentClient.client.address2,
    city: data.city ?? currentClient.client.city,
    state: data.state ?? currentClient.client.state,
    postcode: data.postcode ?? currentClient.client.postcode,
    country: data.country ?? currentClient.client.country,
    email: data.email ?? currentClient.client.email,
    tax_id: data.tax_id ?? currentClient.client.tax_id,

    // =========================
    // WHMCS CLIENT SETTINGS
    // =========================

    latefeeoverride: "1",      // Fixed typo: was "latefeeoveride"
  overideduenotices: "1",
  taxexempt: "0",
  separateinvoices: "0",
  disableautocc: "0",
  emailoptout: "0",
    // =========================
    // OTHER CLIENT DATA
    // =========================

    status: currentClient.client.status,
    credit: currentClient.client.credit,
    language: currentClient.client.language,
    currency: currentClient.client.currency,
    notes: currentClient.client.notes,
  };

  console.log("📤 Sending merged data to WHMCS:", mergedData);

  // Step 3: Update WHMCS
  return await this.apiRequest("UpdateClient", mergedData);
}





  static async updateClientPassword(clientId, newPassword) {
    return await this.apiRequest("UpdateClient", {
      clientid: clientId,
      password2: newPassword,
    });
  }

  static async getClients(limitstart = 0, limitnum = 25) {
    return await this.apiRequest("GetClients", {
      limitstart,
      limitnum,
    });
  }

  static async getClientProducts(clientId) {
    return await this.apiRequest("GetClientsProducts", {
      clientid: clientId,
    });
  }

  // ============================================
  // PRODUCT METHODS
  // ============================================

  static async getProducts() {
    return await this.apiRequest("GetProducts");
  }

  static async getProductDetails(pid) {
    return await this.apiRequest("GetProducts", {
      pid: pid,
    });
  }

  static async getProductGroups() {
    return await this.apiRequest("GetProductGroups");
  }

  // ============================================
  // ORDER METHODS (CRITICAL FOR CHECKOUT)
  // ============================================
// services/whmcs.service.js - Updated addOrder
static async addOrder(data) {
  try {
    // Build base parameters
    const params = {
      clientid: data.clientid,
      paymentmethod: data.paymentmethod || 'razorpay',
      pid: data.pid,
      domain: data.domain || '',
      billingcycle: data.billingcycle || 'Monthly',
      qty: data.qty || 1,
    };

    // ==========================================
    // Copy all fields from data to params
    // ==========================================
    const fieldsToCopy = [
      'configoptions', 'customfields', 'priceoverride',
      'firstname', 'lastname', 'email', 'phonenumber',
      'address1', 'address2', 'city', 'state', 'postcode', 'country',
      'companyname', 'notes', 'hostname', 'rootpw', 'ns1prefix', 'ns2prefix',
      'domaintype', 'regperiod', 'eppcode', 'promocode', 'affid',
      'nameserver1', 'nameserver2', 'nameserver3', 'nameserver4', 'nameserver5',
      'dnsmanagement', 'emailforwarding', 'idprotection',
      'contactid', 'noinvoice', 'noemail', 'clientip'
    ];

    for (const field of fieldsToCopy) {
      if (data[field] !== undefined && data[field] !== null && data[field] !== '') {
        params[field] = data[field];
      }
    }

    logger('📦 Final WHMCS params', { 
      clientid: params.clientid,
      pid: params.pid,
      hasConfigOptions: !!params.configoptions,
      hasCustomFields: !!params.customfields,
      hasPriceOverride: !!params.priceoverride,
    });

    return await this.apiRequest("AddOrder", params);
  } catch (error) {
    logger('❌ AddOrder service error', null, error);
    throw error;
  }
}




  static async acceptOrder(orderId, paymentMethod = 'razorpay', sendEmail = true) {
    return await this.apiRequest("AcceptOrder", {
      orderid: orderId,
      paymentmethod: paymentMethod,
      sendemail: sendEmail ? 'true' : 'false',
    });
  }

  static async getOrderStatus(orderId) {
    return await this.apiRequest("GetOrder", {
      orderid: orderId,
    });
  }

  static async getOrders() {
    return await this.apiRequest("GetOrders");
  }

  static async getClientOrders(clientId) {
    return await this.apiRequest("GetOrders", {
      clientid: clientId,
    });
  }

  // ============================================
  // INVOICE METHODS
  // ============================================

  static async getInvoice(invoiceId) {
    return await this.apiRequest("GetInvoice", {
      invoiceid: invoiceId,
    });
  }

  static async getInvoices(clientId) {
    return await this.apiRequest("GetInvoices", {
      clientid: clientId,
    });
  }

  static async addInvoicePayment(data) {
    return await this.apiRequest("AddInvoicePayment", {
      invoiceid: data.invoiceid,
      amount: data.amount,
      gateway: data.gateway || 'razorpay',
      transid: data.transid || '',
      date: data.date || new Date().toISOString().split('T')[0],
    });
  }

  // ============================================
  // DOMAIN METHODS
  // ============================================

  static async getDomains() {
    return await this.apiRequest("GetDomains");
  }

  static async getClientDomains(clientId) {
    return await this.apiRequest("GetClientsDomains", {
      clientid: clientId,
    });
  }

  // ============================================
  // TICKET METHODS
  // ============================================

  static async getTickets(clientId) {
    return await this.apiRequest("GetTickets", {
      clientid: clientId,
    });
  }

  static async openTicket(data) {
    return await this.apiRequest("OpenTicket", {
      clientid: data.clientid,
      departmentid: data.departmentid || 1,
      subject: data.subject,
      message: data.message,
      priority: data.priority || "Medium",
    });
  }

  static async addTicketReply(data) {
    return await this.apiRequest("AddTicketReply", {
      ticketid: data.ticketid,
      message: data.message,
    });
  }


  static async getUserPermissions(userId) {
    return await this.apiRequest("GetUserPermissions", {
      userid: userId,
    });
  }

  static async updateUserPermissions(data) {
    return await this.apiRequest("UpdateUserPermissions", {
      userid: data.userid,
      permissions: data.permissions,
    });
  }
  
  
  
  
  
  
  
  
  
//   static async getAllClientsWithFullDetails() {
//   try {
//     console.log('📊 Fetching all WHMCS clients with details...');
    
//     let allClients = [];
//     let start = 0;
//     const limit = 1000;
//     let hasMore = true;
//     let totalFetched = 0;

//     while (hasMore) {
//       // Get batch of clients
//       const response = await this.apiRequest("GetClients", {
//         limitstart: start,
//         limitnum: limit,
//       });

//       if (response.result === "success" && response.clients && response.clients.client) {
//         let clients = response.clients.client;
//         if (!Array.isArray(clients)) {
//           clients = [clients];
//         }

//         // Fetch full details for each client in this batch
//         for (const client of clients) {
//           try {
//             const detailsResponse = await this.apiRequest("GetClientsDetails", {
//               clientid: client.id,
//               stats: false,
//             });

//             if (detailsResponse.result === "success") {
//               const clientData = detailsResponse.client;
              
//               // ✅ Structure data according to your User model
//               const formattedClient = {
//                 // User model fields
//                 id: clientData.id,
//                 email: clientData.email || null,
//                 password: null, // Will be set later via reset flow
//                 firstname: clientData.firstname || '',
//                 lastname: clientData.lastname || '',
//                 business_name: clientData.companyname || '',
//                 mobile: clientData.phonenumber || '',
//                 whmcs_client_id: clientData.id,
//                 oauth_provider: 'local',
//                 oauth_id: null,
//                 oauth_token: null,
//                 is_verified: true,
//                 status: clientData.status === 'Active' ? 'active' : 'inactive',
                
//                 // Additional WHMCS details (not in User model but useful)
//                 _whmcs: {
//                   companyname: clientData.companyname || '',
//                   address1: clientData.address1 || '',
//                   address2: clientData.address2 || '',
//                   city: clientData.city || '',
//                   state: clientData.state || '',
//                   postcode: clientData.postcode || '',
//                   country: clientData.country || 'IN',
//                   phonenumber: clientData.phonenumber || '',
//                   currency: clientData.currency || 1,
//                   credit: clientData.credit || '0.00',
//                   tax_exempt: clientData.taxexempt || false,
//                   created_at: clientData.datecreated || null,
//                 }
//               };

//               allClients.push(formattedClient);
//               totalFetched++;
//             } else {
//               console.warn(`⚠️ Could not fetch details for client ${client.id}`);
//             }
//           } catch (error) {
//             console.error(`❌ Error fetching details for client ${client.id}:`, error.message);
//           }
//         }

//         // Check if there are more clients
//         const totalResults = parseInt(response.totalresults || 0);
//         const startIndex = parseInt(response.startnumber || 0);
//         const returned = parseInt(response.returned || 0);

//         if (startIndex + returned >= totalResults) {
//           hasMore = false;
//         } else {
//           start += limit;
//         }
//       } else {
//         hasMore = false;
//       }
//     }

//     console.log(`✅ Fetched ${totalFetched} clients with full details`);

//     return {
//       success: true,
//       total: totalFetched,
//       clients: allClients,
//     };
//   } catch (error) {
//     console.error('❌ Error fetching all clients:', error.message);
//     return {
//       success: false,
//       message: error.message,
//       clients: [],
//     };
//   }
// }











static async getAllClientsWithFullDetails(UserModel = null) {
  try {
    console.log('📊 Fetching all WHMCS clients with details...');
    
    let allClients = [];
    let start = 0;
    const limit = 100;
    let hasMore = true;
    let totalFetched = 0;

    // ✅ Get existing users from database
    let existingEmails = new Set();
    let existingWhmcsIds = new Set();
    let inserted = 0;
    let skipped = 0;
    let errors = 0;
    const errorDetails = [];

    if (UserModel) {
      const existingUsers = await UserModel.findAll({
        attributes: ['email', 'whmcs_client_id'],
        raw: true,
      });
      
      existingUsers.forEach(user => {
        if (user.email) existingEmails.add(user.email.toLowerCase());
        if (user.whmcs_client_id) existingWhmcsIds.add(user.whmcs_client_id.toString());
      });
      console.log(`📊 Found ${existingUsers.length} existing users in database`);
    }

    while (hasMore) {
      const response = await this.apiRequest("GetClients", {
        limitstart: start,
        limitnum: limit,
      });

      if (response.result === "success" && response.clients && response.clients.client) {
        let clients = response.clients.client;
        if (!Array.isArray(clients)) {
          clients = [clients];
        }

        for (const client of clients) {
          try {
            const detailsResponse = await this.apiRequest("GetClientsDetails", {
              clientid: client.id,
              stats: false,
            });

            if (detailsResponse.result === "success") {
              const clientData = detailsResponse.client;
              const email = clientData.email;
              const whmcsId = clientData.id;

              if (!email) {
                skipped++;
                continue;
              }

              // Structure data according to User model
              const formattedClient = {
                id: clientData.id,
                email: email,
                password: null,
                firstname: clientData.firstname || '',
                lastname: clientData.lastname || '',
                business_name: clientData.companyname || '',
                mobile: clientData.phonenumber || '',
                whmcs_client_id: whmcsId,
                oauth_provider: 'local',
                oauth_id: null,
                oauth_token: null,
                is_verified: true,
                status: clientData.status === 'Active' ? 'active' : 'inactive',
                _whmcs: {
                  companyname: clientData.companyname || '',
                  address1: clientData.address1 || '',
                  address2: clientData.address2 || '',
                  city: clientData.city || '',
                  state: clientData.state || '',
                  postcode: clientData.postcode || '',
                  country: clientData.country || 'IN',
                  phonenumber: clientData.phonenumber || '',
                  currency: clientData.currency || 1,
                  credit: clientData.credit || '0.00',
                  tax_exempt: clientData.taxexempt || false,
                  created_at: clientData.datecreated || null,
                }
              };

              allClients.push(formattedClient);
              totalFetched++;

              // ✅ If UserModel is provided, sync to database
              if (UserModel) {
                // ✅ SKIP if email already exists in database
                if (existingEmails.has(email.toLowerCase())) {
                  console.log(`⏭️ Skipping existing email: ${email}`);
                  skipped++;
                  continue;
                }

                // ✅ SKIP if whmcs_client_id already exists in database
                if (existingWhmcsIds.has(whmcsId.toString())) {
                  console.log(`⏭️ Skipping existing whmcs_client_id: ${whmcsId}`);
                  skipped++;
                  continue;
                }

                // ✅ Only INSERT if user doesn't exist
                const { _whmcs, id, ...userPayload } = formattedClient;
                await UserModel.create(userPayload);
                inserted++;
                console.log(`✅ Inserted new user: ${email}`);
                
                // Add to sets to avoid duplicates in same batch
                existingEmails.add(email.toLowerCase());
                existingWhmcsIds.add(whmcsId.toString());
              }

            } else {
              console.warn(`⚠️ Could not fetch details for client ${client.id}`);
            }
          } catch (error) {
            errors++;
            errorDetails.push({
              clientId: client.id,
              email: client.email || 'unknown',
              error: error.message,
            });
            console.error(`❌ Error processing client ${client.id}:`, error.message);
          }
        }

        const totalResults = parseInt(response.totalresults || 0);
        const startIndex = parseInt(response.startnumber || 0);
        const returned = parseInt(response.returned || 0);

        if (startIndex + returned >= totalResults) {
          hasMore = false;
        } else {
          start += limit;
        }
      } else {
        hasMore = false;
      }
    }

    console.log(`✅ Fetched ${totalFetched} clients with full details`);

    // ✅ If synced to database, include summary
    if (UserModel) {
      console.log(`📊 Inserted: ${inserted}, Skipped: ${skipped}, Errors: ${errors}`);
    }

    const result = {
      success: true,
      total: totalFetched,
      clients: allClients,
    };

    // ✅ Add sync summary if synced to database
    if (UserModel) {
      result.syncSummary = {
        total: totalFetched,
        inserted,
        skipped,
        errors,
      };
      result.errorDetails = errorDetails;
    }

    return result;

  } catch (error) {
    console.error('❌ Error fetching all clients:', error.message);
    return {
      success: false,
      message: error.message,
      clients: [],
    };
  }
}






  static async sendEmail(params) {
    return await this.apiRequest("SendEmail", params);
  }







static async syncWhmcsPasswordsToLocal(UserModel = null) {
  try {
    console.log('🔑 Starting WHMCS password sync...');
    
 

    let totalUpdated = 0;
    let totalFailed = 0;
    let start = 0;
    const limit = 100; // WHMCS default max is 1000, but 100 is safer
    let hasMore = true;
    let page = 1;
    const failedDetails = [];
    const successDetails = [];

    // Get all local users with whmcs_client_id
    console.log('📊 Fetching local users with WHMCS IDs...');
    const localUsers = await UserModel.findAll({
      where: {
        whmcs_client_id: {
          [Op.ne]: null
        }
      },
      attributes: ['id', 'email', 'whmcs_client_id', 'password'],
      raw: true,
    });

    console.log(`📊 Found ${localUsers.length} local users with WHMCS IDs`);

    // Create a map for quick lookup
    const userMap = {};
    localUsers.forEach(user => {
      userMap[user.whmcs_client_id] = user;
    });

    // Track total clients from WHMCS
    let totalWhmcsClients = 0;
    let processedClients = 0;

    while (hasMore) {
      try {
        console.log(`📤 Fetching page ${page} from WHMCS (start: ${start})...`);
        
        // Fetch clients from WHMCS
        const response = await this.apiRequest("GetClients", {
          limitstart: start,
          limitnum: limit,
        });

        // Log response status
        console.log(`📡 GetClients page ${page} response:`, response.result);

        if (response.result !== "success") {
          console.error('❌ GetClients failed:', response);
          hasMore = false;
          break;
        }

        // Get total clients for progress tracking
        if (page === 1) {
          totalWhmcsClients = parseInt(response.totalresults || 0);
          console.log(`📊 Total WHMCS clients: ${totalWhmcsClients}`);
        }

        if (response.clients && response.clients.client) {
          let clients = response.clients.client;
          if (!Array.isArray(clients)) {
            clients = [clients];
          }

          console.log(`📥 Processing ${clients.length} clients from page ${page}...`);

          for (const client of clients) {
            processedClients++;
            
            try {
              const whmcsId = client.id;
              
              // Check if this user exists in local DB
              if (!userMap[whmcsId]) {
                console.log(`⏭️ Skipping WHMCS client ${whmcsId} - not found in local DB`);
                continue;
              }

              const localUser = userMap[whmcsId];
              
              // Show progress
              console.log(`🔑 [${processedClients}/${totalWhmcsClients}] Processing: ${localUser.email} (WHMCS ID: ${whmcsId})`);

              // Fetch encrypted password from WHMCS
              const passwordResponse = await this.apiRequest("GetClientPassword", {
                userid: whmcsId,
              });

              if (passwordResponse.result !== "success" || !passwordResponse.password) {
                console.warn(`⚠️ Could not fetch password for client ${whmcsId}`);
                console.warn(`   Error: ${passwordResponse.message || 'Unknown error'}`);
                totalFailed++;
                failedDetails.push({
                  whmcsId,
                  email: client.email || 'unknown',
                  reason: passwordResponse.message || 'Failed to fetch password from WHMCS'
                });
                continue;
              }

              const encryptedPassword = passwordResponse.password;

              // Decrypt the password
              const decryptResponse = await this.apiRequest("DecryptPassword", {
                password2: encryptedPassword,
              });

              if (decryptResponse.result !== "success" || !decryptResponse.password) {
                console.warn(`⚠️ Could not decrypt password for client ${whmcsId}`);
                console.warn(`   Error: ${decryptResponse.message || 'Unknown error'}`);
                totalFailed++;
                failedDetails.push({
                  whmcsId,
                  email: client.email || 'unknown',
                  reason: decryptResponse.message || 'Failed to decrypt password'
                });
                continue;
              }

              const decryptedPassword = decryptResponse.password;

              // Hash the decrypted password with bcrypt
              const hashedPassword = await bcrypt.hash(decryptedPassword, 10);

              // Update user in database
              await UserModel.update(
                { password: hashedPassword },
                { where: { id: localUser.id } }
              );

              totalUpdated++;
              successDetails.push({
                whmcsId,
                email: localUser.email,
              });
              console.log(`✅ Updated password for: ${localUser.email} (WHMCS ID: ${whmcsId})`);

              // Small delay to avoid rate limiting
              await new Promise(resolve => setTimeout(resolve, 100));

            } catch (error) {
              console.error(`❌ Error processing client ${client.id}:`, error.message);
              totalFailed++;
              failedDetails.push({
                whmcsId: client.id,
                email: client.email || 'unknown',
                reason: error.message
              });
            }
          }

          // Check if there are more clients
          const totalResults = parseInt(response.totalresults || 0);
          const startIndex = parseInt(response.startnumber || 0);
          const returned = parseInt(response.returned || 0);

          console.log(`📊 Progress: ${processedClients}/${totalWhmcsClients} (${Math.round(processedClients/totalWhmcsClients*100)}%)`);

          if (startIndex + returned >= totalResults) {
            hasMore = false;
            console.log('✅ All clients processed!');
          } else {
            start += limit;
            page++;
            console.log(`📄 Moving to page ${page}...`);
          }

        } else {
          console.warn('⚠️ No clients found or API error:', response);
          hasMore = false;
        }
      } catch (error) {
        console.error(`❌ Error fetching page ${page}:`, error.message);
        hasMore = false;
      }
    }

    console.log('✅ Password sync completed!');
    console.log(`📊 Summary: Updated ${totalUpdated}, Failed ${totalFailed}`);
    console.log(`📊 Total processed: ${totalUpdated + totalFailed}`);
    
    if (successDetails.length > 0) {
      console.log(`✅ Successfully updated ${successDetails.length} users`);
    }

    return {
      success: true,
      summary: {
        totalProcessed: totalUpdated + totalFailed,
        updated: totalUpdated,
        failed: totalFailed,
        totalWhmcsClients: totalWhmcsClients,
        pagesProcessed: page,
      },
      successDetails: successDetails,
      failedDetails: failedDetails,
    };

  } catch (error) {
    console.error('❌ Error syncing passwords:', error.message);
    console.error('Stack trace:', error.stack);
    return {
      success: false,
      message: error.message,
      error: error.stack,
    };
  }
}




}

module.exports = WhmcsService;