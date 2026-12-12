import { useState } from 'react'
import { X, CalendarDays, Clock, Video, MapPin } from 'lucide-react'

import type {
  Interview,
  InterviewType,
  InterviewStatus,
} from '../types/interview'

import type { JobApplication } from './AddApplicationModal'

interface AddInterviewModalProps {
  applications: JobApplication[]
  onClose: () => void
  onSubmit: (interview: Interview) => void
}

function AddInterviewModal({
  applications,
  onClose,
  onSubmit,
}: AddInterviewModalProps) {
  const [formData, setFormData] = useState<Interview>({
    id: crypto.randomUUID(),
    applicationId: '',
    date: '',
    time: '',
    type: 'Video',
    status: 'Scheduled',
    meetingLink: '',
    location: '',
    preparationNotes: '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    setErrors((previous) => ({
      ...previous,
      [name]: '',
    }))
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const newErrors: Record<string, string> = {}

    if (!formData.applicationId) {
      newErrors.applicationId = 'Please select a job application.'
    }

    if (!formData.date) {
      newErrors.date = 'Please select an interview date.'
    }

    if (!formData.time) {
      newErrors.time = 'Please select an interview time.'
    }

    if (formData.type === 'Video' && !formData.meetingLink.trim()) {
      newErrors.meetingLink = 'Please enter the meeting link.'
    }

    if (formData.type === 'In-person' && !formData.location.trim()) {
      newErrors.location = 'Please enter the interview location.'
    }

    if (formData.meetingLink.trim()) {
      try {
        const url = new URL(formData.meetingLink)

        if (!['http:', 'https:'].includes(url.protocol)) {
          newErrors.meetingLink = 'Please enter a valid HTTP or HTTPS URL.'
        }
      } catch {
        newErrors.meetingLink = 'Please enter a valid meeting URL.'
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    onSubmit(formData)
  }

  const inputClass =
    'w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-5">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Schedule Interview
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Add an interview to your calendar.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
            aria-label="Close modal"
          >
            <X size={21} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-6">

          {/* Application */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Job Application *
            </label>

            <select
              name="applicationId"
              value={formData.applicationId}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select a job application</option>

              {applications.map((application) => (
                <option key={application.id} value={application.id}>
                  {application.company} - {application.role}
                </option>
              ))}
            </select>

            {errors.applicationId && (
              <p className="mt-1 text-xs text-red-500">
                {errors.applicationId}
              </p>
            )}
          </div>

          {/* Date and time */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                <CalendarDays size={16} />
                Interview Date *
              </label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className={inputClass}
              />

              {errors.date && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.date}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                <Clock size={16} />
                Interview Time *
              </label>

              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className={inputClass}
              />

              {errors.time && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.time}
                </p>
              )}
            </div>
          </div>

          {/* Interview type and status */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Interview Type *
              </label>

              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Phone">Phone</option>
                <option value="Video">Video</option>
                <option value="In-person">In-person</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Interview Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Scheduled">Scheduled</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Video meeting link */}
          {formData.type === 'Video' && (
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                <Video size={16} />
                Meeting Link *
              </label>

              <input
                type="url"
                name="meetingLink"
                value={formData.meetingLink}
                onChange={handleChange}
                placeholder="https://meet.google.com/..."
                className={inputClass}
              />

              {errors.meetingLink && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.meetingLink}
                </p>
              )}
            </div>
          )}

          {/* In-person location */}
          {formData.type === 'In-person' && (
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                <MapPin size={16} />
                Interview Location *
              </label>

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter office address"
                className={inputClass}
              />

              {errors.location && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.location}
                </p>
              )}
            </div>
          )}

          {/* Preparation notes */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Preparation Notes
            </label>

            <textarea
              name="preparationNotes"
              value={formData.preparationNotes}
              onChange={handleChange}
              rows={4}
              placeholder="Add interview questions, topics to prepare, or other notes..."
              className={inputClass}
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={applications.length === 0}
              className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Save Interview
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddInterviewModal