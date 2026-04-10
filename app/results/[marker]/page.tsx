export default function MarkerDetailPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Nav */}
      <header className="w-full border-b border-gray-100 bg-white px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <a href="/results" className="text-gray-400 hover:text-gray-600 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </a>
          <span className="text-xl font-bold text-blue-600 tracking-tight">MedRead</span>
        </div>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-8 space-y-6">

        {/* Hero value card */}
        <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6">
          <p className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-1">WBC Count</p>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-5xl font-extrabold text-gray-900 tracking-tight">
                11,500
                <span className="text-2xl font-normal text-gray-400 ml-2">/uL</span>
              </p>
              <p className="text-sm text-gray-400 mt-1">Normal range: 4,000 – 11,000 /uL</p>
            </div>
            <span className="shrink-0 text-sm font-bold px-3 py-1.5 rounded-full bg-red-100 text-red-600">
              HIGH
            </span>
          </div>
        </div>

        {/* Full-width zone gauge */}
        <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Where your value sits</h2>

          {/* Zone bar */}
          <div className="relative h-5 rounded-full overflow-hidden flex">
            <div className="flex-1 bg-blue-200" />     {/* LOW */}
            <div className="flex-[2] bg-green-300" />   {/* NORMAL */}
            <div className="flex-1 bg-amber-300" />     {/* BORDERLINE */}
            <div className="flex-1 bg-red-400" />       {/* HIGH */}
          </div>

          {/* Zone labels */}
          <div className="flex mt-1.5 text-xs font-medium">
            <div className="flex-1 text-blue-500 text-center">Low</div>
            <div className="flex-[2] text-green-600 text-center">Normal</div>
            <div className="flex-1 text-amber-600 text-center">Borderline</div>
            <div className="flex-1 text-red-600 text-center">High</div>
          </div>

          {/* Marker pin — positioned at ~88% (11,500 out of ~13,000 extended range) */}
          <div className="relative h-6 mt-1">
            <div className="absolute" style={{ left: "calc(88% - 10px)" }}>
              <div className="flex flex-col items-center">
                <div className="w-0.5 h-3 bg-gray-800" />
                <div className="w-2 h-2 rounded-full bg-gray-900" />
              </div>
            </div>
          </div>
          <p className="text-xs text-gray-500 text-right mt-1">▲ Your value: 11,500</p>
        </div>

        {/* What does this mean */}
        <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6 space-y-4">
          <h2 className="text-base font-bold text-gray-900">What does this mean?</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            White blood cells (WBCs) are your immune system's soldiers. They patrol your bloodstream and attack infections, viruses, and foreign substances. Having the right number of them is a sign your immune system is working well.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            A count of 11,500 /uL is just above the standard upper limit of 11,000 /uL. This kind of mild elevation is quite common and often temporary. It doesn't automatically mean something serious is wrong.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Your doctor will likely look at this alongside your other results — especially if you have symptoms like fever, fatigue, or pain. In many cases, a slightly high WBC resolves on its own once the cause (like a minor infection) clears up.
          </p>
        </div>

        {/* Common reasons */}
        <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6 space-y-4">
          <h2 className="text-base font-bold text-gray-900">Common reasons for HIGH WBC</h2>
          <ul className="space-y-3">
            {[
              { emoji: "🦠", text: "Bacterial or viral infection — your immune system is actively fighting something" },
              { emoji: "🤧", text: "Allergies or inflammation — even mild hay fever can temporarily raise WBC" },
              { emoji: "💊", text: "Certain medications — steroids and some other drugs are known to elevate WBC" },
              { emoji: "😓", text: "Physical or emotional stress — intense exercise or anxiety can cause a short-term spike" },
            ].map(({ emoji, text }) => (
              <li key={text} className="flex gap-3 items-start">
                <span className="text-lg leading-snug">{emoji}</span>
                <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* What should you do */}
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 flex gap-4 items-start">
          <span className="text-2xl leading-none mt-0.5">⚠️</span>
          <div>
            <h2 className="text-sm font-bold text-amber-800 mb-1">What should you do?</h2>
            <p className="text-sm text-amber-700 leading-relaxed">
              Mention this to your doctor at your next visit. A single mildly elevated reading usually isn't cause for alarm, but your doctor may want to recheck it in a few weeks or ask about recent symptoms to rule out any underlying cause.
            </p>
          </div>
        </div>

        {/* Historical trend */}
        <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6 space-y-4">
          <h2 className="text-base font-bold text-gray-900">Historical trend</h2>
          <div className="flex items-end gap-4">
            {[
              { label: "Feb", value: "9,200", height: "h-10", color: "bg-green-400" },
              { label: "Apr", value: "10,100", height: "h-14", color: "bg-amber-400" },
              { label: "Jun", value: "11,500 ↑", height: "h-20", color: "bg-red-400" },
            ].map((point) => (
              <div key={point.label} className="flex-1 flex flex-col items-center gap-1">
                <p className="text-xs font-semibold text-gray-700">{point.value}</p>
                <div className={`w-full rounded-t-lg ${point.height} ${point.color} opacity-80`} />
                <p className="text-xs text-gray-400">{point.label}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400">
            Your WBC count has risen steadily over the last 3 tests. Worth keeping an eye on.
          </p>
        </div>

        {/* Ask AI button */}
        <button className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-base px-6 py-4 rounded-xl shadow-md transition-colors">
          <span className="text-lg">✨</span>
          Ask AI about this value
        </button>

      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-5 px-6 text-center">
        <p className="text-xs text-gray-400">
          This is not medical advice. Always consult your doctor.
        </p>
      </footer>
    </div>
  );
}
