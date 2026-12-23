export function ThemeToggle() {
  return (
    <button
      type="button"
      data-theme-toggle=""
      aria-label="Toggle theme"
      title="Toggle theme"
      className="inline-flex cursor-pointer items-center leading-none text-[20px] text-man-dim transition-colors hover:text-man-bright"
    >
      <span className="hidden dark:inline" aria-hidden="true">
        ☼
      </span>
      <span className="inline dark:hidden" aria-hidden="true">
        ⏾
      </span>
    </button>
  );
}
