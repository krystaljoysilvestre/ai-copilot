const STATS = [
  { label: "Total Users", value: "12,847", change: "+14.2%", up: true },
  { label: "Active Sessions", value: "3,421", change: "+7.8%", up: true },
  { label: "Conversion Rate", value: "3.24%", change: "-0.4%", up: false },
  { label: "Avg. Session", value: "4m 32s", change: "+12.1%", up: true },
];

const RECENT = [
  {
    title: "Q1 Marketing Report",
    desc: "Performance summary for the first quarter including paid ads, organic traffic, and conversion funnel metrics across all channels.",
    tag: "Report",
  },
  {
    title: "Product Launch Brief",
    desc: "Overview of the upcoming feature release, target audience, rollout timeline, key messaging, and success criteria for the launch.",
    tag: "Brief",
  },
  {
    title: "Customer Feedback Summary",
    desc: "Aggregated insights from NPS surveys, support tickets, and user interviews conducted during the past 30 days.",
    tag: "Research",
  },
];

export default function Dashboard() {
  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white px-6 py-4 lg:px-8">
        <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
        <p className="mt-0.5 text-sm text-gray-500">
          Overview of your workspace. Ask the AI Copilot to summarize or explain
          anything here.
        </p>
      </header>

      <div className="space-y-6 p-6 lg:p-8">
        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-gray-200 bg-white p-4"
            >
              <p className="text-xs font-medium text-gray-500">{stat.label}</p>
              <p className="mt-1 text-xl font-bold text-gray-900">
                {stat.value}
              </p>
              <p
                className={`mt-1 text-xs font-medium ${
                  stat.up ? "text-green-600" : "text-red-500"
                }`}
              >
                {stat.change} vs last month
              </p>
            </div>
          ))}
        </div>

        {/* Recent content */}
        <div>
          <h2 className="text-sm font-semibold text-gray-800">
            Recent Content
          </h2>
          <p className="mt-0.5 text-xs text-gray-400">
            Try selecting a card and asking the Copilot to summarize or improve
            it.
          </p>

          <div className="mt-3 space-y-3">
            {RECENT.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-gray-200 bg-white p-4 transition-shadow hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm font-medium text-gray-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-gray-500">
                      {item.desc}
                    </p>
                  </div>
                  <span className="flex-shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-500">
                    {item.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
