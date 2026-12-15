import * as React from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/shared/utils/cn";

type SelectProps = React.ComponentProps<"select"> & {
  wrapperClassName?: string;
};

/** Styled native <select> — no extra select package needed. */
function Select({ className, wrapperClassName, children, ...props }: SelectProps) {
  return (
    <div className={cn("relative", wrapperClassName)}>
      <select
        data-slot="select"
        className={cn(
          "h-10 w-full appearance-none rounded-xl border border-input bg-card pr-8 pl-3 text-sm text-foreground transition-[border-color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/35 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
    </div>
  );
}

export { Select };
