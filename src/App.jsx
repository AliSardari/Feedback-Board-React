import { useEffect, useMemo, useState } from "react";
import { extractHashtags, MAX_LENGTH } from "./utils/feedback";
import FeedbackForm from "./components/FeedbackForm";
import PopularTags from "./components/PopularTags";
import FeedbackList from "./components/FeedbackList";
import SortBar from "./components/SortBar";
import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "./Hooks/useTheme";

export default function App() {
    const { isDark, toggle } = useTheme();
    const [text, setText] = useState("");
    const [status, setStatus] = useState("idle"); // idle|error|success

    const [feedbackData, setFeedbackData] = useState([]);
    const [popularTagsSet, setPopularTagsSet] = useState(new Set());

    const [activeTag, setActiveTag] = useState(null); // keeps filter even on submit
    const [sortMode, setSortMode] = useState("date-desc");

    const tags = useMemo(
        () => [...popularTagsSet].sort((a, b) => a.localeCompare(b)),
        [popularTagsSet],
    );

    const filtered = useMemo(() => {
        const base = activeTag
            ? feedbackData.filter((f) => f.tags?.includes(activeTag))
            : feedbackData;

        const sorted = [...base];
        if (sortMode === "date-desc") {
            sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
        } else if (sortMode === "views-desc") {
            sorted.sort((a, b) => (b.views ?? 0) - (a.views ?? 0));
        }
        return sorted;
    }, [feedbackData, activeTag, sortMode]);

    useEffect(() => {
        if (status === "idle") return;
        const t = setTimeout(
            () => setStatus("idle"),
            status === "error" ? 2000 : 1500,
        );
        return () => clearTimeout(t);
    }, [status]);

    function handleSubmit(e) {
        e.preventDefault();

        const trimmed = text.trim();
        if (!trimmed) return;

        const hashtags = extractHashtags(trimmed);

        if (hashtags.length === 0) {
            setStatus("error");
            return;
        }

        const feedbackItem = {
            id: Date.now(),
            text: trimmed,
            tags: hashtags,
            date: new Date().toISOString(),
            views: 0,
        };

        setFeedbackData((prev) => [feedbackItem, ...prev]);

        setPopularTagsSet((prevSet) => {
            const next = new Set(prevSet);
            hashtags.forEach((t) => next.add(t));
            return next;
        });

        // Keep activeTag & sort as-is; filtered list updates automatically.
        setText("");
        setStatus("success");
    }

    function handleCardOpen(id) {
        setFeedbackData((prev) =>
            prev.map((f) =>
                f.id === id ? { ...f, views: (f.views ?? 0) + 1 } : f,
            ),
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-sky-600 to-indigo-800 dark:from-slate-950 dark:to-indigo-950">
            <div className="mx-auto max-w-5xl px-4 py-10">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="mb-8">
                        <h1 className="text-3xl font-extrabold tracking-tight text-sky-950 text-shadow-sky-300 dark:text-slate-50">
                            Feedback Board
                        </h1>

                        <p className="mt-2 text-gray-950 dark:text-white">
                            Submit feedback with hashtags, filter using Popular
                            Tags, and track views.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={toggle}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-sky/70 px-3 py-2 text-sm text-slate-700 shadow-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-200"
                        aria-pressed={isDark}
                        aria-label="Toggle dark mode"
                    >
                        {isDark ? (
                            <FiMoon className="text-amber-100" />
                        ) : (
                            <FiSun className="text-amber-300" />
                        )}
                    </button>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_1.2fr]">
                    {/* Left column */}
                    <div className="space-y-6">
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
                            <FeedbackForm
                                value={text}
                                onChange={setText}
                                onSubmit={handleSubmit}
                                status={status}
                            />
                            <div className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                                Tip: hashtags must start with{" "}
                                <span className="font-mono">#</span> ...
                            </div>
                        </div>

                        <PopularTags
                            tags={tags}
                            activeTag={activeTag}
                            onTagClick={(tag) => setActiveTag(tag)}
                            onClear={() => setActiveTag(null)}
                        />
                    </div>

                    {/* Right column */}
                    <div className="space-y-6">
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
                            <div className="flex items-center justify-between gap-4 flex-wrap">
                                <div>
                                    <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                                        Sorting
                                    </h2>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                        Sorting applies to the current filtered
                                        list.
                                    </p>
                                </div>

                                <SortBar
                                    sortMode={sortMode}
                                    onChange={setSortMode}
                                />
                            </div>

                            {activeTag && (
                                <div className="mt-4 rounded-2xl bg-indigo-50 border border-indigo-100 p-3 dark:bg-indigo-950/40 dark:border-indigo-900">
                                    <div className="text-xs text-indigo-800 font-semibold dark:text-indigo-200">
                                        Active filter: #{activeTag}
                                    </div>
                                </div>
                            )}
                        </div>

                        <FeedbackList
                            items={filtered}
                            onOpen={handleCardOpen}
                            onTagClick={(tag) => setActiveTag(tag)}
                            activeTag={activeTag}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
