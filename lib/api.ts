const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://once-project.smoltako.space';

interface RequestOptions extends RequestInit {
  params?: Record<string, string>;
}

async function fetchAPI(endpoint: string, options: RequestOptions = {}) {
  const { params, ...fetchOptions } = options;
  
  let url = `${API_BASE_URL}${endpoint}`;
  
  if (params) {
    const searchParams = new URLSearchParams(params);
    url += `?${searchParams.toString()}`;
  }

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...fetchOptions.headers,
  };

  const response = await fetch(url, {
    ...fetchOptions,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(error.message || `API Error: ${response.statusText}`);
  }

  return response.json();
}

export const api = {
  // Auth
  login: (credentials: { email: string; password: string }) =>
    fetchAPI('/api/auth/login/', { method: 'POST', body: JSON.stringify(credentials) }),
  
  register: (data: { email: string; password: string; name: string; company: string }) =>
    fetchAPI('/api/auth/register/', { method: 'POST', body: JSON.stringify(data) }),
  
  logout: () =>
    fetchAPI('/api/auth/logout/', { method: 'POST' }),
  
  // User
  getCurrentUser: () =>
    fetchAPI('/api/auth/user/'),
  
  // Contacts
  getContacts: (params?: Record<string, string>) =>
    fetchAPI('/api/contacts/', { params }),
  
  getContact: (id: string) =>
    fetchAPI(`/api/contacts/${id}/`),
  
  createContact: (data: any) =>
    fetchAPI('/api/contacts/', { method: 'POST', body: JSON.stringify(data) }),
  
  updateContact: (id: string, data: any) =>
    fetchAPI(`/api/contacts/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  
  deleteContact: (id: string) =>
    fetchAPI(`/api/contacts/${id}/`, { method: 'DELETE' }),
  
  // Deals
  getDeals: (params?: Record<string, string>) =>
    fetchAPI('/api/deals/', { params }),
  
  getDeal: (id: string) =>
    fetchAPI(`/api/deals/${id}/`),
  
  createDeal: (data: any) =>
    fetchAPI('/api/deals/', { method: 'POST', body: JSON.stringify(data) }),
  
  updateDeal: (id: string, data: any) =>
    fetchAPI(`/api/deals/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  
  deleteDeal: (id: string) =>
    fetchAPI(`/api/deals/${id}/`, { method: 'DELETE' }),
  
  // Tasks
  getTasks: (params?: Record<string, string>) =>
    fetchAPI('/api/tasks/', { params }),
  
  getTask: (id: string) =>
    fetchAPI(`/api/tasks/${id}/`),
  
  createTask: (data: any) =>
    fetchAPI('/api/tasks/', { method: 'POST', body: JSON.stringify(data) }),
  
  updateTask: (id: string, data: any) =>
    fetchAPI(`/api/tasks/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  
  deleteTask: (id: string) =>
    fetchAPI(`/api/tasks/${id}/`, { method: 'DELETE' }),
  
  // Analytics
  getDashboardStats: () =>
    fetchAPI('/api/analytics/dashboard/'),
  
  getRevenueData: (params?: Record<string, string>) =>
    fetchAPI('/api/analytics/revenue/', { params }),
};
