export default function DashboardPage() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-foreground/60 mt-1">Your medical reports overview</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Total Reports", value: "0" },
            { label: "Recent Uploads", value: "0" },
            { label: "Pending Review", value: "0" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-foreground/10 p-5 space-y-1"
            >
              <p className="text-sm text-foreground/60">{stat.label}</p>
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-foreground/10 p-6">
          <h2 className="font-semibold text-foreground mb-4">Recent Reports</h2>
          <p className="text-sm text-foreground/50">No reports yet. Upload your first report to get started.</p>
        </div>
      </div>
    </main>
  );
}
