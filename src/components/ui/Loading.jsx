import ApperIcon from "@/components/ApperIcon"

const Loading = ({ type = "dashboard" }) => {
  if (type === "cards") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="bg-surface rounded-xl p-6 animate-pulse">
            <div className="flex items-center justify-between mb-4">
              <div className="h-8 w-8 bg-gray-700 rounded-lg" />
              <div className="h-4 w-4 bg-gray-700 rounded" />
            </div>
            <div className="h-8 w-24 bg-gray-700 rounded mb-2" />
            <div className="h-4 w-16 bg-gray-700 rounded" />
          </div>
        ))}
      </div>
    )
  }

  if (type === "chart") {
    return (
      <div className="bg-surface rounded-xl p-6 animate-pulse">
        <div className="h-6 w-32 bg-gray-700 rounded mb-6" />
        <div className="h-64 bg-gray-700 rounded" />
      </div>
    )
  }

  if (type === "table") {
    return (
      <div className="bg-surface rounded-xl overflow-hidden">
        <div className="p-6 border-b border-gray-700 animate-pulse">
          <div className="h-6 w-32 bg-gray-700 rounded" />
        </div>
        <div className="divide-y divide-gray-700">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="p-6 animate-pulse">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="h-4 w-20 bg-gray-700 rounded" />
                  <div className="h-4 w-32 bg-gray-700 rounded" />
                  <div className="h-4 w-16 bg-gray-700 rounded" />
                </div>
                <div className="h-6 w-16 bg-gray-700 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="relative">
          <ApperIcon name="Target" className="h-12 w-12 text-primary animate-pulse mx-auto" />
          <div className="absolute inset-0 h-12 w-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
        <div className="space-y-2">
          <div className="h-4 w-32 bg-gray-700 rounded animate-pulse mx-auto" />
          <div className="h-3 w-24 bg-gray-700 rounded animate-pulse mx-auto" />
        </div>
      </div>
    </div>
  )
}

export default Loading