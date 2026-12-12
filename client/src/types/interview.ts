export type InterviewType =
  | 'Phone'
  | 'Video'
  | 'In-person'

export type InterviewStatus =
  | 'Scheduled'
  | 'Completed'
  | 'Cancelled'

export interface Interview {
  id: string
  applicationId: string
  date: string
  time: string
  type: InterviewType
  status: InterviewStatus
  meetingLink: string
  location: string
  preparationNotes: string
}