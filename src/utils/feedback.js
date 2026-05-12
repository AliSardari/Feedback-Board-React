export const MAX_LENGTH = 150;

export function escapeHtml(str) {
    return str
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

export function extractHashtags(text) {
    const regex = /#(\w+)/g;
    const matches = [...text.matchAll(regex)];
    return matches.map((m) => m[1]).filter(Boolean);
}

export function formatDate(d) {
    const date = d instanceof Date ? d : new Date(d);
    return date.toLocaleString();
}
