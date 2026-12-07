import { useMemo, useState } from 'react'
import {
  Search,
  Plus,
  MapPin,
  CalendarDays,
  ExternalLink,
  Trash2,
  Edit,
  BriefcaseBusiness,
  Filter,
  X,
} from 'lucide-react'

import type { JobApplication } from './AddApplicationModal'

interface ApplicationsPageProps {
  applications: JobApplication[]
  onAdd: () => void
  onEdit: (application: JobApplication) => void
  onDelete: (id: string) => void
}

const statuses = [
  'All',
  'Applied',
  'Interview',
  'Assessment',
  'Offered',
  'Rejected',
]

function ApplicationsPage({
  applications,
  onAdd,
  onEdit,
  onDelete,
}: ApplicationsPageProps) {
  const [search, setSearch] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('All')

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const matchesSearch = `${application.company} ${application.role} ${application.location}`
        .toLowerCase()
        .includes(search.toLowerCase())

      const matchesStatus =
        selectedStatus === 'All' ||
        application.status === selectedStatus

      return matchesSearch && matchesStatus
    })
  }, [applications, search, selectedStatus])

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Interview':
        return 'bg-purple-50 text-purple-700'
      case 'Applied':
        return 'bg-blue-50 text-blue-700'
      case 'Assessment':
        return 'bg-amber-50 text-amber-700'
      case 'Rejected':
        return 'bg-rose-50 text-rose-700'
      case 'Offered':
        return 'bg-emerald-50 text-emerald-700'
      default:
        return 'bg-slate-100 text-slate-700'
    }
  }

  const formatDate = (date: string) => {
    if (!date) return '—'

    return new Date(`${date}T00:00:00`).toLocaleDateString('en-NZ', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  const handleDelete = (application: JobApplication) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the application for ${application.role} at ${application.company}?`,
    )

    if (confirmed) {
      onDelete(application.id)
    }
  }

  return (
    <div className="mx-auto max-w-7xl p-4 sm:p-8">

      {/* Page Header */}
      <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My Applications
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage and track all your job applications in one place.
          </p>
        </div>

        <button
          onClick={onAdd}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
        >
          <Plus size={19} />
          Add Application
        </button>
      </section>

      {/* Summary Cards */}
      <section className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            label: 'Total Applications',
            value: applications.length,
            color: 'text-blue-600',
          },
          {
            label: 'Interviews',
            value: applications.filter((app) => app.status === 'Interview').length,
            color: 'text-purple-600',
          },
          {
            label: 'Offers',
            value: applications.filter((app) => app.status === 'Offered').length,
            color: 'text-emerald-600',
          },
          {
            label: 'Rejected',
            value: applications.filter((app) => app.status === 'Rejected').length,
            color: 'text-rose-600',
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-medium text-slate-500">
              {item.label}
            </p>

            <p className={`mt-3 text-3xl font-bold ${item.color}`}>
              {item.value}
            </p>
          </div>
        ))}
      </section>

      {/* Search and Filters */}
      <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">

          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search company, job title or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-10 text-sm outline-none transition focus:border-blue-400 focus:bg-white"
            />

            {search && (
              <button
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X size={17} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Filter size={18} className="text-slate-400" />

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="min-w-40 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-blue-400"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status === 'All' ? 'All Statuses' : status}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {statuses.map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                selectedStatus === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </section>

      {/* Applications Table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="font-bold text-slate-900">
              All Applications
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              {filteredApplications.length} applications found
            </p>
          </div>

          <BriefcaseBusiness size={22} className="text-slate-300" />
        </div>

        {filteredApplications.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">

              <thead>
                <tr className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <th className="px-5 py-4">Company & Position</th>
                  <th className="px-5 py-4">Location</th>
                  <th className="px-5 py-4">Applied Date</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredApplications.map((application) => (
                  <tr
                    key={application.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-blue-700">
                          {application.company.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {application.company}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            {application.role}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="flex items-center gap-1.5 text-sm text-slate-500">
                        <MapPin size={14} />
                        {application.location}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className="flex items-center gap-1.5 text-sm text-slate-500">
                        <CalendarDays size={14} />
                        {formatDate(application.date)}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(application.status)}`}
                      >
                        {application.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">

                        {application.jobUrl && (
                          <a
                            href={application.jobUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="View job posting"
                            className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
                          >
                            <ExternalLink size={17} />
                          </a>
                        )}

                        <button
                          onClick={() => onEdit(application)}
                          title="Edit application"
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Edit size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(application)}
                          title="Delete application"
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-16 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100">
              <BriefcaseBusiness size={28} className="text-slate-400" />
            </div>

            <h3 className="font-semibold text-slate-900">
              No applications found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try changing your search or status filter.
            </p>

            <button
              onClick={() => {
                setSearch('')
                setSelectedStatus('All')
              }}
              className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Clear filters
            </button>
          </div>
        )}

        <div className="border-t border-slate-100 px-5 py-4">
          <p className="text-xs text-slate-400">
            Showing {filteredApplications.length} of {applications.length} applications
          </p>
        </div>
      </section>
    </div>
  )
}

export default ApplicationsPage