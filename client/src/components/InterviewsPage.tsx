import { useMemo, useState } from 'react'
import {
  Search,
  Plus,
  CalendarDays,
  Clock,
  Video,
  Phone,
  MapPin,
  ExternalLink,
  Trash2,
  Building2,
  BriefcaseBusiness,
} from 'lucide-react'

import type { Interview } from '../types/interview'
import type { JobApplication } from './AddApplicationModal'

interface InterviewsPageProps {
  interviews: Interview[]
  applications: JobApplication[]
  onAdd: () => void
  onDelete: (id: string) => void
}

type FilterStatus = 'All' | 'Scheduled' | 'Completed' | 'Cancelled'

function InterviewsPage({
  interviews,
  applications,
  onAdd,
  onDelete,
}: InterviewsPageProps) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<FilterStatus>('All')

  const filters: FilterStatus[] = [
    'All',
    'Scheduled',
    'Completed',
    'Cancelled',
  ]

  // Find the job application linked to an interview
  const getApplication = (applicationId: string) => {
    return applications.find(
      (application) => application.id === applicationId,
    )
  }

  // Status styles
  const statusStyles: Record<string, string> = {
    Scheduled: 'bg-blue-100 text-blue-700',
    Completed: 'bg-green-100 text-green-700',
    Cancelled: 'bg-red-100 text-red-700',
  }

  // Interview type icons
  const getInterviewIcon = (type: string) => {
    switch (type) {
      case 'Phone':
        return Phone
      case 'Video':
        return Video
      default:
        return MapPin
    }
  }

  // Format date
  const formatDate = (date: string) => {
    if (!date) return '—'

    return new Date(`${date}T00:00:00`).toLocaleDateString('en-NZ', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  // Count interviews by status
  const counts = {
    All: interviews.length,
    Scheduled: interviews.filter(
      (interview) => interview.status === 'Scheduled',
    ).length,
    Completed: interviews.filter(
      (interview) => interview.status === 'Completed',
    ).length,
    Cancelled: interviews.filter(
      (interview) => interview.status === 'Cancelled',
    ).length,
  }

  // Search and filter interviews
  const filteredInterviews = useMemo(() => {
    return interviews
      .filter((interview) => {
        const application = getApplication(interview.applicationId)

        const searchTerm = search.toLowerCase()

        const matchesSearch =
          application?.company.toLowerCase().includes(searchTerm) ||
          application?.role.toLowerCase().includes(searchTerm) ||
          interview.type.toLowerCase().includes(searchTerm)

        const matchesFilter =
          filter === 'All' || interview.status === filter

        return matchesSearch && matchesFilter
      })
      .sort((a, b) => {
        const firstDate = `${a.date}T${a.time}`
        const secondDate = `${b.date}T${b.time}`

        return firstDate.localeCompare(secondDate)
      })
  }, [interviews, applications, search, filter])

  return (
    <div className="space-y-6">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Interview Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Schedule, organise and track your job interviews.
          </p>
        </div>

        <button
          onClick={onAdd}
          disabled={applications.length === 0}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus size={18} />
          Schedule Interview
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            label: 'Total Interviews',
            value: counts.All,
            color: 'bg-indigo-50 text-indigo-600',
          },
          {
            label: 'Scheduled',
            value: counts.Scheduled,
            color: 'bg-blue-50 text-blue-600',
          },
          {
            label: 'Completed',
            value: counts.Completed,
            color: 'bg-green-50 text-green-600',
          },
          {
            label: 'Cancelled',
            value: counts.Cancelled,
            color: 'bg-red-50 text-red-600',
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-gray-500">
              {item.label}
            </p>

            <div className="mt-3 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-gray-900">
                {item.value}
              </h3>

              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}
              >
                <CalendarDays size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              filter === item
                ? 'bg-indigo-600 text-white'
                : 'border border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            {item} ({counts[item]})
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          size={19}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search company, job title or interview type..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      {/* Interview list */}
      <div className="space-y-4">

        {filteredInterviews.length > 0 ? (
          filteredInterviews.map((interview) => {
            const application = getApplication(interview.applicationId)
            const InterviewIcon = getInterviewIcon(interview.type)

            return (
              <div
                key={interview.id}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">

                  {/* Company and position */}
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <Building2 size={23} />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {application?.company ?? 'Application no longer available'}
                      </h3>

                      <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
                        <BriefcaseBusiness size={15} />
                        {application?.role ?? 'Unknown job position'}
                      </p>
                    </div>
                  </div>

                  {/* Status and delete */}
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        statusStyles[interview.status] ||
                        'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {interview.status}
                    </span>

                    <button
                      onClick={() => {
                        const confirmed = window.confirm(
                          'Are you sure you want to delete this interview?',
                        )

                        if (confirmed) {
                          onDelete(interview.id)
                        }
                      }}
                      title="Delete interview"
                      className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                {/* Interview details */}
                <div className="mt-6 grid gap-4 border-t border-gray-100 pt-5 sm:grid-cols-2 lg:grid-cols-3">

                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                      <CalendarDays size={18} />
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">
                        Interview Date
                      </p>

                      <p className="mt-1 text-sm font-semibold text-gray-800">
                        {formatDate(interview.date)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-purple-50 p-2 text-purple-600">
                      <Clock size={18} />
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">
                        Interview Time
                      </p>

                      <p className="mt-1 text-sm font-semibold text-gray-800">
                        {interview.time || 'Not specified'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
                      <InterviewIcon size={18} />
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">
                        Interview Type
                      </p>

                      <p className="mt-1 text-sm font-semibold text-gray-800">
                        {interview.type}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Meeting link */}
                {interview.meetingLink && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-indigo-50 p-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        Online Meeting
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Join your scheduled interview.
                      </p>
                    </div>

                    <a
                      href={interview.meetingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
                    >
                      Join Meeting
                      <ExternalLink size={15} />
                    </a>
                  </div>
                )}

                {/* Physical location */}
                {interview.location && (
                  <div className="mt-4 flex items-start gap-2 text-sm text-gray-600">
                    <MapPin
                      size={17}
                      className="mt-0.5 shrink-0 text-gray-400"
                    />

                    <span>{interview.location}</span>
                  </div>
                )}

                {/* Preparation notes */}
                {interview.preparationNotes && (
                  <div className="mt-5 rounded-xl border border-gray-100 bg-gray-50 p-4">
                    <h4 className="text-sm font-semibold text-gray-800">
                      Preparation Notes
                    </h4>

                    <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-gray-600">
                      {interview.preparationNotes}
                    </p>
                  </div>
                )}
              </div>
            )
          })
        ) : (
          <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50 text-indigo-500">
              <CalendarDays size={26} />
            </div>

            <h3 className="font-semibold text-gray-900">
              No interviews found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              {interviews.length === 0
                ? 'You have not scheduled any interviews yet.'
                : 'Try changing your search or filter.'}
            </p>

            {interviews.length === 0 && (
              <button
                onClick={onAdd}
                disabled={applications.length === 0}
                className="mt-5 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Schedule Your First Interview
              </button>
            )}
          </div>
        )}
      </div>

      <p className="text-sm text-gray-500">
        Showing {filteredInterviews.length} of {interviews.length} interviews
      </p>
    </div>
  )
}

export default InterviewsPage