import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const variants = cva("", {
  variants: {
    textSize: {
      large: "text-lg md:text-xl",
      medium: "text-base md:text-lg",
      regular: "text-base md:text-base",
      small: "text-sm",
      tiny: "text-xs",
    },
    textWeight: {
      regular: "",
      medium: "font-medium",
      bold: "font-bold",
    },
    textAlign: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    },
    leading: {
      normal: "leading-normal",
      relaxed: "leading-relaxed",
      loose: "leading-loose",
    },
  },
  defaultVariants: {
    textSize: "regular",
    textWeight: "regular",
  },
});

type CustomProps = {
  text?: string;
};

export interface TextProps
  extends React.HTMLProps<HTMLParagraphElement>,
    CustomProps,
    VariantProps<typeof variants> {}

const Text = React.forwardRef<HTMLHeadingElement, TextProps>(
  (
    { className, children, text, textSize, textWeight, textAlign, leading, ...props },
    ref
  ) => {
    return (
      <p
        className={cn(variants({ textSize, textWeight, textAlign, leading, className }))}
        ref={ref}
        {...props}
      >
        {text}
        {children}
      </p>
    );
  }
);
Text.displayName = "Text";

export { Text };
