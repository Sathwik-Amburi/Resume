'use client';

export default function PrintResume() {
  return (
    <button type="button" onClick={() => window.print()}>
      Print / Save PDF
    </button>
  );
}
