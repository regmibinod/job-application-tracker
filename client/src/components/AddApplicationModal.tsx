import { useState, type ChangeEvent, type FormEvent } from 'react'
import {
  X,
  Building2,
  BriefcaseBusiness,
  MapPin,
  DollarSign,
  CalendarDays,
  Link,
  FileText,
  Plus,
  Save,
} from 'lucide-react'

export type ApplicationStatus =
  | 'Applied'
  | 'Interview'
  | 'Assessment'
  | 'Rejected'
  | 'Offered'

export interface JobApplication {
  id: string
  company: string
  role: string
  location: string
  jobType: string
  salaryRange: string
  description: string
  date: string
  status: ApplicationStatus
  jobUrl: string
  notes: string
}

interface AddApplicationModalProps {
  onClose: () => void
  onSubmit: (application: JobApplication) => void
  applicationToEdit?: JobApplication | null
}

const initialForm = {
  company: '',
  role: '',
  location: '',
  jobType: 'Full-time',
  salaryRange: '',
  description: '',
  date: new Date().toLocaleDateString('en-CA'),
  status: 'Applied' as ApplicationStatus,
  jobUrl: '',
  notes: '',
}

function AddApplicationModal({
  onClose,
  onSubmit,
  applicationToEdit,
}: AddApplicationModalProps) {
  const isEditing = Boolean(applicationToEdit)

  const [formData, setFormData] = useState(() =>
    applicationToEdit
      ? {
          company: applicationToEdit.company,
          role: applicationToEdit.role,
          location: applicationToEdit.location,
          jobType: applicationToEdit.jobType,
          salaryRange: applicationToEdit.salaryRange,
          description: applicationToEdit.description,
          date: applicationToEdit.date,
          status: applicationToEdit.status,
          jobUrl: applicationToEdit.jobUrl,
          notes: applicationToEdit.notes,
        }
      : initialForm,
  )

  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: '',
      }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.company.trim()) {
      newErrors.company = 'Company name is required.'
    }

    if (!formData.role.trim()) {
      newErrors.role = 'Job title is required.'
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required.'
    }

    if (!formData.date) {
      newErrors.date = 'Application date is required.'
    }

    if (formData.jobUrl.trim()) {
      try {
        const url = new URL(formData.jobUrl)

        if (!['http:', 'https:'].includes(url.protocol)) {
          throw new Error('Invalid URL protocol')
        }
      } catch {
        newErrors.jobUrl = 'Please enter a valid URL.'
      }
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!validateForm()) return

    const updatedApplication: JobApplication = {
      id: applicationToEdit?.id ?? crypto.randomUUID(),
      ...formData,
    }

    onSubmit(updatedApplication)
  }

  const inputClass =
    'mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100'

  const labelClass = 'text-sm font-semibold text-slate-700'
  const errorClass = 'mt-1 text-xs text-rose-600'

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {isEditing ? 'Edit Job Application' : 'Add Job Application'}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {isEditing
                ? 'Update your application information.'
                : 'Keep track of your new career opportunity.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={21} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
              Company & Position
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="company" className={labelClass}>
                Company Name *
              </label>

              <div className="relative">
                <Building2 size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="e.g. Google"
                  className={`${inputClass} pl-10`}
                />
              </div>

              {errors.company && <p className={errorClass}>{errors.company}</p>}
            </div>

            <div>
              <label htmlFor="role" className={labelClass}>
                Job Title *
              </label>

              <div className="relative">
                <BriefcaseBusiness size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  placeholder="e.g. React Developer"
                  className={`${inputClass} pl-10`}
                />
              </div>

              {errors.role && <p className={errorClass}>{errors.role}</p>}
            </div>

            <div>
              <label htmlFor="location" className={labelClass}>
                Location *
              </label>

              <div className="relative">
                <MapPin size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Auckland, NZ"
                  className={`${inputClass} pl-10`}
                />
              </div>

              {errors.location && <p className={errorClass}>{errors.location}</p>}
            </div>

            <div>
              <label htmlFor="jobType" className={labelClass}>
                Job Type
              </label>

              <select
                id="jobType"
                name="jobType"
                value={formData.jobType}
                onChange={handleChange}
                className={inputClass}
              >
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
                <option>Temporary</option>
                <option>Internship</option>
                <option>Freelance</option>
              </select>
            </div>

            <div>
              <label htmlFor="salaryRange" className={labelClass}>
                Salary Range
              </label>

              <div className="relative">
                <DollarSign size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="salaryRange"
                  name="salaryRange"
                  value={formData.salaryRange}
                  onChange={handleChange}
                  placeholder="e.g. NZD 70,000 - 80,000"
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="date" className={labelClass}>
                Application Date *
              </label>

              <div className="relative">
                <CalendarDays size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className={`${inputClass} pl-10`}
                />
              </div>

              {errors.date && <p className={errorClass}>{errors.date}</p>}
            </div>

            <div>
              <label htmlFor="status" className={labelClass}>
                Application Status
              </label>

              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Assessment">Assessment</option>
                <option value="Rejected">Rejected</option>
                <option value="Offered">Offered</option>
              </select>
            </div>

            <div>
              <label htmlFor="jobUrl" className={labelClass}>
                Job Posting URL
              </label>

              <div className="relative">
                <Link size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="url"
                  id="jobUrl"
                  name="jobUrl"
                  value={formData.jobUrl}
                  onChange={handleChange}
                  placeholder="https://example.com/job"
                  className={`${inputClass} pl-10`}
                />
              </div>

              {errors.jobUrl && <p className={errorClass}>{errors.jobUrl}</p>}
            </div>
          </div>

          <div className="mt-6">
            <label htmlFor="description" className={labelClass}>
              Job Description
            </label>

            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              placeholder="Add job responsibilities or requirements..."
              className={inputClass}
            />
          </div>

          <div className="mt-5">
            <label htmlFor="notes" className={labelClass}>
              Personal Notes
            </label>

            <div className="relative">
              <FileText size={17} className="absolute left-3 top-4 text-slate-400" />

              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={3}
                placeholder="Add reminders, contact details or follow-up notes..."
                className={`${inputClass} pl-10`}
              />
            </div>
          </div>

          <div className="mt-8 flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              {isEditing ? <Save size={18} /> : <Plus size={18} />}
              {isEditing ? 'Save Changes' : 'Save Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddApplicationModal