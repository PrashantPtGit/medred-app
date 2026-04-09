import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-background">
      <div className="max-w-2xl w-full text-center space-y-6">
        <div className="space-y-2">
          <h1 className="text-5xl font-bold tracking-tight text-foreground">
            MedRead
          </h1>
          <p className="text-lg text-foreground/60">
            Upload and understand your medical reports with AI-powered insights
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link
            href="/upload"
            className="inline-flex items-center justify-center rounded-lg bg-foreground text-background px-6 py-3 font-medium hover:opacity-90 transition-opacity"
          >
            Upload a Report
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center rounded-lg border border-foreground/20 px-6 py-3 font-medium hover:bg-foreground/5 transition-colors"
          >
            View Dashboard
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 text-left">
          {[
            {
              title: "Upload Reports",
              description: "Upload PDF or image-based medical reports securely",
            },
            {
              title: "AI Analysis",
              description: "Get plain-language summaries of complex medical data",
            },
            {
              title: "Track History",
              description: "Keep all your reports organized in one place",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-foreground/10 p-4 space-y-1"
            >
              <h3 className="font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm text-foreground/60">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
