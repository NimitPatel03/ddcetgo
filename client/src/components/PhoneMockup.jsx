import { useState } from "react";
import { APP_SCREENSHOTS } from "../config";

/**
 * Interactive phone frame preview displaying real compressed WebP screenshots
 * of the DDCET GO Android app.
 */
export default function PhoneMockup() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = APP_SCREENSHOTS[activeIndex] || APP_SCREENSHOTS[0];

  return (
    <div className="mx-auto w-full max-w-[340px]">
      <div className="rounded-lg border border-slate-300 bg-white p-2.5 shadow-sm">
        <div
          role="tablist"
          aria-label="App screen previews"
          className="mb-2.5 flex flex-wrap items-center justify-between gap-1 rounded-md bg-slate-100 p-1"
        >
          {APP_SCREENSHOTS.map((shot, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={shot.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`min-h-[44px] flex-auto whitespace-nowrap rounded px-2.5 py-1.5 text-center text-xs font-semibold ${
                  isSelected
                    ? "bg-brand-700 text-white"
                    : "text-slate-700"
                }`}
              >
                {shot.tabLabel || shot.label}
              </button>
            );
          })}
        </div>

        <div className="overflow-hidden rounded-md border border-slate-200 bg-slate-100">
          <img
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            fetchPriority={activeIndex === 0 ? "high" : "auto"}
            className="h-auto w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
