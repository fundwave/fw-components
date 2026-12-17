import { CircleX } from "lucide-react";
import React from "react";

import Button from "./Button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "./DropdownMenu";

import { cn } from "../utils/tailwind";

import type { IconComponent } from "../types";

export interface FilterTagButtonProps {
  title: string;
  wrapTitle?: boolean;
  icon: IconComponent;
  hasValues: boolean;
  isActive: boolean;
  onClick: () => void;
  onRemove?: () => void;
  toggleMenu: () => void;
  container?: HTMLElement;
  children?: React.ReactNode;
}

const FilterTagButton: React.FC<FilterTagButtonProps> = ({ title, icon, wrapTitle, hasValues, isActive, onClick, onRemove, toggleMenu, container, children }) => (
  <span className="fwr:group fwr:relative fwr:inline-flex">
    <DropdownMenu
      open={isActive}
      onOpenChange={(open) => {
        if (!open) toggleMenu();
      }}
      modal={false}
    >
      <DropdownMenuTrigger asChild>
        <Button
          size="sm"
          title={
            <div className={cn(wrapTitle ? "fwr:w-[250px] fwr:truncate" : "fwr:w-max")} title={title}>
              {title}
            </div>
          }
          icon={icon}
          onClick={onClick}
          variant={hasValues ? "outlined" : "plain"}
          theme={hasValues ? "primary" : "secondary"}
          className={cn("fwr:w-fit fwr:h-fit fwr:py-1 fwr:px-2 fwr:rounded-full", onRemove && "fwr:group-hover:pr-6 fwr:group-focus-within:pr-6")}
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent asChild container={container} side="bottom" align="start">
        <div>{children}</div>
      </DropdownMenuContent>
    </DropdownMenu>
    {onRemove && (
      <button
        type="button"
        aria-label={`Remove ${title} filter`}
        title={`Remove ${title} filter`}
        onClick={onRemove}
        className={cn(
          "fwr:invisible fwr:absolute fwr:right-2 fwr:top-1/2 fwr:-translate-y-1/2 fwr:rounded-full fwr:hover:cursor-pointer fwr:focus:outline-none fwr:focus-visible:ring-2 fwr:focus-visible:ring-primary fwr:group-hover:visible fwr:group-focus-within:visible",
          hasValues ? "fwr:text-primary" : "fwr:text-secondary"
        )}
      >
        <CircleX size={12} />
      </button>
    )}
  </span>
);

export default FilterTagButton;
