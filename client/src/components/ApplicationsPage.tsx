import { useState } from 'react'
import {
  Search,
  Plus,
  MapPin,
  CalendarDays,
  Pencil,
  Trash2,
  Eye,
  Building2,
} from 'lucide-react'

import type { JobApplication } from './AddApplicationModal'

interface ApplicationsPageProps {
  applications: JobApplication[]
  onAdd: () => void
  onEdit: (application: JobApplication) => void
  onDelete: (id: string) => void
  onView: (application: JobApplication) => void
}

type FilterStatus =
  | 'All'
  | 'Applied'
  | 'Interview'
  | 'Assessment'
  | 'Offered'
  | 'Rejected'

function ApplicationsPage({
  applications,
  onAdd,
  onEdit,
  onDelete,
  onView,
}: ApplicationsPageProps) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<FilterStatus>('All')

  const filters: FilterStatus[] = [
    'All',
    'Applied',
    'Interview',
    'Assessment',
    'Offered',
    'Rejected',
  ]

  const filteredApplications = applications.filter((application) => {
    const searchTerm = search.toLowerCase()

    const matchesSearch =
      application.company.toLowerCase().includes(searchTerm) ||
      application.role.toLowerCase().includes(searchTerm) ||
      application.location.toLowerCase().includes(searchTerm)

    const matchesFilter =
      filter === 'All' || application.status === filter

    return matchesSearch && matchesFilter
  })

  const statusStyles: Record<string, string> = {
    Applied: 'bg-blue-100 text-blue-700',
    Interview: 'bg-purple-100 text-purple-700',
    Assessment: 'bg-amber-100 text-amber-700',
    Offered: 'bg-green-100 text-green-700',
    Rejected: 'bg-red-100 text-red-700',
  }

  const counts = {
    All: applications.length,
    Applied: applications.filter((app) => app.status === 'Applied').length,
    Interview: applications.filter((app) => app.status === 'Interview').length,
    Assessment: applications.filter((app) => app.status === 'Assessment').length,
    Offered: applications.filter((app) => app.status === 'Offered').length,
    Rejected: applications.filter((app) => app.status === 'Rejected').length,
  }

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            My Applications
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage and track all your job applications.
          </p>
        </div>

        <button
          onClick={onAdd}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <Plus size={18} />
          Add Application
        </button>
      </div>

      {/* Summary filters */}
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
          placeholder="Search company, job title or location..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      {/* Applications table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        {filteredApplications.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="border-b border-gray-200 bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Company / Position
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Location
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Applied Date
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Status
                  </th>

                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredApplications.map((application) => (
                  <tr
                    key={application.id}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                          <Building2 size={20} />
                        </div>

                        <div>
                          <p className="font-semibold text-gray-900">
                            {application.company}
                          </p>

                          <p className="mt-1 text-sm text-gray-500">
                            {application.role}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span className="flex items-center gap-1.5 text-sm text-gray-600">
                        <MapPin size={15} />
                        {application.location}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <span className="flex items-center gap-1.5 text-sm text-gray-600">
                        <CalendarDays size={15} />
                        {application.date}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                          statusStyles[application.status] ||
                          'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {application.status}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => onView(application)}
                          title="View details"
                          className="rounded-lg p-2 text-gray-500 transition hover:bg-indigo-50 hover:text-indigo-600"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          onClick={() => onEdit(application)}
                          title="Edit application"
                          className="rounded-lg p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => {
                            const confirmed = window.confirm(
                              `Are you sure you want to delete the application for ${application.company}?`,
                            )

                            if (confirmed) {
                              onDelete(application.id)
                            }
                          }}
                          title="Delete application"
                          className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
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
          <div className="px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-400">
              <Search size={25} />
            </div>

            <h3 className="font-semibold text-gray-900">
              No applications found
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or filter.
            </p>
          </div>
        )}
      </div>

      <p className="text-sm text-gray-500">
        Showing {filteredApplications.length} of {applications.length} applications
      </p>
    </div>
  )
}

export default ApplicationsPage