import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import type { ComponentProps, ElementType } from "react";

type PokedexTypographyProps<T extends ElementType> = ComponentProps<T> & {
    asChild?: boolean;
};

export function H1({ children, asChild = false, className, ...props }: PokedexTypographyProps<'h1'>) {
    const Comp = asChild ? Slot : 'h1';
    return (
        <Comp {...props} className={cn("text-[150%]", className)}>{ children }</Comp>
    );
}

export function H2({ children, asChild = false, className, ...props }: PokedexTypographyProps<'h2'>) {
    const Comp = asChild ? Slot : 'h2';
    return (
        <Comp {...props} className={cn("text-[140%]", className)}>{ children }</Comp>
    );
}

export function H3({ children, asChild = false, className, ...props }: PokedexTypographyProps<'h3'>) {
    const Comp = asChild ? Slot : 'h3';
    return (
        <Comp {...props} className={cn("text-[130%]", className)}>{ children }</Comp>
    );
}

export function H4({ children, asChild = false, className, ...props }: PokedexTypographyProps<'h4'>) {
    const Comp = asChild ? Slot : 'h4';
    return (
        <Comp {...props} className={cn("text-[120%]", className)}>{ children }</Comp>
    );
}

export function H5({ children, asChild = false, className, ...props }: PokedexTypographyProps<'h5'>) {
    const Comp = asChild ? Slot : 'h5';
    return (
        <Comp {...props} className={cn("text-[110%]", className)}>{ children }</Comp>
    );
}

export function H6({ children, asChild = false, className, ...props }: PokedexTypographyProps<'h6'>) {
    const Comp = asChild ? Slot : 'h6';
    return (
        <Comp {...props} className={cn("text-[100%]", className)}>{ children }</Comp>
    );
}

export function XS({ children, asChild = false, className, ...props }: PokedexTypographyProps<'p'>) {
    const Comp = asChild ? Slot : 'p';
    return (
        <Comp {...props} className={cn("text-[50%]", className)}>{ children }</Comp>
    );
}

export function SM({ children, asChild = false, className, ...props }: PokedexTypographyProps<'p'>) {
    const Comp = asChild ? Slot : 'p';
    return (
        <Comp {...props} className={cn("text-[60%]", className)}>{ children }</Comp>
    );
}

export function MD({ children, asChild = false, className, ...props }: PokedexTypographyProps<'p'>) {
    const Comp = asChild ? Slot : 'p';
    return (
        <Comp {...props} className={cn("text-[70%]", className)}>{ children }</Comp>
    );
}

export function Large({ children, asChild = false, className, ...props }: PokedexTypographyProps<'p'>) {
    const Comp = asChild ? Slot : 'p';
    return (
        <Comp {...props} className={cn("text-[80%]", className)}>{ children }</Comp>
    );
}

export default { H1, H2, H3, H4, H5, H6, XS, SM, MD, Large };