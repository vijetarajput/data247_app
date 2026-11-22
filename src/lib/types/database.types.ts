export type UserRole = 'Data Analyst' | 'Data Scientist'
export type CourseType = 'Data Analytics' | 'Data Science' | 'Both'
export type ExperienceLevel = 'Beginner' | 'Intermediate' | 'Advanced'
export type NoteLanguage = 'English' | 'Hinglish'
export type TutorStatus = 'pending' | 'approved' | 'rejected'
export type BookingStatus = 'pending' | 'approved' | 'confirmed' | 'completed' | 'cancelled'
export type BookingDuration = 30 | 60

export interface User {
  id: string
  full_name: string
  email: string
  course: CourseType
  experience_level: ExperienceLevel
  goal: string
  is_enrolled: boolean
  enrolled_at: string
  created_at: string
}

export interface Module {
  id: string
  name: string
  course: string
  icon: string
  description: string
  order_index: number
  is_active: boolean
}

export interface MCQQuestion {
  id: string
  batch_id: string
  module_id: string
  topic: string
  question: string
  option_a: string
  option_b: string
  option_c: string
  option_d: string
  correct_answer: 'A' | 'B' | 'C' | 'D'
  explanation: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  created_at: string
}

export interface StudyNote {
  id: string
  module_id: string
  title: string
  language: NoteLanguage
  pdf_url: string
  is_available: boolean
  created_at: string
}

export interface VideoLecture {
  id: string
  module_id: string
  title: string
  description: string
  video_url: string
  duration_minutes: number
  order_index: number
  is_published: boolean
  created_at: string
}

export interface Tutor {
  id: string
  full_name: string
  email: string
  headline: string
  bio: string
  specializations: string[]
  experience_years: number
  rate_30min: number
  rate_60min: number
  razorpay_link_30min: string
  razorpay_link_60min: string
  calendar_link: string
  photo_url: string
  status: TutorStatus
  slug: string
  created_at: string
}

export interface TutorBooking {
  id: string
  learner_id: string
  tutor_id: string
  duration_minutes: BookingDuration
  session_fee: number
  status: BookingStatus
  session_date: string
  session_time: string
  meet_link: string
  learner_message: string
  requested_at: string
  approved_at: string
  confirmed_at: string
}
