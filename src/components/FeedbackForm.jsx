import { useMemo } from "react";
import { MAX_LENGTH } from "../utils/feedback";
import { BiPen } from "react-icons/bi";

export default function FeedbackForm({ value, onChange, onSubmit, status }) {
    const remaining = useMemo(() => MAX_LENGTH - value.length, [value]);

    return (
        <form onSubmit={onSubmit} className="space-y-3">
            <div>
                <label
                    htmlFor="feedback-input"
                    className="flex items-center gap-2 text-sm font-semibold text-slate-600"
                >
                    <BiPen/>Write your feedback
                </label>
                <p className="mt-1 text-xs text-slate-400">
                    Add at least one hashtag (example:{" "}
                    <span className="font-mono">#bug</span>,{" "}
                    <span className="font-mono">#ux</span>)
                </p>
            </div>

            <textarea
                id="feedback-input"
                value={value}
                onChange={(e) => onChange(e.target.value.slice(0, MAX_LENGTH))}
                rows={4}
                className={[
                    "mt-2 w-full resize-none rounded-2xl border px-4 py-3 outline-none transition",
                    "bg-gray-200 shadow-sm",
                    status === "error"
                        ? "border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100"
                        : status === "success"
                          ? "border-emerald-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                          : "border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100",
                ].join(" ")}
                placeholder="Share what you noticed… #performance"
            />

            <div className="flex items-center justify-between gap-3">
                <div className="text-xs text-slate-500">
                    Remaining:{" "}
                    <span
                        id="char-count"
                        className="font-semibold text-slate-700"
                    >
                        {remaining}
                    </span>
                </div>

                <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-2xl  px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 active:scale-[0.99] bg-blue-500 shadow-lg shadow-blue-500/50 transition "
                >
                    Submit Feedback
                </button>
            </div>
        </form>
    );
}
