export default function ReportsPage() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Reports</h1>
            <p className="text-foreground/60 mt-1">All your uploaded medical reports</p>
          </div>
        </div>

        <div className="rounded-xl border border-foreground/10 divide-y divide-foreground/10">
          <div className="p-6 text-center">
            <p className="text-sm text-foreground/50">No reports found. Upload a report to get started.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
