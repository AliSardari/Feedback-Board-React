import FeedbackCard from "./FeedbackCard";

export default function FeedbackList({ items, onOpen, onTagClick, activeTag }) {
    return (
        <div
            className="rounded-2xl border border-slate-200 bg-white p-5
                  dark:border-slate-800 dark:bg-slate-900/70"
        >
            <div className="flex items-center justify-between gap-3 mb-4">
                <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                    Feedback
                </h2>

                <span className="text-xs text-slate-500 dark:text-slate-400">
                    Showing{" "}
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                        {items.length}
                    </span>
                </span>
            </div>

            {items.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    No feedback matches your filter.
                </p>
            ) : (
                <div className="space-y-3">
                    {items.map((item) => (
                        <FeedbackCard
                            key={item.id}
                            item={item}
                            onOpen={onOpen}
                            onTagClick={(tag) => {
                                // Toggle logic: if clicking active tag, clear it
                                if (tag === activeTag) onTagClick(null);
                                else onTagClick(tag);
                            }}
                            activeTag={activeTag}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
