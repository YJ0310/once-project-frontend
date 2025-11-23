export interface User {
  id: string;
  email: string;
  name: string;
  company?: string;
  avatar?: string;
  created_at: string;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  position?: string;
  avatar?: string;
  tags?: string[];
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Deal {
  id: string;
  title: string;
  value: number;
  stage: 'discovery' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost';
  probability: number;
  contact_id?: string;
  contact?: Contact;
  close_date: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  due_date?: string;
  category?: string;
  assignee_id?: string;
  related_to?: {
    type: 'contact' | 'deal';
    id: string;
  };
  created_at: string;
  updated_at: string;
}

export interface DashboardStats {
  total_revenue: number;
  active_deals: number;
  new_contacts: number;
  conversion_rate: number;
  revenue_change: number;
  deals_change: number;
  contacts_change: number;
  conversion_change: number;
}
