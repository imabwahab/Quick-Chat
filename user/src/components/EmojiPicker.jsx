// A small dependency-free emoji picker: a popup grid of common emojis.
const EMOJIS = [
  "😀", "😁", "😂", "🤣", "😊", "😍", "😘", "😎",
  "🤗", "🤔", "😴", "😢", "😭", "😡", "👍", "👎",
  "👏", "🙏", "💪", "🔥", "🎉", "❤️", "💯", "✅",
  "👀", "🙌", "😅", "😉", "🥳", "😏", "🤓", "😱",
];

const EmojiPicker = ({ onSelect }) => {
  return (
    <div className="absolute bottom-16 left-4 z-30 w-60 max-h-48 overflow-y-auto p-2 rounded-2xl bg-surface2 border border-line shadow-xl animate-fadeIn">
      <div className="grid grid-cols-6 gap-1">
        {EMOJIS.map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => onSelect(emoji)}
            className="text-xl p-1.5 rounded-lg hover:bg-line transition"
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
};

export default EmojiPicker;
