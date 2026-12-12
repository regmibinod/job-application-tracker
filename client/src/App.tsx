import { useEffect, useState } from 'react'
import {
  LayoutDashboard,
  BriefcaseBusiness,
  CalendarDays,
  ChartNoAxesCombined,
  Settings,
  Search,
  Bell,
  Plus,
  ChevronDown,
  CircleCheck,
  XCircle,
  Users,
  Menu,
  X,
  MapPin,
  ExternalLink,
  Clock,
} from 'lucide-react'

import AddApplicationModal, {
  type JobApplication,
} from './components/AddApplicationModal'

import ApplicationsPage from './components/ApplicationsPage'
import ApplicationDetails from './components/ApplicationDetails'
import AddInterviewModal from './components/AddInterviewModal'
import InterviewsPage from './components/InterviewsPage'

import type { Interview } from './types/interview'

const STORAGE_KEY = 'jobtrack-applications'
const INTERVIEW_STORAGE_KEY = 'jobtrack-interviews'

const sampleApplications: JobApplication[] = [
  {
    id: '1',
    company: 'Google',
    role: 'Frontend Developer',
    location: 'Auckland, NZ',
    jobType: 'Full-time',
    salaryRange: '',
    description: '',
    date: '2026-12-05',
    status: 'Interview',
    jobUrl: '',
    notes: '',
  },
  {
    id: '2',
    company: 'Microsoft',
    role: 'React Developer',
    location: 'Remote, NZ',
    jobType: 'Full-time',
    salaryRange: '',
    description: '',
    date: '2026-12-04',
    status: 'Applied',
    jobUrl: '',
    notes: '',
  },
  {
    id: '3',
    company: 'Xero',
    role: 'Junior Software Developer',
    location: 'Wellington, NZ',
    jobType: 'Full-time',
    salaryRange: '',
    description: '',
    date: '2026-12-03',
    status: 'Assessment',
    jobUrl: '',
    notes: '',
  },
  {
    id: '4',
    company: 'Datacom',
    role: 'Frontend Engineer',
    location: 'Auckland, NZ',
    jobType: 'Full-time',
    salaryRange: '',
    description: '',
    date: '2026-12-02',
    status: 'Rejected',
    jobUrl: '',
    notes: '',
  },
  {
    id: '5',
    company: 'Canva',
    role: 'Junior React Developer',
    location: 'Remote, NZ',
    jobType: 'Full-time',
    salaryRange: '',
    description: '',
    date: '2026-12-01',
    status: 'Offered',
    jobUrl: '',
    notes: '',
  },
]

