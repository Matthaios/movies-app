import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const headingVariants = cva("text-current", {
  variants: {
    headingSize: {
      h1: "mb-4 text-4xl font-bold md:mb-5 md:text-4xl lg:text-5xl",
      h2: "mb-4 text-3xl font-bold md:mb-5 md:text-3xl lg:text-4xl",
      h3: "mb-3 text-2xl font-bold leading-[1.2] md:mb-4 md:text-2xl lg:text-3xl",
      h4: "mb-3 text-xl font-bold md:mb-4 md:text-xl lg:text-2xl",
      h5: "mb-2 text-lg font-bold md:text-lg lg:text-xl",
      h6: "mb-2 text-base font-bold leading-[1.4] md:mb-3 md:text-base lg:text-lg",
    },
  },
  defaultVariants: {
    headingSize: "h4",
  },
});

type CustomProps = {
  text?: string;
};

export interface HeadingProps
  extends Omit<React.HTMLProps<HTMLHeadingElement>, "as">, // Exclude 'as' from HTMLProps
    CustomProps,
    VariantProps<typeof headingVariants> {
  as?: React.ElementType; // Allow any valid React element type
}

const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, children, text, headingSize, as, ...props }, ref) => {
    const Comp = as ? as : headingSize ? headingSize : "h2";
    return (
      <Comp
        className={cn(headingVariants({ headingSize, className }))}
        ref={ref}
        {...props}
      >
        {text}
        {children}
      </Comp>
    );
  }
);
Heading.displayName = "Heading";

export { Heading };
