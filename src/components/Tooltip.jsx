import { useId } from "react";

// The wrapper is positioned from `sm` up. On small screens the panel is placed
// against the nearest positioned parent, so it isn't clipped at the screen edge.
export const Tooltip = ({ content, className = "", children }) => {
  const tooltipId = useId();

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      event.currentTarget.blur();
    }
  };

  return (
    <span className="group/tooltip sm:relative inline-block">
      <button
        type="button"
        aria-describedby={tooltipId}
        onKeyDown={handleKeyDown}
        className={className}
      >
        {children}
      </button>
      {/* The bottom padding bridges the gap so the pointer can move onto the panel */}
      <span className="absolute bottom-full left-1/2 -translate-x-1/2 z-20 w-64 pb-4 invisible opacity-0 group-hover/tooltip:visible group-hover/tooltip:opacity-100 group-focus-within/tooltip:visible group-focus-within/tooltip:opacity-100 transition-all duration-300">
        <span
          id={tooltipId}
          role="tooltip"
          className="block overflow-hidden rounded-xl border border-gray-700 bg-gray-800 text-left text-sm leading-relaxed text-gray-300 shadow-2xl"
        >
          <span className="block h-1 bg-gradient-to-r from-primary-600 to-purple-600"></span>
          <span className="block px-4 py-3">{content}</span>
        </span>
      </span>
    </span>
  );
};
