import { FiEye } from "react-icons/fi";
import { formatDate } from "../utils/feedback";

export default function FeedbackCard({ item, onOpen, onTagClick, activeTag }) {
    const firstTag = item.tags?.[0];
    const badgeLetter = (firstTag?.[0] || "?").toUpperCase();

    return (
        <article
            onClick={() => onOpen(item.id)}
            className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition
               hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md
               dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-indigo-900"
        >
            <div className="flex gap-4">
                <div
                    className="flex h-11 w-11 items-center justify-center rounded-2xl bg-fuchsia-600 text-white font-bold
                      dark:bg-fuchsia-500"
                >
                    {badgeLetter}
                </div>

                <div className="flex-1">
                    {/* safest: React escapes text automatically */}
                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                        {item.text}
                    </p>

                    {item.tags?.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                            {item.tags.map((tag) => {
                                const isActive = tag === activeTag;
                                return (
                                    <button
                                        key={`${item.id}-${tag}`}
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation(); // don't open card
                                            onTagClick(tag);
                                        }}
                                        className={[
                                            "rounded-full px-3 py-1 text-xs font-semibold border transition",
                                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                                            isActive
                                                ? "bg-indigo-600 text-white border-indigo-600 dark:bg-indigo-500 dark:border-indigo-500"
                                                : "bg-sky-50 text-sky-700 border-sky-100 hover:bg-sky-100 dark:bg-sky-950/40 dark:text-sky-200 dark:border-sky-900 dark:hover:bg-sky-950/60",
                                        ].join(" ")}
                                    >
                                        #{tag}
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                        <span>{formatDate(item.date)}</span>
                        <span className="inline-flex items-center gap-2">
                            <FiEye className="text-slate-400 dark:text-slate-500" />
                            {item.views} views
                        </span>
                    </div>
                </div>
            </div>
        </article>
    );
}
