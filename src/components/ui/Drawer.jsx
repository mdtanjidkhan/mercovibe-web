"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

const sides = {
  left: "left-0 top-0 h-full w-72 max-w-[85%]",
  right: "right-0 top-0 h-full w-80 max-w-[90%]",
  bottom: "bottom-0 left-0 right-0 max-h-[85vh] rounded-t-xl",
};

export default function Drawer({
  open,
  onOpenChange,
  title,
  side = "right",
  children,
  className,
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-navy/40" />
        <Dialog.Content
          className={cn(
            "fixed z-50 overflow-y-auto bg-white p-4 shadow-pop focus:outline-none",
            sides[side],
            className
          )}
        >
          <div className="mb-4 flex items-center justify-between">
            <Dialog.Title className="text-lg font-semibold text-navy">{title}</Dialog.Title>
            <Dialog.Close asChild>
              <button
                aria-label="Close"
                className="flex h-11 w-11 items-center justify-center rounded-lg text-ink/60 hover:bg-surface"
              >
                <X className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">{title}</Dialog.Description>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}