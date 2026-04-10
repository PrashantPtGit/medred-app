type Status = "NORMAL" | "HIGH" | "LOW" | "BORDERLINE";

interface Biomarker {
  name: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  status: Status;
  explanation: string;
}

const biomarkers: Biomarker[] = [
  {
    name: "Haemoglobin",
    value: 14.2,
    unit: "g/dL",
    min: 13.5,
    max: 17.5,
    status: "NORMAL",
    explanation:
      "Your haemoglobin is within the healthy range, meaning your red blood cells are carrying oxygen effectively. No action needed.",
  },
  {
    name: "WBC Count",
    value: 11500,
    unit: "/uL",
    min: 4000,
    max: 11000,
    status: "HIGH",
    explanation:
      "Your white blood cell count is slightly above the normal range, which can indicate the body is fighting an infection or inflammation. It's worth discussing this with your doctor.",
  },
  {
    name: "Platelets",
    value: 220000,
    unit: "/uL",
    min: 150000,
    max: 400000,
    status: "NORMAL",
    explanation:
      "Your platelet count is healthy, meaning your blood's ability to clot is working as expected. No concerns here.",
  },
  {
    name: "Glucose",
    value: 98,
    unit: "mg/dL",
    min: 70,
    max: 100,
    status: "NORMAL",
    explanation:
      "Your fasting blood sugar is in the normal range, which is a good sign for metabolic health. Keep up your current diet and lifestyle.",
  },
  {
    name: "Creatinine",
    value: 1.4,
    unit: "mg/dL",
    min: 0.7,
    max: 1.2,
    status: "BORDERLINE",
    explanation:
      "Your creatinine is slightly above the normal upper limit, which may suggest mild stress on the kidneys. Stay well hydrated and mention this to your doctor at your next visit.",
  },
];

const statusConfig: Record<Status, { label: string; badge: string; bar: string }> = {
  NORMAL:     { label: "Normal",     badge: "bg-green-100 text-green-700",  bar: "bg-green-500" },
  HIGH:       { label: "High",       badge: "bg-red-100 text-red-700",      bar: "bg-red-500" },
  LOW:        { label: "Low",        badge: "bg-red-100 text-red-700",      bar: "bg-red-500" },
  BORDERLINE: { label: "Borderline", badge: "bg-amber-100 text-amber-700",  bar: "bg-amber-400" },
};

function formatValue(value: number): string {
  return value >= 1000 ? value.toLocaleString() : String(value);
}

function gaugePercent(value: number, min: number, max: number, status: Status): number {
  // Extend range visually so out-of-range values show clearly beyond the bar edge
  const rangeSize = max - min;
  const extended = { min: min - rangeSize * 0.2, max: max + rangeSize * 0.2 };
  const pct = ((value - extended.min) / (extended.max - extended.min)) * 100;
  return Math.min(Math.max(pct, 2), 98);
}

function GaugeBar({ value, min, max, status }: Pick<Biomarker, "value" | "min" | "max" | "status">) {
  const pct = gaugePercent(value, min, max, status);
  const { bar } = statusConfig[status];

  return (
    <div className="mt-3 space-y-1">
      <div className="relative h-2 rounded-full bg-gray-100 overflow-visible">
        {/* Normal zone highlight */}
        <div className="absolute inset-y-0 left-[17%] right-[17%] rounded-full bg-green-100" />
        {/* Marker */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 border-white shadow-md z-10"
          style={{ left: `${pct}%` }}
        >
          <div className={`w-full h-full rounded-full ${bar}`} />
        </div>
      </div>
      <div className="flex justify-between text-xs text-gray-400">
        <span>{formatValue(min)} {""}</span>
        <span>Normal range</span>
        <span>{formatValue(max)}</span>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  const normalCount = biomarkers.filter((b) => b.status === "NORMAL").length;
  const alertCount = biomarkers.filter((b) => b.status !== "NORMAL").length;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Nav */}
      <header className="w-full border-b border-gray-100 bg-white px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <span className="text-xl font-bold text-blue-600 tracking-tight">MedRead</span>
          <span className="text-sm text-gray-400">Blood Test Report</span>
        </div>
      </header>

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-10 space-y-6">
        {/* Summary card */}
        <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6 flex gap-5 items-start">
          <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">Mostly Normal</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {normalCount} of {biomarkers.length} values in healthy range.{" "}
              <span className="text-amber-600 font-medium">{alertCount} need{alertCount === 1 ? "s" : ""} attention.</span>
            </p>
          </div>
        </div>

        {/* Biomarker cards */}
        <div className="space-y-4">
          {biomarkers.map((b) => {
            const { label, badge } = statusConfig[b.status];
            return (
              <div
                key={b.name}
                className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6"
              >
                {/* Header row */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-semibold text-gray-900 text-base">{b.name}</h2>
                    <p className="text-2xl font-bold text-gray-900 mt-0.5">
                      {formatValue(b.value)}{" "}
                      <span className="text-base font-normal text-gray-400">{b.unit}</span>
                    </p>
                  </div>
                  <span className={`shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full ${badge}`}>
                    {label}
                  </span>
                </div>

                {/* Gauge */}
                <GaugeBar value={b.value} min={b.min} max={b.max} status={b.status} />

                {/* Explanation */}
                <p className="mt-4 text-sm text-gray-500 leading-relaxed border-t border-gray-50 pt-4">
                  {b.explanation}
                </p>
              </div>
            );
          })}
        </div>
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
