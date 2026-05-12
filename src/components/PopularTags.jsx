import { FiHash } from "react-icons/fi";

export default function PopularTags({ tags, activeTag, onTagClick, onClear }) {
    return (
        <div
            className="rounded-2xl border border-slate-200 bg-white p-5
                  dark:border-slate-800 dark:bg-slate-900/70"
        >
            <div className="flex items-center justify-between gap-3">
                <div>
                    <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                        Popular Tags
                    </h2>
                    <p className="text-xs text-slate-500 mt-1 dark:text-slate-400">
                        Filter feedback by hashtag
                    </p>
                </div>

                {activeTag && (
                    <button
                        type="button"
                        onClick={onClear}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700
                     hover:bg-slate-200 transition
                     dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                        Clear
                    </button>
                )}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
                {tags.length === 0 ? (
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        No tags yet. Add one in the form!
                    </p>
                ) : (
                    tags.map((tag) => {
                        const isActive = tag === activeTag;

                        return (
                            <button
                                key={tag}
                                aria-pressed={isActive}
                                type="button"
                                onClick={() => onTagClick(tag)}
                                className={[
                                    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition",
                                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                                    isActive
                                        ? "bg-indigo-600 text-white shadow-sm hover:bg-indigo-500"
                                        : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-100 dark:bg-indigo-950/40 dark:text-indigo-200 dark:hover:bg-indigo-950/60 dark:border-indigo-900",
                                ].join(" ")}
                            >
                                <FiHash
                                    className={
                                        isActive
                                            ? "text-white"
                                            : "text-indigo-600 dark:text-indigo-300"
                                    }
                                />
                                #{tag}
                            </button>
                        );
                    })
                )}
            </div>
        </div>
    );
}
