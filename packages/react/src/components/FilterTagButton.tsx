import { CircleX } from "lucide-react";
import React, { useState } from "react";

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

const FilterTagButton: React.FC<FilterTagButtonProps> = ({ title, icon, wrapTitle, hasValues, isActive, onClick, onRemove, toggleMenu, container, children }) => {
  const [isHover, setIsHover] = useState(false);

  const handleOnRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onRemove?.();
  };

  return (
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
            <div className="fwr:flex fwr:items-center fwr:gap-1">
              <div className={cn(wrapTitle ? "fwr:w-[250px] fwr:truncate" : "fwr:w-max")} title={title}>
                {title}
              </div>
              {onRemove && isHover && <CircleX size={12} className="fwr:shrink-0" onClick={handleOnRemove} />}
            </div>
          }
          icon={icon}
          onClick={onClick}
          onMouseEnter={() => setIsHover(true)}
          onMouseLeave={() => setIsHover(false)}
          variant={hasValues ? "outlined" : "plain"}
          theme={hasValues ? "primary" : "secondary"}
          className="fwr:w-fit fwr:h-fit fwr:py-1 fwr:px-2 fwr:rounded-full"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent asChild container={container ?? document.body} side="bottom" align="start">
        <div>{children}</div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default FilterTagButton;
