import "./Tag.css";

function Tag({ label, active, onClick }) {
  return (
    <button
      className={`tag ${active ? "tag-active" : ""}`}
      onClick={onClick}
      id={`tag-${label.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
    >
      {label}
    </button>
  );
}

export default Tag;
