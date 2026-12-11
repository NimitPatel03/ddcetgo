import { CheckCircle2, Clock, Headphones, Mail, MessageSquare, XCircle } from "lucide-react";
import { COMPANY_INFO } from "../config";

function MockupShell({ label, title, children }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <span className="text-sm font-bold text-slate-900">{title}</span>
        <span className="rounded border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
          {label}
        </span>
      </div>
      {children}
    </div>
  );
}

/**
 * Static sample UI previews for each of the 6 core features on the Features page.
 */
export default function ReportMockup({ featureId }) {
  switch (featureId) {
    case "per-topic":
      return (
        <MockupShell title="Topic Accuracy Breakdown" label="Sample Report">
          <div className="space-y-3.5">
            {[
              { name: "Matrices & Determinants", solved: "9 / 10", pct: 90, bar: "bg-emerald-700" },
              { name: "Trigonometry & Vectors", solved: "11 / 15", pct: 73, bar: "bg-brand-700" },
              { name: "Current Electricity", solved: "6 / 10", pct: 60, bar: "bg-amber-600" },
              { name: "Thermodynamics", solved: "4 / 10", pct: 40, bar: "bg-rose-600" },
            ].map((row) => (
              <div key={row.name}>
                <div className="mb-1 flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-semibold text-slate-800">
                    {row.name}
                  </span>
                  <span className="text-xs font-bold text-slate-600">
                    {row.solved} ({row.pct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded bg-slate-100">
                  <div
                    className={`h-full rounded ${row.bar}`}
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </MockupShell>
      );

    case "per-subject":
      return (
        <MockupShell title="Subject-Wise Score Card" label="Sample Report">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { subject: "Mathematics", score: "76 / 100", accuracy: "79%", tone: "border-brand-200 bg-brand-50" },
              { subject: "Physics", score: "38 / 50", accuracy: "76%", tone: "border-emerald-200 bg-emerald-50" },
              { subject: "Chemistry & Basics", score: "34 / 50", accuracy: "68%", tone: "border-amber-200 bg-amber-50" },
            ].map((item) => (
              <div key={item.subject} className={`rounded-md border p-3.5 ${item.tone}`}>
                <p className="text-xs font-semibold text-slate-700">
                  {item.subject}
                </p>
                <p className="mt-1 text-lg font-extrabold text-slate-900">
                  {item.score}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-700">
                  Accuracy: {item.accuracy}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-600">
            Compare subject balance after each mock test to raise your weakest section.
          </p>
        </MockupShell>
      );

    case "per-exam":
      return (
        <MockupShell title="Exam Attempt Summary" label="Sample Report">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
              <p className="text-xs text-slate-600">Final Score</p>
              <p className="mt-1 text-xl font-extrabold text-brand-700">
                148 / 200
              </p>
            </div>
            <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3">
              <p className="flex items-center gap-1 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Correct
              </p>
              <p className="mt-1 text-xl font-extrabold text-emerald-800">
                78
              </p>
            </div>
            <div className="rounded-md border border-rose-200 bg-rose-50 p-3">
              <p className="flex items-center gap-1 text-xs font-semibold text-rose-800">
                <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Incorrect
              </p>
              <p className="mt-1 text-xl font-extrabold text-rose-800">
                16
              </p>
            </div>
            <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
              <p className="flex items-center gap-1 text-xs text-slate-600">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Skipped
              </p>
              <p className="mt-1 text-xl font-extrabold text-slate-800">
                6
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-200 px-3.5 py-2.5 text-xs">
            <span className="font-medium text-slate-700">
              Negative Marking Impact
            </span>
            <span className="font-bold text-rose-700">-8.0 marks</span>
          </div>
        </MockupShell>
      );

    case "per-mock-test":
      return (
        <MockupShell title="Score Across Practice Papers" label="Sample Report">
          <div className="flex items-end justify-between gap-3 pt-2">
            {[
              { paper: "Paper 1 (Free)", score: 118, height: "59%" },
              { paper: "Paper 2", score: 132, height: "66%" },
              { paper: "Paper 3", score: 141, height: "70%" },
              { paper: "Paper 4", score: 154, height: "77%" },
            ].map((bar) => (
              <div key={bar.paper} className="flex flex-1 flex-col items-center">
                <span className="mb-1.5 text-xs font-bold text-slate-800">
                  {bar.score}
                </span>
                <div className="flex h-32 w-full max-w-[52px] items-end rounded-md bg-slate-100 p-1">
                  <div
                    className="w-full rounded bg-brand-700"
                    style={{ height: bar.height }}
                  />
                </div>
                <span className="mt-2 text-center text-xs font-medium text-slate-700">
                  {bar.paper}
                </span>
              </div>
            ))}
          </div>
        </MockupShell>
      );

    case "overall-analysis":
      return (
        <MockupShell title="Overall Readiness Snapshot" label="Sample Report">
          <div className="flex flex-col items-center gap-5 sm:flex-row">
            <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
              <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="10"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="#1d4ed8"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray="264"
                  strokeDashoffset="66"
                />
              </svg>
              <div className="absolute text-center">
                <p className="text-xl font-extrabold text-slate-900">75%</p>
                <p className="text-[11px] font-semibold text-slate-600">
                  Avg Accuracy
                </p>
              </div>
            </div>

            <div className="w-full flex-1 space-y-2.5 text-xs sm:text-sm">
              <div className="flex justify-between rounded-md bg-slate-50 px-3 py-2">
                <span className="text-slate-700">Strongest Subject</span>
                <span className="font-bold text-emerald-700">Mathematics</span>
              </div>
              <div className="flex justify-between rounded-md bg-slate-50 px-3 py-2">
                <span className="text-slate-700">Needs Revision</span>
                <span className="font-bold text-amber-800">Thermodynamics</span>
              </div>
              <div className="flex justify-between rounded-md bg-slate-50 px-3 py-2">
                <span className="text-slate-700">Score Trend</span>
                <span className="font-bold text-brand-700">Improving steadily</span>
              </div>
            </div>
          </div>
        </MockupShell>
      );

    case "customer-support":
    default:
      return (
        <MockupShell title="Student Support Desk" label="Support Preview">
          <div className="space-y-3">
            <div className="flex items-start gap-3 rounded-md border border-slate-200 bg-slate-50 p-3.5">
              <Headphones className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Help Available Any Time
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                  Questions about mock papers, report calculations, or your ₹799 one-time unlock? Reach our team anytime.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex min-h-[44px] items-center gap-2.5 rounded-md border border-slate-200 px-3.5 py-2.5 text-xs font-semibold text-slate-800 underline"
              >
                <Mail className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <div className="flex min-h-[44px] items-center gap-2.5 rounded-md border border-slate-200 px-3.5 py-2.5 text-xs">
                <MessageSquare className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                <span className="font-semibold text-slate-800">
                  Web Contact Form
                </span>
              </div>
            </div>
          </div>
        </MockupShell>
      );
  }
}