const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Applications', icon: BriefcaseBusiness },
  { name: 'Interviews', icon: CalendarDays },
  { name: 'Analytics', icon: ChartNoAxesCombined },
  { name: 'Settings', icon: Settings },
]

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [search, setSearch] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Application modal state
  const [showAddModal, setShowAddModal] = useState(false)

  const [selectedApplication, setSelectedApplication] =
    useState<JobApplication | null>(null)

  const [editingApplication, setEditingApplication] =
    useState<JobApplication | null>(null)

  // Interview modal state
  const [showInterviewModal, setShowInterviewModal] = useState(false)

  // Load applications from localStorage
  const [applications, setApplications] = useState<JobApplication[]>(() => {
    try {
      const savedApplications = localStorage.getItem(STORAGE_KEY)

      if (savedApplications !== null) {
        const parsed = JSON.parse(savedApplications)

        if (Array.isArray(parsed)) {
          return parsed
        }
      }
    } catch (error) {
      console.error('Failed to load applications:', error)
    }

    return sampleApplications
  })

  // Load interviews from localStorage
  const [interviews, setInterviews] = useState<Interview[]>(() => {
    try {
      const savedInterviews = localStorage.getItem(
        INTERVIEW_STORAGE_KEY,
      )

      if (savedInterviews !== null) {
        const parsed = JSON.parse(savedInterviews)

        if (Array.isArray(parsed)) {
          return parsed
        }
      }
    } catch (error) {
      console.error('Failed to load interviews:', error)
    }

    return []
  })

  // Save applications to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(applications))
    } catch (error) {
      console.error('Failed to save applications:', error)
    }
  }, [applications])

  // Save interviews to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        INTERVIEW_STORAGE_KEY,
        JSON.stringify(interviews),
      )
    } catch (error) {
      console.error('Failed to save interviews:', error)
    }
  }, [interviews])

  // Add application
  const handleAddApplication = (application: JobApplication) => {
    setApplications((previous) => [application, ...previous])
    setShowAddModal(false)
  }

  // Update application
  const handleUpdateApplication = (
    updatedApplication: JobApplication,
  ) => {
    setApplications((previous) =>
      previous.map((application) =>
        application.id === updatedApplication.id
          ? updatedApplication
          : application,
      ),
    )

    setEditingApplication(null)
  }

  // Delete application
  const handleDeleteApplication = (id: string) => {
    setApplications((previous) =>
      previous.filter((application) => application.id !== id),
    )

    if (selectedApplication?.id === id) {
      setSelectedApplication(null)
    }
  }

  // Open edit application modal
  const handleEditApplication = (application: JobApplication) => {
    setSelectedApplication(null)
    setEditingApplication(application)
  }

  // Open application details
  const handleViewApplication = (application: JobApplication) => {
    setSelectedApplication(application)
    setActivePage('Applications')
  }

  // Add interview
  const handleAddInterview = (interview: Interview) => {
    setInterviews((previous) => [interview, ...previous])
    setShowInterviewModal(false)
  }

  // Delete interview
  const handleDeleteInterview = (id: string) => {
    setInterviews((previous) =>
      previous.filter((interview) => interview.id !== id),
    )
  }

  // Close application modals
  const handleCloseModal = () => {
    setShowAddModal(false)
    setEditingApplication(null)
  }

  // Dashboard statistics
  const totalApplications = applications.length

  const interviewCount = applications.filter(
    (app) => app.status === 'Interview',
  ).length

  const offerCount = applications.filter(
    (app) => app.status === 'Offered',
  ).length

  const rejectedCount = applications.filter(
    (app) => app.status === 'Rejected',
  ).length

  const assessmentCount = applications.filter(
    (app) => app.status === 'Assessment',
  ).length

  const appliedCount = applications.filter(
    (app) => app.status === 'Applied',
  ).length

  const stats = [
    {
      title: 'Total Applications',
      value: totalApplications,
      description: 'Applications tracked',
      icon: BriefcaseBusiness,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Interviews',
      value: interviewCount,
      description: 'Applications at interview stage',
      icon: Users,
      color: 'bg-purple-50 text-purple-600',
    },
    {
      title: 'Offers Received',
      value: offerCount,
      description: 'Offers received',
      icon: CircleCheck,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      title: 'Rejected',
      value: rejectedCount,
      description: 'Unsuccessful applications',
      icon: XCircle,
      color: 'bg-rose-50 text-rose-600',
    },
  ]

  // Dashboard search
  const filteredApplications = applications.filter((application) =>
    `${application.company} ${application.role} ${application.status}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  )

  // Upcoming scheduled interviews
  const upcomingInterviews = interviews
    .filter((interview) => interview.status === 'Scheduled')
    .filter((interview) => {
      const application = applications.find(
        (app) => app.id === interview.applicationId,
      )

      return Boolean(application)
    })
    .sort((a, b) => {
      return `${a.date}T${a.time}`.localeCompare(
        `${b.date}T${b.time}`,
      )
    })
    .slice(0, 5)

  // Date formatting
  const formatDate = (date: string) => {
    if (!date) return '—'

    return new Date(`${date}T00:00:00`).toLocaleDateString('en-NZ', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  // Status styling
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
        return 'bg-gray-100 text-gray-700'
    }
  }

  // Company avatar colours
  const getCompanyColor = (company: string) => {
    const colors = [
      'bg-blue-100 text-blue-700',
      'bg-purple-100 text-purple-700',
      'bg-emerald-100 text-emerald-700',
      'bg-amber-100 text-amber-700',
      'bg-pink-100 text-pink-700',
    ]

    const index = company
      .split('')
      .reduce((total, char) => total + char.charCodeAt(0), 0)

    return colors[index % colors.length]
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* Add Application Modal */}
      {showAddModal && (
        <AddApplicationModal
          onClose={handleCloseModal}
          onSubmit={handleAddApplication}
        />
      )}

      {/* Edit Application Modal */}
      {editingApplication && (
        <AddApplicationModal
          key={editingApplication.id}
          applicationToEdit={editingApplication}
          onClose={handleCloseModal}
          onSubmit={handleUpdateApplication}
        />
      )}

      {/* Add Interview Modal */}
      {showInterviewModal && (
        <AddInterviewModal
          applications={applications}
          onClose={() => setShowInterviewModal(false)}
          onSubmit={handleAddInterview}
        />
      )}

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 ${
          sidebarOpen
            ? 'translate-x-0'
            : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <BriefcaseBusiness size={22} />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900">
                JobTrack
              </h1>

              <p className="text-xs text-slate-400">
                Career management
              </p>
            </div>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="text-slate-500 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        <div className="px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = activePage === item.name

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActivePage(item.name)
                    setSelectedApplication(null)
                    setSidebarOpen(false)
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon size={19} />
                  {item.name}

                  {isActive && (
                    <span className="ml-auto h-2 w-2 rounded-full bg-blue-600" />
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        <div className="mt-auto p-4">
          <div className="rounded-2xl bg-slate-900 p-5 text-white">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
              <ChartNoAxesCombined size={20} />
            </div>

            <h3 className="font-semibold">Keep going!</h3>

            <p className="mt-2 text-xs leading-5 text-slate-400">
              Every application brings you one step closer to your next
              opportunity.
            </p>

            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-2/3 rounded-full bg-blue-400" />
            </div>

            <p className="mt-2 text-xs text-slate-400">
              Your career journey continues.
            </p>
          </div>

          <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
              BR
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-900">
                Binod Regmi
              </p>

              <p className="text-xs text-slate-400">Free Plan</p>
            </div>

            <ChevronDown size={17} className="text-slate-400" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen lg:ml-64">

        {/* Top Navigation */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-8">

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="text-sm text-slate-400">
                Workspace / Overview
              </p>

              <h2 className="text-lg font-bold text-slate-900">
                {activePage === 'Applications' && selectedApplication
                  ? 'Application Details'
                  : activePage}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            {activePage === 'Dashboard' && (
              <div className="relative hidden md:block">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  placeholder="Search applications..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-64 rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 focus:bg-white"
                />
              </div>
            )}

            <button
              className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50"
              aria-label="Notifications"
            >
              <Bell size={19} />

              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
            </button>

            <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700 sm:flex">
              BR
            </div>
          </div>
        </header>

        {/* Applications Management and Details */}
        {activePage === 'Applications' && (
          <div className="mx-auto max-w-7xl p-4 sm:p-8">
            {selectedApplication ? (
              <ApplicationDetails
                application={
                  applications.find(
                    (app) => app.id === selectedApplication.id,
                  ) ?? selectedApplication
                }
                onBack={() => setSelectedApplication(null)}
                onEdit={handleEditApplication}
              />
            ) : (
              <ApplicationsPage
                applications={applications}
                onAdd={() => setShowAddModal(true)}
                onEdit={handleEditApplication}
                onDelete={handleDeleteApplication}
                onView={handleViewApplication}
              />
            )}
          </div>
        )}

        {/* Interview Management */}
        {activePage === 'Interviews' && (
          <div className="mx-auto max-w-7xl p-4 sm:p-8">
            <InterviewsPage
              interviews={interviews}
              applications={applications}
              onAdd={() => setShowInterviewModal(true)}
              onDelete={handleDeleteInterview}
            />
          </div>
        )}

        {/* Dashboard */}
        {activePage === 'Dashboard' && (
          <div className="mx-auto max-w-7xl p-4 sm:p-8">

            {/* Welcome Section */}
            <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <p className="mb-2 text-sm font-medium text-blue-600">
                  Your career dashboard
                </p>

                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Welcome back, Binod! 👋
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                  Here's what's happening with your job search today.
                </p>
              </div>

              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
              >
                <Plus size={19} />
                Add Application
              </button>
            </section>

            {/* Statistics */}
            <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon

                return (
                  <div
                    key={stat.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                      >
                        <Icon size={21} />
                      </div>

                      <span className="text-xs font-semibold text-slate-400">
                        Live data
                      </span>
                    </div>

                    <p className="mt-5 text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>

                    <div className="mt-1 flex items-end gap-2">
                      <h3 className="text-3xl font-bold text-slate-900">
                        {stat.value}
                      </h3>

                      <span className="mb-1 text-xs text-slate-400">
                        {stat.description}
                      </span>
                    </div>
                  </div>
                )
              })}
            </section>

            {/* Main Dashboard Grid */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

              {/* Recent Applications */}
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
                  <div>
                    <h2 className="font-bold text-slate-900">
                      Recent Applications
                    </h2>

                    <p className="mt-1 text-xs text-slate-400">
                      Keep track of your latest opportunities
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setActivePage('Applications')
                      setSelectedApplication(null)
                    }}
                    className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
                  >
                    View all <ExternalLink size={15} />
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[650px] text-left">
                    <thead>
                      <tr className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        <th className="px-5 py-4">Company</th>
                        <th className="px-5 py-4">Applied Date</th>
                        <th className="px-5 py-4">Status</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                      {filteredApplications.slice(0, 5).map((application) => (
                        <tr
                          key={application.id}
                          className="transition hover:bg-slate-50"
                        >
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div
                                className={`flex h-10 w-10 items-center justify-center rounded-xl font-bold ${getCompanyColor(application.company)}`}
                              >
                                {application.company.charAt(0).toUpperCase()}
                              </div>

                              <div>
                                <p className="text-sm font-semibold text-slate-900">
                                  {application.company}
                                </p>

                                <p className="mt-1 text-xs text-slate-400">
                                  {application.role}
                                </p>

                                <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                                  <MapPin size={12} />
                                  {application.location}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="px-5 py-4 text-sm text-slate-500">
                            {formatDate(application.date)}
                          </td>

                          <td className="px-5 py-4">
                            <span
                              className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(application.status)}`}
                            >
                              {application.status}
                            </span>
                          </td>
                        </tr>
                      ))}

                      {filteredApplications.length === 0 && (
                        <tr>
                          <td
                            colSpan={3}
                            className="px-5 py-10 text-center text-sm text-slate-400"
                          >
                            No applications found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="border-t border-slate-100 px-5 py-4">
                  <p className="text-xs text-slate-400">
                    Showing {Math.min(filteredApplications.length, 5)} of{' '}
                    {applications.length} applications
                  </p>
                </div>
              </section>

              {/* Upcoming Interviews */}
              <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 p-5">
                  <div>
                    <h2 className="font-bold text-slate-900">
                      Upcoming Interviews
                    </h2>

                    <p className="mt-1 text-xs text-slate-400">
                      Your scheduled interviews
                    </p>
                  </div>

                  <button
                    onClick={() => setActivePage('Interviews')}
                    className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                  >
                    View all
                  </button>
                </div>

                <div className="space-y-4 p-5">
                  {upcomingInterviews.map((interview) => {
                    const application = applications.find(
                      (app) => app.id === interview.applicationId,
                    )

                    if (!application) return null

                    return (
                      <div
                        key={interview.id}
                        className="rounded-xl border border-slate-100 p-4"
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-bold ${getCompanyColor(application.company)}`}
                          >
                            {application.company.charAt(0).toUpperCase()}
                          </div>

                          <div className="min-w-0 flex-1">
                            <h3 className="text-sm font-bold text-slate-900">
                              {application.company}
                            </h3>

                            <p className="mt-1 text-xs text-slate-500">
                              {application.role}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                          <CalendarDays size={14} />
                          {formatDate(interview.date)}
                        </div>

                        <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                          <Clock size={14} />
                          {interview.time}
                        </div>

                        <div className="mt-3 rounded-lg bg-purple-50 px-3 py-2 text-xs font-medium text-purple-700">
                          {interview.type} Interview
                        </div>
                      </div>
                    )
                  })}

                  {upcomingInterviews.length === 0 && (
                    <div className="py-6 text-center">
                      <CalendarDays
                        size={30}
                        className="mx-auto text-slate-300"
                      />

                      <p className="mt-3 text-sm text-slate-500">
                        No upcoming interviews.
                      </p>

                      <button
                        onClick={() => setActivePage('Interviews')}
                        className="mt-3 text-sm font-semibold text-blue-600 hover:text-blue-700"
                      >
                        Manage interviews
                      </button>
                    </div>
                  )}
                </div>

                <div className="border-t border-slate-100 p-4">
                  <button
                    onClick={() => {
                      setActivePage('Interviews')
                      setShowInterviewModal(true)
                    }}
                    disabled={applications.length === 0}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Plus size={16} />
                    Schedule Interview
                  </button>
                </div>
              </section>
            </div>

            {/* Application Pipeline */}
            <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-6">
                <h2 className="font-bold text-slate-900">
                  Application Pipeline
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Overview of your job search progress
                </p>
              </div>

              <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
                {[
                  { label: 'Applied', value: appliedCount, color: 'bg-blue-500' },
                  { label: 'Interview', value: interviewCount, color: 'bg-purple-500' },
                  { label: 'Assessment', value: assessmentCount, color: 'bg-amber-500' },
                  { label: 'Offered', value: offerCount, color: 'bg-emerald-500' },
                  { label: 'Rejected', value: rejectedCount, color: 'bg-rose-500' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="mb-3 flex items-center gap-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />

                      <span className="text-sm font-medium text-slate-500">
                        {item.label}
                      </span>
                    </div>

                    <p className="text-2xl font-bold text-slate-900">
                      {item.value}
                    </p>

                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{
                          width: totalApplications
                            ? `${(item.value / totalApplications) * 100}%`
                            : '0%',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Footer */}
            <footer className="mt-8 border-t border-slate-200 py-6 text-center text-xs text-slate-400">
              © 2026 JobTrack. Built to organize your career journey.
            </footer>
          </div>
        )}

        {/* Placeholder for remaining pages */}
        {!['Dashboard', 'Applications', 'Interviews'].includes(activePage) && (
          <div className="flex min-h-[70vh] items-center justify-center p-6">
            <div className="max-w-md text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <ChartNoAxesCombined size={30} />
              </div>

              <h2 className="text-xl font-bold text-slate-900">
                {activePage}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                This section is planned for a future development milestone.
              </p>

              <button
                onClick={() => setActivePage('Dashboard')}
                className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App