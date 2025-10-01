import React from "react";
import { cva, VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const containerVariants = cva("container mx-auto max-w-8xl px-4", {
  variants: {
    size: {
      full: "",
      small: "max-w-3xl",
      medium: "max-w-5xl",
      large: "max-w-7xl",
    },
  },
  defaultVariants: {
    size: "full",
  },
});

export type ContainerVariants = VariantProps<typeof containerVariants>;

export function Container({
  children,
  size,
  className,
}: {
  children?: React.ReactNode;
  size?: ContainerVariants["size"];
  className?: string;
}) {
  return (
    <div className={cn(containerVariants({ size, className }))}>{children}</div>
  );
}
