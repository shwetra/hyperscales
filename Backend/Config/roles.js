
module.exports = {
  ROLES: {
    super_admin: { level: 4, label: 'Super Admin', color: 'danger' },
    admin: { level: 3, label: 'Admin', color: 'danger' },
    developer: { level: 3, label: 'Developer', color: 'primary' },
    sales_manager: { level: 2, label: 'Sales Manager', color: 'success' },
    sales_agent: { level: 1, label: 'Sales Agent', color: 'success' },
    support_manager: { level: 2, label: 'Support Manager', color: 'info' },
    support_agent: { level: 1, label: 'Support Agent', color: 'info' },
    accountant: { level: 2, label: 'Accountant', color: 'warning' },
    marketing_manager: { level: 2, label: 'Marketing Manager', color: 'secondary' },
    marketing_agent: { level: 1, label: 'Marketing Agent', color: 'secondary' },
  },

  
  // ============================================
  // API ACCESS - Only main prefixes needed
  // ============================================
// Config/roles.js

API_ACCESS: {
  // ✅ Remove ALL /* and use exact paths
  '/api/admin': ['super_admin', 'admin', 'developer'],
  '/api/users': ['super_admin', 'admin'],
  
  '/api/billing': ['super_admin', 'admin', 'developer', 'accountant'],
  '/api/billing/invoice': ['super_admin', 'admin', 'developer', 'accountant'],
  '/api/billing/invoices': ['super_admin', 'admin', 'developer', 'accountant'],
  '/api/billing/invoice/payment': ['super_admin', 'admin', 'developer', 'accountant'],
  '/api/billing/invoice/capture': ['super_admin', 'admin', 'developer', 'accountant'],
  '/api/billing/invoice/credit': ['super_admin', 'admin', 'developer', 'accountant'],
  '/api/billing/invoice/pdf': ['super_admin', 'admin', 'developer', 'accountant'],
  '/api/billing/invoice/send': ['super_admin', 'admin', 'developer', 'accountant'],
  '/api/billing/invoice/generate': ['super_admin', 'admin', 'developer', 'accountant'],
  '/api/billing/invoice/totals': ['super_admin', 'admin', 'developer', 'accountant'],
  '/api/billing/quote': ['super_admin', 'admin', 'developer', 'accountant'],
  '/api/billing/transaction': ['super_admin', 'admin', 'developer', 'accountant'],
  '/api/billing/transactions': ['super_admin', 'admin', 'developer', 'accountant'],
  '/api/billing/credit': ['super_admin', 'admin', 'developer', 'accountant'],
  '/api/billing/credits': ['super_admin', 'admin', 'developer', 'accountant'],
  '/api/billing/payment-method': ['super_admin', 'admin', 'developer', 'accountant'],
  '/api/billing/payment-methods': ['super_admin', 'admin', 'developer', 'accountant'],
  '/api/billing/billable-item': ['super_admin', 'admin', 'developer', 'accountant'],
  '/api/billing/billable-items': ['super_admin', 'admin', 'developer', 'accountant'],
  
  '/api/marketing': ['super_admin', 'admin', 'developer', 'marketing_manager', 'marketing_agent'],
  '/api/banner': ['super_admin', 'admin', 'developer', 'marketing_manager', 'marketing_agent'],
  '/api/blogs': ['super_admin', 'admin', 'developer', 'marketing_manager', 'marketing_agent'],
  '/api/content': ['super_admin', 'admin', 'developer', 'marketing_manager', 'marketing_agent'],
  '/api/faq': ['super_admin', 'admin', 'developer', 'marketing_manager', 'marketing_agent', 'support_manager', 'support_agent'],
  '/api/sales': ['super_admin', 'admin', 'developer', 'sales_manager', 'sales_agent'],
  '/api/leads': ['super_admin', 'admin', 'developer', 'sales_manager', 'sales_agent', 'marketing_manager', 'marketing_agent'],
  '/api/customers': ['super_admin', 'admin', 'developer', 'sales_manager', 'sales_agent', 'support_manager', 'support_agent'],
  '/api/support': ['super_admin', 'admin', 'developer', 'support_manager', 'support_agent'],
  '/api/tickets': ['super_admin', 'admin', 'developer', 'support_manager', 'support_agent'],
  '/api/contact': ['super_admin', 'admin', 'developer', 'sales_manager', 'sales_agent', 'support_manager', 'support_agent', 'marketing_manager', 'marketing_agent'],
  '/api/solutions': ['super_admin', 'admin', 'developer'],
  '/api/feedback': ['super_admin', 'admin', 'developer'],
  '/api/reports': ['super_admin', 'admin', 'developer', 'sales_manager', 'support_manager', 'accountant', 'marketing_manager'],
}


};