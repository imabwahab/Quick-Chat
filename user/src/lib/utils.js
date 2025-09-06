export const formatMsgTime = (date) => {
  return new Date(date).toLocaleTimeString("en-US", {
    hour:"2-digit",
    minute:'2-digit',
    hour12:false
  })
}

// Whether two dates fall on the same calendar day.
const isSameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

// Human-friendly day label used for date separators in the chat.
export const formatDateLabel = (date) => {
  const d = new Date(date);
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  if (isSameDay(d, now)) return "Today";
  if (isSameDay(d, yesterday)) return "Yesterday";

  return d.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: d.getFullYear() === now.getFullYear() ? undefined : "numeric",
  });
};

// True when `current` starts a new calendar day vs `previous`.
export const isNewDay = (current, previous) => {
  if (!previous) return true;
  return !isSameDay(new Date(current), new Date(previous));
};

// Compact timestamp for the conversation list (today → time, this week → day, else → date).
export const formatChatListTime = (date) => {
  const d = new Date(date);
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  if (isSameDay(d, now)) {
    return d.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  }
  if (isSameDay(d, yesterday)) return "Yesterday";

  const weekAgo = new Date(now);
  weekAgo.setDate(now.getDate() - 6);
  if (d >= weekAgo) {
    return d.toLocaleDateString("en-US", { weekday: "short" });
  }

  return d.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: d.getFullYear() === now.getFullYear() ? undefined : "2-digit",
  });
};