import React from "react";

import { cva, VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const sectionVariants = cva("relative", {
  variants: {
    top: {
      none: "pt-0 ",
      sm: "pt-12 sm:pt-8",
      md: "pt-20 md:pt-16 sm:pt-12",
      lg: "pt-28 md:pt-24 sm:pt-16",
      xl: "pt-36 md:pt-32 sm:pt-24",
    },
    bottom: {
      none: "pb-0  ",
      sm: "pb-12  sm:pb-8",
      md: "pb-20 md:pb-16 sm:pb-12",
      lg: "pb-28 md:pb-24 sm:pb-16",
      xl: "pb-36 md:pb-32 sm:pb-24",
    },

  },
  defaultVariants: {
    top: "lg",
    bottom: "lg",
  },
});

const globalPadding = cva("[&>*]:grid-col-[content]", {
  variants: {
    fullWidth: {
      true: "[&>*]:grid-col-[fullWidth]",
    },
  },
  defaultVariants: {
    fullWidth: false,
  },
});

export type sectionVariants = VariantProps<typeof sectionVariants>;

export type GlobalPadding = VariantProps<typeof globalPadding>;

export function Section({
  children,
  className,
  top,
  bottom,
  size,
  fullWidth,
}: {
  children: React.ReactNode;
  className?: string;
  top?: sectionVariants["top"];
  bottom?: sectionVariants["bottom"];
  size?: sectionVariants["top"];
  fullWidth?: GlobalPadding["fullWidth"];
  backgroundImage?: string;
}) {
  return (
    <section
      className={cn(
        "relative",
        globalPadding({
          fullWidth,
        }),
        sectionVariants({
          top: top || size,
          bottom: bottom || size,
          className,
        })
      )}
    >
      {children}
    </section>
  );
}
