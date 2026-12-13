// The proofreader's delete mark: a strike through the line that loops into a cursive "e".
// Editors draw it to remove text; Elide finds where a company did.
export const DELE_PATH =
  "M2 14 H12 C17 14 21 11 21 6.5 C21 3 18 1.8 15.8 3.4 C13.4 5.2 14.6 10.4 19 12.4 C21.5 13.5 24 13.6 26.5 13";

export default function Mark({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={(size * 18) / 28}
      viewBox="0 0 28 18"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={DELE_PATH} />
    </svg>
  );
}
