import {
  ArrowLeft,
  Building2,
  CalendarDays,
  ExternalLink,
  FileText,
  MapPin,
  Pencil,
  BriefcaseBusiness,
  DollarSign,
  Clock,
  StickyNote,
} from 'lucide-react'

import type { JobApplication } from './AddApplicationModal'

interface ApplicationDetailsProps {
  application: JobApplication
  onBack: () => void
  onEdit: (application: JobApplication) => void
}

function ApplicationDetails({
  application,
  onBack,
  onEdit,
}: ApplicationDetailsProps) {
  const statusStyles: Record<string, string> = {
    Applied: 'bg-blue-100 text-blue-700',
    Interview: 'bg-purple-100 text-purple-700',
    Assessment: 'bg-amber-100 text-amber-700',
    Offered: 'bg-green-100 text-green-700',
    Rejected: 'bg-red-100 text-red-700',
  }

  const formattedDate = application.date
    ? new Date(`${application.date}T00:00:00`).toLocaleDateString(
        'en-NZ',
        {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        },
      )
    : 'Not provided'

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-gray-900"
        >
          <ArrowLeft size={18} />
          Back to applications
        </button>

        <button
          onClick={() => onEdit(application)}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <Pencil size={16} />
          Edit Application
        </button>
      </div>

      {/* Application heading */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              <Building2 size={28} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {application.role}
              </h1>

              <p className="mt-1 text-lg text-gray-600">
                {application.company}
              </p>

              <div className="mt-3 flex flex-wrap gap-3 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <MapPin size={15} />
                  {application.location}
                </span>

                <span className="flex items-center gap-1">
                  <BriefcaseBusiness size={15} />
                  {application.jobType || 'Not specified'}
                </span>
              </div>
            </div>
          </div>

          <span
            className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
              statusStyles[application.status] ||
              'bg-gray-100 text-gray-700'
            }`}
          >
            {application.status}
          </span>
        </div>
      </div>

      {/* Information cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-100 p-2 text-green-700">
              <DollarSign size={20} />
            </div>

            <div>
              <p className="text-sm text-gray-500">Salary range</p>
              <p className="mt-1 font-semibold text-gray-900">
                {application.salaryRange || 'Not specified'}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-100 p-2 text-blue-700">
              <CalendarDays size={20} />
            </div>

            <div>
              <p className="text-sm text-gray-500">Application date</p>
              <p className="mt-1 font-semibold text-gray-900">
                {formattedDate}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Application timeline */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-gray-900">
          <Clock size={20} />
          Application Timeline
        </h2>

        <div className="relative ml-2 border-l-2 border-gray-200 pl-6">
          <div className="relative pb-6">
            <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-2 border-white bg-green-500 ring-2 ring-green-100" />

            <h3 className="font-semibold text-gray-900">
              Application submitted
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              {formattedDate}
            </p>
          </div>

          <div className="relative">
            <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-2 border-white bg-indigo-500 ring-2 ring-indigo-100" />

            <h3 className="font-semibold text-gray-900">
              Current application status
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Your application is currently marked as{' '}
              <span className="font-semibold text-gray-700">
                {application.status}
              </span>.
            </p>
          </div>
        </div>
      </div>

      {/* Job description */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900">
          <FileText size={20} />
          Job Description
        </h2>

        <p className="whitespace-pre-wrap text-sm leading-7 text-gray-600">
          {application.description || 'No job description added.'}
        </p>
      </div>

      {/* Personal notes */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900">
          <StickyNote size={20} />
          Personal Notes
        </h2>

        <p className="whitespace-pre-wrap text-sm leading-7 text-gray-600">
          {application.notes || 'No personal notes added.'}
        </p>
      </div>

      {/* Job posting link */}
      {application.jobUrl && (
        <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-gray-900">
                Original Job Posting
              </h2>

              <p className="mt-1 text-sm text-gray-600">
                View the original job advertisement.
              </p>
            </div>

            <a
              href={application.jobUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              View Job <ExternalLink size={16} />
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

export default ApplicationDetails