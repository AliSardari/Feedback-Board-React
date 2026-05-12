export default function SortBar({ sortMode, onChange }) {
    return (
        <div className="flex gap-2 flex-wrap">
            <button
                type="button"
                onClick={() => onChange("date-desc")}
                className={[
                    "rounded-full px-4 py-2 text-xs font-semibold border transition",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                    sortMode === "date-desc"
                        ? "bg-indigo-600 text-white border-indigo-600 dark:bg-indigo-500 dark:border-indigo-500 shadow-lg shadow-indigo-500/50"
                        : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700 dark:hover:bg-slate-700",
                ].join(" ")}
            >
                Latest
            </button>

            <button
                type="button"
                onClick={() => onChange("views-desc")}
                className={[
                    "rounded-full px-4 py-2 text-xs font-semibold border transition",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                    sortMode === "views-desc"
                        ? "bg-indigo-600 text-white border-indigo-600 dark:bg-indigo-500 dark:border-indigo-500 shadow-lg shadow-indigo-500/50"
                        : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700 dark:hover:bg-slate-700",
                ].join(" ")}
            >
                Most Viewed
            </button>
        </div>
    );
}
