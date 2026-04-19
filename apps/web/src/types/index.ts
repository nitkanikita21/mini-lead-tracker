export interface Lead {
  id: string;
  name: string;
  email?: string;
  company?: string;
  status: "NEW" | "CONTACTED" | "IN_PROGRESS" | "WON" | "LOST";
  value?: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  leadId: string;
  text: string;
  createdAt: string;
}
