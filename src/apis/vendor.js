const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

async function apiCall(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || `HTTP ${response.status}: ${response.statusText}`);
    }

    return data;
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Network error: Could not connect to backend server');
    }
    throw error;
  }
}

export const api = {
  // RFP endpoints
  createRfpFromText: (text) => apiCall('/api/rfps/from-text', {
    method: 'POST',
    body: { text },
  }),
  
  getRfps: () => apiCall('/api/rfps'),
  
  getRfp: (id) => apiCall(`/api/rfps/${id}`),
  
  sendRfpToVendors: (rfpId, vendorIds) => apiCall(`/api/rfps/${rfpId}/send`, {
    method: 'POST',
    body: { vendorIds },
  }),
  
  getRfpComparison: (rfpId) => apiCall(`/api/rfps/${rfpId}/proposals/comparison`),

  // Vendor endpoints
  getVendors: () => apiCall('/api/vendors'),
  
  createVendor: (vendorData) => apiCall('/api/vendors', {
    method: 'POST',
    body: vendorData,
  }),

  // Proposal endpoints
  getProposals: (rfpId) => {
    const query = rfpId ? `?rfpId=${rfpId}` : '';
    return apiCall(`/api/proposals${query}`);
  },
};

