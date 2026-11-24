import type { ReactNode } from "react";

// The journey's run: for now the six stages stand as a timeline.
export function JourneyRun({ children }: { children: ReactNode }) {
  return (
    <div className="aj-run" data-no-reveal>
      {children}
    </div>
  );
}
