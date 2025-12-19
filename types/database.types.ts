export type ApplicationStatus = 
  | 'wishlist'
  | 'applied'
  | 'interview'
  | 'offer'
  | 'rejected'
  | 'accepted'

export type JobType = 
  | 'full-time'
  | 'part-time'
  | 'contract'
  | 'internship'

export interface Application {
  id: string
  user_id: string
  company_name: string
  position_title: string
  job_url: string | null
  status: ApplicationStatus
  salary_min: number | null
  salary_max: number | null
  location: string | null
  job_type: JobType | null
  notes: string | null
  applied_date: string | null
  created_at: any // Firestore Timestamp
  updated_at: any // Firestore Timestamp
}
