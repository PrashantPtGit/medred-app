export default function UploadPage() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Upload Report</h1>
          <p className="text-foreground/60 mt-1">
            Upload a PDF or image of your medical report
          </p>
        </div>

        <div className="rounded-xl border-2 border-dashed border-foreground/20 p-12 flex flex-col items-center justify-center gap-4 text-center">
          <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 text-foreground/40"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
              />
            </svg>
          </div>
          <div>
            <p className="font-medium text-foreground">
              Drag and drop your file here
            </p>
            <p className="text-sm text-foreground/50 mt-1">
              Supports PDF, PNG, JPG up to 20MB
            </p>
          </div>
          <button className="mt-2 inline-flex items-center justify-center rounded-lg bg-foreground text-background px-5 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity">
            Browse Files
          </button>
        </div>
      </div>
    </main>
  );
}
