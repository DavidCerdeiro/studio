import { cn } from "@/lib/utils";
import type { HTMLAttributes, ForwardRefRenderFunction } from "react";
import React from "react";

interface SectionWrapperProps extends HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
}

const SectionWrapper: ForwardRefRenderFunction<HTMLElement, SectionWrapperProps> = (
    { children, className, ...props },
    ref
) => {
    return (
        <section
            ref={ref}
            className={cn("container py-16 md:py-24", className)}
            {...props}
        >
            {children}
        </section>
    );
};

export default React.forwardRef(SectionWrapper);
