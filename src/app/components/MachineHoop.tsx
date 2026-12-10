import type { ReactNode } from "react";

/**
 * A machine-embroidery hoop: a rounded-rectangle plastic frame with alignment
 * marks at the middle of each side, and the bracket that clips onto the
 * machine's embroidery arm (on the left). Children fill the sewing field.
 */
export function MachineHoop({
  children,
  size = "lg",
  className = "",
}: {
  children: ReactNode;
  size?: "sm" | "lg";
  className?: string;
}) {
  const lg = size === "lg";
  const tick = lg ? "bg-ink" : "bg-ink/70";

  return (
    <div className={`relative ${lg ? "pl-7" : "pl-4"} ${className}`}>
      {/* bracket that attaches to the machine arm */}
      <div
        aria-hidden
        className={`absolute left-0 top-1/2 -translate-y-1/2 border-[3px] border-r-0 border-ink bg-[#e2e5e9] ${
          lg ? "h-[38%] w-9 rounded-l-xl" : "h-[40%] w-5 rounded-l-md"
        }`}
      >
        <span className={`absolute left-1/2 top-[25%] -translate-x-1/2 rounded-full border-2 border-ink bg-cream ${lg ? "h-3.5 w-3.5" : "h-2 w-2 border"}`} />
        <span className={`absolute bottom-[25%] left-1/2 -translate-x-1/2 rounded-full border-2 border-ink bg-cream ${lg ? "h-3.5 w-3.5" : "h-2 w-2 border"}`} />
      </div>

      {/* outer plastic frame */}
      <div
        className={`relative h-full border-[3px] border-ink bg-[#eef0f2] ${
          lg ? "rounded-[2rem] p-3.5 shadow-[8px_8px_0_var(--ink)]" : "rounded-2xl p-2 shadow-[3px_3px_0_var(--ink)]"
        }`}
      >
        {/* alignment marks, centered on each side */}
        <span aria-hidden className={`absolute left-1/2 top-0 -translate-x-1/2 ${tick} ${lg ? "h-3 w-[3px]" : "h-1.5 w-0.5"}`} />
        <span aria-hidden className={`absolute bottom-0 left-1/2 -translate-x-1/2 ${tick} ${lg ? "h-3 w-[3px]" : "h-1.5 w-0.5"}`} />
        <span aria-hidden className={`absolute right-0 top-1/2 -translate-y-1/2 ${tick} ${lg ? "h-[3px] w-3" : "h-0.5 w-1.5"}`} />

        {/* inner frame holding the fabric */}
        <div
          className={`relative h-full overflow-hidden border-[3px] border-ink bg-paper ${
            lg ? "rounded-[1.4rem]" : "rounded-xl"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
