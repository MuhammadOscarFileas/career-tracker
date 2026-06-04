export interface Company {
  id?: number;
  company_name: string;
  industry: string;
  career_url: string;
  search_url_template?: string;
  hq_city: string;
  company_size: string;
  type: string;
  notes?: string;
  last_checked?: string;
  is_active: number;
}

export interface Application {
  id?: number;
  company_id: number;
  position: string;
  job_url?: string;
  salary_min?: number;
  salary_max?: number;
  status: string;
  applied_date?: string;
  deadline?: string;
  notes?: string;
  contact_person?: string;
  created_at?: string;
}

export type ApplicationStatus =
  | "Wishlist"
  | "Applied"
  | "Interview"
  | "Offer"
  | "Rejected";

export const APPLICATION_STATUSES: ApplicationStatus[] = [
  "Wishlist",
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
];