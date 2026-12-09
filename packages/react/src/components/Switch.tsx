import React from "react";

import { cn } from "../utils/tailwind";

export interface SwitchProps {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  className?: string;
}

const Switch: React.FC<SwitchProps> = ({ checked, onChange, disabled, label, className }) => {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={cn(
        "fwr:relative fwr:inline-flex fwr:h-5 fwr:w-9 fwr:shrink-0 fwr:cursor-pointer fwr:items-center fwr:rounded-full fwr:transition-colors fwr:focus:outline-none fwr:focus-visible:ring-2 fwr:focus-visible:ring-ring fwr:focus-visible:ring-offset-2 fwr:disabled:cursor-not-allowed fwr:disabled:opacity-50",
        checked ? "fwr:bg-primary" : "fwr:bg-muted-foreground/30",
        className
      )}
    >
      <span className={cn("fwr:inline-block fwr:h-4 fwr:w-4 fwr:rounded-full fwr:bg-background fwr:shadow fwr:transition-transform", checked ? "fwr:translate-x-[18px]" : "fwr:translate-x-0.5")} />
    </button>
  );
};

export default Switch;
