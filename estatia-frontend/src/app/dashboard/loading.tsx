// app/dashboard/loading.tsx
export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        {/* Sidebar skeleton */}
        <div className="hidden md:flex md:flex-shrink-0">
          <div className="flex flex-col w-64">
            <div className="flex flex-col h-0 flex-1 border-r border-gray-200 bg-white">
              <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
                <div className="flex items-center flex-shrink-0 px-4">
                  <div className="h-8 bg-gray-200 rounded w-24 animate-pulse"></div>
                </div>
                <nav className="mt-5 flex-1 px-2 space-y-1">
                  {[1, 2, 3, 4, 5, 6].map((item) => (
                    <div key={item} className="flex items-center px-2 py-2">
                      <div className="h-6 w-6 bg-gray-200 rounded animate-pulse mr-3"></div>
                      <div className="h-4 bg-gray-200 rounded flex-1 animate-pulse"></div>
                    </div>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </div>

        {/* Main content skeleton */}
        <div className="flex flex-col w-0 flex-1 overflow-hidden">
          {/* Top bar skeleton */}
          <div className="relative z-10 flex-shrink-0 flex h-16 bg-white shadow">
            <div className="flex-1 px-4 flex justify-between items-center">
              <div className="flex-1 flex">
                <div className="w-full max-w-lg">
                  <div className="h-10 bg-gray-200 rounded-md animate-pulse"></div>
                </div>
              </div>
              <div className="ml-4 flex items-center space-x-4">
                <div className="h-8 w-8 bg-gray-200 rounded-full animate-pulse"></div>
                <div className="h-8 w-32 bg-gray-200 rounded animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Content skeleton */}
          <main className="flex-1 relative overflow-y-auto focus:outline-none">
            <div className="py-6">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
                <div className="mb-8">
                  <div className="h-8 bg-gray-200 rounded w-64 animate-pulse mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-96 animate-pulse"></div>
                </div>

                {/* Stats skeleton */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
                  {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="bg-white overflow-hidden shadow rounded-lg">
                      <div className="p-5">
                        <div className="flex items-center">
                          <div className="flex-shrink-0">
                            <div className="h-6 w-6 bg-gray-200 rounded animate-pulse"></div>
                          </div>
                          <div className="ml-5 w-0 flex-1">
                            <div className="h-4 bg-gray-200 rounded w-20 animate-pulse mb-2"></div>
                            <div className="h-8 bg-gray-200 rounded w-16 animate-pulse"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Content skeleton */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {[1, 2].map((item) => (
                    <div key={item} className="bg-white shadow rounded-lg">
                      <div className="px-4 py-5 sm:p-6">
                        <div className="h-6 bg-gray-200 rounded w-32 animate-pulse mb-4"></div>
                        <div className="space-y-3">
                          {[1, 2, 3, 4].map((line) => (
                            <div key={line} className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}